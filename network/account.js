import { unlSync } from "../story/unlocks.js";
import { LOCAL, NET_CFG } from "./config.js";
import { cosFromProfile } from "../game/cosmetics.js";
export { AUTH, ME, SB, esc, lsGet, lsSet, sbInit };

let SB;

let ME;

function esc(s) {
  return String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

let sbScript;

function loadScript(src) {
  return new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = ok;
    s.onerror = () => no(new Error("無法載入連線元件"));
    document.head.appendChild(s);
  });
}

async function sbInit() {
  if (LOCAL) throw Error("本機模式不連接雲端");
  if (SB) return SB;
  if (!window.supabase)
    await (sbScript ??= loadScript(
      "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js",
    ).catch((e) => {
      sbScript = null;
      throw e;
    }));
  if (SB) return SB;
  SB = window.supabase.createClient(NET_CFG.url, NET_CFG.key, {
    realtime: { params: { eventsPerSecond: 60 } },
  });
  return SB;
}

function emailOf(name) {
  const b = new TextEncoder().encode(name.trim().toLowerCase());
  let h = "";
  for (const x of b) h += x.toString(16).padStart(2, "0");
  return "u" + h + "@xfb.game";
}

function lsGet(k, d) {
  try {
    const v = localStorage.getItem(k);
    return v ? JSON.parse(v) : d;
  } catch (_) {
    return d;
  }
}

function lsSet(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (_) {}
}
// ---------- 帳號 ----------
const LOCAL_ADMIN = (n) => /^jayvan$/i.test(n);

let AUTH;
export function initNetworkAccount() {
  SB = null;
  ME = null;
  sbScript = null;
  AUTH = {
    async restore() {
      if (LOCAL) {
        const s = lsGet("xfb_practice_session", null);
        if (s) {
          const u = lsGet("xfb_practice_users", {})[s];
          if (u)
            ME = {
              uid: u.uid,
              name: s,
              coins: u.coins,
              wins: u.wins,
              games: u.games,
              admin: LOCAL_ADMIN(s),
            };
        }
        return ME;
      }
      try {
        const sb = await sbInit();
        const { data } = await sb.auth.getSession();
        if (data && data.session) await AUTH.loadProfile(data.session.user);
      } catch (_) {}
      return ME;
    },
    async loadProfile(user) {
      const sb = await sbInit();
      let { data: p } = await sb.from("xfb_profiles").select("*").eq("id", user.id).maybeSingle();
      if (!p) {
        const name = (user.user_metadata && user.user_metadata.username) || "玩家";
        const r = await sb
          .from("xfb_profiles")
          .insert({ id: user.id, username: name })
          .select()
          .single();
        if (r.error)
          throw new Error(r.error.message.includes("duplicate") ? "這個名稱已被使用" : r.error.message);
        p = r.data;
      }
      ME = {
        uid: user.id,
        name: p.username,
        coins: p.coins,
        wins: p.wins,
        games: p.games,
        admin: false,
      };
      try {
        unlSync(p.unlocks);
      } catch (_) {}
      try {
        cosFromProfile(p);
      } catch (_) {}
      try {
        const { data: ad } = await sb.rpc("xfb_is_admin");
        ME.admin = ad === true;
      } catch (_) {}
      return ME;
    },
    check(name, pw) {
      name = (name || "").trim();
      if (name.length < 2 || name.length > 12) throw new Error("帳號名稱要 2～12 個字");
      if (/[\s<>]/.test(name)) throw new Error("名稱不能有空白或 < >");
      if ((pw || "").length < 6) throw new Error("密碼至少 6 碼");
      return name;
    },
    async signUp(name, pw) {
      name = AUTH.check(name, LOCAL ? "offline" : pw);
      if (LOCAL) {
        const us = lsGet("xfb_practice_users", {});
        if (us[name]) throw new Error("這個名稱已被使用");
        us[name] = {
          testOnly: true,
          uid: "L" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          coins: 0,
          wins: 0,
          games: 0,
        };
        lsSet("xfb_practice_users", us);
        return AUTH.signIn(name, pw);
      }
      const sb = await sbInit();
      const { data: dup } = await sb
        .from("xfb_profiles")
        .select("id")
        .eq("username", name)
        .maybeSingle();
      if (dup) throw new Error("這個名稱已被使用");
      const { data, error } = await sb.auth.signUp({
        email: emailOf(name),
        password: pw,
        options: { data: { username: name } },
      });
      if (error)
        throw new Error(error.message.includes("registered") ? "這個名稱已被使用" : error.message);
      if (!data.session)
        throw new Error("註冊成功，但伺服器要求信箱驗證：請到 Supabase 關閉「Confirm email」後再登入");
      return AUTH.loadProfile(data.user);
    },
    async signIn(name, pw) {
      name = AUTH.check(name, LOCAL ? "offline" : pw);
      if (LOCAL) {
        const u = lsGet("xfb_practice_users", {})[name];
        if (!u || !u.testOnly) throw new Error("帳號或密碼錯誤");
        lsSet("xfb_practice_session", name);
        ME = {
          uid: u.uid,
          name,
          coins: u.coins,
          wins: u.wins,
          games: u.games,
          admin: LOCAL_ADMIN(name),
        };
        return ME;
      }
      const sb = await sbInit();
      const { data, error } = await sb.auth.signInWithPassword({ email: emailOf(name), password: pw });
      if (error) throw new Error("帳號或密碼錯誤");
      return AUTH.loadProfile(data.user);
    },
    async signOut() {
      if (LOCAL) lsSet("xfb_practice_session", null);
      else {
        try {
          (await sbInit()).auth.signOut();
        } catch (_) {}
      }
      ME = null;
    },
    async report(won) {
      if (!ME) return;
      if (LOCAL) {
        const us = lsGet("xfb_practice_users", {});
        const u = us[ME.name];
        if (!u) return;
        u.games++;
        if (won) {
          u.wins++;
          u.coins += 5;
        }
        lsSet("xfb_practice_users", us);
        Object.assign(ME, { coins: u.coins, wins: u.wins, games: u.games });
        return;
      }
      try {
        const sb = await sbInit();
        const { data } = await sb.rpc("xfb_report", { won });
        if (data) Object.assign(ME, { coins: data.coins, wins: data.wins, games: data.games });
      } catch (_) {}
    },
    async adminList() {
      if (LOCAL) {
        const us = lsGet("xfb_practice_users", {});
        return Object.entries(us).map(([n, u]) => ({
          id: u.uid,
          username: n,
          coins: u.coins,
          wins: u.wins,
          games: u.games,
          created_at: new Date(parseInt(u.uid.slice(1, 9), 36) || Date.now()).toISOString(),
          last_sign_in_at: null,
          is_admin: LOCAL_ADMIN(n),
        }));
      }
      const sb = await sbInit();
      const { data, error } = await sb.rpc("xfb_admin_list");
      if (error) throw new Error(error.message);
      return data || [];
    },
    async adminStats(list) {
      if (LOCAL) {
        return {
          users: list.length,
          today: list.filter((u) => Date.now() - Date.parse(u.created_at) < 864e5).length,
          games: list.reduce((a, u) => a + u.games, 0),
          coins: list.reduce((a, u) => a + u.coins, 0),
        };
      }
      const sb = await sbInit();
      const { data, error } = await sb.rpc("xfb_admin_stats");
      if (error) throw new Error(error.message);
      return data;
    },
    async adminUpdate(id, v) {
      if (LOCAL) {
        const us = lsGet("xfb_practice_users", {});
        const old = Object.keys(us).find((n) => us[n].uid === id);
        if (!old) throw new Error("找不到玩家");
        if (v.username !== old) {
          if (us[v.username]) throw new Error("這個名稱已被使用");
          us[v.username] = us[old];
          delete us[old];
        }
        Object.assign(us[v.username], {
          coins: v.coins,
          wins: v.wins,
          games: Math.max(v.games, v.wins),
        });
        lsSet("xfb_practice_users", us);
        return;
      }
      const sb = await sbInit();
      const { error } = await sb.rpc("xfb_admin_update", {
        p_id: id,
        p_username: v.username,
        p_coins: v.coins,
        p_wins: v.wins,
        p_games: v.games,
      });
      if (error)
        throw new Error(error.message.includes("duplicate") ? "這個名稱已被使用" : error.message);
    },
    async adminGiveAll(n) {
      if (LOCAL) {
        const us = lsGet("xfb_practice_users", {});
        for (const k in us) us[k].coins = Math.max(0, us[k].coins + n);
        lsSet("xfb_practice_users", us);
        return Object.keys(us).length;
      }
      const sb = await sbInit();
      const { data, error } = await sb.rpc("xfb_admin_give_all", { p_amount: n });
      if (error) throw new Error(error.message);
      return data;
    },
    async adminDelete(id) {
      if (LOCAL) {
        const us = lsGet("xfb_practice_users", {});
        const k = Object.keys(us).find((n) => us[n].uid === id);
        if (k) delete us[k];
        lsSet("xfb_practice_users", us);
        return;
      }
      const sb = await sbInit();
      const { error } = await sb.rpc("xfb_admin_delete", { p_id: id });
      if (error) throw new Error(error.message.includes("self") ? "不能刪除自己" : error.message);
    },
    async board() {
      if (LOCAL) {
        const us = lsGet("xfb_practice_users", {});
        return Object.entries(us)
          .map(([n, u]) => ({ username: n, wins: u.wins, games: u.games, coins: u.coins }))
          .sort((a, b) => b.wins - a.wins || b.coins - a.coins)
          .slice(0, 50);
      }
      const sb = await sbInit();
      const { data, error } = await sb
        .from("xfb_profiles")
        .select("username,wins,games,coins")
        .order("wins", { ascending: false })
        .order("coins", { ascending: false })
        .limit(50);
      if (error) throw new Error(error.message);
      return data;
    },
  };
}

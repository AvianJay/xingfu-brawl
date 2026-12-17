import { session } from "../session.js";
import { $ } from "../engine/base.js";
import { sfx } from "../audio/voices.js";
import { NET } from "./session.js";
import { toast } from "../screens/fullscreen.js";
import { LOCAL, MODES, NET_CFG } from "./config.js";
import { AUTH, ME, esc, sbInit } from "./account.js";
import { joinChannel } from "./channels.js";
import { enterLobby, joinRoom, leaveLobby } from "./lobby.js";
import { dockLayout } from "./chat.js";
import { adRenderStats } from "../screens/admin.js";
import { openAdmin } from "../screens/moderation.js";
import { openLogin } from "../screens/bindings.js";
export { PRES, invClose, invOpen, invRender, updAcct };
// ---------- 帳號與排行榜畫面 ----------
function updAcct() {
  const a = $("#acct");
  a.dataset.signed = ME ? "yes" : "no";
  if (ME)
    a.innerHTML =
      "<b>" +
      esc(ME.name) +
      "</b>　金幣 " +
      ME.coins +
      "　勝 " +
      ME.wins +
      "　" +
      (ME.admin ? '<button class="chip on" id="bAdmin">管理員</button>' : "") +
      '<button class="chip" id="bLogout">登出</button>';
  else a.innerHTML = '<button class="chip" id="bAcct">登入／註冊</button>';
  const bo = $("#bLogout");
  if (bo)
    bo.onclick = async () => {
      sfx("ui");
      leaveLobby();
      await AUTH.signOut();
      updAcct();
    };
  const bi = $("#bAcct");
  if (bi)
    bi.onclick = () => {
      sfx("ui");
      openLogin();
    };
  const ba = $("#bAdmin");
  if (ba)
    ba.onclick = () => {
      sfx("ui");
      openAdmin();
    };
  if (LOCAL && bi) bi.textContent = "練習角色";
  presTrack();
  requestAnimationFrame(dockLayout);
}
// ---------- 在線人數 ----------
let PRES;

function presSt() {
  return session.state === "play" && session.G
    ? "play"
    : NET.room
      ? NET.started
        ? "play"
        : "room"
      : "idle";
}

function presMeta() {
  PRES.st = presSt();
  return {
    uid: ME ? ME.uid : null,
    name: ME ? ME.name : null,
    st: PRES.st,
    t: PRES.t0 || (PRES.t0 = Date.now()),
  };
}

function presTrack() {
  if (PRES.ch) PRES.ch.track(presMeta());
}

function presRender() {
  const n = PRES.n,
    t = n ? "在線 " + n + " 人" : "在線 — 人";
  document.querySelectorAll(".olc").forEach((e) => {
    e.querySelector("span").textContent = t;
    e.classList.toggle("off", !n);
  });
  if ($("#admin").classList.contains("show")) adRenderStats();
}

async function presStart() {
  if (PRES.ch) return;
  if (!LOCAL && !(NET_CFG.url && NET_CFG.key)) return;
  if (!LOCAL) {
    try {
      await sbInit();
    } catch (_) {
      return;
    }
  }
  PRES.ch = joinChannel("xfb-online", PRES.key, {
    onPresence: (l) => {
      PRES.list = l.filter(Boolean);
      PRES.n = PRES.list.length;
      presRender();
      if ($("#invBox").classList.contains("show")) invRender();
    },
    onMsg: (e, d) => {
      if (e === "inv") invRecv(d);
    },
    onReady: () => presTrack(),
  });
  presTrack();
}
// ---------- 邀請在線玩家進房間 ----------
let INV;

function invOpen() {
  if (!NET.room || NET.auto) return;
  sfx("ui");
  $("#invBox").classList.add("show");
  invRender();
}

function invClose() {
  $("#invBox").classList.remove("show");
}

function invRender() {
  const box = $("#invList");
  if (!box) return;
  const inRoom = new Set(NET.members.map((m) => m.uid)),
    seen = new Map();
  for (const m of PRES.list) {
    if (!m || !m.uid || m.uid === ME.uid) continue;
    const o = seen.get(m.uid);
    if (!o || (o.st !== "idle" && m.st === "idle")) seen.set(m.uid, m);
  }
  const full = NET.members.length >= MODES[NET.mode].n,
    L = [...seen.values()].sort(
      (a, b) =>
        (a.st === "idle" ? 0 : 1) - (b.st === "idle" ? 0 : 1) ||
        String(a.name).localeCompare(String(b.name)),
    );
  $("#invHint").textContent = full
    ? "房間已滿，無法再邀請"
    : "在線的登入玩家 " + L.length + " 人（訪客要先登入才能被邀請）";
  if (!L.length) {
    box.innerHTML = '<div class="empty">目前沒有其他登入中的玩家</div>';
    return;
  }
  box.innerHTML = L.map((m) => {
    const inr = inRoom.has(m.uid),
      cd = INV.sent[m.uid] && Date.now() - INV.sent[m.uid] < 15000,
      busy = m.st !== "idle";
    const tag = inr ? "已在房間" : busy ? (m.st === "play" ? "遊戲中" : "在別的房間") : "閒置中";
    const dis = inr || full || cd;
    return (
      '<div class="rm"><span>' +
      esc(m.name || "玩家") +
      " <i>" +
      tag +
      '</i></span><button class="chip' +
      (dis ? "" : " on") +
      '" data-u="' +
      esc(m.uid) +
      '"' +
      (dis ? " disabled" : "") +
      ">" +
      (cd ? "已邀請" : "邀請") +
      "</button></div>"
    );
  }).join("");
  box.querySelectorAll("button[data-u]").forEach((b) => (b.onclick = () => invSend(b.dataset.u)));
}

function invSend(uid) {
  if (!PRES.ch || !NET.room) return;
  const m = PRES.list.find((x) => x && x.uid === uid);
  PRES.ch.send("inv", {
    to: uid,
    from: ME.uid,
    name: ME.name,
    code: NET.code,
    mode: NET.mode,
    id: Math.random().toString(36).slice(2, 8),
  });
  INV.sent[uid] = Date.now();
  sfx("ui");
  toast("已邀請 " + ((m && m.name) || "玩家"));
  invRender();
  setTimeout(() => {
    if ($("#invBox").classList.contains("show")) invRender();
  }, 15100);
}

function invRecv(d) {
  if (!d || !ME || d.to !== ME.uid || d.from === ME.uid) return;
  if (NET.room || (session.state === "play" && session.G)) return;
  INV.pop = d;
  $("#invTxt").innerHTML =
    "<b>" +
    esc(d.name || "玩家") +
    '</b> 邀請你加入房間<br><span class="code">' +
    esc(d.code) +
    "</span>　模式 " +
    esc(d.mode || "1v1");
  const e = $("#invPop");
  e.classList.remove("show");
  void e.offsetWidth;
  e.classList.add("show");
  sfx("ui");
  clearTimeout(INV.popT);
  INV.popT = setTimeout(() => e.classList.remove("show"), 20000);
}

async function invAccept() {
  const d = INV.pop;
  $("#invPop").classList.remove("show");
  clearTimeout(INV.popT);
  if (!d || NET.room) return;
  if (session.state === "play" && session.G) {
    toast("請先結束目前的遊戲");
    return;
  }
  sfx("ui");
  if (!NET.lobby) await enterLobby();
  if (!NET.room) joinRoom(d.code, false, false);
}
export function initNetworkPresence() {
  PRES = { ch: null, key: "k" + Math.random().toString(36).slice(2, 10), list: [], n: 0 };

  setTimeout(presStart, 300);

  setInterval(() => {
    if (PRES.ch && presSt() !== PRES.st) presTrack();
  }, 1500);
  INV = { sent: {}, pop: null, popT: 0 };

  $("#bRmInv").onclick = invOpen;

  $("#bInvClose").onclick = () => {
    sfx("ui");
    invClose();
  };

  $("#bInvYes").onclick = invAccept;

  $("#bInvNo").onclick = () => {
    sfx("ui");
    $("#invPop").classList.remove("show");
    clearTimeout(INV.popT);
  };
}

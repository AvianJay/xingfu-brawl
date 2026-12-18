import { toast } from "./fullscreen.js";
import { cstatHTML, gcsLoad } from "../network/friends.js";
import { session } from "../session.js";
import { $ } from "../engine/base.js";
import { sfx } from "../audio/voices.js";
import { NET } from "../network/session.js";
import { buildCards, show } from "./menu.js";
import { LOCAL } from "../network/config.js";
import { AUTH, ME, esc } from "../network/account.js";
import {
  RELAY,
  assignTeams,
  cancelQueue,
  enterLobby,
  joinRoom,
  leaveLobby,
  leaveRoom,
  lmode,
  readyCheck,
  renderRoom,
  roomMeta,
} from "../network/lobby.js";
import { updAcct } from "../network/presence.js";
export { openLogin };

let afterLogin;

function openLogin(next) {
  afterLogin = next || null;
  $("#lgPw").closest("label").hidden = LOCAL;
  $("#lgPw").disabled = LOCAL;
  $("#lgMsg").textContent = LOCAL ? "輸入練習名稱即可，不需要密碼。" : "";
  if (LOCAL) {
    $("#login h2").textContent = "本機練習";
    $("#login .lgL p").textContent = "建立本機角色，可在同一瀏覽器的分頁間練習。";
    $("#login .lgL .pxc")
      .parentElement.querySelectorAll(".pxc")
      .forEach((el) => (el.hidden = true));
    $("#login .form .sub2").textContent = "本機角色只保存在此裝置，無法同步線上戰績。";
    $("#bSignup").textContent = "建立角色";
    $("#bLogin").textContent = "使用角色";
  }
  show("login");
}

async function doAuth(up) {
  const m = $("#lgMsg");
  m.textContent = "處理中…";
  try {
    await (up ? AUTH.signUp : AUTH.signIn)($("#lgName").value, $("#lgPw").value);
    m.textContent = "";
    $("#lgPw").value = "";
    updAcct();
    if (afterLogin) {
      const f = afterLogin;
      afterLogin = null;
      f();
    } else show("menu");
  } catch (e) {
    m.textContent = e.message || "發生錯誤";
  }
}
export function initScreensBindings() {
  afterLogin = null;

  $("#bLogin").onclick = () => doAuth(false);

  $("#bSignup").onclick = () => doAuth(true);

  $("#bLgBack").onclick = () => show("menu");

  $("#lgPw").addEventListener("keydown", (e) => {
    if (e.key === "Enter") doAuth(false);
  });

  $("#bOnline").onclick = () => {
    if (!ME) openLogin(enterLobby);
    else enterLobby();
  };

  $("#bOnBack").onclick = () => {
    leaveLobby();
    show("menu");
  };

  $("#bOnChar").onclick = () => {
    session.selMode = lmode() === "relay" ? "relay" : "online";
    buildCards();
    show("sel");
  };

  $("#bJoin").onclick = () => {
    sfx("ui");
    joinRoom($("#joinCode").value, false, false);
  };

  $("#bQCancel").onclick = () => {
    sfx("ui");
    cancelQueue();
  };

  $("#bRmLeave").onclick = () => {
    sfx("ui");
    leaveRoom();
  };

  $("#bRmChar").onclick = () => {
    session.selMode = NET.mode === "relay" ? "relay" : "room";
    buildCards();
    show("sel");
  };

  $("#bRmTeam").onclick = () => {
    sfx("ui");
    const ts = assignTeams(NET.members, NET.mode),
      i = NET.members.findIndex((m) => m.uid === ME.uid);
    NET.myTeam = ts[i] === 1 ? 2 : 1;
    NET.room.track(roomMeta());
  };

  $("#bRmStart").onclick = () => {
    sfx("ui");
    if (NET.mode === "relay" && RELAY.length < 3 && !NET.ready) {
      toast("三角接力：先選好 3 位老師");
      session.selMode = "relay";
      buildCards();
      show("sel");
      return;
    }
    NET.ready = !NET.ready;
    if (NET.room) NET.room.track(roomMeta());
    renderRoom();
    if (NET.host) setTimeout(readyCheck, 150);
  };

  $("#bRsLobby").onclick = () => {
    if (NET.room) leaveRoom(true);
    enterLobby();
  };

  $("#bRsMenu").onclick = () => {
    if (NET.room) leaveRoom(true);
    leaveLobby();
    show("menu");
  };

  $("#bRsRoom").onclick = () => {
    sfx("ui");
    if (!NET.room) {
      enterLobby();
      return;
    }
    show("room");
    renderRoom();
  };

  $("#bBoard").onclick = async () => {
    show("board");
    const b = $("#bdList"),
      tp = $("#bdTop"),
      mb = $("#bdMe");
    b.innerHTML = '<div class="empty">讀取中…</div>';
    tp.innerHTML = "";
    mb.innerHTML = "";
    try {
      const rows = await AUTH.board();
      const nm = (r) => esc(r.username);
      const t = (i) =>
        rows[i]
          ? "<b>" + nm(rows[i]) + "</b><i>" + rows[i].wins + " 勝・" + rows[i].games + " 場</i>"
          : "<b>—</b><i>虛位以待</i>";
      tp.innerHTML =
        '<div class="bdc g1"><em>♛ 1</em>' +
        t(0) +
        '</div><div class="bdr2"><div class="bdc g2"><em>2</em>' +
        t(1) +
        '</div><div class="bdc g3"><em>3</em>' +
        t(2) +
        "</div></div>";
      const row = (r, i, me) =>
        '<div class="bdr' +
        (me ? " me" : "") +
        '"><span>' +
        (i + 1) +
        "</span><span>" +
        nm(r) +
        (me ? "（你）" : "") +
        "</span><span>" +
        r.wins +
        "</span><span>" +
        r.games +
        "</span><span>" +
        r.coins +
        "</span></div>";
      b.innerHTML =
        rows
          .slice(3)
          .map((r, i) => row(r, i + 3, ME && r.username === ME.name))
          .join("") ||
        (rows.length ? "" : '<div class="empty">還沒有人上榜，快去連線對戰拿下第一勝！</div>');
      if (ME) {
        const k = rows.findIndex((r) => r.username === ME.name);
        mb.innerHTML =
          k >= 0
            ? row(rows[k], k, true)
            : '<div class="bdr me"><span>—</span><span>' +
              esc(ME.name) +
              "（你）</span><span>" +
              ME.wins +
              "</span><span></span><span>" +
              ME.coins +
              "</span></div>";
      }
      await gcsLoad(true);
      mb.insertAdjacentHTML(
        "beforeend",
        '<div class="cst"><span>全服角色勝率</span>' + cstatHTML() + "</div>",
      );
    } catch (e) {
      b.innerHTML = '<div class="empty">讀取失敗：' + esc(e.message) + "</div>";
    }
  };

  $("#bBdBack").onclick = () => show("menu");

  AUTH.restore().then(updAcct);

  updAcct();
}

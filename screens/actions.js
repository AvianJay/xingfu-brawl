import { session } from "../session.js";
import { $, GROUND_Y, ctx, cv } from "../engine/base.js";
import { AU, auInit } from "../audio/effects.js";
import { sfx } from "../audio/voices.js";
import { playMusic } from "../audio/music.js";
import { NET } from "../network/session.js";
import { CHARS } from "../game/characters.js";
import { inputReset } from "../engine/input.js";
import { ctrlEl } from "../engine/loop.js";
import { buildCards, setPause, show, startGame } from "./menu.js";
import { toast } from "./fullscreen.js";
import { selOK, unlocked } from "../story/unlocks.js";
import { buildStory, scSkip, scTap } from "../story/dialogue.js";
import { renderOnline, renderRoom, roomMeta } from "../network/lobby.js";
import { cdShow, netQuit } from "./results.js";
export { chsDrag };

function chsDrag(box) {
  if (box._dg) return;
  box._dg = 1;
  let down = false,
    sx = 0,
    sl = 0;
  box.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true;
    box._moved = false;
    sx = e.clientX;
    sl = box.scrollLeft;
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5) {
      box._moved = true;
      box.classList.add("drag");
    }
    box.scrollLeft = sl - dx;
  });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    box.classList.remove("drag");
    setTimeout(() => (box._moved = false), 0);
  });
  box.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        box.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    },
    { passive: false },
  );
}

function sfxLabel() {
  $("#bSfx").innerHTML = '<span>音效</span><i class="sw' + (AU.on ? " on" : "") + '"></i>';
}
export function initScreensActions() {
  sfxLabel();

  $("#bSfx").onclick = () => {
    AU.on = !AU.on;
    try {
      localStorage.setItem("xfb_sfx", AU.on ? "1" : "0");
    } catch (_) {}
    sfxLabel();
  };

  document.querySelectorAll(".mb,.card").forEach((b) =>
    b.addEventListener("click", () => {
      auInit();
      sfx("ui");
    }),
  );

  document.getElementById("cards").addEventListener("click", () => {
    auInit();
    sfx("ui");
  });
  session.selMode = "solo";

  $("#bStory").onclick = () => {
    buildStory();
    show("story");
    playMusic("menu");
  };

  $("#bStBack").onclick = () => show("menu");

  $("#bSeMenu").onclick = () => {
    inputReset();
    session.G = null;
    session.state = "menu";
    buildStory();
    show("story");
  };

  $("#dlg").addEventListener("pointerdown", (e) => {
    if (e.target.closest("#dlgSkip")) return;
    e.preventDefault();
    scTap();
  });

  $("#dlgSkip").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    scSkip();
  });

  addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]")) return;
    if (session.state === "scene" && (e.code === "Space" || e.code === "Enter" || e.code === "KeyJ")) {
      e.preventDefault();
      scTap();
    }
  });

  session.selChar = selOK();

  $("#bSolo").onclick = () => {
    session.selMode = "solo";
    buildCards();
    show("sel");
  };

  $("#bHelp").onclick = () => show("help");

  $("#bHelpBack").onclick = () => show("menu");

  $("#bBack").onclick = () => {
    if (session.selMode === "online") {
      show("online");
      renderOnline();
    } else if (session.selMode === "room") {
      show("room");
      renderRoom();
    } else show("menu");
  };

  $("#bGo").onclick = () => {
    if (!unlocked(CHARS[session.selChar])) {
      toast("這位老師還沒解鎖，去故事模式打敗他吧！");
      return;
    }
    if (session.selMode === "solo") return startGame();
    if (session.selMode === "room" && NET.room) {
      NET.room.track(roomMeta());
      show("room");
      renderRoom();
    } else {
      show("online");
      renderOnline();
    }
  };

  $("#pz").addEventListener("click", () => setPause(true));

  $("#bResume").onclick = () => setPause(false);

  $("#bResetD").onclick = () => {
    const d = session.G.dummy;
    if (!d) return;
    d.hp = d.maxHp;
    d.koT = 0;
    d.x = d.homeX;
    d.y = GROUND_Y - d.h;
    d.vx = d.vy = 0;
    d.stun = 0;
    session.G.total = 0;
    session.G.maxCombo = 0;
    session.G.combo = 0;
    setPause(false);
  };

  $("#bQuit").onclick = () => {
    $("#dlg").style.display = "none";
    inputReset();
    clearTimeout(cdShow.t);
    $("#cdOv").classList.remove("show");
    session.SC = null;
    netQuit();
    ctrlEl.style.visibility = "";
    session.state = "menu";
    session.G = null;
    playMusic("menu");
    $("#ctrl").classList.remove("show");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    show("menu");
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && session.state === "play" && session.G && !session.G.paused) setPause(true);
  });
}

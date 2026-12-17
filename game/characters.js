export { CHARS, FLASH, QUOTES, invertPal };
// ================= 角色資料 =================
let PAL_OLD;

let PAL;

function invertPal(p) {
  const o = {};
  for (const k in p) {
    o[k] = "#" + (parseInt(p[k].slice(1), 16) ^ 0xffffff).toString(16).padStart(6, "0");
  }
  return o;
}

let FLASH;

let PAL_YZ;

let ATK_YZ;

let PAL_CG;

let PAL_SS;

let ATK_SS;

let ATK_CG;

let PAL_GS;

let ATK_GS;

let PAL_MN;

let ATK_MN;

let PAL_JB;

let ATK;

let ATK_JB;

let PAL_XJ;

let ATK_XJ;

let CHARS;

let PASSIVES;

let QUOTES;
export function initGameCharacters() {
  PAL_OLD = {
    skin: "#f2c79a",
    skinD: "#d49a6a",
    hair: "#26221f",
    hairH: "#5a524c",
    shirt: "#9cc4e8",
    shirtD: "#6f97c0",
    collar: "#f4f4f4",
    tie: "#b8323a",
    tieD: "#7e1f26",
    pen: "#2a5bd7",
    belt: "#3a2a1e",
    buckle: "#d9b44a",
    pants: "#3b4a6b",
    pantsD: "#2a3550",
    shoe: "#1c1a1a",
    glass: "#1a1a22",
    lens: "#bfe3ff",
    eye: "#1a1a22",
    mouth: "#7a2a2a",
    stick: "#8a5a2b",
    tip: "#e23b3b",
  };
  PAL = {
    skin: "#e8b58b",
    skinD: "#c48f63",
    hair: "#191613",
    hairH: "#3d3530",
    shirt: "#93a996",
    shirtD: "#71877a",
    collar: "#a6bba9",
    tie: "#93a996",
    tieD: "#71877a",
    pen: "#93a996",
    belt: "#71877a",
    buckle: "#71877a",
    pants: "#3d3e44",
    pantsD: "#2b2c31",
    shoe: "#151515",
    sole: "#e9e9e9",
    glass: "#55565e",
    lens: "#dcedf4",
    eye: "#1a1a22",
    mouth: "#7a2a2a",
    teeth: "#ffffff",
    stick: "#8a5a2b",
    tip: "#e23b3b",
  };
  FLASH = Object.fromEntries(Object.keys(PAL).map((k) => [k, "#ffffff"]));
  PAL_YZ = {
    skin: "#f0c9a8",
    skinD: "#d29f80",
    hair: "#141013",
    hairH: "#4a4249",
    shirt: "#7ea4cf",
    shirtL: "#94b6db",
    shirtD: "#5a80ad",
    collar: "#9dbfe3",
    tie: "#7ea4cf",
    tieD: "#5a80ad",
    pen: "#7ea4cf",
    belt: "#5a80ad",
    buckle: "#5a80ad",
    pants: "#7a8fae",
    pantsD: "#64799a",
    pat: "#33476a",
    shoe: "#eeeef2",
    sole: "#b9bec6",
    glass: "#222",
    lens: "#ddd",
    eye: "#201a1e",
    brow: "#3a3036",
    mouth: "#c47c7e",
    teeth: "#fff",
    stick: "#b8323a",
    tip: "#f4f0e0",
    watch: "#dfe4ea",
    mic: "#121212",
    neck: "#e4e8ee",
  };
  ATK_YZ = {
    1: { dur: 0.26, a0: 0.08, a1: 0.16, dmg: 29, kb: 55, up: 20, range: 30 },
    2: { dur: 0.3, a0: 0.1, a1: 0.19, dmg: 33, kb: 70, up: 50, range: 30 },
    3: { dur: 0.46, a0: 0.18, a1: 0.28, dmg: 62, kb: 220, up: 200, range: 36 },
  };
  PAL_CG = {
    skin: "#e2ad83",
    skinD: "#c08a62",
    hair: "#121012",
    hairH: "#33302f",
    shirt: "#2f3038",
    shirtL: "#3e3f49",
    shirtD: "#222329",
    pants: "#2e4878",
    pantsL: "#4a6896",
    pantsD: "#243a62",
    shoe: "#18181c",
    sole: "#eeeeee",
    eye: "#1a1418",
    mouth: "#7a2a2a",
    teeth: "#ffffff",
    watch: "#0e0e10",
    logo: "#e8e8e8",
  };
  PAL_SS = {
    skin: "#eebf9a",
    skinD: "#cf9b75",
    hair: "#17121a",
    hairH: "#3b3442",
    card: "#1d1d23",
    cardL: "#34343d",
    dress: "#405a8c",
    dressL: "#5d78ad",
    dressD: "#2d4069",
    plaid: "#7d93c6",
    btn: "#5a5a66",
    sock: "#f3f3f3",
    shoe: "#ededed",
    shoeD: "#bcbcbc",
    sole: "#ffffff",
    glass: "#8b6d5c",
    eye: "#1a1418",
    mouth: "#a2484a",
    teeth: "#ffffff",
    watch: "#f6f6f6",
    watchF: "#1e1e1e",
  };
  ATK_SS = {
    1: { dur: 0.265, a0: 0.085, a1: 0.155, dmg: 29, kb: 50, up: 30, range: 30 },
    2: { dur: 0.29, a0: 0.1, a1: 0.18, dmg: 32, kb: 70, up: 50, range: 30 },
    3: { dur: 0.48, a0: 0.2, a1: 0.29, dmg: 62, kb: 170, up: 240, range: 40 },
  };
  ATK_CG = {
    1: { dur: 0.27, a0: 0.09, a1: 0.165, dmg: 30, kb: 50, up: 30, range: 30 },
    2: { dur: 0.3, a0: 0.1, a1: 0.19, dmg: 32, kb: 70, up: 50, range: 30 },
    3: { dur: 0.5, a0: 0.22, a1: 0.3, dmg: 64, kb: 160, up: 260, range: 40 },
  };
  PAL_GS = {
    skin: "#e7b68e",
    skinD: "#c58e66",
    hair: "#141216",
    hairH: "#35303a",
    shirt: "#1d1d22",
    shirtD: "#111114",
    yel: "#e8e04a",
    shorts: "#18181c",
    shortsD: "#0f0f12",
    stripe: "#f2f2f2",
    sock: "#101012",
    shoe: "#2d8f9a",
    shoeL: "#7cc9cf",
    shoeD: "#1f6b74",
    sole: "#f0f0f0",
    glass: "#0d0d0d",
    lens: "#cfe2ea",
    eye: "#1a1418",
    mouth: "#9a4a4a",
    watch: "#f07a24",
    phone: "#1a1a1e",
  };
  ATK_GS = {
    1: { dur: 0.24, a0: 0.08, a1: 0.14, dmg: 23, kb: 40, up: 20, range: 26 },
    2: { dur: 0.26, a0: 0.09, a1: 0.16, dmg: 26, kb: 60, up: 30, range: 26 },
    3: { dur: 0.42, a0: 0.16, a1: 0.26, dmg: 50, kb: 90, up: 330, range: 30 },
  };
  PAL_MN = {
    skin: "#f2cdb0",
    skinD: "#d6a888",
    hair: "#15121a",
    hairH: "#3a3442",
    dress: "#26222e",
    dressD: "#17141c",
    white: "#f6f6f8",
    whiteD: "#c8cad4",
    eye: "#1a1420",
    mask: "#f4f6f8",
    maskD: "#cfd5dc",
    shoe: "#141216",
    sock: "#f2f2f2",
    pink: "#ff9ac8",
    bow: "#e04a6a",
    mouth: "#8a3a4a",
    blush: "#f6a0a8",
  };
  ATK_MN = {
    1: { dur: 0.2, a0: 0.06, a1: 0.12, dmg: 27, kb: 35, up: 10, range: 28 },
    2: { dur: 0.22, a0: 0.07, a1: 0.14, dmg: 30, kb: 45, up: 20, range: 28 },
    3: { dur: 0.3, a0: 0.1, a1: 0.19, dmg: 42, kb: 170, up: 170, range: 34 },
  };
  PAL_JB = {
    skin: "#e8b58e",
    skinD: "#c48f68",
    hair: "#121014",
    hairH: "#3a3440",
    shirt: "#c9b290",
    shirtD: "#a8916e",
    collar: "#b59d78",
    tie: "#c9b290",
    tieD: "#a8916e",
    pen: "#c9b290",
    belt: "#a8916e",
    buckle: "#a8916e",
    pants: "#a9c4dc",
    pantsD: "#8eaac6",
    shoe: "#c4c8cf",
    sole: "#f2f2f4",
    glass: "#1a1a22",
    lens: "#bfe3ff",
    eye: "#1a1418",
    mouth: "#9a4a4a",
    teeth: "#fff",
    stick: "#5a8fb3",
    tip: "#cfe8f7",
    mic: "#151515",
    bead: "#d9a040",
  };
  ATK = {
    1: { dur: 0.26, a0: 0.08, a1: 0.15, dmg: 28, kb: 50, up: 0, range: 28 },
    2: { dur: 0.3, a0: 0.1, a1: 0.19, dmg: 32, kb: 70, up: 40, range: 30 },
    3: { dur: 0.42, a0: 0.15, a1: 0.26, dmg: 55, kb: 240, up: 170, range: 36 },
  };
  ATK_JB = {
    1: { dur: 0.3, a0: 0.1, a1: 0.18, dmg: 30, kb: 60, up: 30, range: 34 },
    2: { dur: 0.32, a0: 0.11, a1: 0.2, dmg: 34, kb: 80, up: 60, range: 34 },
    3: { dur: 0.5, a0: 0.2, a1: 0.3, dmg: 62, kb: 200, up: 230, range: 42 },
  };
  PAL_XJ = {
    skin: "#e9b996",
    skinD: "#c8916d",
    hair: "#2b2729",
    hairH: "#8a8688",
    shirt: "#b8bbc0",
    shirtL: "#d6d8dc",
    shirtD: "#8f9297",
    trim: "#1e2444",
    btn: "#e8e8ea",
    logo: "#2a2a33",
    pants: "#2c3e68",
    pantsL: "#47598a",
    pantsD: "#1f2c4c",
    shoe: "#16171b",
    sole: "#2c2c31",
    glass: "#26262b",
    lens: "#cfe2ea",
    eye: "#1a1418",
    mouth: "#9a4a4a",
    teeth: "#ffffff",
    watch: "#c9cdd3",
  };
  ATK_XJ = {
    1: { dur: 0.26, a0: 0.085, a1: 0.155, dmg: 25, kb: 45, up: 20, range: 28 },
    2: { dur: 0.28, a0: 0.095, a1: 0.175, dmg: 28, kb: 60, up: 40, range: 28 },
    3: { dur: 0.47, a0: 0.19, a1: 0.285, dmg: 56, kb: 220, up: 170, range: 38 },
  };
  CHARS = [
    {
      id: "maoniang",
      name: "貓娘",
      sub: "興附學生",
      hp: 1000,
      pal: PAL_MN,
      ok: true,
      weapon: "paw",
      look: {},
      atk: ATK_MN,
      cd: [0, 5, 8, 10, 30],
      btn: ["爪擊", "萌萌喵", "貼貼", "喵軍"],
      info: "穿著女僕裝的男學生，移動速度比老師們快 12%。<br><b>普攻・貓爪連擊</b>：抓、抓、三爪重擊，第三下把人打飛。<br><b>技1 爪擊突進</b>：高速衝刺穿過敵人，路徑上每個人都受到 55 傷害並暈眩 0.5 秒；有打到人的話，冷卻直接減半。<br><b>技2 萌萌喵～♥</b>：比心發出愛心波，穿透前方所有敵人造成 40 傷害並「被萌到」1.3 秒：只能朝貓娘走過來，不能攻擊也不能放技能。<br><b>技3 貼貼</b>：黏在前方敵人身上 2 秒，期間不會被打下來（還是會受傷），對方不能移動（Boss 例外）並持續扣血，貓娘每下回 5 血；最後一腳踢飛造成 40 傷害。<br><b>大招 萌萌喵・喵星大軍</b>：施放瞬間無敵。14 隻貓從畫面兩側衝出來（每隻 22 傷害並讓對方變慢），最後一隻巨大貓掌從天而降，砸中造成 110 傷害並暈眩 1 秒。",
    },
    {
      id: "guoshi",
      name: "士士",
      sub: "地理科",
      hp: 1000,
      pal: PAL,
      ok: true,
      weapon: "stick",
      look: { glasses: 1, spiky: 2, polo: 1, pocket: 1, untuck: 1, smile: 1, sole: 1, short: 1 },
      atk: ATK,
      cd: [0, 5, 7, 7, 25],
      btn: ["雞湯", "位置", "召喚", "實察"],
      info: "<b>普攻・教鞭三連擊</b>：點、劈、刺，第三下會把人打飛。<br><b>技1 心靈雞湯</b>：吐出勵志字句，命中暈眩 1.3 秒，並讓對方「喝下心靈雞湯」，5 秒內每 0.5 秒持續扣血。<br><b>技2 地理位置</b>：丟出圖釘彈，爆炸時傳送到爆炸點。<br><b>技3 地理召喚</b>：隨機召喚盆地（兩座山圍住前方）、台地（抬高地形）或溪流（往前沖退敵人）。地形 3 秒，溪流 2 秒。<br><b>技4 地理實察</b>：展開大里杙領域 10 秒，召喚反色分身「土土」（傷害與本體相同，會用技1、技3），領域內技2 變成與分身換位。",
    },
    {
      id: "junbao",
      name: "Bao哥",
      sub: "數學科",
      hp: 1000,
      pal: PAL_JB,
      ok: true,
      weapon: "tri",
      look: {
        tee: 1,
        bowl: 1,
        gentle: 1,
        sole: 1,
        short: 1,
        untuck: 1,
        plain: 1,
        headset: 1,
        bracelet: 1,
      },
      atk: ATK_JB,
      cd: [0, 6, 7, 9, 25],
      btn: ["圓規", "函數", "根號", "Bao力"],
      info: "<b>普攻・大三角板</b>：橫掃、下劈、高舉重砸，第三下把人挑飛。<br><b>技1 圓規畫圓</b>：丟出圓規，飛到前方後畫一整圈，圈上連續造成傷害。<br><b>技2 函數衝刺</b>：自動朝向最近的敵人，依相對位置沿函數圖形衝刺：同高度走正弦波、敵人在上方走拋物線、在下方走一次函數，路線上會顯示對應的函數式。<br><b>技3 根號牢籠</b>：巨大的 √ 從天而降砸在最近的敵人身上，造成傷害並定身 1.6 秒。<br><b>技4 Bao力份子</b>：比出手槍手勢指向敵人，敵人被 6 團刮鬍泡包圍並被持續狂射 3 秒，期間完全不能動。",
    },
    {
      id: "yingzhu",
      name: "珠珠姐",
      sub: "國文科",
      hp: 1050,
      pal: PAL_YZ,
      ok: true,
      weapon: "book",
      look: { bun: 1, vneck: 1, wide: 1, headset: 1, sole: 1, gentle: 1, untuck: 1, short: 1, watch: 1 },
      atk: ATK_YZ,
      cd: [0, 5, 8, 7, 28],
      btn: ["退秦", "舞劍", "死當", "作文"],
      info: "<b>普攻・國文課本</b>：拿課本拍、劈、重砸，第三下把人拍飛。<br><b>技1 燭之武退秦師</b>：一句「退！」化成文字衝擊波往前推，穿透所有敵人並大幅擊退。<br><b>技2 鴻門宴・項莊舞劍</b>：召喚一把劍在身邊飛舞 2.4 秒，意在沛公，會自動閃到最近的敵人兩側連續斬擊。<br><b>技3 死當</b>：丟出紅色「死當」印章，命中後對方 2 秒內的技能傷害只剩 39%。<br><b>技4 收作文囉</b>：全場敵人都欠一篇作文。要打中珠珠姐一下才算交出，交的時候依拖了幾秒受到傷害，越晚交傷害呈指數暴增；拖到 12 秒會被強制記遲交。",
    },
    {
      id: "cangge",
      name: "蒼哥",
      sub: "公民科",
      hp: 1000,
      pal: PAL_CG,
      ok: true,
      weapon: "gavel",
      look: {},
      atk: ATK_CG,
      cd: [0, 6, 8, 8, 35],
      btn: ["三權", "無形手", "碎唸", "審判"],
      info: "<b>普攻・法槌</b>：法槌敲、再敲、高舉重錘，第三下震飛對手。<br><b>技1 三權分立</b>：前方依序升起行政、立法、司法三根石柱，每根都把敵人往上頂。<br><b>技2 看不見的手</b>：經濟學那隻「看不見的手」從天而降，抓住最近的敵人往你這邊甩。<br><b>技3 碎唸爆音波</b>：<b>按住</b>持續朝前方發射碎唸（最多 3 秒），被打中會被釘住並持續扣血，放開就停。<br><b>技4 公民審判</b>：全場定格、強制開庭 5 秒。依被告累計對你造成的傷害判刑：傷害罪（沒收技能）、重傷罪與殺人未遂（監禁＋沒收）；若你血量低於 5% 且對方血量超過你 10 倍，判殺人罪死刑——10 秒內蒼哥只要攻擊命中對方一下（普攻或技能），即一擊必殺；單純身體碰到不算。",
    },
    {
      id: "guangshun",
      name: "廣順",
      sub: "體育科",
      hp: 970,
      pal: PAL_GS,
      ok: true,
      weapon: "fist",
      look: {},
      atk: ATK_GS,
      cd: [0, 6, 8, 7, 30],
      btn: ["暴扣", "桌球", "籃球", "泳池"],
      info: "<b>普攻・體育拳</b>：刺拳、刺拳、上勾拳，第三下把人打上天。<br><b>技1 羽毛球暴扣</b>：跳起來扣殺。面向的方向有敵人才會自動瞄準，背對敵人就往前方地面一般扣殺。<br><b>技2 桌球連打</b>：<b>按住</b>才會連續對打（射程 220；範圍內沒人就會打空並進入冷卻，對手中途跑太遠也接不到），每一球路徑隨機，球打到人會彈回來、你再打回去，越打越快、越打越痛，最多 9 連打；放開後球回來就結束。連打期間有<b>霸體</b>，一般攻擊打不斷，吃到大招、強力暈眩或累積受傷 70 才會破。<br><b>技3 爆破籃球</b>：丟出籃球，彈跳三次或碰到敵人就爆炸。<br><b>技4 游泳池</b>：地板變成泳池 12 秒（平台還在），廣順移動與傷害 ×1.5，技3 變成游泳衝刺；在水裡出的每一招都會激起水花追加傷害，暴扣打進水裡會掀起小海嘯。掉進水裡的人都要游泳。",
    },
    {
      id: "shishi",
      name: "儀姐",
      sub: "公民科",
      hp: 1100,
      pal: PAL_SS,
      ok: true,
      weapon: "scroll",
      look: {},
      atk: ATK_SS,
      cd: [0, 5, 8, 9, 28],
      btn: ["通膨", "供需", "補貼", "恐慌"],
      info: "<b>普攻・國富論</b>：用捲起來的《國富論》拍、掃、重敲，第三下把人打飛。<br><b>技1 通貨膨脹</b>：撒出一疊鈔票往前飛，命中造成 50 傷害，並讓對方「貨幣貶值」4 秒：期間受到的所有傷害 +15%。<br><b>技2 供需法則</b>：在前方畫出供給線與需求線，交會點形成「市場均衡」，0.4 秒後把周圍的敵人全部吸到均衡點，造成 48 傷害並暈眩 0.5 秒。<br><b>技3 政府補貼</b>（唯一的回血技）：自己回復 120 血，身邊 150 範圍內的隊友回復 90 血。<br><b>大招 經濟大恐慌</b>：股市崩盤！一條暴跌的紅色 K 線劃過全場，所有敵人受到 90 傷害並「破產」：大招能量歸零、三個技能全部重新冷卻，而且 3 秒內移動變慢。",
    },
    {
      id: "xiaojie",
      name: "小介",
      sub: "物理科",
      hp: 1000,
      pal: PAL_XJ,
      ok: true,
      weapon: "fist",
      look: {},
      atk: ATK_XJ,
      cd: [0, 7, 8, 9, 30],
      btn: ["重力", "干涉", "撿鞋", "引力"],
      info: "<b>普攻・物理拳</b>：直拳、下勾拳，第三下「F = ma」推掌把人推飛。<br><b>技1 重力加速度</b>：在地面會先跳起來，到最高點再朝最近的敵人俯衝；已經在空中就直接俯衝。<b>起點越高傷害越高</b>（24～90），落地還有小範圍震波。<br><b>技2 干涉</b>：發射紅藍兩道光波交織成的干涉波，命中造成 24 傷害，並讓對方<b>左右移動顛倒 2 秒</b>。<br><b>技3 撿鞋運動</b>：把鞋子丟出去，落地後留在場上 8 秒。敵人撿到（或直接被砸中）會被<b>定身 3 秒並持續扣血</b>；小介自己或隊友撿到則<b>3 秒內持續回血</b>。<br><b>大招 萬有引力</b>：紫色重力場籠罩全場，所有敵人被壓在地上 5 秒動彈不得。期間小介的技能<b>100% 命中，而且同時命中每一個敵人</b>。",
    },
    { ok: false },
  ];
  PASSIVES = {
    guoshi: [
      "田野調查",
      "在地面上累積走動 350 距離後完成一次田野調查，下一次普攻命中傷害 +30% 並暈眩 0.4 秒。",
    ],
    junbao: ["刮鬍泡", "每使用 3 次技能（普攻與大招不算），獲得 3 秒刮鬍泡護盾，受到的傷害降低 20%。"],
    yingzhu: ["小朋友們開工", "開場時全隊傷害與移動速度提升 5%（10 秒），對手傷害降低 5%（10 秒）。"],
    cangge: ["夫妻同心", "與儀姐同隊出場時，攻擊力提升 10%。"],
    guangshun: ["逆轉勝", "血量越低傷害越高，血量見底時最多提升 10%。"],
    shishi: ["夫妻同心", "與蒼哥同隊出場時，最大血量提升 10%。"],
    xiaojie: ["牛頓第三定律", "受到近戰攻擊時，把 5% 的傷害以反作用力還給攻擊者。"],
    maoniang: ["九條命", "每場對戰一次：受到致命傷害時不會倒下，回復 250 血並無敵 2 秒。"],
  };

  for (const c of CHARS)
    if (c.id && PASSIVES[c.id])
      c.info += "<br><b>特性・" + PASSIVES[c.id][0] + "</b>：" + PASSIVES[c.id][1];
  QUOTES = [
    "加油！",
    "你一定可以",
    "相信自己",
    "失敗為成功之母",
    "努力不會白費",
    "明天會更好",
    "天生我材必有用",
  ];
}

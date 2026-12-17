// ================= 角色資料 =================
const PAL_OLD={skin:'#f2c79a',skinD:'#d49a6a',hair:'#26221f',hairH:'#5a524c',shirt:'#9cc4e8',shirtD:'#6f97c0',collar:'#f4f4f4',tie:'#b8323a',tieD:'#7e1f26',pen:'#2a5bd7',belt:'#3a2a1e',buckle:'#d9b44a',pants:'#3b4a6b',pantsD:'#2a3550',shoe:'#1c1a1a',glass:'#1a1a22',lens:'#bfe3ff',eye:'#1a1a22',mouth:'#7a2a2a',stick:'#8a5a2b',tip:'#e23b3b'};
const PAL={skin:'#e8b58b',skinD:'#c48f63',hair:'#191613',hairH:'#3d3530',shirt:'#93a996',shirtD:'#71877a',collar:'#a6bba9',tie:'#93a996',tieD:'#71877a',pen:'#93a996',belt:'#71877a',buckle:'#71877a',pants:'#3d3e44',pantsD:'#2b2c31',shoe:'#151515',sole:'#e9e9e9',glass:'#55565e',lens:'#dcedf4',eye:'#1a1a22',mouth:'#7a2a2a',teeth:'#ffffff',stick:'#8a5a2b',tip:'#e23b3b'};
function invertPal(p){const o={};for(const k in p){o[k]='#'+(parseInt(p[k].slice(1),16)^0xffffff).toString(16).padStart(6,'0')}return o}
const FLASH=Object.fromEntries(Object.keys(PAL).map(k=>[k,'#ffffff']));
const PAL_YZ={skin:'#f0c9a8',skinD:'#d29f80',hair:'#141013',hairH:'#4a4249',shirt:'#7ea4cf',shirtL:'#94b6db',shirtD:'#5a80ad',collar:'#9dbfe3',tie:'#7ea4cf',tieD:'#5a80ad',pen:'#7ea4cf',belt:'#5a80ad',buckle:'#5a80ad',pants:'#7a8fae',pantsD:'#64799a',pat:'#33476a',shoe:'#eeeef2',sole:'#b9bec6',glass:'#222',lens:'#ddd',eye:'#201a1e',brow:'#3a3036',mouth:'#c47c7e',teeth:'#fff',stick:'#b8323a',tip:'#f4f0e0',watch:'#dfe4ea',mic:'#121212',neck:'#e4e8ee'};
const ATK_YZ={1:{dur:.26,a0:.08,a1:.16,dmg:29,kb:55,up:20,range:30},2:{dur:.3,a0:.1,a1:.19,dmg:33,kb:70,up:50,range:30},3:{dur:.46,a0:.18,a1:.28,dmg:62,kb:220,up:200,range:36}};
const PAL_CG={skin:'#e2ad83',skinD:'#c08a62',hair:'#121012',hairH:'#33302f',shirt:'#2f3038',shirtL:'#3e3f49',shirtD:'#222329',pants:'#2e4878',pantsL:'#4a6896',pantsD:'#243a62',shoe:'#18181c',sole:'#eeeeee',eye:'#1a1418',mouth:'#7a2a2a',teeth:'#ffffff',watch:'#0e0e10',logo:'#e8e8e8'};
const PAL_SS={skin:'#eebf9a',skinD:'#cf9b75',hair:'#17121a',hairH:'#3b3442',card:'#1d1d23',cardL:'#34343d',dress:'#405a8c',dressL:'#5d78ad',dressD:'#2d4069',plaid:'#7d93c6',btn:'#5a5a66',sock:'#f3f3f3',shoe:'#ededed',shoeD:'#bcbcbc',sole:'#ffffff',glass:'#8b6d5c',eye:'#1a1418',mouth:'#a2484a',teeth:'#ffffff',watch:'#f6f6f6',watchF:'#1e1e1e'};
const ATK_SS={1:{dur:.265,a0:.085,a1:.155,dmg:29,kb:50,up:30,range:30},2:{dur:.29,a0:.1,a1:.18,dmg:32,kb:70,up:50,range:30},3:{dur:.48,a0:.2,a1:.29,dmg:62,kb:170,up:240,range:40}};
const ATK_CG={1:{dur:.27,a0:.09,a1:.165,dmg:30,kb:50,up:30,range:30},2:{dur:.3,a0:.1,a1:.19,dmg:32,kb:70,up:50,range:30},3:{dur:.5,a0:.22,a1:.3,dmg:64,kb:160,up:260,range:40}};
const PAL_GS={skin:'#e7b68e',skinD:'#c58e66',hair:'#141216',hairH:'#35303a',shirt:'#1d1d22',shirtD:'#111114',yel:'#e8e04a',shorts:'#18181c',shortsD:'#0f0f12',stripe:'#f2f2f2',sock:'#101012',shoe:'#2d8f9a',shoeL:'#7cc9cf',shoeD:'#1f6b74',sole:'#f0f0f0',glass:'#0d0d0d',lens:'#cfe2ea',eye:'#1a1418',mouth:'#9a4a4a',watch:'#f07a24',phone:'#1a1a1e'};
const ATK_GS={1:{dur:.24,a0:.08,a1:.14,dmg:23,kb:40,up:20,range:26},2:{dur:.26,a0:.09,a1:.16,dmg:26,kb:60,up:30,range:26},3:{dur:.42,a0:.16,a1:.26,dmg:50,kb:90,up:330,range:30}};
const PAL_MN={skin:'#f2cdb0',skinD:'#d6a888',hair:'#15121a',hairH:'#3a3442',dress:'#26222e',dressD:'#17141c',white:'#f6f6f8',whiteD:'#c8cad4',eye:'#1a1420',mask:'#f4f6f8',maskD:'#cfd5dc',shoe:'#141216',sock:'#f2f2f2',pink:'#ff9ac8',bow:'#e04a6a',mouth:'#8a3a4a',blush:'#f6a0a8'};
const ATK_MN={1:{dur:.2,a0:.06,a1:.12,dmg:27,kb:35,up:10,range:28},2:{dur:.22,a0:.07,a1:.14,dmg:30,kb:45,up:20,range:28},3:{dur:.3,a0:.1,a1:.19,dmg:42,kb:170,up:170,range:34}};
const PAL_JB={skin:'#e8b58e',skinD:'#c48f68',hair:'#121014',hairH:'#3a3440',shirt:'#c9b290',shirtD:'#a8916e',collar:'#b59d78',tie:'#c9b290',tieD:'#a8916e',pen:'#c9b290',belt:'#a8916e',buckle:'#a8916e',pants:'#a9c4dc',pantsD:'#8eaac6',shoe:'#c4c8cf',sole:'#f2f2f4',glass:'#1a1a22',lens:'#bfe3ff',eye:'#1a1418',mouth:'#9a4a4a',teeth:'#fff',stick:'#5a8fb3',tip:'#cfe8f7',mic:'#151515',bead:'#d9a040'};
const ATK={1:{dur:.26,a0:.08,a1:.15,dmg:28,kb:50,up:0,range:28},2:{dur:.3,a0:.1,a1:.19,dmg:32,kb:70,up:40,range:30},3:{dur:.42,a0:.15,a1:.26,dmg:55,kb:240,up:170,range:36}};
const ATK_JB={1:{dur:.3,a0:.1,a1:.18,dmg:30,kb:60,up:30,range:34},2:{dur:.32,a0:.11,a1:.2,dmg:34,kb:80,up:60,range:34},3:{dur:.5,a0:.2,a1:.3,dmg:62,kb:200,up:230,range:42}};
const PAL_XJ={skin:'#e9b996',skinD:'#c8916d',hair:'#2b2729',hairH:'#8a8688',shirt:'#b8bbc0',shirtL:'#d6d8dc',shirtD:'#8f9297',trim:'#1e2444',btn:'#e8e8ea',logo:'#2a2a33',pants:'#2c3e68',pantsL:'#47598a',pantsD:'#1f2c4c',shoe:'#16171b',sole:'#2c2c31',glass:'#26262b',lens:'#cfe2ea',eye:'#1a1418',mouth:'#9a4a4a',teeth:'#ffffff',watch:'#c9cdd3'};
const ATK_XJ={1:{dur:.26,a0:.085,a1:.155,dmg:25,kb:45,up:20,range:28},2:{dur:.28,a0:.095,a1:.175,dmg:28,kb:60,up:40,range:28},3:{dur:.47,a0:.19,a1:.285,dmg:56,kb:220,up:170,range:38}};
const CHARS=[
  {id:'maoniang',name:'貓娘',sub:'興附學生',hp:1000,pal:PAL_MN,ok:true,weapon:'paw',look:{},atk:ATK_MN,cd:[0,5,8,10,30],btn:['爪擊','萌萌喵','貼貼','喵軍'],
   info:'穿著女僕裝的男學生，移動速度比老師們快 12%。<br><b>普攻・貓爪連擊</b>：抓、抓、三爪重擊，第三下把人打飛。<br><b>技1 爪擊突進</b>：高速衝刺穿過敵人，路徑上每個人都受到 55 傷害並暈眩 0.5 秒；有打到人的話，冷卻直接減半。<br><b>技2 萌萌喵～♥</b>：比心發出愛心波，穿透前方所有敵人造成 40 傷害並「被萌到」1.3 秒：只能朝貓娘走過來，不能攻擊也不能放技能。<br><b>技3 貼貼</b>：黏在前方敵人身上 2 秒，期間不會被打下來（還是會受傷），對方不能移動（Boss 例外）並持續扣血，貓娘每下回 5 血；最後一腳踢飛造成 40 傷害。<br><b>大招 萌萌喵・喵星大軍</b>：施放瞬間無敵。14 隻貓從畫面兩側衝出來（每隻 22 傷害並讓對方變慢），最後一隻巨大貓掌從天而降，砸中造成 110 傷害並暈眩 1 秒。'},
  {id:'guoshi',name:'士士',sub:'地理科',hp:1000,pal:PAL,ok:true,weapon:'stick',look:{glasses:1,spiky:2,polo:1,pocket:1,untuck:1,smile:1,sole:1,short:1},atk:ATK,cd:[0,5,7,7,25],btn:['雞湯','位置','召喚','實察'],
   info:'<b>普攻・教鞭三連擊</b>：點、劈、刺，第三下會把人打飛。<br><b>技1 心靈雞湯</b>：吐出勵志字句，命中暈眩 1.3 秒，並讓對方「喝下心靈雞湯」，5 秒內每 0.5 秒持續扣血。<br><b>技2 地理位置</b>：丟出圖釘彈，爆炸時傳送到爆炸點。<br><b>技3 地理召喚</b>：隨機召喚盆地（兩座山圍住前方）、台地（抬高地形）或溪流（往前沖退敵人）。地形 3 秒，溪流 2 秒。<br><b>技4 地理實察</b>：展開大里杙領域 10 秒，召喚反色分身「土土」（傷害與本體相同，會用技1、技3），領域內技2 變成與分身換位。'},
  {id:'junbao',name:'Bao哥',sub:'數學科',hp:1000,pal:PAL_JB,ok:true,weapon:'tri',look:{tee:1,bowl:1,gentle:1,sole:1,short:1,untuck:1,plain:1,headset:1,bracelet:1},atk:ATK_JB,cd:[0,6,7,9,25],btn:['圓規','函數','根號','Bao力'],
   info:'<b>普攻・大三角板</b>：橫掃、下劈、高舉重砸，第三下把人挑飛。<br><b>技1 圓規畫圓</b>：丟出圓規，飛到前方後畫一整圈，圈上連續造成傷害。<br><b>技2 函數衝刺</b>：自動朝向最近的敵人，依相對位置沿函數圖形衝刺：同高度走正弦波、敵人在上方走拋物線、在下方走一次函數，路線上會顯示對應的函數式。<br><b>技3 根號牢籠</b>：巨大的 √ 從天而降砸在最近的敵人身上，造成傷害並定身 1.6 秒。<br><b>技4 Bao力份子</b>：比出手槍手勢指向敵人，敵人被 6 團刮鬍泡包圍並被持續狂射 3 秒，期間完全不能動。'},
  {id:'yingzhu',name:'珠珠姐',sub:'國文科',hp:1050,pal:PAL_YZ,ok:true,weapon:'book',look:{bun:1,vneck:1,wide:1,headset:1,sole:1,gentle:1,untuck:1,short:1,watch:1},atk:ATK_YZ,cd:[0,5,8,7,28],btn:['退秦','舞劍','死當','作文'],
   info:'<b>普攻・國文課本</b>：拿課本拍、劈、重砸，第三下把人拍飛。<br><b>技1 燭之武退秦師</b>：一句「退！」化成文字衝擊波往前推，穿透所有敵人並大幅擊退。<br><b>技2 鴻門宴・項莊舞劍</b>：召喚一把劍在身邊飛舞 2.4 秒，意在沛公，會自動閃到最近的敵人兩側連續斬擊。<br><b>技3 死當</b>：丟出紅色「死當」印章，命中後對方 2 秒內的技能傷害只剩 39%。<br><b>技4 收作文囉</b>：全場敵人都欠一篇作文。要打中珠珠姐一下才算交出，交的時候依拖了幾秒受到傷害，越晚交傷害呈指數暴增；拖到 12 秒會被強制記遲交。'},
  {id:'cangge',name:'蒼哥',sub:'公民科',hp:1000,pal:PAL_CG,ok:true,weapon:'gavel',look:{},atk:ATK_CG,cd:[0,6,8,8,35],btn:['三權','無形手','碎唸','審判'],
   info:'<b>普攻・法槌</b>：法槌敲、再敲、高舉重錘，第三下震飛對手。<br><b>技1 三權分立</b>：前方依序升起行政、立法、司法三根石柱，每根都把敵人往上頂。<br><b>技2 看不見的手</b>：經濟學那隻「看不見的手」從天而降，抓住最近的敵人往你這邊甩。<br><b>技3 碎唸爆音波</b>：<b>按住</b>持續朝前方發射碎唸（最多 3 秒），被打中會被釘住並持續扣血，放開就停。<br><b>技4 公民審判</b>：全場定格、強制開庭 5 秒。依被告累計對你造成的傷害判刑：傷害罪（沒收技能）、重傷罪與殺人未遂（監禁＋沒收）；若你血量低於 5% 且對方血量超過你 10 倍，判殺人罪死刑——10 秒內蒼哥只要攻擊命中對方一下（普攻或技能），即一擊必殺；單純身體碰到不算。'},
  {id:'guangshun',name:'廣順',sub:'體育科',hp:970,pal:PAL_GS,ok:true,weapon:'fist',look:{},atk:ATK_GS,cd:[0,6,8,7,30],btn:['暴扣','桌球','籃球','泳池'],
   info:'<b>普攻・體育拳</b>：刺拳、刺拳、上勾拳，第三下把人打上天。<br><b>技1 羽毛球暴扣</b>：跳起來扣殺。面向的方向有敵人才會自動瞄準，背對敵人就往前方地面一般扣殺。<br><b>技2 桌球連打</b>：<b>按住</b>才會連續對打（射程 220；範圍內沒人就會打空並進入冷卻，對手中途跑太遠也接不到），每一球路徑隨機，球打到人會彈回來、你再打回去，越打越快、越打越痛，最多 9 連打；放開後球回來就結束。連打期間有<b>霸體</b>，一般攻擊打不斷，吃到大招、強力暈眩或累積受傷 70 才會破。<br><b>技3 爆破籃球</b>：丟出籃球，彈跳三次或碰到敵人就爆炸。<br><b>技4 游泳池</b>：地板變成泳池 12 秒（平台還在），廣順移動與傷害 ×1.5，技3 變成游泳衝刺；在水裡出的每一招都會激起水花追加傷害，暴扣打進水裡會掀起小海嘯。掉進水裡的人都要游泳。'},
  {id:'shishi',name:'儀姐',sub:'公民科',hp:1100,pal:PAL_SS,ok:true,weapon:'scroll',look:{},atk:ATK_SS,cd:[0,5,8,9,28],btn:['通膨','供需','補貼','恐慌'],
   info:'<b>普攻・國富論</b>：用捲起來的《國富論》拍、掃、重敲，第三下把人打飛。<br><b>技1 通貨膨脹</b>：撒出一疊鈔票往前飛，命中造成 50 傷害，並讓對方「貨幣貶值」4 秒：期間受到的所有傷害 +15%。<br><b>技2 供需法則</b>：在前方畫出供給線與需求線，交會點形成「市場均衡」，0.4 秒後把周圍的敵人全部吸到均衡點，造成 48 傷害並暈眩 0.5 秒。<br><b>技3 政府補貼</b>（唯一的回血技）：自己回復 120 血，身邊 150 範圍內的隊友回復 90 血。<br><b>大招 經濟大恐慌</b>：股市崩盤！一條暴跌的紅色 K 線劃過全場，所有敵人受到 90 傷害並「破產」：大招能量歸零、三個技能全部重新冷卻，而且 3 秒內移動變慢。'},
  {id:'xiaojie',name:'小介',sub:'物理科',hp:1000,pal:PAL_XJ,ok:true,weapon:'fist',look:{},atk:ATK_XJ,cd:[0,7,8,9,30],btn:['重力','干涉','撿鞋','引力'],
   info:'<b>普攻・物理拳</b>：直拳、下勾拳，第三下「F = ma」推掌把人推飛。<br><b>技1 重力加速度</b>：在地面會先跳起來，到最高點再朝最近的敵人俯衝；已經在空中就直接俯衝。<b>起點越高傷害越高</b>（24～90），落地還有小範圍震波。<br><b>技2 干涉</b>：發射紅藍兩道光波交織成的干涉波，命中造成 24 傷害，並讓對方<b>左右移動顛倒 2 秒</b>。<br><b>技3 撿鞋運動</b>：把鞋子丟出去，落地後留在場上 8 秒。敵人撿到（或直接被砸中）會被<b>定身 3 秒並持續扣血</b>；小介自己或隊友撿到則<b>3 秒內持續回血</b>。<br><b>大招 萬有引力</b>：紫色重力場籠罩全場，所有敵人被壓在地上 5 秒動彈不得。期間小介的技能<b>100% 命中，而且同時命中每一個敵人</b>。'},
  {ok:false}];
const PASSIVES={
  guoshi:['田野調查','在地面上累積走動 350 距離後完成一次田野調查，下一次普攻命中傷害 +30% 並暈眩 0.4 秒。'],
  junbao:['刮鬍泡','每使用 3 次技能（普攻與大招不算），獲得 3 秒刮鬍泡護盾，受到的傷害降低 20%。'],
  yingzhu:['小朋友們開工','開場時全隊傷害與移動速度提升 5%（10 秒），對手傷害降低 5%（10 秒）。'],
  cangge:['夫妻同心','與儀姐同隊出場時，攻擊力提升 10%。'],
  guangshun:['逆轉勝','血量越低傷害越高，血量見底時最多提升 10%。'],
  shishi:['夫妻同心','與蒼哥同隊出場時，最大血量提升 10%。'],
  xiaojie:['牛頓第三定律','受到近戰攻擊時，把 5% 的傷害以反作用力還給攻擊者。'],
  maoniang:['九條命','每場對戰一次：受到致命傷害時不會倒下，回復 250 血並無敵 2 秒。']};
for(const c of CHARS)if(c.id&&PASSIVES[c.id])c.info+='<br><b>特性・'+PASSIVES[c.id][0]+'</b>：'+PASSIVES[c.id][1];
const QUOTES=['加油！','你一定可以','相信自己','失敗為成功之母','努力不會白費','明天會更好','天生我材必有用'];

// ================= 輸入 =================
const kb={},touch={},latch={};
const KEYMAP={KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyW:'jump',ArrowUp:'jump',Space:'jump',KeyJ:'atk',KeyK:'s1',KeyL:'s2',KeyU:'s3',KeyI:'s4'};
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='INPUT')return;const k=KEYMAP[e.code];if(k){if(!kb[k])latch[k]=1;kb[k]=1;e.preventDefault()}if((e.code==='Escape'||e.code==='KeyP')&&G&&state==='play')setPause(!G.paused)});
addEventListener('keyup',e=>{const k=KEYMAP[e.code];if(k)kb[k]=0;if(e.key==='Meta'||e.key==='OS')for(const q in kb)kb[q]=0});
const BTNS=[];
document.querySelectorAll('#ctrl [data-k]').forEach(b=>{const k=b.dataset.k;const ids=new Map();BTNS.push({b,k,ids});
  const down=e=>{e.preventDefault();ids.set(e.pointerId,{t:e.pointerType,x:e.clientX,y:e.clientY});try{b.setPointerCapture(e.pointerId)}catch(_){}if(!touch[k])latch[k]=1;touch[k]=1;b.classList.add('on')};
  const up=e=>{ids.delete(e.pointerId);if(!ids.size){touch[k]=0;b.classList.remove('on')}};
  b.addEventListener('pointermove',e=>{const P=ids.get(e.pointerId);if(P){P.x=e.clientX;P.y=e.clientY}});
  b.addEventListener('pointerdown',down);['pointerup','pointercancel','lostpointercapture'].forEach(t=>b.addEventListener(t,up))});
const pad=$('#pad'),padPtr=new Map();
const knob=pad.querySelector('.knob');
function padUpd(){const rc=pad.getBoundingClientRect(),mid=rc.left+rc.width/2,dz=rc.width*.08;let l=0,r=0,kx=null;
  for(const P of padPtr.values()){if(P.x<mid-dz)l=1;else if(P.x>mid+dz)r=1;kx=P.x}
  touch.left=l&&!r?1:0;touch.right=r&&!l?1:0;pad.children[0].classList.toggle('on',!!touch.left);pad.children[1].classList.toggle('on',!!touch.right);
  if(kx==null){knob.style.transform='translateX(-50%)';pad.classList.remove('act')}else{const off=Math.max(-rc.width/2+rc.height*.4,Math.min(rc.width/2-rc.height*.4,kx-mid));knob.style.transform='translateX(calc(-50% + '+off+'px))';pad.classList.add('act')}}
pad.addEventListener('pointerdown',e=>{e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(_){}padPtr.set(e.pointerId,{x:e.clientX,y:e.clientY,y0:e.clientY,t:e.pointerType,up:false});padUpd()});
pad.addEventListener('pointermove',e=>{const P=padPtr.get(e.pointerId);if(!P)return;P.x=e.clientX;P.y=e.clientY;padUpd()});
['pointerup','pointercancel','lostpointercapture'].forEach(t=>pad.addEventListener(t,e=>{padPtr.delete(e.pointerId);padUpd()}));
// ---- 防卡鍵：放開訊號遺失時自動修正 ----
function inputReset(){for(const k in kb)kb[k]=0;for(const k in touch)touch[k]=0;for(const k in latch)latch[k]=0;padPtr.clear();padUpd();
  for(const B of BTNS){B.ids.clear();B.b.classList.remove('on')}}
let liveT=null;// 螢幕上實際還在的手指
function touchSync(list){liveT=[];for(const t of list)liveT.push({x:t.clientX,y:t.clientY});
  const near=(x,y,r)=>liveT.some(t=>Math.abs(t.x-x)<r&&Math.abs(t.y-y)<r);let ch=false;
  for(const[id,P]of padPtr)if(P.t!=='mouse'&&!near(P.x,P.y,90)){padPtr.delete(id);ch=true}
  if(ch)padUpd();
  for(const B of BTNS){for(const[id,P]of B.ids)if(P.t!=='mouse'&&!near(P.x,P.y,90))B.ids.delete(id);
    if(!B.ids.size&&touch[B.k]){touch[B.k]=0;B.b.classList.remove('on')}}}
['touchstart','touchend','touchcancel'].forEach(t=>document.addEventListener(t,e=>touchSync(e.touches),{capture:true,passive:true}));
document.addEventListener('touchmove',e=>{if(padPtr.size||BTNS.some(B=>B.ids.size))touchSync(e.touches)},{capture:true,passive:true});
addEventListener('blur',inputReset);addEventListener('pagehide',inputReset);
document.addEventListener('visibilitychange',()=>{if(document.hidden)inputReset()});
addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#ctrl'))e.preventDefault()});
// 保險：觸控中但超過 1.5 秒完全沒有任何觸控事件，且最後回報螢幕上沒有手指 → 清掉
setInterval(()=>{if(liveT&&!liveT.length&&(padPtr.size||BTNS.some(B=>B.ids.size)))touchSync([])},500);
function playerIntent(){const it={mx:(kb.right||touch.right?1:0)-(kb.left||touch.left?1:0),jump:!!latch.jump,atk:!!latch.atk||(!!(kb.atk||touch.atk)),s:[0,!!latch.s1,!!latch.s2,!!latch.s3,!!latch.s4],h3:!!(kb.s3||touch.s3),h2:!!(kb.s2||touch.s2)};for(const k in latch)latch[k]=0;return it}

// ================= 遊戲狀態 =================
let G=null,state='menu',selChar=0,dummyAtk=false;
try{dummyAtk=localStorage.getItem('xfb_datk')==='1'}catch(_){}
const PLATS=[{x:170,y:178,w:110},{x:480,y:150,w:140},{x:820,y:178,w:110}];
const STATIC=[{x:-100,y:GROUND_Y,w:WORLD_W+200,h:200},{x:-60,y:-600,w:60,h:1200},{x:WORLD_W,y:-600,w:60,h:1200}];

let FID=0;
function baseBody(o){return Object.assign({id:++FID,vx:0,vy:0,face:1,onGround:false,jumps:2,stun:0,kbT:0,hurt:0,cast:0,castType:0,cd:[0,0,0,0,0],en:0,ultLock:0,rootT:0,foamT:0,weakT:0,essay:null,silenceT:0,pinT:0,jailT:0,channel:null,dmgFrom:null,pp:null,swimD:null,smash:null,inWater:false,ppSwing:0,koT:0,punchT:0,atkCd:1,dash:null,atkT:0,atkDur:0,combo:0,comboWin:0,queued:false,hitSet:null,walkT:0,dmgMul:1,isClone:false,alive:true},o)}
function makeTeacher(ci,x,team){const c=CHARS[ci];return baseBody({kind:'teacher',char:c,name:c.name,x,y:GROUND_Y-34,w:14,h:34,hp:c.hp,maxHp:c.hp,team,pal:c.pal})}
function makeDummy(x){return baseBody({kind:'dummy',name:'人機',x,y:GROUND_Y-40,w:18,h:40,hp:3000,maxHp:3000,team:2,homeX:x,sinceHit:9,koT:0,face:-1})}
function newGame(){G={t:0,fighters:[],projs:[],terrains:[],parts:[],floats:[],fx:[],foams:[],swords:[],pillars:[],hands:[],court:null,exec:null,pool:null,waves:[],domain:null,freeze:0,shake:0,camX:0,combo:0,comboT:0,maxCombo:0,total:0,paused:false,banner:null};
  G.booths=[];G.mkts=[];G.crash=null;const p=makeTeacher(selChar,220,1);G.player=p;const d=makeDummy(560);G.dummy=d;G.fighters.push(p,d);G.camX=0;initPassives()}

const ov=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
function solids(){const s=STATIC.slice();for(const t of G.terrains)if(t.solid&&t.h>1)s.push(t);return s}
function surfaceBelow(x,y){let best=GROUND_Y;for(const p of PLATS)if(x>=p.x&&x<=p.x+p.w&&p.y>=y-2&&p.y<best)best=p.y;for(const t of G.terrains)if(t.solid&&x>=t.x&&x<=t.x+t.w&&t.y>=y-2&&t.y<best)best=t.y;return best}
function fixOverlap(e){for(let i=0;i<4;i++)for(const s of solids())if(ov(e,s)){if(s.h>500){e.x=e.x<0?0:WORLD_W-e.w}else e.y=s.y-e.h}e.x=Math.max(0,Math.min(WORLD_W-e.w,e.x))}
function enemiesOf(e){return G.fighters.filter(f=>f.alive&&f.team!==e.team)}
function alliesOf(e,self){return G.fighters.filter(f=>f.alive&&f.kind==='teacher'&&!f.isClone&&f.team===e.team&&(self||f!==e))}
function heal(t,amt){if(!t||!t.alive||t.koT>0||t.out)return 0;const v=Math.max(0,Math.min(Math.round(amt),t.maxHp-t.hp));t.hp+=v;if(v>=1){floatT(cx(t)+(Math.random()-.5)*6,t.y-14,'+'+v,'#5dff8a',9,.9,-30);for(let i=0;i<4;i++)part(cx(t)+(Math.random()-.5)*12,t.y+10+Math.random()*16,0,-30-Math.random()*20,'#7dff9a',.6,1,0)}return v}
function initPassives(){const T=G.fighters.filter(f=>f.kind==='teacher'&&!f.isClone);
  for(const e of T){const al=T.filter(f=>f!==e&&f.team===e.team),id=e.char.id;
    if(id==='cangge'&&al.some(f=>f.char.id==='shishi')){e.coupleAtk=1;floatT(cx(e),e.y-26,'夫妻同心！攻擊 +10%','#ff9ad0',9,2,-12)}
    if(id==='shishi'&&al.some(f=>f.char.id==='cangge')){e.maxHp=Math.round(e.maxHp*1.1);e.hp=e.maxHp;floatT(cx(e),e.y-26,'夫妻同心！血量 +10%','#ff9ad0',9,2,-12)}}
  for(const e of T)if(e.char.id==='yingzhu'){for(const f of G.fighters){if(f.isClone)continue;if(f.team===e.team&&f.kind==='teacher')f.yzBuffT=10;else if(f.team!==e.team)f.yzDebuffT=10}
    floatT(cx(e),e.y-34,'小朋友們開工！','#ffd23f',10,2,-12)}}
function cx(e){return e.x+e.w/2}

// ================= 特效 =================
function part(x,y,vx,vy,col,life,size=1,grav=300){G.parts.push({x,y,vx,vy,col,life,max:life,size,grav})}
function burst(x,y,n,cols,sp=120,life=.5,size=1){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=sp*(0.3+Math.random()*0.7);part(x,y,Math.cos(a)*s,Math.sin(a)*s-40,cols[i%cols.length],life*(0.6+Math.random()*0.6),size)}}
function floatT(x,y,text,col='#fff',size=9,life=.8,vy=-40){G.floats.push({x,y,text,col,size,life,max:life,vy})}

function damage(src,tgt,dmg,o={}){
  if(!tgt.alive||tgt.koT>0||tgt.invT>0)return;
  if(tgt.boss&&G.story){o=Object.assign({},o);if(o.kb)o.kb*=.35;if(o.up)o.up*=.4;if(o.stun)o.stun*=.4;if(o.kbT)o.kbT*=.5}
  // 廣順桌球霸體：一般攻擊打不斷（不被擊退、短暫暈眩無效、受傷 -20%），大招或累積受傷 140 才會破
  if(tgt.pp&&!tgt.boss&&!o.raw){const Q=tgt.pp;if(!Q.brk&&(o.big||(o.stun||0)>=.6||(Q.tk||0)>=70)){Q.brk=1;floatT(cx(tgt),tgt.y-24,'霸體破！','#ff6a6a',10,.9,-25)}
    if(!Q.brk){o=Object.assign({},o);delete o.kb;delete o.up;delete o.kbT;if((o.stun||0)<.6)delete o.stun;Q.tk=(Q.tk||0)+dmg;
      if(G.t-(Q.armT||-9)>.6){Q.armT=G.t;floatT(cx(tgt),tgt.y-24,'霸體','#ffd23f',9,.6,-25)}}}
  if(G.exec&&!o.raw&&!o.splash&&tgt===G.exec.target&&(src===G.exec.caster||src.owner===G.exec.caster)){const X=G.exec;G.exec=null;
    floatT(cx(tgt),tgt.y-28,'死刑執行！','#ff2020',14,1.5,-15);sfx('doom');G.shake=8;damage(X.caster,tgt,999999,{raw:1,exec:1,big:true,col:'#ff2020',stop:.2});return}
  if(src.essay&&src.essay.owner===tgt){const es=src.essay;src.essay=null;const ed=essayDmg(es.t);floatT(cx(src),src.y-28,'交作文！拖了 '+es.t.toFixed(1)+' 秒','#ffd23f',10,1.4,-22);sfx('paper');damage(tgt,src,ed,{raw:1,big:true,col:'#ff5a5a',stop:.08,kb:120,up:120})}
  if(src.weakT>0&&!o.melee&&!o.raw)dmg*=0.39;
  if(G.pool&&!G.pool.closing&&G.pool.owner===src&&!o.raw)dmg*=1.5;
  if(!o.raw){const A=src.isClone&&src.owner?src.owner:src;let m=1;if(tgt.devalT>0)m*=1.15;
    if(A.coupleAtk)m*=1.1;if(A.char&&A.char.id==='guangshun')m*=1+.1*Math.max(0,1-A.hp/A.maxHp);if(A.yzBuffT>0)m*=1.05;if(A.yzDebuffT>0)m*=.95;
    if(o.melee&&A.fieldReady){m*=1.3;A.fieldReady=0;o.stun=Math.max(o.stun||0,.4);floatT(cx(tgt),tgt.y-30,'田野調查！','#8ff0c8',10,1,-20)}
    if(tgt.shaveT>0)m*=.8;if(tgt.boss&&tgt.boss.weakT>0&&G.story){m*=2;o.col='#ffd23f';o.big=true}dmg*=m;
    if(tgt.shieldHp>0){const ab=Math.min(tgt.shieldHp,dmg*(src.dmgMul||1));tgt.shieldHp-=ab;dmg-=ab/(src.dmgMul||1);sfx('foamHit');
      if(tgt.shieldHp<=0){tgt.shieldHp=0;tgt.shieldT=0;floatT(cx(tgt),tgt.y-22,'護盾破裂','#9fe8ff',9,.9,-20)}
      if(dmg<=0.5){tgt.hurt=.06;floatT(cx(tgt),tgt.y-14,'抵擋','#9fe8ff',8,.6,-30);return}}}
  dmg=Math.round(dmg*(src.dmgMul||1));if(!tgt.dmgFrom)tgt.dmgFrom=new Map();tgt.dmgFrom.set(src,(tgt.dmgFrom.get(src)||0)+Math.min(dmg,Math.max(0,tgt.hp)));tgt.hp-=dmg;{const at=src&&(src.owner||src);if(at&&at!==tgt&&at.netUid)at.dd=(at.dd||0)+dmg}if(tgt.hp<=0)nineLives(tgt);tgt.hurt=.16;tgt.sinceHit=0;
  const dir=o.dir||(cx(tgt)>=cx(src)?1:-1);
  if(o.kb){tgt.vx=dir*o.kb;tgt.vy=-(o.up||0);if(o.up)tgt.onGround=false;tgt.kbT=Math.max(tgt.kbT,o.kbT||.22)}
  if(o.nonum)sfx('foamHit');else sfx(o.big?'heavy':'hit');
  if(o.stun){sfx('stun');tgt.stun=Math.max(tgt.stun,o.stun);floatT(cx(tgt),tgt.y-12,'暈眩！','#ff8ad8',9,1)}
  if(o.sum)o.sum.v+=dmg;
  if(o.melee&&dmg>0&&tgt.char&&tgt.char.id==='xiaojie'&&src&&src!==tgt&&src.kind==='teacher'&&src.alive&&!(src.koT>0)){const r=Math.max(1,Math.round(dmg*.05));damage(tgt,src,r,{raw:1,col:'#c49bff'})}
  {const atk=src.isClone&&src.owner?src.owner:src;const ultOn=(G.pool&&G.pool.owner===atk&&!G.pool.closing)||(G.domain&&G.domain.owner===atk)||(atk.xjGrav>0);
   if(dmg>0&&atk!==tgt&&!o.exec){if(!ultOn&&!o.ult)enGain(atk,dmg*.3);enGain(tgt,dmg*.12)}}
  if(!o.nonum)floatT(cx(tgt)+(Math.random()*10-5),tgt.y-2,String(dmg),o.col||(tgt===G.player?'#ff7a7a':src.isClone?'#9ff0ff':'#ffffff'),o.big?12:10,.7);
  if(!o.nonum)burst(cx(tgt),tgt.y+tgt.h/2,o.big?10:5,['#fff','#ffd23f','#ff8a3d'],o.big?160:100,.35);
  G.shake=Math.max(G.shake,o.big?4:2);if(o.stop)G.freeze=Math.max(G.freeze,o.stop);
  if(src.inWater&&src.char&&src.char.id==='guangshun'&&!o.splash&&!o.raw&&!o.nonum&&dmg>=10&&G.t-(tgt.splashT||-9)>.8){tgt.splashT=G.t;waterSplash(cx(tgt),tgt.y+tgt.h,0);const sd=Math.max(2,Math.round(dmg*.08));setTimeout(()=>{if(G&&tgt.alive&&tgt.koT<=0)damage(src,tgt,sd,{splash:1,col:'#7fd3f7'})},0)}
  if(src.team===1){G.total+=dmg;G.combo=G.comboT>0?G.combo+1:1;G.comboT=1.3;G.maxCombo=Math.max(G.maxCombo,G.combo)}
  if(tgt.hp<=0&&tgt.boss&&G.story){tgt.hp=0;storyBossDown(tgt)}
  else if(tgt.hp<=0&&tgt.storyClone){tgt.alive=false;burst(cx(tgt),tgt.y+17,16,['#ff9a5a','#fff'],110,.45);sfx('summon');G.fighters=G.fighters.filter(f=>f!==tgt)}
  else if(tgt.hp<=0){tgt.hp=0;if(tgt.kind==='dummy'){tgt.koT=1.4;sfx('ko');floatT(cx(tgt),tgt.y-24,'K.O.!','#ff4a4a',16,1.2,-20)}else if(!tgt.isClone){tgt.koT=1.8;tgt.essay=null;{const at=src&&(src.owner||src);if(at&&at!==tgt&&at.netUid)at.kos=(at.kos||0)+1}if(tgt.stocks!=null){tgt.stocks--;if(tgt.stocks<=0)tgt.out=true}sfx('ko');floatT(cx(tgt),tgt.y-24,'倒地！','#ff4a4a',14,1.2,-20)}}
}

// ================= 攻擊與技能 =================
function startAttack(e){
  if(e.atkT>0){if(e.combo<3)e.queued=true;return}
  e.combo=(e.comboWin>0&&e.combo<3)?e.combo+1:1;const a=e.char.atk[e.combo];
  if(e.inWater)waterSplash(cx(e)+e.face*10,e.y+e.h,0);
  e.atkT=e.atkDur=a.dur;e.hitSet=new Set();sfx(e.combo===3?'swingBig':'swing');e.comboWin=0;e.queued=false;
  if(e.combo===3&&e.onGround)e.vx=e.face*170;
}
function attackHitbox(e){const a=e.char.atk[e.combo];const s=e.scale||1,rg=a.range*s;return{x:e.face>0?e.x+e.w-2:e.x-rg+2,y:e.y+6*s,w:rg,h:24*s}}

const EN_MAX=100;
function enGain(e,v){if(!e||e.isClone||e.kind!=='teacher'||!(v>0))return;if((e.ultLock||0)>0)return;const b=e.en||0;e.en=Math.min(EN_MAX,b+v);
  if(b<EN_MAX&&e.en>=EN_MAX){floatT(cx(e),e.y-26,'大招集滿！','#ff9ad0',11,1.2,-22);if(e===G.player)sfx('bell')}}
function useSkill(e,n){
  if(n===4&&e.kind==='teacher'&&(e.en||0)<EN_MAX){if((e===G.player||e.netUid)&&(!e.enMsg||G.t-e.enMsg>.9)){e.enMsg=G.t;floatT(cx(e),e.y-14,'能量不足 '+Math.floor(e.en||0)+'%','#ff9ad0',9,.8,-25)}return false}
  const ok=useSkill0(e,n);if(ok&&e.boss&&G.story)bossEcho(e,n);if(ok&&n===4&&e.ufxId)e.ufxT=1.8;if(ok&&n===4&&e.kind==='teacher'){e.en=0;e.cd[4]=0;e.ultLock=e.char.id==='junbao'?3.3:1.2}
  if(ok&&n>=1&&n<=3&&e.char&&e.char.id==='junbao'){e.skCnt=(e.skCnt||0)+1;if(e.skCnt%3===0){e.shaveT=3;floatT(cx(e),e.y-22,'刮鬍泡護盾！','#ffffff',10,1.2,-20);sfx('refill')}}
  return ok}
function useSkill0(e,n){
  if(e.cd[n]>0||e.cast>0||e.stun>0||e.kbT>0||e.dash||e.channel)return false;
  if(e.silenceT>0){if(!e.silMsg||G.t-e.silMsg>.8){e.silMsg=G.t;floatT(cx(e),e.y-14,'技能被沒收！','#ff8a8a',9)}return false}
  if(e.char.id==='cangge')return canggeSkill(e,n);
  if(e.char.id==='guangshun')return guangshunSkill(e,n);
  if(e.char.id==='junbao')return junbaoSkill(e,n);
  if(e.char.id==='yingzhu')return yingzhuSkill(e,n);
  if(e.char.id==='shishi')return shishiSkill(e,n);
  if(e.char.id==='maoniang')return mnSkill(e,n);
  if(e.char.id==='xiaojie')return xiaojieSkill(e,n);
  const d=G.domain;
  if(n===1){
    e.cast=.32;e.castType=1;e.cd[1]=e.char.cd[1];e.atkT=0;
    const text=QUOTES[Math.floor(Math.random()*QUOTES.length)];ctx.font='11px '+FONT;const w=Math.ceil(ctx.measureText(text).width)+8;
    G.projs.push({type:'text',text,w,h:15,x:e.face>0?e.x+e.w:e.x-w,y:e.y+1,vx:e.face*250,life:1.3,owner:e});
    burst(e.face>0?e.x+e.w+2:e.x-2,e.y+9,4,['#fff','#ffe08a'],60,.3);sfx('talk');
  }else if(n===2){
    if(d&&d.owner===e&&d.clone&&d.clone.alive&&!d.closing){
      const c=d.clone,ax=e.x,ay=e.y;burst(cx(e),e.y+17,12,['#7ad7ff','#fff'],90,.4);burst(cx(c),c.y+17,12,['#ff9a5a','#fff'],90,.4);
      e.x=c.x;e.y=c.y;c.x=ax;c.y=ay;e.vx=e.vy=c.vx=c.vy=0;fixOverlap(e);fixOverlap(c);e.cd[2]=1.5;floatT(cx(e),e.y-14,'換位！','#7ad7ff',10);sfx('swap');
    }else{
      e.cast=.22;e.castType=2;e.cd[2]=e.char.cd[2];
      sfx('throw');G.projs.push({type:'pin',x:cx(e)-3+e.face*8,y:e.y+6,w:6,h:6,vx:e.face*240,vy:-210,life:1.6,owner:e});
    }
  }else if(n===3){
    e.cast=.35;e.castType=3;e.cd[3]=e.char.cd[3];
    const k=['basin','plateau','stream'][Math.floor(Math.random()*3)];const dir=e.face,c=cx(e);
    const base=surfaceBelow(c,e.y+e.h-4);
    const name={basin:'盆地',plateau:'台地',stream:'溪流'}[k];
    floatT(c,e.y-18,'地理召喚：'+name+'！','#b6ff7a',10,1.1,-25);
    sfx(k==='stream'?'water':'rumble');
    if(k==='basin'){for(const off of[42,176]){const mx=c+dir*off-20;addTerrain({kind:'mount',x:mx,w:40,fullH:66,base,life:3,owner:e,solid:true})}}
    else if(k==='plateau'){const px=dir>0?c+22:c-22-110;addTerrain({kind:'plateau',x:px,w:110,fullH:46,base,life:3,owner:e,solid:true})}
    else{const sx=dir>0?c-6:c-274;addTerrain({kind:'stream',x:sx,w:280,fullH:14,base,life:2,owner:e,dir,solid:false,tick:0})}
  }else if(n===4){
    if(e.isClone||d)return false;
    e.cast=.6;e.castType=4;e.cd[4]=e.char.cd[4];
    const c=baseBody({kind:'teacher',char:e.char,name:'土土',x:e.x-e.face*26,y:e.y,w:14,h:34,hp:1,maxHp:1,team:e.team,pal:invertPal(e.pal),dmgMul:1,isClone:true,face:e.face,ai:{t:0,lastX:0,stuck:0}});
    fixOverlap(c);G.fighters.push(c);
    G.domain={owner:e,t:10,k:0,closing:false,clone:c,ox:cx(e),oy:e.y+17};
    burst(cx(c),c.y+17,24,['#ff9a5a','#ffd23f','#fff'],140,.6,2);
    G.banner={text:'地理實察・大里杙',t:1.8};sfx('cutIn');G.cut={id:'guoshi',t:ULT_CUT};G.shake=5;
  }
  return true;
}
function essayDmg(t){return Math.round(10*Math.pow(1.45,t))}
function nearestEnemy(e,maxD){let b=null,bd=maxD||9999;for(const t of enemiesOf(e)){const d=Math.hypot(cx(t)-cx(e),(t.y+t.h/2)-(e.y+e.h/2));if(d<bd){bd=d;b=t}}return b}
function junbaoSkill(e,n){
  const cd=e.char.cd;
  if(n===1){
    e.cast=.3;e.castType=1;e.cd[1]=cd[1];e.atkT=0;
    sfx('throw');
    G.projs.push({type:'compass',x:cx(e)+e.face*10-4,y:e.y+10,w:8,h:8,vx:e.face*300,t:0,life:1.15,owner:e,hitCd:new Map(),cxp:0,cyp:0,ang:0});
  }else if(n===2){
    const t=nearestEnemy(e,420);if(t)e.face=cx(t)>=cx(e)?1:-1;
    const dir=e.face,X=t?Math.abs(cx(t)-cx(e)):150,Y=t?((e.y+e.h/2)-(t.y+t.h/2)):0,L=Math.max(70,X+28);
    let f,label;
    if(Math.abs(Y)<24){const A=14,k=2*Math.PI/(L/1.5);f=x=>A*Math.sin(k*x);label='y = '+(A/10).toFixed(1)+' sin('+(k*10).toFixed(2)+'x)'}
    else if(Y>0){const K=Y+30,h=L/(1+Math.sqrt(30/K)),a=K/(h*h);f=x=>-a*(x-h)*(x-h)+K;label='y = -'+(a*10).toFixed(2)+'(x - '+(h/10).toFixed(1)+')² + '+(K/10).toFixed(1)}
    else{const m=Y/L;f=x=>m*x;label='y = '+m.toFixed(2)+'x'}
    const dur=.28+L/950;
    e.dash={t:0,dur,sx:e.x,sy:e.y,dir,L,f,hit:new Set()};e.cast=dur;e.castType=2;e.cd[2]=cd[2];e.vx=e.vy=0;e.atkT=0;
    const pts=[];for(let i=0;i<=48;i++){const x=L*i/48;pts.push([cx(e)+dir*x,e.y+e.h/2-f(x)])}
    sfx('dash');sfx('chime');
    G.fx.push({type:'graph',pts,label,ox:cx(e),oy:e.y+e.h/2,dir,life:1.5,max:1.5});
  }else if(n===3){
    const t=nearestEnemy(e,280);if(t)e.face=cx(t)>=cx(e)?1:-1;
    e.cast=.35;e.castType=3;e.cd[3]=cd[3];
    const tx=t?cx(t):cx(e)+e.face*110,gy=t?t.y+t.h:surfaceBelow(tx,e.y);
    G.projs.push({type:'root',x:tx-16,y:gy-150,w:32,h:26,vy:0,gy,life:2,owner:e});
    floatT(tx,gy-60,'√','#7ad7ff',16,.6,-10);sfx('rootFall');
  }else if(n===4){
    const t=nearestEnemy(e,380);if(!t){floatT(cx(e),e.y-14,'沒有目標','#bbb',9);return false}
    e.face=cx(t)>=cx(e)?1:-1;e.cast=.9;e.castType=4;e.cd[4]=cd[4];e.atkT=0;
    G.banner={text:'Bao力份子！',t:1.4};floatT(cx(e)+e.face*20,e.y+2,'BANG!','#ffd23f',12,.8);
    const N=20,ax=cx(t),gy=t.y+t.h,A=92,B=98,clouds=[];
    for(let i=0;i<N;i++){const th=Math.PI*(1-i/(N-1)),c=Math.cos(th),sn=Math.sin(th);
      clouds.push({x:Math.max(4,Math.min(WORLD_W-4,ax+A*Math.sign(c)*Math.pow(Math.abs(c),.55)+(Math.random()*6-3))),y:gy-5-B*Math.pow(sn,.55)+(Math.random()*6-3),
        r:2+Math.floor(Math.random()*2),cd:.25+Math.random()*.5,pop:Math.min(i,N-1-i)*.03+Math.random()*.04,ph:Math.random()*6,kick:0})}
    G.foams.push({owner:e,target:t,t:3,el:0,clouds,sum:{v:0}});sfx('cutIn');G.cut={id:'junbao',t:1.15,dur:1.15};t.stun=Math.max(t.stun,3);t.foamT=3;t.vx=0;G.shake=4;
  }
  return true;
}
function yingzhuSkill(e,n){
  const cd=e.char.cd;
  if(n===1){e.cast=.3;e.castType=1;e.cd[1]=cd[1];e.atkT=0;sfx('wave');sfx('yz_tui');
    G.projs.push({type:'wave',x:e.face>0?e.x+e.w:e.x-18,y:e.y+2,w:18,h:30,vx:e.face*230,life:.9,owner:e,hit:new Set()});
    floatT(cx(e),e.y-14,'燭之武退秦師','#ffe08a',9,.9,-25);
  }else if(n===2){e.cast=.35;e.castType=3;e.cd[2]=cd[2];sfx('slash');
    G.swords.push({owner:e,t:2.4,tick:.25,x:cx(e),y:e.y,ang:0,side:1,slashT:0,dir:1});
    floatT(cx(e),e.y-16,'項莊舞劍，意在沛公','#e8e8ff',9,1.2,-22);
  }else if(n===3){e.cast=.28;e.castType=1;e.cd[3]=cd[3];sfx('throw');
    G.projs.push({type:'stamp',x:e.face>0?e.x+e.w:e.x-16,y:e.y+8,w:16,h:16,vx:e.face*270,life:1,owner:e,rot:0});
  }else if(n===4){const ts=enemiesOf(e);if(!ts.length)return false;
    e.cast=.8;e.castType=4;e.cd[4]=cd[4];e.atkT=0;G.banner={text:'收作文囉！',t:1.5};sfx('cutIn');sfx('yz_ult');G.cut={id:'yingzhu',t:ULT_CUT};G.shake=3;
    for(const t of ts){if(!t.essay){t.essay={t:0,owner:e}}floatT(cx(t),t.y-20,'作文：未交','#ffd23f',10,1.2,-20)}
  }
  return true;
}
const NAGS=['上課不要講話','手機收起來','作業呢？','坐好！','安靜！','你們這班喔…','我剛說到哪？','下課再說','看黑板！','這會考喔','再講一次','誰在笑？'];
function verdictFor(c,t){const d=Math.round((c.dmgFrom&&c.dmgFrom.get(t))||0);
  if(c.hp<c.maxHp*.05&&t.hp>c.hp*10)return{d,crime:'殺人罪',law:'刑法第271條第1項',pun:'死刑',death:1};
  if(d>=400)return{d,crime:'殺人未遂',law:'刑法第271條第2項',pun:'監禁 5 秒＋沒收技能 8 秒',jail:5,sil:8};
  if(d>=150)return{d,crime:'重傷罪',law:'刑法第278條',pun:'監禁 3 秒＋沒收技能 5 秒',jail:3,sil:5};
  if(d>=1)return{d,crime:'傷害罪',law:'刑法第277條',pun:'沒收技能 4 秒',sil:4};
  return{d,crime:'罪證不足',law:'無罪',pun:'當庭釋放',none:1}}
function canggeSkill(e,n){
  const cd=e.char.cd;
  if(n===1){e.cast=.35;e.castType=1;e.cd[1]=cd[1];e.atkT=0;floatT(cx(e),e.y-14,'三權分立','#e8e2d0',9,.9,-25);
    ['行政','立法','司法'].forEach((lb,i)=>{const x=cx(e)+e.face*(38+i*40);G.pillars.push({x,base:surfaceBelow(x,e.y+e.h-4),delay:i*.18,t:0,lb,owner:e,hit:new Set(),snd:0})});
  }else if(n===2){const tg=nearestEnemy(e,260);if(!tg){floatT(cx(e),e.y-14,'沒有目標','#bbb',9);return false}
    e.cast=.4;e.castType=1;e.cd[2]=cd[2];e.face=cx(tg)>=cx(e)?1:-1;sfx('hand');
    G.hands.push({owner:e,target:tg,t:0,done:0});floatT(cx(tg),tg.y-40,'看不見的手','#ffe9a8',9,1,-15);
  }else if(n===3){e.channel={t:0,tick:0,spawn:0};e.atkT=0;floatT(cx(e),e.y-14,'碎唸爆音波','#ffb0b0',9,.8,-25);
  }else if(n===4){if(G.court)return false;const ts=enemiesOf(e);if(!ts.length)return false;
    let tg=null,best=-1;for(const t of ts){const d=(e.dmgFrom&&e.dmgFrom.get(t))||0;if(d>best){best=d;tg=t}}
    e.cd[4]=cd[4];e.atkT=0;const v=verdictFor(e,tg);
    G.court={t:0,intro:ULT_CUT,caster:e,target:tg,v,last:0};sfx('cutIn');
  }
  return true;
}
function shishiSkill(e,n){const cd=e.char.cd;
  if(n===1){e.cast=.3;e.castType=1;e.cd[1]=cd[1];e.atkT=0;sfx('throw');floatT(cx(e),e.y-14,'通貨膨脹','#9be37a',9,.9,-25);
    G.projs.push({type:'cash',x:e.face>0?e.x+e.w:e.x-14,y:e.y+9,w:14,h:8,vx:e.face*290,life:1.1,owner:e})}
  else if(n===2){e.cast=.4;e.castType=1;e.cd[2]=cd[2];e.atkT=0;sfx('hand');floatT(cx(e),e.y-14,'供需法則','#ffd23f',9,.9,-25);
    const x=cx(e)+e.face*95;(G.mkts||(G.mkts=[])).push({x,y:surfaceBelow(x,e.y+e.h-4),t:0,owner:e,done:0})}
  else if(n===3){e.cast=.35;e.castType=6;e.cd[3]=cd[3];e.atkT=0;floatT(cx(e),e.y-14,'政府補貼','#7dff9a',9,.9,-25);sfx('refill');
    heal(e,120);for(const a of alliesOf(e))if(Math.hypot(cx(a)-cx(e),a.y-e.y)<150)heal(a,90);
    G.fx.push({type:'ring',x:cx(e),y:e.y+e.h/2,max:150,col:'#7dff9a',life:.5,maxL:.5});
    for(let i=0;i<14;i++)part(cx(e)+(Math.random()-.5)*30,e.y+e.h,(Math.random()-.5)*60,-60-Math.random()*80,Math.random()<.5?'#ffd23f':'#7dff9a',.7,2,120)}
  else if(n===4){e.cast=.6;e.castType=6;e.atkT=0;G.banner={text:'經濟大恐慌',t:1.6};sfx('doom');G.shake=4;G.crash={t:0,owner:e,done:0}}
  return true}
function applyVerdict(C){const{caster:c,target:t,v}=C;for(const k in latch)latch[k]=0;
  if(c.dmgFrom)c.dmgFrom.set(t,0);
  if(v.none){c.cd[4]=10;floatT(cx(t),t.y-20,'無罪釋放','#cccccc',11,1.2,-20);return}
  if(v.sil){t.silenceT=Math.max(t.silenceT,v.sil)}
  if(v.jail){const jl=G.story?v.jail*.5:v.jail;t.jailT=Math.max(t.jailT,jl);t.stun=Math.max(t.stun,jl);t.vx=0}
  if(v.death){G.exec={caster:c,target:t,t:10};floatT(cx(t),t.y-24,'死刑・蒼哥打中即執行','#ff2020',11,1.8,-15)}
  floatT(cx(t),t.y-30,v.crime,'#ffd23f',11,1.4,-20);
}
function waterSplash(x,y,big){const n=big?16:8;for(let i=0;i<n;i++)part(x+(Math.random()-.5)*10,y-2,(Math.random()-.5)*(big?160:100),-80-Math.random()*(big?220:140),Math.random()<.5?'#bfe8ff':'#ffffff',.5,Math.random()<.4?2:1,500);if(big)sfx('splash')}
function guangshunSkill(e,n){
  const cd=e.char.cd,pool=G.pool&&!G.pool.closing;
  if(n===1){const tg=frontEnemy(e,440);
    e.cast=.55;e.castType=1;e.cd[1]=cd[1];e.atkT=0;e.vy=-380;e.onGround=false;e.smash={t:0,tg};sfx('jump');
    burst(cx(e),e.y+e.h,6,['#ffffff','#dddddd'],70,.3);
  }else if(n===2){const tg=frontEnemy(e,PP_RANGE);if(!tg){e.cd[2]=cd[2];e.cast=.25;e.castType=6;e.atkT=0;sfx('pong');const sx=cx(e)+e.face*14,sy=e.y+11;ppFx(sx,sy,'乒',0);G.projs.push({type:'ppmiss',x:sx,y:sy,sx,sy,k:0,dir:e.face,life:2});floatT(cx(e),e.y-16,'打空了！','#bbbbbb',9,.8,-25);return true}
    e.atkT=0;e.pp={t:0,target:tg,hits:0,ball:null};
  }else if(n===3){
    if(pool){e.cd[3]=3.5;e.cast=.45;e.castType=5;e.swimD={t:0,hit:new Set()};sfx('splash');floatT(cx(e),e.y-16,'游泳衝刺','#7fd3f7',9,.8,-25)}
    else{e.cast=.3;e.castType=3;e.cd[3]=cd[3];sfx('throw');G.projs.push({type:'bball',x:cx(e)+e.face*6-4,y:e.y+2,w:8,h:8,vx:e.face*210,vy:-260,life:3,owner:e,bounces:0,rot:0})}
  }else if(n===4){if(G.pool)return false;
    e.cast=.6;e.castType=4;e.cd[4]=cd[4];e.atkT=0;
    G.pool={owner:e,t:12,k:0,closing:false,ox:cx(e),oy:e.y+17};G.banner={text:'游泳池！',t:1.6};sfx('whistle');G.shake=4;
  }
  return true;
}
// ================= 小介（物理科） =================
const XJ_T=new Set(['xjwave','xjshoe']);
const xjGravOn=e=>(e&&(e.xjGrav||0)>0);
function xiaojieSkill(e,n){
  const cd=e.char.cd,gv=xjGravOn(e);
  if(n===1){// 重力加速度
    e.cd[1]=cd[1];e.atkT=0;
    if(e.onGround){e.vy=-430;e.onGround=false;e.gdive={ph:0,t:0,hit:[]};sfx('jump');burst(cx(e),e.y+e.h,8,['#ffffff','#c9b8ff'],80,.35);floatT(cx(e),e.y-14,'起跳！','#c9b8ff',9,.6,-30)}
    else{e.gdive={ph:0,t:9,hit:[]}}
    return true}
  if(n===2){// 干涉
    e.cast=.3;e.castType=2;e.cd[2]=cd[2];e.atkT=0;sfx('talk');
    const mk=tg=>({type:'xjwave',x:e.face>0?e.x+e.w:e.x-30,y:e.y+3,w:30,h:16,vx:e.face*300,life:tg?2.5:1.3,owner:e,ph:0,dir:e.face,home:tg||null,hit:new Set(),gv:tg?1:0});
    if(gv){for(const t of enemiesOf(e))G.projs.push(mk(t))}else G.projs.push(mk(null));
    burst(e.face>0?e.x+e.w+2:e.x-2,e.y+10,8,['#ff6a6a','#6ad7ff','#ffffff'],80,.3);floatT(cx(e),e.y-16,'干涉！','#9ad8ff',10,.7,-25);
    return true}
  if(n===3){// 撿鞋運動
    e.cast=.3;e.castType=3;e.cd[3]=cd[3];e.atkT=0;sfx('throw');
    if(gv){for(const t of enemiesOf(e))G.projs.push({type:'xjshoe',x:cx(t)-4,y:Math.min(t.y-70,40),w:9,h:6,vx:0,vy:260,life:9,owner:e,rot:0,land:0,age:0,home:t,gv:1})}
    else G.projs.push({type:'xjshoe',x:cx(e)+e.face*6-4,y:e.y+4,w:9,h:6,vx:e.face*230,vy:-250,life:9,owner:e,rot:0,land:0,age:0});
    return true}
  if(n===4){// 萬有引力
    e.cast=.8;e.castType=4;e.cd[4]=cd[4];e.atkT=0;const gd=e.boss?2.5:5;e.xjGrav=gd;
    for(const t of enemiesOf(e)){t.gravT=t.boss?2.5:gd;t.vy=650;t.onGround=false;t.pp=null;t.dash=null;t.channel=null;t.gdive=null;t.swimD=null}
    G.banner={text:'萬有引力！',t:1.8};sfx('doom');G.shake=12;
    G.parts.push({ring:1,x:cx(e),y:e.y+e.h/2,life:.5,max:.5});burst(cx(e),e.y+10,30,['#b57aff','#7a3cff','#e8d4ff','#ffffff'],220,.7,2);
    floatT(cx(e),e.y-30,'F = GMm / r²','#d6b8ff',13,1.8,-12);
    return true}
  return false}

function xjTick(e,dt){
  if(e.xjGrav>0)e.xjGrav=Math.max(0,e.xjGrav-dt);
  if(e.revT>0)e.revT=Math.max(0,e.revT-dt);
  if(e.gravT>0){e.gravT=Math.max(0,e.gravT-dt);e.stun=Math.max(e.stun,Math.min(e.gravT,.08));e.vx=0;e.atkT=0;e.queued=false;e.jumps=0;
    if(!e.onGround)e.vy=Math.max(e.vy,700);if(Math.random()<.35)part(cx(e)+(Math.random()-.5)*16,e.y-10-Math.random()*30,0,260,Math.random()<.5?'#b57aff':'#e8d4ff',.25,1,0)}
  if(e.xjDot){const D=e.xjDot;D.t-=dt;D.acc+=dt;if(D.acc>=.5&&e.alive&&e.koT<=0){D.acc-=.5;damage(D.src,e,9,{col:'#c8a070',ult:D.gv?1:0})}if(D.t<=0||!e.alive)e.xjDot=null}
  if(e.xjHeal){const Hh=e.xjHeal;Hh.t-=dt;Hh.acc+=dt;if(Hh.acc>=.5&&e.alive&&e.koT<=0){Hh.acc-=.5;const v=Math.min(12,e.maxHp-e.hp);if(v>0){e.hp+=v;floatT(cx(e),e.y-6,'+'+v,'#7dff9a',9,.6,-30)}
      if(Math.random()<.8)part(cx(e)+(Math.random()-.5)*12,e.y+e.h-4,0,-50,'#7dff9a',.5,1,0)}if(Hh.t<=0||!e.alive)e.xjHeal=null}
  const M=e.gdive;if(!M)return;
  if(e.kbT>0||e.stun>0||e.koT>0){e.gdive=null;return}
  M.t+=dt;
  if(M.ph===0){e.vx*=Math.max(0,1-dt*6);if(e.vy>=-30||M.t>.8){
      const h=Math.max(0,GROUND_Y-(e.y+e.h)),gv=xjGravOn(e),tg=nearestEnemy(e,gv?9999:520);
      M.h=h;M.dmg=Math.round(Math.min(90,24+h*.24));M.ph=1;M.t=0;M.gv=gv?1:0;
      let dx,dy;if(tg){dx=cx(tg)-cx(e);dy=(tg.y+tg.h/2)-(e.y+e.h/2);if(dy<20)dy=20}else{dx=e.face*120;dy=120}
      const d=Math.hypot(dx,dy)||1,sp=640;M.vx=dx/d*sp;M.vy=dy/d*sp;if(Math.abs(dx)>4)e.face=Math.sign(dx);
      sfx('smash');floatT(cx(e),e.y-16,'h = '+Math.round(h/10)+' m','#ffd23f',10,.8,-25);G.parts.push({ring:1,x:cx(e),y:e.y+e.h/2,life:.25,max:.25})}
    return}
  // 俯衝中：抵銷重力、直線加速撞下去
  e.vx=M.vx;e.vy=M.vy-GRAV*dt;M.vx*=1+dt*.8;M.vy*=1+dt*.8;
  if(Math.random()<.9)part(cx(e)-Math.sign(M.vx)*4,e.y+4,-M.vx*.15,-M.vy*.15,Math.random()<.5?'#ffd23f':'#ffffff',.25,1,0);
  const hb={x:e.x-5,y:e.y-2,w:e.w+10,h:e.h+6};
  for(const t of enemiesOf(e))if(!M.hit.includes(t.id)&&ov(hb,t)){M.hit.push(t.id);damage(e,t,M.dmg,{kb:130,up:170,dir:e.face,big:M.dmg>=60,stop:.07,col:'#ffd23f',ult:M.gv})}
  if(e.onGround||M.t>1.3){const lx=cx(e),ly=e.y+e.h;e.gdive=null;e.vx=0;
    G.shake=Math.max(G.shake,3+Math.min(7,M.h/30));sfx('boom');burst(lx,ly-2,16+Math.min(20,M.h/8|0),['#ffd23f','#ffffff','#b8a080'],160,.45,2);G.parts.push({ring:1,x:lx,y:ly-4,life:.3,max:.3});
    for(const t of enemiesOf(e)){if(M.hit.includes(t.id))continue;
      if(M.gv){damage(e,t,M.dmg,{kb:60,up:120,big:true,stop:.05,col:'#d6b8ff',ult:1});burst(cx(t),t.y+t.h,10,['#b57aff','#ffffff'],120,.4)}
      else if(Math.abs(cx(t)-lx)<48&&Math.abs(t.y+t.h-ly)<30)damage(e,t,Math.round(M.dmg*.45),{kb:150,up:130,dir:cx(t)>=lx?1:-1,col:'#ffd23f'})}}
}

function xjPickShoe(p,f,enemy){p.life=0;const o=p.owner;
  burst(p.x+4,p.y+3,10,enemy?['#5a3a22','#c8a070','#ffffff']:['#7dff9a','#ffffff'],90,.4);
  if(enemy){f.rootT=Math.max(f.rootT||0,f.boss?1.2:(o&&o.boss)?1.5:3);f.vx=0;f.xjDot={t:3,acc:0,src:o,gv:p.gv?1:0};damage(o,f,6,{col:'#c8a070',ult:p.gv?1:0});floatT(cx(f),f.y-24,'撿到臭鞋！定身','#e0b080',10,1.1,-20);sfx('stun')}
  else{f.xjHeal={t:3,acc:0};floatT(cx(f),f.y-24,'撿鞋運動！回血','#7dff9a',10,1.1,-20);sfx('refill')}}

function xjProj(p,dt){
  if(p.type==='xjwave'){p.ph+=dt;
    if(p.home&&p.home.alive!==false){const t=p.home,dx=cx(t)-(p.x+p.w/2),dy=(t.y+t.h/2)-(p.y+p.h/2),d=Math.hypot(dx,dy)||1;p.x+=dx/d*420*dt;p.y+=dy/d*420*dt;p.dir=dx>=0?1:-1}
    else p.x+=p.vx*dt;
    if(Math.random()<.4)G.parts.push({x:p.x+p.w/2,y:p.y+Math.random()*p.h,vx:-p.dir*30,vy:0,col:Math.random()<.5?'#ff8a8a':'#8ad8ff',life:.3,max:.3,size:1,grav:0});
    const list=p.home?[p.home]:enemiesOf(p.owner);
    for(const t of list)if(t.alive!==false&&!p.hit.has(t)&&ov(p,t)){p.hit.add(t);p.life=0;
      damage(p.owner,t,24,{kb:30,up:20,dir:p.dir,col:'#9ad8ff',stop:.03,ult:p.gv});t.revT=t.boss?1:2;
      floatT(cx(t),t.y-24,'左右顛倒！','#9ad8ff',10,1.2,-18);burst(cx(t),t.y+8,10,['#ff6a6a','#6ad7ff','#ffffff'],100,.4);break}
    if(p.x<-60||p.x>WORLD_W+60)p.life=0;return}
  if(p.type==='xjshoe'){
    if(!p.land){
      if(p.home&&p.home.alive!==false){p.x+=((cx(p.home)-4)-p.x)*Math.min(1,dt*10)}else p.x+=p.vx*dt;
      p.vy+=800*dt;p.y+=p.vy*dt;p.rot+=dt*14*(Math.sign(p.vx)||1);
      for(const t of enemiesOf(p.owner))if((t.kind==='teacher'||t.kind==='dummy')&&!t.isClone&&ov(p,t)){xjPickShoe(p,t,true);return}
      if(p.x<0){p.x=0;p.vx=-p.vx*.4}if(p.x>WORLD_W-p.w){p.x=WORLD_W-p.w;p.vx=-p.vx*.4}
      const sy=surfaceBelow(p.x+p.w/2,p.y);if(p.vy>0&&p.y+p.h>=sy){p.y=sy-p.h;p.land=1;p.vx=0;p.vy=0;p.rot=0;p.life=8;sfx('pong');burst(p.x+4,sy-1,5,['#b8a080','#ffffff'],50,.3)}
      return}
    p.age+=dt;
    for(const f of G.fighters){if(f.alive===false||(f.kind!=='teacher'&&f.kind!=='dummy')||f.isClone||f.koT>0)continue;
      if(!ov({x:p.x-3,y:p.y-4,w:p.w+6,h:p.h+6},f))continue;
      const enemy=f.team!==p.owner.team;if(!enemy&&f===p.owner&&p.age<.35)continue;xjPickShoe(p,f,enemy);return}
    return}}

function drawXJProj(g,p,x,y,t){
  if(p.type==='xjwave'){const w=p.w,h=p.h,mid=y+h/2;
    g.globalAlpha=.9;for(let i=0;i<w;i++){const k=i/w,ph=p.ph*18;
      const a=Math.sin(k*9+ph)*h*.32,b=Math.sin(k*9-ph+1.2)*h*.32,s=(a+b)/2,amp=Math.abs(Math.cos((k*9+ph-(-ph+1.2)*0)/2));
      g.fillStyle='#ff6a6a';g.fillRect(x+i,Math.round(mid+a),1,1);g.fillStyle='#6ad7ff';g.fillRect(x+i,Math.round(mid+b),1,1);
      if(Math.abs(a-b)<2){g.fillStyle='#ffffff';g.fillRect(x+i,Math.round(mid+s)-1,1,3)}
      if(i%6===(Math.floor(p.ph*30)%6)){g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x+i,y+1,1,h-2)}}
    g.globalAlpha=1;return}
  if(p.type==='xjshoe'){const blink=p.land&&p.life<2&&Math.floor(t*10)%2;if(blink)return;
    const bob=p.land?Math.round(Math.sin(t*5)):0;g.save();g.translate(x+4.5,y+3+bob);if(!p.land)g.rotate(p.rot);
    g.fillStyle='#15161a';g.fillRect(-4,-2,9,3);g.fillRect(-4,-3,4,1);g.fillStyle='#3a3b42';g.fillRect(-3,-2,2,1);g.fillStyle='#55565e';g.fillRect(-4,1,9,1);g.restore();
    if(p.land){g.fillStyle='rgba(255,255,255,.8)';if(Math.floor(t*3)%2)g.fillRect(x+4,y-6+bob,1,3)}}}

// 萬有引力：紫色特效
function drawXJFx(g,ox,t){
  const own=G.fighters.find(f=>f.alive!==false&&(f.xjGrav||0)>0);
  if(own){const k=Math.min(1,own.xjGrav/.4,(5-own.xjGrav)/.3+.2),pul=.5+.5*Math.sin(t*6);
    g.globalAlpha=(.3+.08*pul)*k;g.fillStyle='#4a0f99';g.fillRect(-20,-20,W+40,H+40);
    g.globalAlpha=.55*k;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#1e0444');gr.addColorStop(.55,'rgba(74,15,153,0)');g.fillStyle=gr;g.fillRect(-20,-20,W+40,H*.6+20);
    for(let i=0;i<14;i++){const sx=((i*41+Math.floor(t*30)*3)%(W+20))-10,sy=((t*200+i*53)%(H+40))-30;g.globalAlpha=.35*k;g.fillStyle=i%3?'#b57aff':'#e8d4ff';g.fillRect(sx,sy,1,10)}
    g.globalAlpha=.5*k;g.fillStyle='#2a0656';g.fillRect(-20,-20,W+40,6+20);g.fillRect(-20,H-4,W+40,24);g.globalAlpha=1}
  for(const e of G.fighters){if(e.alive===false||!(e.gravT>0))continue;const X=Math.round(cx(e)-ox),top=Math.round(e.y)-4,a=Math.min(1,e.gravT/.4);
    g.globalAlpha=.35*a;g.fillStyle='#8a4cf0';g.fillRect(X-9,0,18,top);g.globalAlpha=1;
    for(let i=0;i<6;i++){const sx=X-8+((i*7+Math.floor(t*40))%17),sy=((t*260+i*37)%Math.max(20,top))|0;g.globalAlpha=.8*a;g.fillStyle=i%2?'#e8d4ff':'#b57aff';g.fillRect(sx,sy,1,8);g.globalAlpha=1}
    for(let i=0;i<2;i++){const yy=top-6-((t*50+i*14)%28),ww=8+i*2;g.globalAlpha=.9*a;g.fillStyle='#d6b8ff';g.fillRect(X-1,yy,2,4);g.fillRect(X-3,yy+2,6,1);g.fillRect(X-2,yy+3,4,1);g.globalAlpha=1}
    const rr=10+((t*30)%10);g.globalAlpha=(1-(rr-10)/10)*a;g.strokeStyle='#b57aff';g.lineWidth=2;g.beginPath();g.ellipse(X,Math.round(e.y+e.h),rr+4,3,0,0,Math.PI*2);g.stroke();g.globalAlpha=1}
  for(const e of G.fighters)if(e.alive!==false&&e.revT>0&&!(e.gravT>0)){const X=Math.round(cx(e)-ox),Y=Math.round(e.y)-14;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';g.fillStyle='#000';g.fillText('⇄',X+1,Y+1);g.fillStyle=Math.floor(t*6)%2?'#ff8a8a':'#8ad8ff';g.fillText('⇄',X,Y)}
}

function drawXJ(g,e,ox,t){
  const fl=e.hurt>0.08,PP=e.pal,P=new Proxy({},{get:(_,k)=>fl?'#ffffff':(PP[k]||'#ff00ff')}),f=e.face;
  const X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h);
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx:X-dx-w,by+dy,w,h)};
  const moving=e.onGround&&Math.abs(e.vx)>15,air=!e.onGround,wf=moving?Math.floor(e.walkT*12)%4:0;
  const act=e.atkT>0||e.cast>0||!!e.gdive;
  const u=moving&&!act?(wf%2===0?1:0):(!moving&&!air&&!act&&Math.floor(t*2.2)%2)?1:0;
  let b1=0,b2=0,l1=0,l2=0;if(moving){b1=[-2,0,2,0][wf];b2=-b1;l1=wf===1?1:0;l2=wf===3?1:0}if(air){b1=-2;b2=2;l2=3}
  if(e.gravT>0){b1=-1;b2=1;l1=0;l2=0}
  const PD=new Proxy({},{get:(_,k)=>k==='shirt'?P.shirtD:k==='skin'?P.skinD:P[k]});
  const arm=(Q,dx,dy,len)=>{R(dx,dy,3,3,Q.shirt);R(dx,dy+3,3,1,Q.trim);R(dx+3,dy,len-3,3,Q.skin)};
  // 後腳（牛仔褲＋黑鞋）
  R(-4+b1,-12,4,10-l1,P.pantsD);R(-3+b1,-10,2,3,P.pants);R(-4+b1,-2-l1,5,2,P.shoe);R(-4+b1,-1-l1,5,1,P.sole);
  // 遠側手
  if(e.atkT>0){const p=1-e.atkT/e.atkDur;
    if(e.combo<3){if(p<.35){R(-2,-23+u,3,3,PD.shirt);R(-3,-21+u,3,3,PD.skin)}else{arm(PD,2,-22+u+(e.combo===2?2:0),9);R(11,-23+u+(e.combo===2?2:0),3,4,PD.skin)}}
    else{if(p<.4){R(-2,-24+u,3,3,PD.shirt);R(-4,-23+u,3,4,PD.skin)}else{arm(PD,2,-23+u,10);R(12,-24+u,3,5,PD.skin);if(p<.8){g.globalAlpha=.9;R(16,-22+u,9,1,'#ffd23f');R(23,-24+u,1,5,'#ffd23f');R(24,-23+u,1,3,'#ffd23f');g.globalAlpha=1}}}}
  else if(e.gdive||(e.cast>0&&e.castType===4)){R(1,-24+u,3,3,PD.shirt);R(1,-33+u,3,9,PD.skin);R(1,-35+u,3,2,PD.skin)}
  else if(e.cast>0&&e.castType===2){arm(PD,2,-22+u,9);R(11,-24+u,2,6,PD.skin)}
  else if(e.cast>0&&e.castType===3){R(-1,-24+u,3,3,PD.shirt);R(-2,-32+u,3,8,PD.skin)}
  else if(moving){const fw=[-2,0,2,0][wf],fh=fw>>1;R(2,-24+u,3,3,PD.shirt);R(2,-21+u,3,1,PD.trim);R(2+fh,-20+u,3,2,PD.skin);R(2+fw,-18+u,3,3,PD.skin);R(2+fw,-15+u,3,2,PD.skin)}
  else{R(2,-24+u,3,3,PD.shirt);R(2,-21+u,3,1,PD.trim);R(3,-20+u,2,3,PD.skin);R(2,-17+u,3,2,PD.skinD)}
  // 灰色 Polo 衫（深藍領邊）
  R(-5,-25+u,11,12,P.shirt);R(-5,-25+u,2,12,P.shirtD);R(5,-24+u,1,11,P.shirtD);R(-5,-13+u,11,1,P.shirtD);
  R(-3,-26+u,7,1,P.trim);R(-2,-25+u,1,2,P.trim);R(3,-25+u,1,2,P.trim);R(0,-25+u,2,1,P.skinD);R(1,-24+u,1,4,P.shirtD);R(1,-23+u,1,1,P.btn);
  R(2,-21+u,3,3,P.shirtD);R(2,-21+u,3,1,P.shirtL);R(-3,-21+u,1,1,P.logo);R(-2,-20+u,1,1,P.logo);
  for(const[a,b]of[[-2,-17],[3,-15]])R(a,b+u,1,1,P.shirtL);
  // 前腳
  R(0+b2,-12,4,10-l2,P.pants);R(1+b2,-11,2,4,P.pantsL);R(0+b2,-2-l2,6,2,P.shoe);R(0+b2,-1-l2,6,1,P.sole);
  const ln=moving&&!act?1:0,RH=(dx,dy,w,h,c)=>R(dx+ln,dy,w,h,c);
  // 頭（花白亂髮＋眼鏡）
  RH(-4,-34+u,9,8,P.skin);RH(-3,-26+u,7,1,P.skinD);RH(5,-30+u,1,2,P.skin);RH(4,-27+u,1,1,P.skinD);
  RH(-5,-36+u,10,2,P.hair);RH(-4,-37+u,8,1,P.hair);RH(-5,-34+u,2,4,P.hair);RH(-3,-38+u,2,1,P.hair);RH(0,-39+u,2,2,P.hair);RH(3,-38+u,2,1,P.hair);RH(5,-37+u,1,2,P.hair);
  RH(-2,-37+u,1,1,P.hairH);RH(1,-38+u,1,1,P.hairH);RH(3,-36+u,2,1,P.hairH);RH(-4,-35+u,1,1,P.hairH);RH(-5,-32+u,1,1,P.hairH);RH(1,-35+u,2,1,P.hair);RH(4,-35+u,2,1,P.hair);
  RH(-3,-31+u,2,3,P.skinD);
  // 眼鏡
  RH(-1,-32+u,3,3,P.glass);RH(3,-32+u,3,3,P.glass);RH(2,-31+u,1,1,P.glass);RH(0,-31+u,1,1,P.lens);RH(4,-31+u,1,1,P.lens);
  if(e.stun>0&&!(e.gravT>0)){RH(0,-31+u,1,1,P.eye);RH(4,-31+u,1,1,P.eye)}else{RH(1,-31+u,1,1,P.eye);RH(5,-31+u,1,1,P.eye)}
  if(e.cast>0&&e.castType===4){RH(1,-28+u,4,2,P.mouth);RH(1,-28+u,4,1,P.teeth)}
  else if(e.hurt>0||e.stun>0)RH(2,-27+u,2,1,P.mouth);
  else{RH(1,-28+u,1,1,P.mouth);RH(2,-27+u,3,1,P.mouth);RH(5,-28+u,1,1,P.mouth)}
  // 近側手（手錶）
  if(e.gdive||(e.cast>0&&e.castType===4)){R(-7,-24+u,3,3,P.shirt);R(-7,-33+u,3,9,P.skin);R(-7,-27+u,3,1,P.watch)}
  else if(act){R(-7,-24+u,3,3,P.shirt);R(-7,-21+u,3,1,P.trim);R(-7,-20+u,3,4,P.skin);R(-7,-17+u,3,1,P.watch);R(-7,-16+u,3,2,P.skin)}
  else if(moving){const sw=[2,0,-2,0][wf],sh=sw>>1;R(-7,-24+u,3,3,P.shirt);R(-7,-21+u,3,1,P.trim);R(-7+sh,-20+u,3,2,P.skin);R(-7+sw,-18+u,3,3,P.skin);R(-7+sw,-16+u,3,1,P.watch);R(-7+sw,-15+u,3,2,P.skin)}
  else{R(-7,-24+u,3,3,P.shirt);R(-7,-21+u,3,1,P.trim);R(-7,-20+u,2,3,P.skin);R(-7,-17+u,2,1,P.watch);R(-6,-16+u,2,2,P.skin)}
  if(!e.name)return;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';
  const ny=by-46+u;g.fillStyle='#000';g.fillText(e.name,X+1,ny+1);g.fillStyle=nameCol(e,t);g.fillText(e.name,X,ny);if(e.ttl)drawTitleTag(g,e.ttl,X,ny-9);
}

const PP_RANGE=220,PP_MAX=9;
const PP_PATHS=['arc','lob','smash','bounce','curve','spin','dip'];
function ppPath(bl,from,to){let p=PP_PATHS[Math.floor(Math.random()*PP_PATHS.length)];if(p===bl.path&&Math.random()<.7)p=PP_PATHS[Math.floor(Math.random()*PP_PATHS.length)];
  bl.path=p;bl.k=0;bl.bounced=0;bl.h=(p==='lob'?28:p==='arc'?12:p==='curve'?10:p==='spin'?8:p==='dip'?14:p==='bounce'?10:0)*(.7+Math.random()*.6);bl.sg=Math.random()<.5?1:-1;
  const d=Math.hypot(to.x-from.x,to.y-from.y);bl.dur=Math.max(.07,d/bl.spd*(p==='lob'?1.25:p==='smash'?.75:1))}
function ppOffset(bl,k){const h=bl.h,P=Math.PI;switch(bl.path){
  case 'arc':case 'lob':return[0,-Math.sin(k*P)*h];
  case 'smash':return[0,-Math.sin(k*P)*3+k*4];
  case 'bounce':return[0,-Math.abs(Math.sin(k*2*P))*h+(1-Math.abs(Math.sin(k*2*P)))*6];
  case 'curve':return[0,Math.sin(k*2*P)*h*bl.sg];
  case 'spin':return[Math.cos(k*6*P)*5-5*(1-k)*0,-Math.sin(k*P)*h+Math.sin(k*6*P)*5];
  case 'dip':return[0,-Math.sin(Math.min(1,k*1.4)*P*.8)*h*(1-k*.3)+Math.max(0,k-.6)*20];}
  return[0,0]}
function frontEnemy(e,maxD){let b=null,bd=maxD;for(const t of enemiesOf(e)){if((cx(t)-cx(e))*e.face<-4)continue;const d=Math.hypot(cx(t)-cx(e),(t.y+t.h/2)-(e.y+e.h/2));if(d<bd){bd=d;b=t}}return b}
function ppFx(x,y,ch,n){const hot=n>=4,col=hot?'#ff7a2a':'#fff2c0';G.parts.push({ring:1,x,y,life:.18,max:.18});
  for(let i=0;i<8;i++){const a=i*Math.PI/4;part(x,y,Math.cos(a)*(hot?160:120),Math.sin(a)*(hot?160:120),i%2?col:'#ffffff',.18,i%2?2:1,0)}
  floatT(x,y-10,ch,col,hot?12:9,.35,-50)}
function bballBoom(p,x,y){burst(x,y,24,['#f08a2a','#ffd23f','#fff','#3a2a1e'],180,.5,2);G.parts.push({ring:1,x,y,life:.3,max:.3});sfx('boom');G.shake=Math.max(G.shake,4);
  for(const t of enemiesOf(p.owner)){const dx=cx(t)-x,dy=(t.y+t.h/2)-y;if(dx*dx+dy*dy<44*44)damage(p.owner,t,55,{kb:180,up:220,big:true,stop:.05,dir:dx>=0?1:-1})}
  if(p.owner.inWater||(G.pool&&!G.pool.closing&&y>=GROUND_Y-2))waterSplash(x,GROUND_Y,1);p.life=0}
function addTerrain(o){o.x=Math.max(0,Math.min(WORLD_W-o.w,o.x));o.t=0;o.h=0;o.y=o.base;G.terrains.push(o);burst(o.x+o.w/2,o.base,14,o.kind==='stream'?['#9fd8ff','#fff']:['#8a6a4a','#b6ff7a','#5a4030'],120,.5,1)}

function explodePin(p,ex,ey){
  sfx('boom');sfx('tele');
  burst(ex,ey,22,['#ff5a3d','#ffd23f','#fff','#7a4a2a'],170,.5,2);
  G.parts.push({ring:1,x:ex,y:ey,life:.3,max:.3});
  for(const t of enemiesOf(p.owner)){const dx=cx(t)-ex,dy=(t.y+t.h/2)-ey;if(dx*dx+dy*dy<38*38)damage(p.owner,t,50,{kb:130,up:150,big:true,stop:.04,dir:dx>=0?1:-1})}
  const o=p.owner;if(o.alive){burst(cx(o),o.y+17,10,['#7ad7ff','#fff'],80,.35);o.x=ex-o.w/2;o.y=ey-o.h-1;o.vx=0;o.vy=0;fixOverlap(o);burst(cx(o),o.y+17,10,['#7ad7ff','#fff'],80,.35)}
  G.shake=Math.max(G.shake,4);
}

// ================= 分身 AI =================
function cloneIntent(c){
  const it={mx:0,jump:false,atk:false,s:[0,0,0,0,0]};const ts=enemiesOf(c);if(!ts.length)return it;
  let t=ts[0];for(const x of ts)if(Math.abs(cx(x)-cx(c))<Math.abs(cx(t)-cx(c)))t=x;
  const dx=cx(t)-cx(c),adx=Math.abs(dx);c.ai.t+=1/60;
  if(c.ai.t>0.6&&!c.storyClone){
    if(c.cd[1]<=0&&adx<210&&adx>30&&Math.random()<0.02){c.face=Math.sign(dx)||1;it.s[1]=true;return it}
    if(c.cd[3]<=0&&adx<150&&Math.random()<0.012){c.face=Math.sign(dx)||1;it.s[3]=true;return it}
  }
  if(adx>26){it.mx=Math.sign(dx);if(Math.abs(c.x-c.ai.lastX)<0.3&&c.onGround){c.ai.stuck+=1/60;if(c.ai.stuck>.25){it.jump=true;c.ai.stuck=0}}else c.ai.stuck=0}
  else{c.face=Math.sign(dx)||c.face;it.atk=true}
  c.ai.lastX=c.x;return it;
}

// ================= 更新 =================
function updateFighter(e,it,dt){
  for(let i=1;i<5;i++)if(e.cd[i]>0)e.cd[i]=Math.max(0,e.cd[i]-dt);if(e.ultLock>0)e.ultLock-=dt;
  e.hurt=Math.max(0,e.hurt-dt);e.kbT=Math.max(0,e.kbT-dt);e.cast=Math.max(0,e.cast-dt);e.comboWin=Math.max(0,e.comboWin-dt);
  if(e.stun>0)e.stun=Math.max(0,e.stun-dt);
  if(e.char&&e.char.id==='maoniang'&&!e.isClone)mnPre(e,dt);
  if(e.soup){const S=e.soup;S.t-=dt;S.tick-=dt;if(Math.random()<.15)part(cx(e)+(Math.random()-.5)*8,e.y-14,(Math.random()-.5)*10,-25,'#fff7e0',.6,1,-20);
    if(S.tick<=0&&e.koT<=0){S.tick=.5;damage(S.src,e,8,{col:'#ffd27a'})}if(S.t<=0||!e.alive)e.soup=null}
  if(e.shieldT>0){e.shieldT-=dt;if(e.shieldT<=0){e.shieldT=0;e.shieldHp=0}}
  if(e.regenT>0&&e.alive&&!(e.koT>0)){e.regenT-=dt;e.regAcc=(e.regAcc||0)+e.maxHp*.03*dt;if(e.regAcc>=10){heal(e,e.regAcc);e.regAcc=0}}
  for(const k of['slowT','shaveT','yzBuffT','yzDebuffT','devalT','invT','charmT','ufxT','emoT'])if(e[k]>0)e[k]=Math.max(0,e[k]-dt);
  if(e.char&&e.char.id==='guoshi'&&!e.isClone&&!e.fieldReady&&e.onGround&&!(e.koT>0)){e.walkDist=(e.walkDist||0)+Math.abs(e.vx)*dt;if(e.walkDist>=350){e.walkDist=0;e.fieldReady=1;floatT(cx(e),e.y-20,'田野調查完成','#8ff0c8',9,1.1,-20)}}
  xjTick(e,dt);
  e.rootT=Math.max(0,e.rootT-dt);e.foamT=Math.max(0,e.foamT-dt);e.weakT=Math.max(0,e.weakT-dt);e.silenceT=Math.max(0,e.silenceT-dt);e.pinT=Math.max(0,e.pinT-dt);e.jailT=Math.max(0,e.jailT-dt);if(e.jailT>0||e.pinT>0){e.vx=0}
  if(e.essay){e.essay.t+=dt;if(!e.essay.owner.alive)e.essay=null;else if(e.essay.t>=12){const es=e.essay;e.essay=null;floatT(cx(e),e.y-28,'遲交！','#ff5a5a',13,1.3,-20);sfx('paper');sfx('yz_late');damage(es.owner,e,essayDmg(12),{raw:1,big:true,col:'#ff5a5a',stop:.08,kb:120,up:140})}}
  if(e.kind==='teacher'&&!e.isClone&&e.koT>0){e.koT-=dt;e.atkT=0;e.cast=0;e.dash=null;if(e.koT<=0&&e.out){e.alive=false;floatT(cx(e),e.y-20,e.name+' 出局','#ff8a8a',11,1.5,-15)}else if(e.koT<=0){e.hp=e.maxHp;e.x=e.spawnX!=null?e.spawnX:220;e.y=GROUND_Y-e.h-30;e.vx=e.vy=0;e.stun=0;e.foamT=0;e.rootT=0;fixOverlap(e);floatT(cx(e),e.y-16,'復活','#7aff9a',10);sfx('refill')}}
  if(e.foamT>0){e.vx=0;if(e.vy<0)e.vy=0}
  if(e.dash){const D=e.dash;D.t+=dt;const k=Math.min(1,D.t/D.dur),x=D.L*k;
    e.x=Math.max(0,Math.min(WORLD_W-e.w,D.sx+D.dir*x));e.y=D.sy-D.f(x);
    for(const s of solids())if(s.h<500&&ov(e,s))e.y=s.y-e.h;
    const hb={x:e.x-4,y:e.y-4,w:e.w+8,h:e.h+8};
    for(const t of enemiesOf(e))if(!D.hit.has(t)&&ov(hb,t)){D.hit.add(t);damage(e,t,66,{kb:210,up:170,dir:D.dir,big:true,stop:.06,kbT:.35})}
    part(cx(e)+(Math.random()*6-3),e.y+10+Math.random()*16,0,0,Math.random()<.5?'#7ad7ff':'#ffffff',.35,2,0);
    if(k>=1){e.dash=null;e.cast=0;e.vx=D.dir*60;e.vy=-80;e.onGround=false;fixOverlap(e)}
    return}
  if(e.kind==='dummy'){
    e.sinceHit+=dt;
    if(e.koT>0){e.koT-=dt;if(e.koT<=0){e.hp=e.maxHp;floatT(cx(e),e.y-16,'血量補滿','#7aff9a',9);sfx('refill')}}
    const free=e.kbT<=0&&e.stun<=0;
    const pl=G.player;
    if(dummyAtk&&e.koT<=0){
      e.atkCd-=dt;
      if(free&&e.rootT<=0&&pl.koT<=0&&e.punchT<=0){const dx=cx(pl)-cx(e);e.face=dx>=0?1:-1;
        if(Math.abs(dx)>22){e.vx=Math.sign(dx)*62;e.walkT+=dt}else{e.vx*=Math.max(0,1-dt*12);if(e.atkCd<=0){e.punchT=.42;e.atkCd=1.1+Math.random()*.6;e.punchHit=false;sfx('swing')}}
        if(e.onGround&&pl.y+pl.h<e.y+e.h-40&&Math.abs(dx)<90&&Math.random()<.02){e.vy=-380;e.onGround=false}}
      if(e.punchT>0){e.punchT-=dt;e.vx*=Math.max(0,1-dt*10);const el=.42-e.punchT;
        if(el>.16&&el<.28&&!e.punchHit&&e.stun<=0){const hb={x:e.face>0?e.x+e.w-2:e.x-24,y:e.y+6,w:26,h:18};if(ov(hb,pl)){e.punchHit=true;damage(e,pl,22,{melee:1,kb:150,up:110,dir:e.face,stop:.04})}}}
      if(!free&&e.onGround&&e.kbT<=0)e.vx*=Math.max(0,1-dt*10);
    }else if(free&&e.rootT<=0&&e.sinceHit>2&&e.onGround&&Math.abs(e.x-e.homeX)>3){e.vx=Math.sign(e.homeX-e.x)*55}else if(free&&e.onGround)e.vx*=Math.max(0,1-dt*10);
    if(!free&&e.onGround&&e.kbT<=0)e.vx*=Math.max(0,1-dt*10);
  }else{
    if(e.channel){const C=e.channel;C.t+=dt;C.tick-=dt;C.spawn-=dt;e.vx*=Math.max(0,1-dt*14);
      const stop=(e.human||e===G.player?!it.h3:C.t>1.5)||C.t>=3||e.stun>0||e.kbT>0||e.koT>0;
      if(stop){e.channel=null;e.cd[3]=e.char.cd[3]}
      else{const zone={x:e.face>0?e.x+e.w:e.x-150,y:e.y-8,w:150,h:48};
        if(C.spawn<=0){C.spawn=.13;const tx=NAGS[Math.floor(Math.random()*NAGS.length)];ctx.font='9px '+FONT;
          G.projs.push({type:'nag',text:tx,x:cx(e)+e.face*8,y:e.y+4+Math.random()*16-6,vx:e.face*(190+Math.random()*60),vy:(Math.random()-.5)*50,life:.75,owner:e,hue:Math.random()});sfx('talk');sfx('buzz')}
        G.shake=Math.max(G.shake,1.3);
        for(let q=0;q<2;q++){const d=Math.random()*150;part(cx(e)+e.face*(8+d),e.y+9+(Math.random()-.5)*(6+d*.35),e.face*240,(Math.random()-.5)*40,Math.random()<.5?'#ff7aa8':'#ffffff',.22,Math.random()<.3?2:1,0)}
        if(C.tick<=0){C.tick=.2;for(const t of enemiesOf(e))if(ov(zone,t)){damage(e,t,7,{col:'#ffb0b0'});t.pinT=Math.max(t.pinT,.35);t.stun=Math.max(t.stun,.35);t.vx=0}}}}
    if(e.pp){const Q=e.pp,tg=Q.target;Q.t+=dt;e.ppSwing=Math.max(0,e.ppSwing-dt);e.vx*=Math.max(0,1-dt*14);
      const hold=e.human||e===G.player?it.h2:Q.t<2.5,A=()=>({x:cx(e)+e.face*14,y:e.y+11}),B=()=>({x:cx(tg),y:tg.y+tg.h/2});
      const far=Math.hypot(B().x-A().x,B().y-A().y)>PP_RANGE+30;
      const bad=e.stun>0||e.kbT>0||e.koT>0||!tg.alive||tg.koT>0;
      const endPP=(msg)=>{const b=Q.ball;e.pp=null;e.cd[2]=e.char.cd[2]*(bad&&Q.hits<4?.5:1);if(b&&b.x!=null){burst(b.x,b.y,6,['#ffe0b0','#fff'],60,.3);G.projs.push({type:'ppdrop',x:b.x,y:b.y,vx:-e.face*60,vy:-80,life:1,bn:0})}if(msg)floatT(cx(e),e.y-16,msg,'#ffe0b0',9,.8,-25)};
      if(!Q.ball&&!bad){Q.ball={dir:1,k:0,spd:560,tr:[]};ppPath(Q.ball,A(),B());e.ppSwing=.12;sfx('pong');ppFx(A().x,A().y,'乒',0)}
      const bl=Q.ball;
      if(bl){bl.k+=dt/bl.dur;const a=A(),b=B(),f0=bl.dir>0?a:b,f1=bl.dir>0?b:a,k=Math.min(1,bl.k),pp=ppOffset(bl,k);
        bl.x=f0.x+(f1.x-f0.x)*k+pp[0]*(bl.dir>0?e.face:-e.face);bl.y=f0.y+(f1.y-f0.y)*k+pp[1];bl.tr.push([bl.x,bl.y]);if(bl.tr.length>12)bl.tr.shift();
        if(bl.path==='bounce'&&!bl.bounced&&k>=.5){bl.bounced=1;sfx('pong');burst(bl.x,bl.y+2,4,['#ffffff','#ffe0b0'],60,.2)}
        if(Q.hits>=4)part(bl.x,bl.y,(Math.random()-.5)*40,-30-Math.random()*40,Math.random()<.5?'#ff6a2a':'#ffd23f',.25,1,0);
        if(bl.k>=1){if(bl.dir>0){if(!bad&&!far){damage(e,tg,Math.min(16,6+Q.hits*2),{kb:15,up:10,col:Q.hits>=4?'#ff8a3a':'#ffe0b0'});Q.hits++;sfx('pong');ppFx(bl.x,bl.y,'乓',Q.hits)}bl.dir=-1;bl.spd*=1.15;ppPath(bl,b,a)}
          else{if(far)endPP('太遠了，接不到！');else if(Q.hits>=PP_MAX)endPP(PP_MAX+' 連打結束！');else if(hold&&!bad&&Q.t<6){bl.dir=1;ppPath(bl,a,b);e.ppSwing=.12;sfx('pong');ppFx(bl.x,bl.y,'乒',Q.hits)}else endPP()}}}
      else if(bad)endPP()}
    if(e.smash){const M=e.smash;M.t+=dt;e.vx*=Math.max(0,1-dt*4);if(e.vy>0)e.vy*=.85;
      if(M.t>=.26){e.smash=null;const tg=M.tg&&M.tg.alive&&M.tg.koT<=0&&(cx(M.tg)-cx(e))*e.face>=-4?M.tg:frontEnemy(e,440);
        const sx=cx(e)+e.face*10,sy=e.y-8,tx=tg?cx(tg):sx+e.face*150,ty=tg?tg.y+tg.h/2:GROUND_Y,d=Math.hypot(tx-sx,ty-sy)||1;
        G.projs.push({type:'shuttle',x:sx-3,y:sy-3,w:6,h:6,vx:(tx-sx)/d*560,vy:(ty-sy)/d*560,life:1.4,owner:e,tr:[[sx,sy]]});
        sfx('smash');G.shake=Math.max(G.shake,3);floatT(cx(e),e.y-24,'殺！','#ffffff',12,.6,-30);G.parts.push({ring:1,x:sx,y:sy,life:.25,max:.25});burst(sx,sy,10,['#ffffff','#9fe8ff'],160,.3)}}
    if(e.swimD){const S=e.swimD;S.t+=dt;e.vx=e.face*460;if(Math.random()<.8)waterSplash(cx(e)-e.face*8,e.y+e.h,0);
      const hb={x:e.x-4,y:e.y,w:e.w+8,h:e.h};for(const t of enemiesOf(e))if(!S.hit.has(t)&&ov(hb,t)){S.hit.add(t);damage(e,t,42,{kb:260,up:160,dir:e.face,big:true,stop:.05,col:'#7fd3f7'});waterSplash(cx(t),t.y+t.h,1)}
      if(S.t>=.42){e.swimD=null;e.cast=0;e.vx=e.face*80}}
    const ctrl=e.stun<=0&&e.kbT<=0&&e.koT<=0&&!e.channel&&!e.pp&&!e.swimD&&!e.pounce&&!e.cling&&!e.gdive;
    if(e.atkT>0){
      const a=e.char.atk[e.combo],el=e.atkDur-e.atkT;
      if(el>=a.a0&&el<=a.a1){const hb=attackHitbox(e);for(const t of enemiesOf(e))if(!e.hitSet.has(t)&&ov(hb,t)){e.hitSet.add(t);damage(e,t,a.dmg,{melee:1,kb:a.kb,up:a.up,dir:e.face,big:e.combo===3,stop:e.combo===3?.07:.035,kbT:e.combo===3?.35:.18})}}
      e.atkT-=dt;if(e.atkT<=0){e.atkT=0;e.comboWin=.35;if(e.queued&&ctrl){e.queued=false;startAttack(e)}}
    }
    if(ctrl&&e.charmT>0&&e.charmBy&&e.charmBy.alive!==false){const d=cx(e.charmBy)-cx(e);it={mx:Math.abs(d)>16?Math.sign(d):0,jump:false,atk:false,s:[0,0,0,0,0],h2:false,h3:false};if(Math.random()<.12)G.parts.push({heart:1,x:cx(e)+(Math.random()-.5)*10,y:e.y-4,vx:0,vy:-30,life:.6,max:.6,col:'#ff8ac8',size:2,grav:0})}
    if(ctrl&&e.revT>0&&it.mx)it={...it,mx:-it.mx};
    if(ctrl&&e.rootT>0){it={...it,mx:0,jump:false};e.vx*=Math.max(0,1-dt*12)}
    if(ctrl){
      if(e.onGround)e.jumps=2;
      let sp=120;if(e.atkT>0)sp=e.combo===3?0:35;if(e.cast>0)sp=e.castType===4?0:40;if(G.pool&&!G.pool.closing&&G.pool.owner===e)sp*=1.5;else if(e.inWater)sp*=.7;if(e.slowT>0)sp*=.6;if(e.charmT>0)sp*=.5;if(e.char.id==='maoniang')sp*=1.12;if(e.yzBuffT>0)sp*=1.05;
      if(e.rootT>0){}else if(!(e.atkT>0&&e.combo===3&&e.atkDur-e.atkT<.15))e.vx=it.mx*sp;else e.vx*=Math.max(0,1-dt*6);
      if(it.mx&&e.atkT<=0&&e.cast<=0)e.face=it.mx;
      if(it.jump&&e.jumps>0&&e.cast<=0){sfx(e.jumps===2?'jump':'jump2');e.vy=e.jumps===2?-360:-320;e.jumps--;e.onGround=false;if(e.jumps===0)burst(cx(e),e.y+e.h,6,['#fff','#cde'],60,.3)}
      if(it.atk&&e.cast<=0)startAttack(e);
      for(let n=1;n<5;n++)if(it.s[n])useSkill(e,n);
    }else if(!e.swimD&&!e.pounce&&!e.cling&&!e.gdive){e.atkT=0;e.queued=false;if(e.onGround&&e.kbT<=0)e.vx*=Math.max(0,1-dt*10)}
  }
  // 物理
  e.vy=Math.min(e.vy+GRAV*dt,620);
  const S=solids();
  e.x+=e.vx*dt;
  for(const s of S)if(ov(e,s)){if(e.vx>0)e.x=s.x-e.w;else if(e.vx<0)e.x=s.x+s.w;if(e.kbT>0)e.vx*=-0.3}
  const pb=e.y+e.h;e.y+=e.vy*dt;e.onGround=false;
  for(const s of S)if(ov(e,s)){if(e.vy>0){e.y=s.y-e.h;e.vy=0;e.onGround=true}else if(e.vy<0){e.y=s.y+s.h;e.vy=0}}
  if(e.vy>=0)for(const p of PLATS)if(pb<=p.y+0.5&&e.y+e.h>=p.y&&e.x+e.w>p.x&&e.x<p.x+p.w){e.y=p.y-e.h;e.vy=0;e.onGround=true}
  if(e.onGround&&Math.abs(e.vx)>15)e.walkT+=dt;else e.walkT=0;
  {const was=e.inWater;e.inWater=!!(G.pool&&G.pool.k>=1&&!G.pool.closing&&e.onGround&&Math.abs(e.y+e.h-GROUND_Y)<1.5);if(e.inWater&&!was&&G.t>.2)waterSplash(cx(e),GROUND_Y,1)}
}

function update(dt){
  G.t+=dt;
  if(G.cut){const C=G.cut,pt=C.t,CD=C.dur||ULT_CUT;C.t-=dt;const k=CD-C.t;if(CD-pt<.24&&k>=.24){sfx((ULT_CUTS[C.id]&&ULT_CUTS[C.id].hitS)||'gavel');G.shake=7}
    if(C.t<=0){G.cut=null;if(G.domain){sfx('domain');sfx('summon')}}
    for(const f of G.floats){f.life-=dt}G.floats=G.floats.filter(f=>f.life>0);G.shake=Math.max(0,G.shake-dt*20);return}
  if(G.court&&G.court.intro>0){const C=G.court,pi=C.intro;C.intro-=dt*1.5;const k=ULT_CUT-C.intro;
    if(ULT_CUT-pi<.32&&k>=.32){sfx('gavel');G.shake=7}if(pi>.25&&C.intro<=.25)sfx('courtOpen');
    for(const f of G.floats){f.life-=dt}G.floats=G.floats.filter(f=>f.life>0);G.shake=Math.max(0,G.shake-dt*20);return}
  if(G.court){const C=G.court,pt=C.t;C.t+=dt*(C.t<4?2.2:1.25);
    for(const st of[3.3,3.6,3.9])if(pt<st&&C.t>=st){sfx('gavel');G.shake=4}
    if(pt<4&&C.t>=4)sfx(C.v.death?'doom':C.v.none?'ui':'verdict');
    if(C.t>=5.2){G.court=null;applyVerdict(C)}
    for(const f of G.floats){f.life-=dt}G.floats=G.floats.filter(f=>f.life>0);G.shake=Math.max(0,G.shake-dt*20);return}
  if(G.freeze>0){G.freeze-=dt;return}
  // 地形
  for(const t of G.terrains){t.t+=dt;let k=Math.min(1,t.t/0.2);if(t.life-t.t<0.3)k=Math.min(k,Math.max(0,(t.life-t.t)/0.3));t.h=t.fullH*k;t.y=t.base-t.h}
  G.terrains=G.terrains.filter(t=>t.t<t.life);
  for(const e of G.fighters)for(const t of G.terrains)if(t.solid&&ov(e,t)){e.y=t.y-e.h;if(e.vy>0)e.vy=0;e.onGround=true;
    if(t.owner&&e.team!==t.owner.team&&t.t<.3){t.hitSet=t.hitSet||new Set();if(!t.hitSet.has(e)){t.hitSet.add(e);damage(t.owner,e,t.kind==='mount'?28:22,{up:300,kb:50,kbT:.3,col:'#b6ff7a'})}}}
  for(const t of G.terrains)if(t.kind==='stream'){t.tick-=dt;
    const zone={x:t.x,y:t.base-t.fullH-6,w:t.w,h:t.fullH+6};
    for(const e of enemiesOf(t.owner))if(ov(e,zone)){e.vx=t.dir*230;e.kbT=Math.max(e.kbT,.1);if(Math.random()<.3)part(cx(e),e.y+e.h-2,-t.dir*30,-60,'#cfefff',.3)}
    if(t.tick<=0){t.tick=.35;for(const e of enemiesOf(t.owner))if(ov(e,zone))damage(t.owner,e,7,{col:'#9fd8ff'})}}
  // 角色
  const pi=playerIntent();
  for(const e of G.fighters){if(e.alive===false)continue;const it=e===G.player?pi:e.netUid?netIntent(e):(e.isClone?cloneIntent(e):e.boss?bossIntent(e):{mx:0,jump:false,atk:false,s:[0,0,0,0,0]});updateFighter(e,it,dt)}
  // 投射物
  for(const p of G.projs){p.life-=dt;if(MN_T.has(p.type)){mnProj(p,dt);continue}if(XJ_T.has(p.type)){xjProj(p,dt);continue}
    if(p.type==='text'){p.x+=p.vx*dt;if(Math.random()<.5)part(p.x+p.w/2,p.y+6,-p.vx*.1,-20,'#ffe08a',.3);
      for(const t of enemiesOf(p.owner))if(ov(p,t)){damage(p.owner,t,45,{stun:1.3,kb:40,up:30,col:'#ffd23f',stop:.05});t.soup={t:5,tick:.5,src:p.owner};floatT(cx(t),t.y-24,'喝下心靈雞湯','#ffd27a',9,1.1,-18);p.life=0;break}
      if(p.life>0)for(const s of solids())if(ov({x:p.x+2,y:p.y+2,w:p.w-4,h:p.h-4},s)){p.life=0;burst(p.x+p.w/2,p.y+6,6,['#ffe08a','#fff'],60,.3);break}}
    else if(p.type==='nag'){p.x+=p.vx*dt;p.y+=p.vy*dt}
    else if(p.type==='cash'){p.x+=p.vx*dt;if(Math.random()<.4)part(p.x+p.w/2,p.y+4,-p.vx*.1,(Math.random()-.5)*30,Math.random()<.5?'#9be37a':'#e8f5d0',.35,1,60);
      for(const t of enemiesOf(p.owner))if(ov(p,t)){damage(p.owner,t,50,{kb:60,up:30,col:'#9be37a',stop:.04});t.devalT=4;floatT(cx(t),t.y-24,'貨幣貶值！受傷 +15%','#9be37a',9,1.2,-18);p.life=0;break}
      if(p.life>0)for(const sd of solids())if(ov({x:p.x+2,y:p.y+2,w:p.w-4,h:p.h-4},sd)){p.life=0;burst(p.x+7,p.y+4,6,['#9be37a','#fff'],60,.3);break}}
    else if(p.type==='ballot'){p.vy+=650*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;let land=false;
      for(const sd of solids())if(ov(p,sd)){land=true;p.y=sd.y-p.h;break}
      if(!land)for(const t of enemiesOf(p.owner))if(ov(p,t)){land=true;p.y=surfaceBelow(cx(t),t.y)-p.h;break}
      if(land||p.life<=.05){p.life=0;(G.booths||(G.booths=[])).push({x:p.x+p.w/2,y:p.y+p.h,t:3,tick:0,owner:p.owner});sfx('heavy');burst(p.x+5,p.y+p.h,8,['#ffffff','#9fd8ff'],80,.4);floatT(p.x+5,p.y-14,'投票所開張','#9fd8ff',9,1,-20)}}
    else if(p.type==='ppmiss'){p.k+=dt*560/PP_RANGE;const k=Math.min(1,p.k);p.x=p.sx+p.dir*PP_RANGE*k;p.y=p.sy-Math.sin(k*Math.PI)*14;if(p.k>=1){p.type='ppdrop';p.vx=p.dir*120;p.vy=40;p.bn=0;p.life=1.2}}
    else if(p.type==='ppdrop'){p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y>GROUND_Y-2&&p.vy>0){p.y=GROUND_Y-2;p.vy*=-.55;p.vx*=.7;if(p.bn++<3)sfx('pong')}}
    else if(p.type==='shuttle'){p.vy+=60*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.tr){p.tr.push([p.x+3,p.y+3]);if(p.tr.length>14)p.tr.shift()}part(p.x+3+(Math.random()-.5)*6,p.y+3+(Math.random()-.5)*6,-p.vx*.1,-p.vy*.1,Math.random()<.5?'#ffffff':'#9fe8ff',.25,1,0);
      let done=false;for(const t of enemiesOf(p.owner))if(ov(p,t)){damage(p.owner,t,50,{kb:200,up:120,dir:Math.sign(p.vx)||1,big:true,stop:.06});done=true;break}
      if(!done)for(const sd of solids())if(ov(p,sd)){done=true;
        if(sd.y===GROUND_Y&&sd.h===200&&G.pool&&!G.pool.closing){G.waves.push({x:p.x+3,dir:Math.sign(p.vx)||1,t:0,owner:p.owner,hit:new Set()});waterSplash(p.x+3,GROUND_Y,1);sfx('tsunami');floatT(p.x+3,GROUND_Y-40,'小海嘯！','#7fd3f7',11,1,-20)}
        else burst(p.x+3,p.y+3,6,['#fff','#ddd'],70,.3);break}
      if(done||p.life<=0){p.life=0;if(p.tr)G.fx.push({type:'streak',pts:p.tr.slice(),life:.45,max:.45})}}
    else if(p.type==='bball'){p.vy+=800*dt;p.rot+=dt*10*Math.sign(p.vx);const py=p.y+p.h;p.x+=p.vx*dt;p.y+=p.vy*dt;
      let boom=false;for(const t of enemiesOf(p.owner))if(ov(p,t)){boom=true;break}
      if(boom)bballBoom(p,p.x+4,p.y+4);
      else{for(const sd of solids())if(ov(p,sd)){if(p.vy>0&&py<=sd.y+2){p.y=sd.y-p.h;p.vy=-Math.abs(p.vy)*.72;p.bounces++;sfx('bounce');if(G.pool&&!G.pool.closing&&sd.y===GROUND_Y)waterSplash(p.x+4,GROUND_Y,0)}else{p.vx=-p.vx*.8;p.x+=p.vx*dt*2}}
        if(p.vy>0)for(const pl of PLATS)if(py<=pl.y&&p.y+p.h>=pl.y&&p.x+p.w>pl.x&&p.x<pl.x+pl.w){p.y=pl.y-p.h;p.vy=-Math.abs(p.vy)*.72;p.bounces++;sfx('bounce')}
        if(p.bounces>=3||p.life<=0)bballBoom(p,p.x+4,p.y+4)}}
    else if(p.type==='wave'){p.x+=p.vx*dt;if(Math.random()<.6)part(p.x+p.w/2,p.y+Math.random()*p.h,-p.vx*.2,0,'#ffe08a',.3,1,0);
      for(const t of enemiesOf(p.owner))if(!p.hit.has(t)&&ov(p,t)){p.hit.add(t);damage(p.owner,t,45,{kb:300,up:100,kbT:.45,dir:Math.sign(p.vx),big:true,stop:.05,col:'#ffe08a'})}
      if(p.life>0)for(const s of solids())if(s.h<500&&ov({x:p.x+4,y:p.y+4,w:p.w-8,h:p.h-8},s)){p.life=0;burst(p.x+p.w/2,p.y+p.h/2,8,['#ffe08a','#fff'],80,.3);break}}
    else if(p.type==='stamp'){p.x+=p.vx*dt;p.rot+=dt*14;
      for(const t of enemiesOf(p.owner))if(ov(p,t)){damage(p.owner,t,38,{kb:60,up:40,col:'#ff5a5a',stop:.05});t.weakT=2;floatT(cx(t),t.y-16,'死當！技能傷害 39%','#ff5a5a',9,1.3,-22);sfx('stamp');p.life=0;break}
      if(p.life>0)for(const s of solids())if(ov(p,s)){p.life=0;burst(p.x+8,p.y+8,6,['#ff5a5a','#fff'],60,.3);break}}
    else if(p.type==='compass'){p.t+=dt;
      if(p.t<.25){p.x+=p.vx*dt}
      else{if(!p.orb){p.orb=1;sfx('compass');p.cxp=p.x+4+Math.sign(p.vx)*30;p.cyp=p.y+4;p.ang=Math.sign(p.vx)>0?Math.PI:0}const sp=Math.sign(p.vx)>0?1:-1;p.ang+=sp*dt*(Math.PI*2/.75);p.x=p.cxp+Math.cos(p.ang)*30-4;p.y=p.cyp+Math.sin(p.ang)*30-4;
        if(!p.arc)p.arc=[];p.arc.push([p.x+4,p.y+4]);if(Math.random()<.4)part(p.x+4,p.y+4,0,0,'#ffe08a',.4,1,0)}
      const hb={x:p.x-3,y:p.y-3,w:14,h:14};
      for(const t of enemiesOf(p.owner)){const c=p.hitCd.get(t)||0;if(c<=G.t&&ov(hb,t)){p.hitCd.set(t,G.t+.14);damage(p.owner,t,17,{kb:20,up:20,col:'#ffe08a'})}}
      if(p.life<=0)burst(p.x+4,p.y+4,8,['#ffe08a','#fff'],70,.3)}
    else if(p.type==='root'){p.vy+=1500*dt;p.y+=p.vy*dt;
      if(p.y+p.h>=p.gy){p.life=0;const zone={x:p.x-6,y:p.gy-48,w:p.w+12,h:48};
        burst(p.x+p.w/2,p.gy,18,['#7ad7ff','#fff','#2f6fa0'],150,.45,2);sfx('rootHit');G.shake=Math.max(G.shake,4);
        for(const t of enemiesOf(p.owner))if(ov(zone,t)){damage(p.owner,t,58,{col:'#7ad7ff',stop:.05,big:true});t.rootT=Math.max(t.rootT,1.6);t.vx=0;floatT(cx(t),t.y-14,'定身！','#7ad7ff',9,1)}}}
    else if(p.type==='foam'){p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.target&&ov(p,p.target)){damage(p.owner,p.target,3,{nonum:1,sum:p.sum});burst(p.x+1,p.y+1,2,['#fff','#dff1ff'],40,.2);p.life=0}}
    else if(p.type==='pin'){p.vy+=700*dt;const py=p.y+p.h;p.x+=p.vx*dt;p.y+=p.vy*dt;
      let hit=null;for(const t of enemiesOf(p.owner))if(ov(p,t)){hit=[p.x+3,p.y+3];break}
      if(!hit)for(const s of solids())if(ov(p,s)){hit=[p.x+3,p.vy>0?s.y:p.y+3];break}
      if(!hit&&p.vy>0)for(const pl of PLATS)if(py<=pl.y&&p.y+p.h>=pl.y&&p.x+p.w>pl.x&&p.x<pl.x+pl.w){hit=[p.x+3,pl.y];break}
      if(!hit&&p.life<=0)hit=[p.x+3,p.y+3];
      if(hit){explodePin(p,hit[0],hit[1]);p.life=0}}}
  G.projs=G.projs.filter(p=>p.life>0);
  // 游泳池
  if(G.pool){const P=G.pool;if(!P.closing){P.k=Math.min(1,P.k+dt/.6);P.t-=dt;if(P.t<=0)P.closing=true}else{P.k-=dt/.5;if(P.k<=0)G.pool=null}}
  for(const w of G.waves){w.t+=dt;w.x+=w.dir*260*dt;const h=w.t<.2?34*w.t/.2:w.t>.9?Math.max(0,34*(1.1-w.t)/.2):34;w.h=h;
    const zone={x:w.x-16,y:GROUND_Y-h,w:32,h};for(const t of enemiesOf(w.owner))if(!w.hit.has(t)&&ov(zone,t)){w.hit.add(t);damage(w.owner,t,40,{kb:300,up:170,dir:w.dir,big:true,stop:.05,col:'#7fd3f7'})}
    if(Math.random()<.7)part(w.x+w.dir*8,GROUND_Y-h,w.dir*60,-60,'#ffffff',.3,1,300)}
  G.waves=G.waves.filter(w=>w.t<1.1&&w.x>-20&&w.x<WORLD_W+20);
  // 三權分立石柱
  for(const pl of G.pillars){pl.t+=dt;const k=pl.t-pl.delay;if(k<0)continue;
    if(!pl.snd){pl.snd=1;sfx('pillar');burst(pl.x,pl.base,8,['#d8d2c0','#8a8270'],90,.4)}
    pl.h=k<.12?44*k/.12:k<.5?44:Math.max(0,44*(1-(k-.5)/.15));
    if(k<.3){const zone={x:pl.x-9,y:pl.base-44,w:18,h:44};for(const t of enemiesOf(pl.owner))if(!pl.hit.has(t)&&ov(zone,t)){pl.hit.add(t);damage(pl.owner,t,28,{kb:20,up:300,kbT:.35,col:'#e8e2d0'})}}}
  G.pillars=G.pillars.filter(pl=>pl.t-pl.delay<.66);
  // 供需法則
  if(G.mkts){for(const M of G.mkts){M.t+=dt;if(!M.done&&M.t>=.4){M.done=1;sfx('heavy');G.shake=Math.max(G.shake,3);
      for(const t of enemiesOf(M.owner)){const d=Math.hypot(cx(t)-M.x,(t.y+t.h)-M.y);if(d<120){t.x=M.x-t.w/2+(Math.random()-.5)*6;t.vx=0;t.vy=-80;damage(M.owner,t,48,{stun:.5,col:'#ffd23f'});floatT(cx(t),t.y-24,'市場均衡','#ffd23f',9,1,-18)}}
      burst(M.x,M.y-14,14,['#ffd23f','#ff8a8a','#9fd8ff'],120,.5)}}
    G.mkts=G.mkts.filter(M=>M.t<.9)}
  // 經濟大恐慌
  if(G.crash){const C=G.crash;C.t+=dt;if(!C.done&&C.t>=.55){C.done=1;sfx('heavy');G.shake=9;
      for(const t of enemiesOf(C.owner)){damage(C.owner,t,90,{big:true,ult:1,kb:120,up:160,col:'#ff4a4a',stop:.08});
        if(t.kind==='teacher'){t.en=0;if(t.char)for(let k=1;k<=3;k++)t.cd[k]=Math.max(t.cd[k],t.char.cd[k])}t.slowT=Math.max(t.slowT||0,3);floatT(cx(t),t.y-30,'破產！','#ff4a4a',12,1.5,-15)}}
    if(C.t>=1.3)G.crash=null}
  // 投票所
  if(G.booths){for(const B of G.booths){B.t-=dt;B.tick-=dt;if(B.tick<=0){B.tick=.5;
      for(const t of enemiesOf(B.owner))if(Math.abs(cx(t)-B.x)<62&&Math.abs((t.y+t.h)-B.y)<50){damage(B.owner,t,14,{kb:0,col:'#9fd8ff'});t.slowT=Math.max(t.slowT||0,.6)}
      for(const a of alliesOf(B.owner,true))if(Math.abs(cx(a)-B.x)<62&&Math.abs((a.y+a.h)-B.y)<50)heal(a,12)}}
    G.booths=G.booths.filter(B=>B.t>0)}
  // 看不見的手
  for(const h of G.hands){h.t+=dt;const tg=h.target;
    if(!h.done&&h.t>=.45){h.done=1;const dir=cx(h.owner)>=cx(tg)?1:-1;damage(h.owner,tg,55,{kb:280,up:300,dir,big:true,stop:.06,kbT:.5,col:'#ffe9a8'});sfx('heavy')}}
  G.hands=G.hands.filter(h=>h.t<.9);
  // 死刑執行
  if(G.exec){const X=G.exec;X.t-=dt;if(X.t<=0||!X.target.alive)G.exec=null;
}
  // 項莊舞劍
  for(const sw of G.swords){sw.t-=dt;sw.tick-=dt;sw.slashT=Math.max(0,sw.slashT-dt);const o=sw.owner;
    if(sw.slashT<=0){sw.ang+=dt*7;const tx=cx(o)-o.face*12+Math.cos(sw.ang)*6,ty=o.y+4+Math.sin(sw.ang)*4;sw.x+=(tx-sw.x)*Math.min(1,dt*10);sw.y+=(ty-sw.y)*Math.min(1,dt*10)}
    if(sw.tick<=0&&sw.t>.15){sw.tick=.42;const tg=nearestEnemy(o,280);
      if(tg){sw.side=-sw.side;burst(sw.x,sw.y+8,5,['#e8e8ff','#9fb6ff'],60,.25);sw.x=cx(tg)+sw.side*18;sw.y=tg.y+8;sw.dir=-sw.side;sw.slashT=.2;
        damage(o,tg,20,{kb:70,up:50,dir:-sw.side,col:'#d8e0ff'});sfx('slash');burst(cx(tg),tg.y+16,6,['#ffffff','#9fb6ff'],90,.3)}}}
  for(const sw of G.swords)if(sw.t<=0)burst(sw.x,sw.y+8,10,['#e8e8ff','#9fb6ff','#ffd23f'],80,.4);
  G.swords=G.swords.filter(sw=>sw.t>0);
  // 刮鬍泡
  for(const f of G.foams){f.t-=dt;const tg=f.target;if(!tg.alive){f.t=0;continue}
    if(f.t>0.15){tg.stun=Math.max(tg.stun,f.t);tg.foamT=Math.max(tg.foamT,f.t);tg.vx=0}
    f.el+=dt;
    for(const c of f.clouds){c.kick=Math.max(0,c.kick-dt*8);if(f.el<c.pop)continue;c.cd-=dt;
      if(c.cd<=0&&f.t>0.1){c.cd=.12+Math.random()*.6;c.kick=1;
        const tx=cx(tg)+(Math.random()*10-5),ty=tg.y+tg.h*(.2+Math.random()*.7),d=Math.hypot(tx-c.x,ty-c.y)||1,sp=170+Math.random()*190;
        G.projs.push({type:'foam',x:c.x-1.5,y:c.y-1.5,w:3,h:3,sz:1+Math.floor(Math.random()*2),vx:(tx-c.x)/d*sp,vy:(ty-c.y)/d*sp,life:.8,owner:f.owner,target:tg,sum:f.sum});sfx('foam')}}}
  for(const f of G.foams)if(f.t<=0&&f.target.alive)floatT(cx(f.target),f.target.y-20,'刮鬍泡 '+f.sum.v,'#e8f6ff',12,1.2,-25);
  G.foams=G.foams.filter(f=>f.t>0);
  for(const f of G.fx)f.life-=dt;G.fx=G.fx.filter(f=>f.life>0);
  // 領域
  const d=G.domain;if(d){
    if(!d.closing){d.k=Math.min(1,d.k+dt/0.6);d.t-=dt;if(d.t<=0){d.closing=true;const c=d.clone;if(c){c.alive=false;sfx('summon');burst(cx(c),c.y+17,20,['#ff9a5a','#fff'],120,.5,2);G.fighters=G.fighters.filter(f=>f!==c)}}}
    else{d.k-=dt/0.5;if(d.k<=0)G.domain=null}}
  // 特效
  for(const p of G.parts){p.life-=dt;if(!p.ring){p.vy+=p.grav*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}}
  G.parts=G.parts.filter(p=>p.life>0);
  for(const f of G.floats){f.life-=dt;f.y+=f.vy*dt;f.vy*=0.96}
  G.floats=G.floats.filter(f=>f.life>0);
  if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)G.combo=0}
  if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
  G.shake=Math.max(0,G.shake-dt*20);if(G.story)storyTick(dt);
  const p=G.player&&G.player.alive!==false?G.player:(G.fighters.find(f=>f.netUid&&f.alive!==false)||G.player);const target=Math.max(0,Math.min(WORLD_W-W,cx(p)-W/2+p.face*30));G.camX+=(target-G.camX)*Math.min(1,dt*6);
}


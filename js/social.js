// ---------- 帳號與排行榜畫面 ----------
function updAcct(){const a=$('#acct');if(ME)a.innerHTML='<b>'+esc(ME.name)+'</b>　金幣 '+ME.coins+'　勝 '+ME.wins+'　'+(ME.admin?'<button class="chip on" id="bAdmin">管理員</button>':'')+'<button class="chip" id="bLogout">登出</button>';else a.innerHTML='<button class="chip" id="bAcct">登入／註冊</button>';
  const bo=$('#bLogout');if(bo)bo.onclick=async()=>{sfx('ui');leaveLobby();await AUTH.signOut();updAcct()};const bi=$('#bAcct');if(bi)bi.onclick=()=>{sfx('ui');openLogin()};const ba=$('#bAdmin');if(ba)ba.onclick=()=>{sfx('ui');openAdmin()};presTrack()}
// ---------- 在線人數 ----------
const PRES={ch:null,key:'k'+Math.random().toString(36).slice(2,10),list:[],n:0};
function presSt(){return state==='play'&&G?'play':NET.room?(NET.started?'play':'room'):'idle'}
function presMeta(){PRES.st=presSt();return{uid:ME?ME.uid:null,name:ME?ME.name:null,st:PRES.st,t:PRES.t0||(PRES.t0=Date.now())}}
function presTrack(){if(PRES.ch)PRES.ch.track(presMeta())}
function presRender(){const n=PRES.n,t=n?'在線 '+n+' 人':'在線 — 人';document.querySelectorAll('.olc').forEach(e=>{e.querySelector('span').textContent=t;e.classList.toggle('off',!n)});
  if($('#admin').classList.contains('show'))adRenderStats()}
async function presStart(){if(PRES.ch)return;if(!LOCAL&&!(NET_CFG.url&&NET_CFG.key))return;
  if(!LOCAL){try{await sbInit()}catch(_){return}}
  PRES.ch=joinChannel('xfb-online',PRES.key,{onPresence:l=>{PRES.list=l.filter(Boolean);PRES.n=PRES.list.length;presRender();if($('#invBox').classList.contains('show'))invRender()},onMsg:(e,d)=>{if(e==='inv')invRecv(d)},onReady:()=>presTrack()});
  presTrack()}
setTimeout(presStart,300);
setInterval(()=>{if(PRES.ch&&presSt()!==PRES.st)presTrack()},1500);
// ---------- 邀請在線玩家進房間 ----------
const INV={sent:{},pop:null,popT:0};
function invOpen(){if(!NET.room||NET.auto)return;sfx('ui');$('#invBox').classList.add('show');invRender()}
function invClose(){$('#invBox').classList.remove('show')}
function invRender(){const box=$('#invList');if(!box)return;const inRoom=new Set(NET.members.map(m=>m.uid)),seen=new Map();
  for(const m of PRES.list){if(!m||!m.uid||m.uid===ME.uid)continue;const o=seen.get(m.uid);if(!o||(o.st!=='idle'&&m.st==='idle'))seen.set(m.uid,m)}
  const full=NET.members.length>=MODES[NET.mode].n,L=[...seen.values()].sort((a,b)=>(a.st==='idle'?0:1)-(b.st==='idle'?0:1)||String(a.name).localeCompare(String(b.name)));
  $('#invHint').textContent=full?'房間已滿，無法再邀請':'在線的登入玩家 '+L.length+' 人（訪客要先登入才能被邀請）';
  if(!L.length){box.innerHTML='<div class="empty">目前沒有其他登入中的玩家</div>';return}
  box.innerHTML=L.map(m=>{const inr=inRoom.has(m.uid),cd=INV.sent[m.uid]&&Date.now()-INV.sent[m.uid]<15000,busy=m.st!=='idle';
    const tag=inr?'已在房間':busy?(m.st==='play'?'遊戲中':'在別的房間'):'閒置中';
    const dis=inr||full||cd;return '<div class="rm"><span>'+esc(m.name||'玩家')+' <i>'+tag+'</i></span><button class="chip'+(dis?'':' on')+'" data-u="'+esc(m.uid)+'"'+(dis?' disabled':'')+'>'+(cd?'已邀請':'邀請')+'</button></div>'}).join('');
  box.querySelectorAll('button[data-u]').forEach(b=>b.onclick=()=>invSend(b.dataset.u))}
function invSend(uid){if(!PRES.ch||!NET.room)return;const m=PRES.list.find(x=>x&&x.uid===uid);
  PRES.ch.send('inv',{to:uid,from:ME.uid,name:ME.name,code:NET.code,mode:NET.mode,id:Math.random().toString(36).slice(2,8)});
  INV.sent[uid]=Date.now();sfx('ui');toast('已邀請 '+((m&&m.name)||'玩家'));invRender();setTimeout(()=>{if($('#invBox').classList.contains('show'))invRender()},15100)}
function invRecv(d){if(!d||!ME||d.to!==ME.uid||d.from===ME.uid)return;if(NET.room||(state==='play'&&G))return;
  INV.pop=d;$('#invTxt').innerHTML='<b>'+esc(d.name||'玩家')+'</b> 邀請你加入房間<br><span class="code">'+esc(d.code)+'</span>　模式 '+esc(d.mode||'1v1');
  const e=$('#invPop');e.classList.remove('show');void e.offsetWidth;e.classList.add('show');sfx('ui');clearTimeout(INV.popT);INV.popT=setTimeout(()=>e.classList.remove('show'),20000)}
async function invAccept(){const d=INV.pop;$('#invPop').classList.remove('show');clearTimeout(INV.popT);if(!d||NET.room)return;if(state==='play'&&G){toast('請先結束目前的遊戲');return}
  sfx('ui');if(!NET.lobby)await enterLobby();if(!NET.room)joinRoom(d.code,false,false)}
$('#bRmInv').onclick=invOpen;$('#bInvClose').onclick=()=>{sfx('ui');invClose()};
$('#bInvYes').onclick=invAccept;$('#bInvNo').onclick=()=>{sfx('ui');$('#invPop').classList.remove('show');clearTimeout(INV.popT)};
// ---------- 全服聊天室 ----------
const CHAT={list:[],unread:0,open:false,ch:null,ready:false,last:0,
  guest:LOCAL?(()=>{try{return JSON.parse(sessionStorage.getItem('xfb_guest')||'null')}catch(_){return null}})():lsGet('xfb_guest',null),
  gkey:LOCAL?('g'+Math.random().toString(36).slice(2,10)):(lsGet('xfb_gkey',null)||(()=>{const k='g'+Math.random().toString(36).slice(2,12);lsSet('xfb_gkey',k);return k})())};
function chatSaveGuest(n){CHAT.guest=n;if(LOCAL){try{sessionStorage.setItem('xfb_guest',JSON.stringify(n))}catch(_){}}else lsSet('xfb_guest',n)}
async function chatEnsureGuest(){if(CHAT.guest)return CHAT.guest;
  if(LOCAL){const n=(lsGet('xfb_local_gseq',0)||0)+1;lsSet('xfb_local_gseq',n);chatSaveGuest(n);return n}
  try{const sb=await sbInit();const{data,error}=await sb.rpc('xfb_guest_no');if(!error&&data)chatSaveGuest(Number(data))}catch(_){}return CHAT.guest}
function chatName(){return ME?ME.name:(CHAT.guest?'訪客'+CHAT.guest:'訪客')}
function chatAdd(m,fresh){if(!m||m.id==null||typeof m.msg!=='string'||CHAT.list.some(x=>x.id===m.id))return;if(m.kind!=='bc')m.msg=censor(m.msg);CHAT.list.push(m);CHAT.list.sort((a,b)=>a.id-b.id);if(CHAT.list.length>80)CHAT.list.splice(0,CHAT.list.length-80);
  if(fresh){if(m.kind==='bc')chatBanner(m);else if(!CHAT.open&&!dockShown()&&!chatMine(m)){CHAT.unread++;chatBadge()}}
  chatRender()}
function chatMine(m){return ME?m.uid===ME.uid:(m.gkey&&m.gkey===CHAT.gkey)}
function chatDel(id){const i=CHAT.list.findIndex(x=>x.id===id);if(i>=0){CHAT.list.splice(i,1);chatRender()}}
function chatBadge(){const b=$('#chatBadge');if(!b)return;b.textContent=CHAT.unread>99?'99+':CHAT.unread;b.style.display=CHAT.unread?'':'none'}
function chatTime(t){const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
// ---------- 聊天室打碼 ----------
const CEN_CN=['幹你娘','幹您娘','幹林娘','操你媽的','操你媽','他媽的','媽的','你媽','你娘','娘的','幹',
  '婊子','破麻','母狗','狗娘養的','雜種','去死','死全家','去吃屎','吃屎','滾','閉嘴','胖子','肥豬','醜八怪',
  '支那','死同性戀','娘炮','娘砲','人妖','黑鬼','人渣','敗類','賤人','賤貨','賤',
  '做愛','打砲','打炮','約砲','約炮','上床','性交','口交','肛交','自慰','打手槍','尻槍','雞雞','屌','陰莖','陰道','陰毛','睪丸','奶子','巨乳',
  '色情','a片','謎片','成人片','黃片','裸照','脫光','內褲','處男','處女','強姦','強暴','性騷擾','援交','賣淫','妓女'];
// [字, 是否只擋完整單字]
const CEN_EN=[['fuck',0],['fxxk',0],['fk',1],['shit',0],['bitch',0],['bastard',1],['asshole',0],['dick',1],['cock',1],['pussy',1],['cunt',1],['slut',1],['whore',1],['porn',0],['sex',1],['nigger',0],['nigga',0],['retard',1],['av',1]];
const CEN_WL=['幹部','幹嘛','幹活','能幹','樹幹','骨幹','主幹','才幹','操場','操作','體操','節操','操心','滾動','垃圾桶',
  '上床睡覺','上床睡','早點上床','你媽媽','犯賤'];
const CEN_SEP='[^\\p{L}\\p{N}]*';
const cenEsc=c=>c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const CEN_RE=(()=>{try{
  const mk=w=>[...w].map(cenEsc).join(CEN_SEP);
  const cn=new RegExp('(?:'+CEN_CN.slice().sort((a,b)=>b.length-a.length).map(mk).join('|')+')','gu');
  const en=CEN_EN.map(([w,b])=>({re:new RegExp(mk(w),'gu'),b}));
  return{cn,en}}catch(_){return null}})();
function censor(s){
  if(typeof s!=='string'||!s||!CEN_RE)return s;
  // 比對用的副本：全形轉半形、轉小寫，長度與原文一一對應
  let n='';for(const ch of s.split('')){const c=ch.charCodeAt(0);n+=(c>=0xFF01&&c<=0xFF5E?String.fromCharCode(c-0xFEE0):ch).toLowerCase().slice(0,1)||ch}
  for(const w of CEN_WL){let i=n.indexOf(w);while(i>=0){n=n.slice(0,i)+''.repeat(w.length)+n.slice(i+w.length);i=n.indexOf(w,i+w.length)}}
  const mask=new Array(s.length).fill(false);let hit=false;
  const mark=(a,b)=>{for(let k=a;k<b;k++)if(!/[\s]/.test(s[k]))mask[k]=true;hit=true};
  CEN_RE.cn.lastIndex=0;let m;while((m=CEN_RE.cn.exec(n))){if(!m[0].length){CEN_RE.cn.lastIndex++;continue}mark(m.index,m.index+m[0].length)}
  const isW=c=>!!c&&/[a-z0-9]/.test(c);
  for(const{re,b}of CEN_RE.en){re.lastIndex=0;while((m=re.exec(n))){const a=m.index,e=a+m[0].length;if(!m[0].length){re.lastIndex++;continue}
    if(b&&(isW(n[a-1])||isW(n[e])))continue;mark(a,e)}}
  if(!hit)return s;let out='';for(let k=0;k<s.length;k++)out+=mask[k]?'＊':s[k];return out}

function chatRender(){const html=CHAT.list.length?CHAT.list.map(m=>m.kind==='bc'?'<div class="cm bc"><b>📢 全服廣播</b><span>'+esc(m.msg)+'</span><i>'+chatTime(m.created_at)+'</i></div>':
    '<div class="cm'+(chatMine(m)?' me':'')+(m.uid?'':' gs')+'">'+(m.title?'<em class="ct">「'+esc(m.title)+'」</em>':'')+'<b'+(m.ncol?(ncolOf(m.ncol)==='rainbow'?' class="rb"':' style="color:'+esc(ncolOf(m.ncol)||'')+'"'):'')+'>'+esc(m.name)+'</b><span>'+esc(m.msg)+'</span><i>'+chatTime(m.created_at)+'</i></div>').join(''):'<div class="empty">還沒有人說話，來打聲招呼吧！</div>';const html2=CHAT.err?'<div class="cm bc"><b>⚠️</b><span>'+esc(CHAT.err)+'</span></div>'+html:html;
  for(const box of[$('#chatList'),$('#dockList')]){if(!box)continue;const atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<40||!box.dataset.init;box.innerHTML=html2;if(atBottom||CHAT.forceDown){box.scrollTop=box.scrollHeight;box.dataset.init=1}}CHAT.forceDown=false;
  $('#chatMe').textContent='你的名字：'+chatName();
  const ad=!!(ME&&ME.admin);$('#chatAdm').style.display=ad?'':'none';$('#bChat').style.display=ad?'':'none'}
let bcT=0;function chatBanner(m){const e=$('#bcast');e.querySelector('span').textContent=m.msg;e.classList.remove('show');void e.offsetWidth;e.classList.add('show');sfx('bell');clearTimeout(bcT);bcT=setTimeout(()=>e.classList.remove('show'),Math.min(14000,6000+m.msg.length*120))}
async function chatStart(){if(CHAT.ch)return;if(!ME)chatEnsureGuest();
  if(LOCAL){const bc=new BroadcastChannel('xfb:chat');CHAT.ch=bc;CHAT.ready=true;
    for(const m of lsGet('xfb_local_chat',[]))chatAdd(m,false);
    bc.onmessage=ev=>{const d=ev.data;if(d.t==='ins')chatAdd(d.m,true);else if(d.t==='clr'){CHAT.list=[];chatRender()}};return}
  if(!(NET_CFG.url&&NET_CFG.key))return;
  let sb;try{sb=await sbInit()}catch(_){return}
  try{const{data,error}=await sb.from('xfb_chat').select('*').order('id',{ascending:false}).limit(60);if(error)chatErr(error);else{CHAT.err='';if(data)for(const m of data.reverse())chatAdd(m,false)}}catch(e){chatErr(e)}
  CHAT.ch=sb.channel('xfb-chat-db').on('postgres_changes',{event:'INSERT',schema:'public',table:'xfb_chat'},p=>{const m=p&&p.new;if(m&&m.id!=null&&typeof m.msg==='string')chatAdd(m,true);else chatFetchNew()})
    .on('postgres_changes',{event:'DELETE',schema:'public',table:'xfb_chat'},p=>{if(p.old&&p.old.id!=null)chatDel(p.old.id)})
    .subscribe(s=>{CHAT.ready=s==='SUBSCRIBED'})}
let chatFetching=false;
async function chatFetchNew(){if(LOCAL||chatFetching)return;chatFetching=true;
  try{const sb=await sbInit(),mx=CHAT.list.reduce((a,m)=>Math.max(a,m.id),0);
    const{data,error}=await sb.from('xfb_chat').select('*').gt('id',mx).order('id',{ascending:true}).limit(60);
    if(error)chatErr(error);else{if(CHAT.err){CHAT.err='';chatRender()}if(data)for(const m of data)chatAdd(m,mx>0)}}catch(e){chatErr(e)}chatFetching=false}
function chatErr(e){const t=(e&&e.message)||String(e);CHAT.err=/permission|denied|42501/i.test(t)?'讀不到聊天紀錄：資料表沒有開放讀取權限（請執行 xfb_chat_fix.sql）':'讀取聊天失敗：'+t;chatRender()}
let chatPollAt=0;setInterval(()=>{if(LOCAL||!CHAT.ch||document.hidden||state==='play')return;const now=Date.now();if(now-chatPollAt<(CHAT.ready?60000:8000))return;chatPollAt=now;chatFetchNew()},4000);
async function chatSend(inp){inp=inp||$('#chatIn');let msg=inp.value.trim(),bcMode=inp.id==='chatIn'&&$('#chatBc').checked&&ME&&ME.admin;if(!msg)return;
  if(msg.length>(bcMode?200:100)){toast('訊息太長了（最多 '+(bcMode?200:100)+' 字）');return}
  if(Date.now()-CHAT.last<1500){toast('說慢一點～');return}CHAT.last=Date.now();
  if(!ME)await chatEnsureGuest();
  if(!bcMode)msg=censor(msg);
  if(LOCAL){const pc=myCos(),m={id:Date.now(),created_at:new Date().toISOString(),uid:ME?ME.uid:null,gkey:ME?null:CHAT.gkey,name:bcMode?ME.name:chatName(),msg,kind:bcMode?'bc':'chat',title:pc.title,ncol:pc.ncol};
    const ls=lsGet('xfb_local_chat',[]);ls.push(m);lsSet('xfb_local_chat',ls.slice(-60));CHAT.ch.postMessage({t:'ins',m});inp.value='';CHAT.forceDown=true;chatAdd(m,bcMode);return}
  try{const sb=await sbInit();const r=bcMode?await sb.rpc('xfb_chat_broadcast',{p_msg:msg}):await sb.rpc('xfb_chat_send',{p_msg:msg,p_guest:ME?null:CHAT.guest,p_gkey:ME?null:CHAT.gkey});
    if(r.error)throw r.error;inp.value='';CHAT.forceDown=true;setTimeout(chatFetchNew,300);if(bcMode){$('#chatBc').checked=false;chatBcUI()}}
  catch(e){const t=(e&&e.message)||'';toast(/too fast/.test(t)?'說慢一點～':/not admin/.test(t)?'沒有管理員權限':/function|schema|relation/.test(t)?'聊天室還沒在 Supabase 設定好（請執行 xfb_chat.sql）':'傳送失敗：'+t)}}
async function chatClear(){if(!(ME&&ME.admin))return;if(!confirmTap('#chatClr'))return;
  if(LOCAL){lsSet('xfb_local_chat',[]);CHAT.list=[];CHAT.ch.postMessage({t:'clr'});chatRender();return}
  try{const sb=await sbInit();const r=await sb.rpc('xfb_chat_clear');if(r.error)throw r.error;CHAT.list=[];chatRender();toast('聊天室已清空')}catch(e){toast('清空失敗：'+((e&&e.message)||''))}}
function confirmTap(sel){const b=$(sel);if(b.dataset.arm==='1'){b.dataset.arm='';b.textContent='清空聊天室';return true}b.dataset.arm='1';b.textContent='再按一次確定清空';setTimeout(()=>{b.dataset.arm='';b.textContent='清空聊天室'},3000);return false}
function chatBcUI(){const on=$('#chatBc').checked;$('#chatIn').placeholder=on?'輸入全服廣播內容（所有人畫面上方都會跳出）':'輸入訊息…（最多 100 字）';$('#chatIn').maxLength=on?200:100;$('#chatRow').classList.toggle('bcm',on)}
function openChat(){CHAT.from=$('#room').classList.contains('show')?'room':'menu';CHAT.open=true;CHAT.unread=0;chatBadge();CHAT.forceDown=true;show('chat');chatRender();if(!CHAT.ch)chatStart()}
$('#bChat').onclick=()=>{sfx('ui');openChat()};
$('#bChatBack').onclick=()=>{sfx('ui');CHAT.open=false;if(CHAT.from==='room'&&NET.room&&!NET.started){show('room');renderRoom()}else show('menu')};
$('#chatSend').onclick=()=>{chatSend($('#chatIn'))};$('#dockSend').onclick=()=>{chatSend($('#dockIn'))};
$('#dockIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();chatSend($('#dockIn'))}});
$('#chatIn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();chatSend($('#chatIn'))}});
$('#chatBc').onchange=chatBcUI;$('#chatClr').onclick=()=>chatClear();
$('#bcast').onclick=()=>$('#bcast').classList.remove('show');
const DOCK={min:lsGet('xfb_dock_min',false),tight:false};
function dockHost(){return $('#room').classList.contains('show')?'room':'menu'}
function dockMove(id){const sc=$('#'+id),d=$('#chatDock'),mi=$('#dockMini');if(!sc||!d)return;if(d.parentNode!==sc){sc.appendChild(d);sc.appendChild(mi);CHAT.forceDown=true;if(typeof chatRender==='function')chatRender()}}
function dockShown(){return $('#'+dockHost()).classList.contains('show')&&!DOCK.min&&!DOCK.tight}
function dockLayout(){const d=$('#chatDock'),mini=$('#dockMini'),host=dockHost(),win=host==='room'?null:$('#menu .win');if(!d||(host==='menu'&&!win))return;
  d.style.width='';d.classList.remove('hid');const L=d.getBoundingClientRect().left||12;
  if(host==='room'){const tb=$('#room .tbar'),rb=$('#room .rbar');if(tb&&rb){d.style.top=Math.round(tb.getBoundingClientRect().bottom+12)+'px';d.style.bottom=Math.round(innerHeight-rb.getBoundingClientRect().top+14)+'px';mini.style.top=d.style.top}}else{d.style.top='';d.style.bottom='';mini.style.top=''}
  let wl;if(win)wl=win.getBoundingClientRect().left;else{wl=innerWidth;for(const c of $('#rmList').children){const r=c.getBoundingClientRect();if(r.width>0&&r.height>0)wl=Math.min(wl,r.left)}}
  const w=Math.floor(wl-L-14);
  DOCK.tight=w<150;if(!DOCK.tight)d.style.width=Math.min(280,w)+'px';
  const hide=DOCK.min||DOCK.tight;d.classList.toggle('hid',hide);mini.classList.toggle('hid',!hide);
  if(!hide&&CHAT.unread){CHAT.unread=0;chatBadge()}
  const fb=host==='menu'?$('#formBox'):null,ac=$('#acct');if(fb){const wr=win.getBoundingClientRect().right,R0=innerWidth-wr,ab=ac&&ac.offsetParent?ac.getBoundingClientRect().bottom:50,
    sr=Math.max(12,innerWidth-(ac&&ac.offsetParent?ac.getBoundingClientRect().right:innerWidth-12)),fw=Math.floor(R0-sr-14);
    fb.style.right=sr+'px';fb.style.top=Math.round(ab+22)+'px';fb.classList.toggle('sm',fw<150);fb.style.width=fw>=150?Math.min(230,fw)+'px':'';fb.style.display=fw<70?'none':'';
    const ig=$('#igBox');if(ig){ig.style.right=sr+'px';ig.style.bottom='max(14px,env(safe-area-inset-bottom))';ig.style.top='';ig.classList.toggle('sm',fw<150);ig.style.width=fw>=150?Math.min(230,fw)+'px':'';ig.style.display=fw<70?'none':'';
      if(ig.style.display===''){const fr=fb.style.display===''?fb.getBoundingClientRect().bottom:0;if(ig.getBoundingClientRect().top<fr+12){ig.classList.add('sm');if(ig.getBoundingClientRect().top<fr+8)ig.style.display='none'}}}}}
$('#bDockMin').onclick=()=>{sfx('ui');DOCK.min=true;lsSet('xfb_dock_min',true);dockLayout()};
$('#dockMini').onclick=()=>{sfx('ui');DOCK.min=false;lsSet('xfb_dock_min',false);dockLayout();if(DOCK.tight){openChat()}else{CHAT.forceDown=true;chatRender()}};
addEventListener('resize',()=>setTimeout(dockLayout,60));if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(dockLayout,60));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>dockLayout()).catch(()=>{});
setTimeout(()=>{chatStart();chatRender();dockLayout()},600);setInterval(()=>{if($('#menu').classList.contains('show')||$('#room').classList.contains('show')){fitScr();dockLayout()}},1500);


// ---------- 管理員 ----------
const AD={list:[],stats:null};
function fmtT(t){if(!t)return'—';const d=new Date(t);return(d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function adRenderStats(){const st=AD.stats||{};$('#adStats').innerHTML=[['註冊人數',st.users??'—'],['今天新註冊',st.today??'—'],['目前在線',PRES.n||0],['登入中的玩家',new Set(PRES.list.filter(m=>m.uid).map(m=>m.uid)).size],['在線訪客（未登入）',PRES.list.filter(m=>!m.uid).length],['總對戰場數',st.games??'—'],['全服金幣',st.coins??'—']].map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')+adVisitHtml()}
function adVisitHtml(){const v=AD.visits;if(v===undefined)return'';if(v&&v.err)return'<div class="vs">網頁造訪<b style="font-size:12px">'+esc(v.err)+'</b></div>';const f=x=>x==null?'—':Number(x).toLocaleString();return[['網頁總造訪',v&&v.total],['今天造訪',v&&v.today],['近 7 天造訪',v&&v.week],['不重複裝置',v&&v.devices],['今天不重複裝置',v&&v.today_devices]].map(([k,x])=>'<div class="vs">'+k+'<b>'+f(x)+'</b></div>').join('')}
async function adLoadVisits(){if(LOCAL){const v=lsGet('xfb_local_visits',[]),t0=new Date();t0.setHours(0,0,0,0);AD.visits={total:v.length,today:v.filter(t=>t>=+t0).length,week:v.filter(t=>Date.now()-t<6048e5).length,devices:1,today_devices:v.some(t=>t>=+t0)?1:0};adRenderStats();return}
  try{const sb=await sbInit();const{data,error}=await sb.rpc('xfb_visit_stats');if(error)throw error;AD.visits=data}catch(e){AD.visits={err:/function|schema/i.test((e&&e.message)||'')?'請先在 Supabase 執行 xfb_visits.sql':'讀取失敗'}}adRenderStats()}
function trackVisit(){try{if(sessionStorage.getItem('xfb_vis'))return;sessionStorage.setItem('xfb_vis','1')}catch(_){}
  if(LOCAL){const v=lsGet('xfb_local_visits',[]);v.push(Date.now());lsSet('xfb_local_visits',v.slice(-5000));return}
  if(!(NET_CFG.url&&NET_CFG.key))return;sbInit().then(sb=>sb.rpc('xfb_visit',{p_dkey:CHAT.gkey})).catch(()=>{})}
setTimeout(trackVisit,1500);
// ---------- 金幣商店（造型／大招特效／稱號與名字顏色／勝利動作） ----------
const SHOP_DEMO=false;
const SHOP_ITEMS=[
  {id:'skin:gold',cat:'skin',name:'金色傳說',price:300,desc:'全身衣服變成閃亮的金色'},
  {id:'skin:ice',cat:'skin',name:'冰霜',price:150,desc:'冰藍色系，看起來很冷靜'},
  {id:'skin:shadow',cat:'skin',name:'暗影',price:150,desc:'深紫色，像被黑霧附身'},
  {id:'skin:sakura',cat:'skin',name:'櫻花',price:150,desc:'粉紅色系，春天限定感'},
  {id:'fx:fire',cat:'fx',name:'煙火大會',price:200,desc:'放大招時頭上炸開煙火'},
  {id:'fx:bolt',cat:'fx',name:'雷霆萬鈞',price:200,desc:'放大招時天降閃電'},
  {id:'fx:petal',cat:'fx',name:'櫻吹雪',price:150,desc:'放大招時櫻花漫天飄落'},
  {id:'fx:coin',cat:'fx',name:'金幣雨',price:250,desc:'放大招時下起金幣雨'},
  {id:'title:地理大師',cat:'title',name:'地理大師',price:80},
  {id:'title:Bao粉',cat:'title',name:'Bao粉',price:80},
  {id:'title:作文高手',cat:'title',name:'作文高手',price:80},
  {id:'title:公民之光',cat:'title',name:'公民之光',price:80},
  {id:'title:體育健將',cat:'title',name:'體育健將',price:80},
  {id:'title:經濟學人',cat:'title',name:'經濟學人',price:80},
  {id:'title:貓奴',cat:'title',name:'貓奴',price:120},
  {id:'title:興附傳說',cat:'title',name:'興附傳說',price:200},
  {id:'ncol:gold',cat:'ncol',name:'金色',price:100,col:'#ffd23f'},
  {id:'ncol:pink',cat:'ncol',name:'粉紅',price:100,col:'#ff8ac8'},
  {id:'ncol:cyan',cat:'ncol',name:'青藍',price:100,col:'#5fe0ff'},
  {id:'ncol:red',cat:'ncol',name:'火紅',price:100,col:'#ff5a5a'},
  {id:'ncol:rainbow',cat:'ncol',name:'彩虹',price:300,col:'rainbow'},
  {id:'emote:67',cat:'emote',name:'6～7～',price:150,desc:'勝利時雙手上下比 67'},
  {id:'emote:thumb',cat:'emote',name:'讚啦！',price:100,desc:'勝利時比一個大大的讚'},
  {id:'emote:dance',cat:'emote',name:'勝利之舞',price:150,desc:'勝利時原地跳舞轉圈'},
  {id:'emote:taunt',cat:'emote',name:'就這？',price:150,desc:'勝利時嘲諷一下對手'}];
const SHOP_CATS=[['skin','角色造型'],['fx','大招特效'],['title','稱號'],['ncol','名字顏色'],['emote','勝利動作']];
const COS={owned:new Set(),eq:{},coins:0};
function cosLoadDemo(){const d=lsGet('xfb_cos_demo',null)||{owned:[],eq:{},coins:800};COS.owned=new Set(d.owned);COS.eq=d.eq||{};COS.coins=d.coins}
function cosSaveDemo(){lsSet('xfb_cos_demo',{owned:[...COS.owned],eq:COS.eq,coins:COS.coins})}
function cosFromProfile(p){if(SHOP_DEMO)return;COS.owned=new Set(Array.isArray(p.items)?p.items:[]);COS.eq=(p.equip&&typeof p.equip==='object')?p.equip:{};COS.coins=p.coins|0}
if(SHOP_DEMO)cosLoadDemo();
function myCos(){const q=COS.eq||{},ok=k=>q[k]&&COS.owned.has(k+':'+q[k])?q[k]:null;return{skin:ok('skin'),fx:ok('fx'),title:ok('title'),ncol:ok('ncol'),emote:ok('emote')}}
function itemById(id){return SHOP_ITEMS.find(i=>i.id===id)}
function ncolOf(id){const it=itemById('ncol:'+id);return it?it.col:null}
// 造型調色
const SKIN_RAMP={gold:['#3a2600','#8a6410','#d4a51c','#ffd84a','#fff2a8'],ice:['#0f2a44','#2a6a9a','#58b4e0','#a8e4ff','#eafaff'],shadow:['#120a1c','#2a1640','#4a2a6e','#7a4aa8','#b48ae0'],sakura:['#5a1a34','#a83a6a','#e66a9a','#ffa8c8','#ffe4ee']};
function skinPal(c,st){if(!st||!SKIN_RAMP[st]||!c)return c&&c.pal;c._sk=c._sk||{};if(c._sk[st])return c._sk[st];const R=SKIN_RAMP[st],o={};
  for(const k in c.pal){const v=c.pal[k];if(/skin|eye|mouth|teeth|lens|hair|blush/i.test(k)||typeof v!=='string'||v[0]!=='#'||v.length<7){o[k]=v;continue}
    const r=parseInt(v.slice(1,3),16),g=parseInt(v.slice(3,5),16),b=parseInt(v.slice(5,7),16),L=(.3*r+.59*g+.11*b)/255;o[k]=R[Math.max(0,Math.min(4,Math.round(L*4.6)))]}
  return c._sk[st]=o}
function applyCos(f,c){if(!f||!c)return;f.skin=c.skin||null;f.ttl=c.title||null;f.ncol=c.ncol||null;f.ufxId=c.fx||null;f.emoId=c.emote||null;if(f.skin&&f.char)f.pal=skinPal(f.char,f.skin)}
function nameCol(e,t){if(e&&e.ncol){const c=ncolOf(e.ncol);if(c==='rainbow')return 'hsl('+Math.floor((t||0)*160%360)+',100%,65%)';if(c)return c}return e===(G&&G.player)?'#ffd23f':'#fff'}
function drawTitleTag(g,ttl,X,y){g.font='7px '+FONT;g.textAlign='center';g.textBaseline='bottom';const s='「'+ttl+'」';g.fillStyle='#000';g.fillText(s,X+1,y+1);g.fillStyle='#ffcf73';g.fillText(s,X,y)}
// 大招特效（由計時器決定畫面，連線時每台手機畫出來都一樣）
function drawUltFx(g,e,ox,t){if(!(e.ufxT>0)||!e.ufxId)return;const k=1-e.ufxT/1.8,X=Math.round(cx(e)-ox),Y=Math.round(e.y),id=e.ufxId;g.save();
  if(id==='fire'){for(let b=0;b<4;b++){const st=b*.32,q=(k*1.8-st)/.7;if(q<0||q>1)continue;const bx=X+[-30,26,-8,40][b],by=Y-40-[10,22,34,6][b],r=4+q*26,cols=['#ff5a5a','#ffd23f','#5fe0ff','#ff8ac8'];
      g.globalAlpha=1-q;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;g.fillStyle=cols[(i+b)%4];g.fillRect(Math.round(bx+Math.cos(a)*r),Math.round(by+Math.sin(a)*r+q*q*8),2,2)}g.fillStyle='#fff';if(q<.2)g.fillRect(bx-2,by-2,4,4)}}
  else if(id==='bolt'){const fl=[0,.28,.55];for(const s0 of fl){const q=(k*1.8-s0)/.22;if(q<0||q>1)continue;g.globalAlpha=1-q;
      if(q<.35){g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,0,W,H)}let x=X+((s0*97)%30-15),y=0;g.fillStyle='#fff6a0';
      while(y<Y){const nx=x+((y*13+s0*50)%17-8),ny=y+10;for(let i=0;i<=10;i++){g.fillRect(Math.round(x+(nx-x)*i/10)-1,Math.round(y+i),3,1)}x=nx;y=ny}
      g.fillStyle='#ffffff';g.fillRect(X-6,Y-4,12,4)}}
  else if(id==='petal'||id==='coin'){const n=id==='petal'?26:22;for(let i=0;i<n;i++){const sd=(i*73%97)/97,px=X+(sd*180-90)+Math.sin(k*6+i)*8,py=-10+((k*1.8*(60+sd*50)+i*29)%(GROUND_Y+20));
      g.globalAlpha=Math.min(1,(1-k)*2.5);if(id==='petal'){g.fillStyle=i%3?'#ffb0cc':'#ffe4ee';g.fillRect(Math.round(px),Math.round(py),3,2);g.fillRect(Math.round(px)+1,Math.round(py)+2,1,1)}
      else{const w=Math.max(1,Math.round(Math.abs(Math.cos(k*12+i))*4));g.fillStyle='#c8962a';g.fillRect(Math.round(px)-(w>>1),Math.round(py),w,5);g.fillStyle='#ffd84a';g.fillRect(Math.round(px)-(w>>1),Math.round(py),Math.max(1,w-1),4)}}}
  g.restore()}
// 勝利動作
function emoteText(id,t){const k=t*6;return id==='67'?[Math.floor(k)%2?'6～':'7～','#c02a6a']:id==='thumb'?['讚啦！','#2a6a2a']:id==='dance'?['♪ ～ ♫','#7a3aa8']:id==='taunt'?['就這？','#c02a2a']:null}
function drawEmote(g,e,ox,t,noTxt){if(!(e.emoT>0)||!e.emoId)return;const X=Math.round(cx(e)-ox),top=Math.round(e.y)-(e.name?22:12)-(e.ttl?9:0),id=e.emoId,k=t*6;
  const bub=(txt0,col)=>{if(noTxt)return;g.font='9px '+FONT;const w=Math.ceil(g.measureText(txt0).width)+10;g.fillStyle='#14121f';g.fillRect(X-w/2-1,top-15,w+2,14);g.fillStyle='#fff';g.fillRect(X-w/2,top-14,w,12);g.fillRect(X-2,top-2,4,2);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(txt0,X,top-8)};
  if(id==='67'){const up=Math.floor(k)%2;g.fillStyle=(e.pal&&e.pal.skin)||'#e8b58b';g.fillRect(X-12,Math.round(e.y)+8-(up?6:0),4,4);g.fillRect(X+8,Math.round(e.y)+8-(up?0:6),4,4);bub(up?'6～':'7～','#c02a6a')}
  else if(id==='thumb'){const y=top-26+Math.round(Math.sin(t*8)*2);g.fillStyle='#14121f';g.fillRect(X-7,y,14,12);g.fillStyle='#f2c49a';g.fillRect(X-6,y+4,9,7);g.fillRect(X-3,y+1,3,4);g.fillStyle='#3a6ad8';g.fillRect(X+3,y+4,3,7);bub('讚啦！','#2a6a2a')}
  else if(id==='dance'){bub('♪ ～ ♫','#7a3aa8')}
  else if(id==='taunt'){bub('就這？','#c02a2a')}}
// ---------- 商店畫面 ----------
const SHOP={cat:'skin',ci:1,fxT:0,emoT:0,raf:0};
function shopOpen(){if(!SHOP_DEMO&&!ME){toast('登入後才能使用商店');openLogin&&openLogin();return}
  if(!SHOP_DEMO&&ME)COS.coins=ME.coins;SHOP.ci=Math.max(0,CHARS.findIndex((c,i)=>i===selOK()));show('shop');shopRender();cancelAnimationFrame(SHOP.raf);let last=performance.now();
  const loop=now=>{if(!$('#shop').classList.contains('show'))return;const dt=Math.min(.05,(now-last)/1000);last=now;SHOP.fxT=Math.max(0,SHOP.fxT-dt);SHOP.emoT=Math.max(0,SHOP.emoT-dt);shopStage(now/1000);SHOP.raf=requestAnimationFrame(loop)};SHOP.raf=requestAnimationFrame(loop)}
function shopStage(t){const cv=$('#shopCv'),rc=cv.getBoundingClientRect(),dpr=Math.min(3,window.devicePixelRatio||1),BW=Math.max(140,Math.round(rc.width*dpr)),BH=Math.max(102,Math.round(rc.height*dpr));
  if(cv.width!==BW||cv.height!==BH){cv.width=BW;cv.height=BH}
  const SW=140,SH=102;if(!SHOP.off)SHOP.off=mk(SW,SH);const[oc,g]=SHOP.off;g.imageSmoothingEnabled=false;g.clearRect(0,0,SW,SH);
  const grd=g.createLinearGradient(0,0,0,SH);grd.addColorStop(0,'#2a2f6a');grd.addColorStop(1,'#5a3a7a');g.fillStyle=grd;g.fillRect(0,0,SW,SH);
  g.fillStyle='#14121f';g.fillRect(0,SH-12,SW,12);g.fillStyle='#3b3360';g.fillRect(0,SH-12,SW,2);
  const c=CHARS[SHOP.ci],cos=shopPreviewCos(),e=baseBody({kind:'teacher',char:c,name:'',x:SW/2-7,y:SH-12-34,w:14,h:34,pal:c.pal,face:1,onGround:true});applyCos(e,cos);
  e.ufxT=SHOP.fxT;e.emoT=SHOP.emoT;e.walkT=t;if(e.emoT>0&&e.emoId==='dance'){e.y-=Math.round(Math.abs(Math.sin(t*9))*6);e.face=Math.floor(t*3)%2?1:-1}
  drawTeacher(g,e,0,t);if(e.ufxT>0)drawUltFx(g,e,0,t);if(e.emoT>0)drawEmote(g,Object.assign({},e,{name:'x',ttl:cos.title}),0,t,true);
  const G2=cv.getContext('2d');G2.imageSmoothingEnabled=false;G2.drawImage(oc,0,0,BW,BH);
  const k=BW/SW,F=n=>Math.round(n*k)+'px '+FONT,X=cx(e)*k,T=(s0,x,y,col,sz,al)=>{G2.font=F(sz);G2.textAlign=al||'center';G2.textBaseline='bottom';G2.lineWidth=Math.max(2,k*.9);G2.strokeStyle='#14121f';G2.lineJoin='round';G2.strokeText(s0,x,y);G2.fillStyle=col;G2.fillText(s0,x,y)};
  const nm=SHOP_DEMO?'你的名字':(ME?ME.name:'玩家'),ny=(e.y-3)*k;T(nm,X,ny,nameCol({ncol:cos.ncol},t),7);let topY=ny-7.5*k;
  if(cos.title){T('「'+cos.title+'」',X,topY,'#ffcf73',6);topY-=6.5*k}
  if(e.emoT>0){const et=emoteText(e.emoId,t);if(et){G2.font=F(7);const w=G2.measureText(et[0]).width+6*k,h=10*k,bx=X-w/2,by=topY-h-3*k;
    G2.fillStyle='#14121f';G2.fillRect(bx-k,by-k,w+2*k,h+2*k);G2.fillStyle='#fff';G2.fillRect(bx,by,w,h);G2.fillRect(X-1.5*k,by+h,3*k,2*k);
    G2.fillStyle=et[1];G2.textAlign='center';G2.textBaseline='middle';G2.fillText(et[0],X,by+h/2+k*.3)}}
  T(c.name,4*k,13*k,'#ffd23f',8,'left')}
function shopPreviewCos(){const c=myCos();if(SHOP.try){const[cat,v]=SHOP.try.split(':');c[cat==='ncol'?'ncol':cat]=v}return c}
function shopRender(){$('#shopCoins').textContent=COS.coins;
  $('#shopTabs').innerHTML=SHOP_CATS.map(([k,n])=>'<button class="chip'+(SHOP.cat===k?' on':'')+'" data-c="'+k+'">'+n+'</button>').join('');
  const eq=COS.eq||{};
  $('#shopList').innerHTML=SHOP_ITEMS.filter(i=>i.cat===SHOP.cat).map(i=>{const own=COS.owned.has(i.id),v=i.id.split(':').slice(1).join(':'),on=own&&eq[i.cat]===v;
    const sw=i.cat==='ncol'?'<em class="sw'+(i.col==='rainbow'?' rb':'')+'" style="background:'+(i.col==='rainbow'?'':i.col)+'"></em>':i.cat==='title'?'<em class="tt">「'+esc(i.name)+'」</em>':'';
    return '<div class="si'+(on?' on':'')+(own?' own':'')+'" data-id="'+esc(i.id)+'">'+sw+'<b>'+esc(i.name)+'</b>'+(i.desc?'<span>'+esc(i.desc)+'</span>':'')+
      '<div class="sb"><button class="chip try" data-a="try">試看</button>'+(own?'<button class="chip '+(on?'':'on')+'" data-a="eq">'+(on?'卸下':'裝備')+'</button>':'<button class="chip buy" data-a="buy">🪙 '+i.price+'</button>')+'</div></div>'}).join('');
  $('#shopCats').textContent='';$('#shopHint').textContent=SHOP_DEMO?'預覽版：送你 800 枚測試金幣':'金幣靠連線對戰贏得（每勝 +5）'}
function shopTry(id){const it=itemById(id);SHOP.try=id;if(it.cat==='fx')SHOP.fxT=1.8;if(it.cat==='emote')SHOP.emoT=2.4;clearTimeout(SHOP.tt);SHOP.tt=setTimeout(()=>{SHOP.try=null},it.cat==='fx'||it.cat==='emote'?2400:3500)}
async function shopBuy(id){const it=itemById(id);if(!it||COS.owned.has(id))return;if(COS.coins<it.price){toast('金幣不夠（還差 '+(it.price-COS.coins)+'）');sfx('ui');return}
  if(SHOP_DEMO){COS.coins-=it.price;COS.owned.add(id);cosSaveDemo()}
  else{try{const sb=await sbInit();const{data,error}=await sb.rpc('xfb_buy',{p_item:id});if(error)throw error;COS.coins=data;ME.coins=data;COS.owned.add(id);updAcct()}catch(e){toast('購買失敗：'+((e&&e.message)||''));return}}
  sfx('bell');toast('買到了「'+it.name+'」！');await shopEquip(id,true);shopRender()}
async function shopEquip(id,force){const it=itemById(id);const v=id.split(':').slice(1).join(':'),eq=Object.assign({},COS.eq);
  if(eq[it.cat]===v&&!force)delete eq[it.cat];else eq[it.cat]=v;
  if(SHOP_DEMO){COS.eq=eq;cosSaveDemo()}else{try{const sb=await sbInit();const{error}=await sb.rpc('xfb_equip',{p_equip:eq});if(error)throw error;COS.eq=eq}catch(e){toast('裝備失敗：'+((e&&e.message)||''));return}}
  sfx('ui');shopRender()}
$('#shopTabs').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;sfx('ui');SHOP.cat=b.dataset.c;shopRender()});
$('#shopList').addEventListener('click',e=>{const b=e.target.closest('[data-a]'),row=e.target.closest('.si');if(!b||!row)return;const id=row.dataset.id;
  if(b.dataset.a==='try'){sfx('ui');shopTry(id)}else if(b.dataset.a==='buy')shopBuy(id);else shopEquip(id)});
$('#shopPrev').onclick=()=>{sfx('ui');do{SHOP.ci=(SHOP.ci-1+CHARS.length)%CHARS.length}while(!unlocked(CHARS[SHOP.ci]))};
$('#shopNext').onclick=()=>{sfx('ui');do{SHOP.ci=(SHOP.ci+1)%CHARS.length}while(!unlocked(CHARS[SHOP.ci]))};
$('#shopUlt').onclick=()=>{sfx('cutIn');SHOP.fxT=1.8};$('#shopEmo').onclick=()=>{sfx('ui');SHOP.emoT=2.4};
$('#bShop').onclick=()=>{sfx('ui');shopOpen()};const SHOP_ON=true;if(!SHOP_ON&&!SHOP_DEMO)$('#bShop').style.display='none';$('#bShopBack').onclick=()=>{sfx('ui');show('menu')};

function adRenderList(){const q=$('#adSearch').value.trim().toLowerCase(),on=new Set(PRES.list.filter(m=>m.uid).map(m=>m.uid));
  const rows=AD.list.filter(u=>!q||u.username.toLowerCase().includes(q));
  $('#adList').innerHTML=rows.length?'<table class="ad"><tr><th>名稱</th><th>金幣</th><th>勝場</th><th>場數</th><th>註冊</th><th>最後登入</th><th></th></tr>'+rows.map(u=>
    '<tr data-id="'+esc(u.id)+'"><td>'+(on.has(u.id)?'<i class="dot" title="在線"></i>':'')+'<input class="nm" data-f="username" value="'+esc(u.username)+'" maxlength="12">'+(u.is_admin?' ★':'')+'</td>'+
    '<td><input type="number" data-f="coins" value="'+u.coins+'" min="0"></td><td><input type="number" data-f="wins" value="'+u.wins+'" min="0"></td><td><input type="number" data-f="games" value="'+u.games+'" min="0"></td>'+
    '<td class="tm">'+fmtT(u.created_at)+'</td><td class="tm">'+fmtT(u.last_sign_in_at)+'</td>'+
    '<td><button class="chip" data-a="save">儲存</button>'+(ME&&u.id===ME.uid?'':'<button class="chip del" data-a="del">刪除</button>')+'</td></tr>').join('')+'</table>':'<div class="empty">沒有符合的玩家</div>'}
async function adLoad(keep){const m=$('#adMsg');if(!keep)m.textContent='讀取中…';
  adLoadVisits();try{AD.list=await AUTH.adminList();AD.stats=await AUTH.adminStats(AD.list);if(!keep)m.textContent='';adRenderStats();adRenderList()}
  catch(e){m.textContent=/admin|permission|not find|function/i.test(e.message)?'沒有管理員權限，或還沒在 Supabase 執行管理員 SQL':'讀取失敗：'+e.message}}
function openAdmin(){if(!ME||!ME.admin)return;show('admin');adRenderStats();adLoad()}
$('#bAdBack').onclick=()=>{show('menu');updAcct()};$('#bAdRefresh').onclick=()=>{sfx('ui');adLoad()};
$('#adSearch').addEventListener('input',adRenderList);
$('#adList').addEventListener('input',e=>{const tr=e.target.closest('tr');if(tr)tr.classList.add('chg')});
$('#adList').addEventListener('click',async e=>{const b=e.target.closest('button[data-a]');if(!b)return;const tr=b.closest('tr'),id=tr.dataset.id,m=$('#adMsg');sfx('ui');
  if(b.dataset.a==='save'){const g=f=>tr.querySelector('[data-f="'+f+'"]').value,v={username:g('username').trim(),coins:Math.max(0,parseInt(g('coins'))||0),wins:Math.max(0,parseInt(g('wins'))||0),games:Math.max(0,parseInt(g('games'))||0)};
    if(v.username.length<2||v.username.length>12||/[\s<>]/.test(v.username)){m.textContent='名稱要 2～12 字、不能有空白或 < >';return}
    try{await AUTH.adminUpdate(id,v);tr.classList.remove('chg');m.textContent='已儲存：'+v.username;if(ME&&id===ME.uid)Object.assign(ME,{name:v.username,coins:v.coins,wins:v.wins,games:Math.max(v.games,v.wins)});const u=AD.list.find(x=>x.id===id);if(u)Object.assign(u,v);AD.stats=await AUTH.adminStats(AD.list).catch(()=>AD.stats);adRenderStats()}catch(err){m.textContent='儲存失敗：'+err.message}}
  else if(b.dataset.a==='del'){if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='確定刪除？';setTimeout(()=>{b.classList.remove('sure');b.textContent='刪除'},3000);return}
    const nm=tr.querySelector('[data-f="username"]').value;try{await AUTH.adminDelete(id);m.textContent='已刪除帳號：'+nm;adLoad(true)}catch(err){m.textContent='刪除失敗：'+err.message}}});
$('#bAdGive').onclick=async()=>{const b=$('#bAdGive'),n=parseInt($('#adGive').value)||0,m=$('#adMsg');if(!n)return;sfx('ui');
  if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='確定？';setTimeout(()=>{b.classList.remove('sure');b.textContent='發送'},3000);return}
  b.classList.remove('sure');b.textContent='發送';try{const c=await AUTH.adminGiveAll(n);m.textContent=(n>0?'已發給 ':'已扣除 ')+c+' 位玩家各 '+Math.abs(n)+' 金幣';adLoad(true)}catch(err){m.textContent='發送失敗：'+err.message}};

let afterLogin=null;
function openLogin(next){afterLogin=next||null;$('#lgMsg').textContent=LOCAL?'本機測試模式：帳號只存在這個瀏覽器':'';show('login')}
async function doAuth(up){const m=$('#lgMsg');m.textContent='處理中…';try{await(up?AUTH.signUp:AUTH.signIn)($('#lgName').value,$('#lgPw').value);m.textContent='';$('#lgPw').value='';updAcct();if(afterLogin){const f=afterLogin;afterLogin=null;f()}else show('menu')}catch(e){m.textContent=e.message||'發生錯誤'}}
$('#bLogin').onclick=()=>doAuth(false);$('#bSignup').onclick=()=>doAuth(true);$('#bLgBack').onclick=()=>show('menu');
$('#lgPw').addEventListener('keydown',e=>{if(e.key==='Enter')doAuth(false)});
$('#bOnline').onclick=()=>{if(!ME)openLogin(enterLobby);else enterLobby()};
$('#bOnBack').onclick=()=>{leaveLobby();show('menu')};
$('#bOnChar').onclick=()=>{selMode='online';buildCards();show('sel')};
$('#bJoin').onclick=()=>{sfx('ui');joinRoom($('#joinCode').value,false,false)};
$('#bQCancel').onclick=()=>{sfx('ui');cancelQueue()};
$('#bRmLeave').onclick=()=>{sfx('ui');leaveRoom()};
$('#bRmChar').onclick=()=>{selMode='room';buildCards();show('sel')};
$('#bRmTeam').onclick=()=>{sfx('ui');const ts=assignTeams(NET.members,NET.mode),i=NET.members.findIndex(m=>m.uid===ME.uid);NET.myTeam=(ts[i]===1?2:1);NET.room.track(roomMeta())};
$('#bRmStart').onclick=()=>{sfx('ui');NET.ready=!NET.ready;if(NET.room)NET.room.track(roomMeta());renderRoom();if(NET.host)setTimeout(readyCheck,150)};
$('#bRsLobby').onclick=()=>{if(NET.room)leaveRoom(true);enterLobby()};$('#bRsMenu').onclick=()=>{if(NET.room)leaveRoom(true);leaveLobby();show('menu')};$('#bRsRoom').onclick=()=>{sfx('ui');if(!NET.room){enterLobby();return}show('room');renderRoom()};
$('#bBoard').onclick=async()=>{show('board');const b=$('#bdList'),tp=$('#bdTop'),mb=$('#bdMe');b.innerHTML='<div class="empty">讀取中…</div>';tp.innerHTML='';mb.innerHTML='';
  try{const rows=await AUTH.board();const nm=r=>esc(r.username);
    const t=i=>rows[i]?'<b>'+nm(rows[i])+'</b><i>'+rows[i].wins+' 勝・'+rows[i].games+' 場</i>':'<b>—</b><i>虛位以待</i>';
    tp.innerHTML='<div class="bdc g1"><em>♛ 1</em>'+t(0)+'</div><div class="bdr2"><div class="bdc g2"><em>2</em>'+t(1)+'</div><div class="bdc g3"><em>3</em>'+t(2)+'</div></div>';
    const row=(r,i,me)=>'<div class="bdr'+(me?' me':'')+'"><span>'+(i+1)+'</span><span>'+nm(r)+(me?'（你）':'')+'</span><span>'+r.wins+'</span><span>'+r.games+'</span><span>'+r.coins+'</span></div>';
    b.innerHTML=rows.slice(3).map((r,i)=>row(r,i+3,ME&&r.username===ME.name)).join('')||(rows.length?'':'<div class="empty">還沒有人上榜，快去連線對戰拿下第一勝！</div>');
    if(ME){const k=rows.findIndex(r=>r.username===ME.name);mb.innerHTML=k>=0?row(rows[k],k,true):'<div class="bdr me"><span>—</span><span>'+esc(ME.name)+'（你）</span><span>'+ME.wins+'</span><span></span><span>'+ME.coins+'</span></div>'}}
  catch(e){b.innerHTML='<div class="empty">讀取失敗：'+esc(e.message)+'</div>'}};
$('#bBdBack').onclick=()=>show('menu');
AUTH.restore().then(updAcct);updAcct();

requestAnimationFrame(loop);

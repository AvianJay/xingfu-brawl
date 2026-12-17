// =====================================================================
// ================= 連線、登入、排行榜、金幣 =================
// =====================================================================
// 把 Supabase 專案的網址與 anon key 填進來就會使用線上伺服器；
// 留空時是「本機測試模式」：同一台電腦開兩個分頁就能互相對戰（帳號存在瀏覽器）。
const NET_CFG={url:'https://fastixpasptbvyoexyzp.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZhc3RpeHBhc3B0YnZ5b2V4eXpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5OTA4NTQsImV4cCI6MjExMjU2Njg1NH0.MezY6BTTMfLzYp1aID5nHpSHBaqN5Oi1cveEiIFrNsQ'};
const LOCAL=!NET_CFG.url||location.hash==='#local';
const MODES={'1v1':{n:2,teams:[1,2],label:'1v1'},'2v2':{n:4,teams:[1,1,2,2],label:'2v2'},'1v1v1':{n:3,teams:[1,2,3],label:'3人亂鬥'},'1v1v1v1':{n:4,teams:[1,2,3,4],label:'4人亂鬥'},'1v1v1v1v1':{n:5,teams:[1,2,3,4,5],label:'5人亂鬥'}};
const TEAMCOL={1:'#ffd23f',2:'#5fb8ff',3:'#ff6a6a',4:'#7aff9a',5:'#d58aff'};
const GAME_VER='3.0';// 改版時跟 index.html 的 ?v= 一起加，房間裡版本不同會提醒
const STOCKS=3,MATCH_TIME=180,IN_HEARTBEAT=200,IN_TIMEOUT=700;
function snapEvery(){return NET.snapEvery||4}
// 每位玩家自己的輸入頻道：輸入只送給房主，不再廣播給所有人
function inChOpen(players){inChClose();const code=NET.code;if(!code)return;NET.inStart=performance.now();
  if(NET.role==='host'){for(const p of players)if(p.uid!==ME.uid)NET.inChs.push(joinChannel('xfb-in-'+code+'-'+p.uid,'h'+ME.uid,{onMsg:(e,d)=>{if(e==='in')roomMsg('in',d)}}))}
  else NET.inCh=joinChannel('xfb-in-'+code+'-'+ME.uid,'c'+ME.uid,{onReady:()=>{NET.inReady=true}})}
// ===== 手機直連（WebRTC）：對戰資料直接在玩家之間傳，連不上才走 Supabase =====
const RTC_CFG={iceServers:[{urls:'stun:stun.cloudflare.com:3478'},{urls:'stun:stun.l.google.com:19302'}]};
function p2pSupported(){return typeof RTCPeerConnection==='function'}
function p2pRecv(fromUid,raw){const go=()=>{let m;try{m=JSON.parse(raw)}catch(_){return}
    if(m.e==='snap'&&NET.role==='client'){NET.p2pSnapAt=performance.now();applySnap(m.d)}
    else if(m.e==='in'&&NET.role==='host')roomMsg('in',m.d)};
  if(LOCAL&&window.__loss&&Math.random()<window.__loss)return;const L=LOCAL?(window.__lag||0)+(window.__jit?Math.random()*window.__jit:0):0;if(L)setTimeout(go,L);else go()}
function p2pPeer(uid){const P={uid,pc:new RTCPeerConnection(RTC_CFG),dc:null,open:false,qIce:[],t0:performance.now()};NET.peers[uid]=P;
  P.pc.onicecandidate=ev=>{if(ev.candidate&&NET.room)NET.room.send('rtc',{to:uid,from:ME.uid,k:'ice',c:ev.candidate.toJSON()})};
  P.pc.onconnectionstatechange=()=>{const st=P.pc.connectionState;if(st==='failed'||st==='closed'){P.open=false;p2pStatus()}};
  return P}
function p2pBindDc(P,dc){P.dc=dc;dc.onopen=()=>{P.open=true;P.was=true;p2pStatus()};dc.onclose=()=>{P.open=false;p2pStatus()};dc.onmessage=ev=>p2pRecv(P.uid,ev.data)}
async function p2pStart(players){if(NET.role!=='host'||!p2pSupported())return;p2pClose();NET.peers={};NET.p2pTry={};
  for(const pl of players)if(pl.uid!==ME.uid)p2pOffer(pl)}
// 直連逾時或斷線時房主重新發起，每位玩家最多重試 3 次
function p2pRetry(){if(NET.role!=='host'||!p2pSupported()||!NET.p2pTry)return;const now=performance.now();
  for(const pl of NET.players){if(pl.uid===ME.uid||p2pOpenTo(pl.uid)||!NET.members.some(m=>m.uid===pl.uid))continue;const P=NET.peers[pl.uid];if(P&&now-P.t0<8000&&!P.was)continue;
    const n=NET.p2pTry[pl.uid]||0;if(n>=3)continue;NET.p2pTry[pl.uid]=n+1;if(P){try{P.dc&&P.dc.close()}catch(_){}try{P.pc.close()}catch(_){}}p2pOffer(pl)}}
async function p2pOffer(pl){{try{const P=p2pPeer(pl.uid);p2pBindDc(P,P.pc.createDataChannel('g',{ordered:false,maxRetransmits:0}));
    const off=await P.pc.createOffer();await P.pc.setLocalDescription(off);NET.room&&NET.room.send('rtc',{to:pl.uid,from:ME.uid,k:'offer',sdp:P.pc.localDescription.toJSON()})}catch(e){}}}
async function p2pSignal(d){if(!d||d.to!==ME.uid||!NET.peers)return;try{
  if(d.k==='offer'&&NET.role==='client'){if(NET.peers[d.from])try{NET.peers[d.from].pc.close()}catch(_){}const P=p2pPeer(d.from);P.pc.ondatachannel=ev=>p2pBindDc(P,ev.channel);
    await P.pc.setRemoteDescription(d.sdp);for(const c of P.qIce)try{await P.pc.addIceCandidate(c)}catch(_){}P.qIce=[];const ans=await P.pc.createAnswer();await P.pc.setLocalDescription(ans);
    NET.room&&NET.room.send('rtc',{to:d.from,from:ME.uid,k:'answer',sdp:P.pc.localDescription.toJSON()})}
  else if(d.k==='answer'){const P=NET.peers[d.from];if(P&&!P.pc.currentRemoteDescription){await P.pc.setRemoteDescription(d.sdp);for(const c of P.qIce)try{await P.pc.addIceCandidate(c)}catch(_){}P.qIce=[]}}
  else if(d.k==='ice'){const P=NET.peers[d.from];if(!P)return;if(P.pc.remoteDescription)await P.pc.addIceCandidate(d.c);else P.qIce.push(d.c)}}catch(e){}}
function p2pClose(){for(const k in NET.peers||{}){const P=NET.peers[k];try{P.dc&&P.dc.close()}catch(_){}try{P.pc.close()}catch(_){}}NET.peers={}}
function p2pOpenTo(uid){const P=NET.peers&&NET.peers[uid];return!!(P&&P.open&&P.dc&&P.dc.readyState==='open')}
function p2pSend(uid,e,d,raw){const P=NET.peers[uid];try{if(e==='snap'&&P.dc.bufferedAmount>65536)return true;P.dc.send(raw||JSON.stringify({e,d}));return true}catch(_){P.open=false;return false}}
function p2pStatus(){if(!G||!G.online)return;const others=NET.players.filter(p=>p.uid!==ME.uid);
  const n=NET.role==='host'?others.filter(p=>p2pOpenTo(p.uid)).length:(Object.keys(NET.peers).some(k=>p2pOpenTo(k))?1:0),tot=NET.role==='host'?others.length:1;NET.p2pN=n;NET.p2pTot=tot}
function inChClose(){p2pClose();for(const c of NET.inChs||[])try{c.leave()}catch(_){}NET.inChs=[];if(NET.inCh)try{NET.inCh.leave()}catch(_){}NET.inCh=null;NET.inReady=false}
let SB=null,ME=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('無法載入連線元件'));document.head.appendChild(s)})}
async function sbInit(){if(SB)return SB;if(!window.supabase)await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js');
  SB=window.supabase.createClient(NET_CFG.url,NET_CFG.key,{realtime:{params:{eventsPerSecond:60}}});return SB}
function emailOf(name){const b=new TextEncoder().encode(name.trim().toLowerCase());let h='';for(const x of b)h+=x.toString(16).padStart(2,'0');return 'u'+h+'@xfb.game'}

// ---------- 帳號 ----------
const LOCAL_ADMIN=n=>/^jayvan$/i.test(n);
const AUTH={
  async restore(){
    if(LOCAL){const s=lsGet('xfb_local_session',null);if(s){const u=lsGet('xfb_local_users',{})[s];if(u)ME={uid:u.uid,name:s,coins:u.coins,wins:u.wins,games:u.games,admin:LOCAL_ADMIN(s)}}return ME}
    try{const sb=await sbInit();const{data}=await sb.auth.getSession();if(data&&data.session)await AUTH.loadProfile(data.session.user)}catch(_){}return ME},
  async loadProfile(user){const sb=await sbInit();let{data:p}=await sb.from('xfb_profiles').select('*').eq('id',user.id).maybeSingle();
    if(!p){const name=(user.user_metadata&&user.user_metadata.username)||'玩家';const r=await sb.from('xfb_profiles').insert({id:user.id,username:name}).select().single();if(r.error)throw new Error(r.error.message.includes('duplicate')?'這個名稱已被使用':r.error.message);p=r.data}
    ME={uid:user.id,name:p.username,coins:p.coins,wins:p.wins,games:p.games,admin:false};try{unlSync(p.unlocks)}catch(_){}try{cosFromProfile(p)}catch(_){}
    try{const{data:ad}=await sb.rpc('xfb_is_admin');ME.admin=ad===true}catch(_){}
    return ME},
  check(name,pw){name=(name||'').trim();if(name.length<2||name.length>12)throw new Error('帳號名稱要 2～12 個字');if(/[\s<>]/.test(name))throw new Error('名稱不能有空白或 < >');if((pw||'').length<6)throw new Error('密碼至少 6 碼');return name},
  async signUp(name,pw){name=AUTH.check(name,pw);
    if(LOCAL){const us=lsGet('xfb_local_users',{});if(us[name])throw new Error('這個名稱已被使用');us[name]={pw,uid:'L'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),coins:0,wins:0,games:0};lsSet('xfb_local_users',us);return AUTH.signIn(name,pw)}
    const sb=await sbInit();const{data:dup}=await sb.from('xfb_profiles').select('id').eq('username',name).maybeSingle();if(dup)throw new Error('這個名稱已被使用');
    const{data,error}=await sb.auth.signUp({email:emailOf(name),password:pw,options:{data:{username:name}}});if(error)throw new Error(error.message.includes('registered')?'這個名稱已被使用':error.message);
    if(!data.session)throw new Error('註冊成功，但伺服器要求信箱驗證：請到 Supabase 關閉「Confirm email」後再登入');return AUTH.loadProfile(data.user)},
  async signIn(name,pw){name=AUTH.check(name,pw);
    if(LOCAL){const u=lsGet('xfb_local_users',{})[name];if(!u||u.pw!==pw)throw new Error('帳號或密碼錯誤');lsSet('xfb_local_session',name);ME={uid:u.uid,name,coins:u.coins,wins:u.wins,games:u.games,admin:LOCAL_ADMIN(name)};return ME}
    const sb=await sbInit();const{data,error}=await sb.auth.signInWithPassword({email:emailOf(name),password:pw});if(error)throw new Error('帳號或密碼錯誤');return AUTH.loadProfile(data.user)},
  async signOut(){if(LOCAL)lsSet('xfb_local_session',null);else{try{(await sbInit()).auth.signOut()}catch(_){}}ME=null},
  async report(won){if(!ME)return;
    if(LOCAL){const us=lsGet('xfb_local_users',{});const u=us[ME.name];if(!u)return;u.games++;if(won){u.wins++;u.coins+=5}lsSet('xfb_local_users',us);Object.assign(ME,{coins:u.coins,wins:u.wins,games:u.games});return}
    try{const sb=await sbInit();const{data}=await sb.rpc('xfb_report',{won});if(data)Object.assign(ME,{coins:data.coins,wins:data.wins,games:data.games})}catch(_){}},
  async adminList(){if(LOCAL){const us=lsGet('xfb_local_users',{});return Object.entries(us).map(([n,u])=>({id:u.uid,username:n,coins:u.coins,wins:u.wins,games:u.games,created_at:new Date(parseInt(u.uid.slice(1,9),36)||Date.now()).toISOString(),last_sign_in_at:null,is_admin:LOCAL_ADMIN(n)}))}
    const sb=await sbInit();const{data,error}=await sb.rpc('xfb_admin_list');if(error)throw new Error(error.message);return data||[]},
  async adminStats(list){if(LOCAL){return{users:list.length,today:list.filter(u=>Date.now()-Date.parse(u.created_at)<864e5).length,games:list.reduce((a,u)=>a+u.games,0),coins:list.reduce((a,u)=>a+u.coins,0)}}
    const sb=await sbInit();const{data,error}=await sb.rpc('xfb_admin_stats');if(error)throw new Error(error.message);return data},
  async adminUpdate(id,v){if(LOCAL){const us=lsGet('xfb_local_users',{});const old=Object.keys(us).find(n=>us[n].uid===id);if(!old)throw new Error('找不到玩家');
      if(v.username!==old){if(us[v.username])throw new Error('這個名稱已被使用');us[v.username]=us[old];delete us[old]}Object.assign(us[v.username],{coins:v.coins,wins:v.wins,games:Math.max(v.games,v.wins)});lsSet('xfb_local_users',us);return}
    const sb=await sbInit();const{error}=await sb.rpc('xfb_admin_update',{p_id:id,p_username:v.username,p_coins:v.coins,p_wins:v.wins,p_games:v.games});if(error)throw new Error(error.message.includes('duplicate')?'這個名稱已被使用':error.message)},
  async adminGiveAll(n){if(LOCAL){const us=lsGet('xfb_local_users',{});for(const k in us)us[k].coins=Math.max(0,us[k].coins+n);lsSet('xfb_local_users',us);return Object.keys(us).length}
    const sb=await sbInit();const{data,error}=await sb.rpc('xfb_admin_give_all',{p_amount:n});if(error)throw new Error(error.message);return data},
  async adminDelete(id){if(LOCAL){const us=lsGet('xfb_local_users',{});const k=Object.keys(us).find(n=>us[n].uid===id);if(k)delete us[k];lsSet('xfb_local_users',us);return}
    const sb=await sbInit();const{error}=await sb.rpc('xfb_admin_delete',{p_id:id});if(error)throw new Error(error.message.includes('self')?'不能刪除自己':error.message)},
  async board(){if(LOCAL){const us=lsGet('xfb_local_users',{});return Object.entries(us).map(([n,u])=>({username:n,wins:u.wins,games:u.games,coins:u.coins})).sort((a,b)=>b.wins-a.wins||b.coins-a.coins).slice(0,50)}
    const sb=await sbInit();const{data,error}=await sb.from('xfb_profiles').select('username,wins,games,coins').order('wins',{ascending:false}).order('coins',{ascending:false}).limit(50);if(error)throw new Error(error.message);return data}
};

// ---------- 頻道（Supabase Realtime／本機 BroadcastChannel） ----------
function joinChannel(name,key,h){
  if(LOCAL){const bc=new BroadcastChannel('xfb:'+name),mem=new Map();let mine=null,alive=true;
    const emit=()=>h.onPresence&&h.onPresence([...mem.values()].map(m=>m.meta).concat(mine?[mine]:[]));
    bc.onmessage=ev=>{if(window.__loss&&ev.data.t==='m'&&Math.random()<window.__loss)return;const L=(window.__lag||0)+(window.__jit?Math.random()*window.__jit:0);if(L)setTimeout(()=>hm(ev),L);else hm(ev)};
    const hm=ev=>{const m=ev.data;if(!alive)return;if(m.t==='m')h.onMsg&&h.onMsg(m.e,m.d);else if(m.t==='p'){const had=mem.has(m.k);mem.set(m.k,{meta:m.meta,at:Date.now()});if(!had||JSON.stringify(m.meta)!==m.js)emit();if(m.ask&&mine)bc.postMessage({t:'p',k:key,meta:mine})}else if(m.t==='bye'){mem.delete(m.k);emit()}};
    const hb=setInterval(()=>{if(mine)bc.postMessage({t:'p',k:key,meta:mine});let ch=false;for(const[k,v]of mem)if(Date.now()-v.at>3500){mem.delete(k);ch=true}if(ch)emit()},1000);
    setTimeout(()=>h.onReady&&h.onReady(),30);
    return{send:(e,d)=>{if(alive)bc.postMessage({t:'m',e,d})},track:o=>{mine=o;bc.postMessage({t:'p',k:key,meta:o,ask:1});emit()},leave:()=>{alive=false;clearInterval(hb);try{bc.postMessage({t:'bye',k:key});bc.close()}catch(_){}}}}
  const ch=SB.channel(name,{config:{broadcast:{self:false,ack:false},presence:{key}}});let ready=false,pend=null,lastJ='';
  ch.on('broadcast',{event:'m'},({payload})=>h.onMsg&&h.onMsg(payload.e,payload.d));
  ch.on('presence',{event:'sync'},()=>{const st=ch.presenceState();h.onPresence&&h.onPresence(Object.values(st).map(a=>a[0]))});
  ch.subscribe(s=>{if(s==='SUBSCRIBED'){ready=true;if(pend)ch.track(pend);h.onReady&&h.onReady()}else if((s==='CHANNEL_ERROR'||s==='TIMED_OUT')&&h.onError)h.onError(s)});
  return{send:(e,d)=>{if(ready)ch.send({type:'broadcast',event:'m',payload:{e,d}})},track:o=>{if(h.dedupe){const j=JSON.stringify(o);if(j===lastJ)return;lastJ=j}pend=o;if(ready)ch.track(o)},leave:()=>{try{SB.removeChannel(ch)}catch(_){}}}}

// ---------- 大廳、配對、房間 ----------
Object.assign(NET,{lobby:null,lobbyList:[],room:null,code:null,members:[],host:false,auto:false,mode:'1v1',queueMode:null,matching:false,myT:0,inputs:{},pend:{},fmap:new Map(),snapAt:0,seq:0,outPress:{},lastSend:0,lastIn:'',started:false,tick:0});
function randCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<5;i++)s+=A[Math.floor(Math.random()*A.length)];return s}
function lobbyMeta(extra){return Object.assign({uid:ME.uid,name:ME.name,st:'idle',t:NET.myT||(NET.myT=Date.now())},extra||{})}
async function enterLobby(){if(!ME){openLogin();return}
  if(!LOCAL){try{await sbInit()}catch(e){onMsg('連線元件載入失敗，請確認網路');return}}
  show('online');renderOnline();lobbyOpen()}
function lobbyOpen(){if(NET.lobby||!ME)return;
  NET.lobby=joinChannel('xfb-lobby',ME.uid,{dedupe:true,onPresence:l=>{NET.lobbyList=l;renderRooms();if(NET.queueMode)tryMatch()},
    onMsg:(e,d)=>{if(e==='match'&&d.uids.includes(ME.uid)&&!NET.room&&NET.queueMode===d.mode){joinRoom(d.code,false,true,d.mode)}},
    onError:()=>onMsg('連線伺服器失敗')});
  NET.lobby.track(lobbyMeta());}
function leaveLobby(){if(NET.lobby){NET.lobby.leave();NET.lobby=null}NET.lobbyList=[]}
function onMsg(t){const m=$('#onMsg');if(m)m.textContent=t||''}
function drawPorts(root){root.querySelectorAll('canvas[data-ci]').forEach(cv=>{const c=CHARS[+cv.dataset.ci];if(!c)return;const g2=cv.getContext('2d');g2.clearRect(0,0,cv.width,cv.height);const e=baseBody({kind:'teacher',char:c,name:'',x:5,y:4,w:14,h:34,pal:cv.dataset.sk?skinPal(c,cv.dataset.sk):c.pal,face:+(cv.dataset.f||1),onGround:true});drawTeacher(g2,e,0,0)})}
const MODE_SUB={'1v1':'單挑','2v2':'組隊','1v1v1':'亂鬥','1v1v1v1':'亂鬥','1v1v1v1v1':'亂鬥'};
function lmode(){if(!NET.lmode||!MODES[NET.lmode]){let v=null;try{v=localStorage.getItem('xfb_lmode')}catch(_){}NET.lmode=MODES[v]?v:'1v1'}return NET.lmode}
function renderOnline(){$('#onWho').innerHTML=(LOCAL?'<i>本機測試</i>':'')+(ME?'<b>'+esc(ME.name)+'</b><span>'+esc(CHARS[selOK()].name)+'</span><span>◎ '+ME.coins+'</span>':'');
  const cur=lmode(),box=$('#lmModes');
  box.innerHTML=Object.keys(MODES).map(m=>{const M=MODES[m];return '<button class="mcard'+(m===cur?' on':'')+'" data-m="'+m+'"><b>'+M.label+'</b><span class="dots">'+M.teams.map(t=>'<i style="background:'+(TEAMCOL[t]||'#fff')+'"></i>').join('')+'</span><small data-q="'+m+'">'+MODE_SUB[m]+'</small></button>'}).join('');
  box.querySelectorAll('.mcard').forEach(b=>b.onclick=()=>{sfx('ui');NET.lmode=b.dataset.m;try{localStorage.setItem('xfb_lmode',b.dataset.m)}catch(_){}renderOnline()});
  const L=MODES[cur].label;$('#qkSub').textContent=L+'・跟陌生人對戰';$('#crSub').textContent=L+'・邀請好友來打';renderRooms()}
function modeCounts(){const box=$('#lmModes');if(!box)return;box.querySelectorAll('[data-q]').forEach(el=>{const m=el.dataset.q,n=NET.lobbyList.filter(x=>x.st==='queue'&&x.mode===m).length;el.textContent=MODE_SUB[m]+(n?'・'+n+' 人排隊':'')})}
function renderRooms(){const box=$('#roomList');if(!box)return;modeCounts();const rs=NET.lobbyList.filter(m=>m.st==='host'&&m.room&&m.room.count<m.room.max);
  const html=rs.length?rs.map(m=>'<div class="rm2"><span class="md">'+esc((MODES[m.room.mode]||{}).label||m.room.mode)+'</span><span class="tx">'+esc(m.name)+' 的房間<i>'+m.room.count+' / '+m.room.max+' 人・代碼 '+esc(m.room.code)+'</i></span><button class="chip on" data-c="'+esc(m.room.code)+'" data-m="'+esc(m.room.mode)+'">加入</button></div>').join(''):'<div class="empty">目前沒有公開的房間<br>建立一個勾選「公開」，別人就看得到</div>';
  if(box._h!==html){box._h=html;box.innerHTML=html}
  if(!box._bound){box._bound=1;box.addEventListener('click',ev=>{const b=ev.target.closest('[data-c]');if(!b||NET.room)return;sfx('ui');joinRoom(b.dataset.c,false,false,b.dataset.m)})}}
$('#bQuick').onclick=()=>{sfx('ui');startQueue(lmode())};$('#bCreate').onclick=()=>{sfx('ui');createRoom(lmode())};
const Q_TIPS=['小技巧：廣順打桌球時有霸體，一般攻擊打不斷','小技巧：被干涉命中後，左右方向會顛倒 2 秒','小技巧：故事模式的 Boss 會定時露出弱點','小技巧：蒼哥判你死刑後，被他打中就出局','小技巧：小介丟出的鞋子，自己撿起來可以回血','小技巧：大招能量要靠打中敵人才會集滿'];
function startQueue(mode){if(NET.room)return;NET.queueMode=mode;NET.matching=false;NET.myT=Date.now();NET.lobby.track(lobbyMeta({st:'queue',mode,t:NET.myT}));
  $('#qTitle').textContent='尋找對手中…';$('#qInfo').textContent=MODES[mode].label+'・隨機配對';
  {const ci=selOK(),cv=$('#qMe');cv.dataset.ci=ci;const pc=myCos();cv.dataset.sk=pc.skin||'';drawPorts($('#queue'));$('#qName').textContent=ME?ME.name:'';$('#qChar').textContent=CHARS[ci].name+'・'+CHARS[ci].sub+(ME?'・勝 '+ME.wins:'')}
  $('#qTip').textContent=Q_TIPS[Math.random()*Q_TIPS.length|0];const t0=Date.now();clearInterval(NET.qTimer);
  const tk=()=>{if(!$('#queue').classList.contains('show')){clearInterval(NET.qTimer);return}const sec=(Date.now()-t0)/1000|0;$('#qTime').textContent=(sec/60|0)+':'+String(sec%60).padStart(2,'0')};$('#qTime').textContent='0:00';NET.qTimer=setInterval(tk,500);
  show('queue');tryMatch()}
function cancelQueue(){NET.queueMode=null;if(NET.lobby)NET.lobby.track(lobbyMeta({st:'idle'}));if(NET.room)leaveRoom(true);show('online');renderOnline()}
function tryMatch(){const mode=NET.queueMode;if(!mode||NET.room)return;const n=MODES[mode].n;
  const q=NET.lobbyList.filter(m=>m.st==='queue'&&m.mode===mode).sort((a,b)=>a.t-b.t||(a.uid<b.uid?-1:1));
  $('#qInfo').textContent='目前 '+Math.min(q.length,n)+' / '+n+' 人';
  if(q.length>=n&&q[0].uid===ME.uid&&!NET.matching){NET.matching=true;
    setTimeout(()=>{const q2=NET.lobbyList.filter(m=>m.st==='queue'&&m.mode===mode).sort((a,b)=>a.t-b.t||(a.uid<b.uid?-1:1));
      if(NET.queueMode!==mode||NET.room||q2.length<n||q2[0].uid!==ME.uid){NET.matching=false;return}
      const code=randCode(),uids=q2.slice(0,n).map(m=>m.uid);NET.lobby.send('match',{code,mode,uids});joinRoom(code,true,true,mode,uids)},700)}}
function createRoom(mode){if(NET.room)return;NET.pub=!!$('#pubRoom').checked;joinRoom(randCode(),true,false,mode)}
function hostLobby(){if(!NET.lobby||!NET.host||NET.auto)return;NET.lobby.track(lobbyMeta(NET.pub?{st:'host',room:{code:NET.code,mode:NET.mode,count:Math.max(1,NET.members.length),max:MODES[NET.mode].n}}:{st:'room'}))}
function roomMeta(){return{v:GAME_VER,uid:ME.uid,name:ME.name,char:selOK(),cos:myCos(),ready:!!NET.ready,team:NET.myTeam||0,t:NET.joinT,host:NET.host,mode:NET.host?NET.mode:undefined,auto:NET.auto}}
function joinRoom(code,host,auto,mode,uids){code=(code||'').toUpperCase().trim();if(!/^[A-Z0-9]{5}$/.test(code)){onMsg('房間代碼是 5 個英數字');return}
  NET.code=code;NET.host=host;NET.auto=auto;NET.ready=false;NET.mode=mode||'1v1';NET.expect=uids||null;NET.myTeam=0;NET.joinT=Date.now();NET.members=[];NET.started=false;NET.queueMode=auto?NET.queueMode:null;
  NET.hostSeen=0;NET.verWarn=0;clearInterval(NET.helloTimer);if(!host)NET.pub=false;
  if(NET.lobby){if(host&&!auto)hostLobby();else NET.lobby.track(lobbyMeta({st:'room'}))}
  NET.room=joinChannel('xfb-room-'+code,ME.uid,{onPresence:roomPresence,onMsg:roomMsg,onError:()=>{$('#rmMsg').textContent='房間連線失敗'}});
  NET.room.track(roomMeta());
  if(auto){$('#qInfo').textContent='配對成功，準備開戰…';NET.autoTimer=setTimeout(()=>{if(NET.room&&!NET.started){leaveRoom(true);NET.matching=false;if(NET.queueMode)startQueue(NET.queueMode)}},15000)}
  else{show('room');renderRoom();
    if(!host){$('#rmMsg').textContent='正在連線到房主…';let tries=0;
      NET.helloTimer=setInterval(()=>{if(!NET.room||NET.started){clearInterval(NET.helloTimer);return}
        if(NET.hostSeen||NET.members.some(m=>m.host)){NET.hostSeen=NET.hostSeen||Date.now();$('#rmMsg').textContent='';if(tries>12)clearInterval(NET.helloTimer)}
        else{NET.room.send('hello',{u:ME.uid});if(++tries>=12){clearInterval(NET.helloTimer);leaveRoom();onMsg('找不到這個房間（可能已關閉）')}}},1000);
      setTimeout(()=>NET.room&&NET.room.send('hello',{u:ME.uid}),400)}}}
function leaveRoom(silent){try{invClose()}catch(_){}clearTimeout(NET.autoTimer);inChClose();clearInterval(NET.helloTimer);if(NET.room){if(NET.host)NET.room.send('close',{});NET.room.leave();NET.room=null}NET.members=[];NET.code=null;NET.host=false;NET.started=false;
  if(NET.lobby)NET.lobby.track(lobbyMeta({st:'idle'}));if(!silent){lobbyOpen();show('online');renderOnline()}}
function hostMeta(){return NET.members.find(m=>m.host)}
function roomPresence(list){NET.members=list.slice().sort((a,b)=>a.t-b.t||(a.uid<b.uid?-1:1));const H=hostMeta();
  if(!NET.host&&H){NET.hostSeen=Date.now();if(H.mode)NET.mode=H.mode}
  if(NET.started){if(NET.role==='host'&&G&&G.online){for(const f of G.fighters)if(f.netUid&&!f.out&&!NET.members.some(m=>m.uid===f.netUid)){f.out=true;f.alive=false;floatT(cx(f),f.y-20,f.name+' 離線','#bbbbbb',10,1.5,-15)}}
    else if(NET.role==='client'&&!H){netAbort('房主離線，對戰中止')}return}
  if(!NET.verWarn&&NET.members.some(m=>m.v!==GAME_VER)){NET.verWarn=1;toast('有玩家的遊戲版本不同，請大家重新整理網頁再開打')}
  hostLobby();
  if(NET.auto&&NET.host&&NET.expect&&NET.expect.every(u=>NET.members.some(m=>m.uid===u)))setTimeout(()=>{if(!NET.started)hostStart()},400);
  if(!NET.auto){renderRoom();readyCheck()}}
function readyCheck(){if(!NET.host||NET.auto||NET.started)return;const n=MODES[NET.mode].n,ok=NET.members.length===n&&NET.members.every(m=>m.ready);
  if(!ok){if(NET.rdyT){clearTimeout(NET.rdyT);NET.rdyT=0;$('#rmMsg').textContent=''}return}if(NET.rdyT)return;$('#rmMsg').textContent='全員準備完成！即將開始…';NET.room.send('rdygo',{});NET.rdyT=setTimeout(()=>{NET.rdyT=0;const ok2=NET.members.length===MODES[NET.mode].n&&NET.members.every(m=>m.ready);if(ok2&&!NET.started)hostStart();else $('#rmMsg').textContent=''},1200)}
function roomMsg(e,d){
  if(e==='rdygo'&&!NET.host){$('#rmMsg').textContent='全員準備完成！即將開始…';return}
  if(e==='hello'&&NET.host&&NET.room){NET.room.send('here',{mode:NET.mode});NET.room.track(roomMeta());return}
  if(e==='here'&&!NET.host){NET.hostSeen=Date.now();if(d.mode)NET.mode=d.mode;$('#rmMsg').textContent='';if(!NET.auto)renderRoom();return}
  if(e==='start'&&!NET.started)beginOnline(d.players,d.mode,'client');
  else if(e==='in'&&NET.role==='host'){if(d.q&&NET.ack&&d.q<=(NET.ack[d.u]||0))return;NET.inputs[d.u]=d;NET.ack=NET.ack||{};NET.ack[d.u]=d.q||0;NET.inAt=NET.inAt||{};NET.inAt[d.u]=performance.now();const P=NET.pend[d.u]||(NET.pend[d.u]={});for(const[id,k]of(Array.isArray(d.p)?d.p:[]))if(id>(NET.lastP[d.u]||0)){P[k]=1;NET.lastP[d.u]=id}}
  else if(e==='rtc')p2pSignal(d);
  else if(e==='snap'&&NET.role==='client'){if(performance.now()-(NET.p2pSnapAt||0)>400)applySnap(d)}
  else if(e==='end'&&NET.role==='client')showResult(d.win,d.teams);
  else if(e==='close'&&!NET.host){if(NET.started&&state==='play'&&!(G&&G.online&&G.online.over))netAbort('房主離線，對戰中止');else if(!NET.started){leaveRoom();onMsg('房主已關閉房間')}}}
function renderRoom(){{const bi=$('#bRmInv');if(bi)bi.style.display=NET.auto?'none':'';if($('#invBox').classList.contains('show'))setTimeout(invRender,0)}
  const n=MODES[NET.mode].n;$('#rmCode').textContent=NET.code||'';
  $('#rmModes').innerHTML=NET.host?Object.keys(MODES).map(m=>'<button class="chip'+(m===NET.mode?' on':'')+'" data-m="'+m+'">'+MODES[m].label+'</button>').join('')+'<label class="chk" style="font-size:12px;margin-left:6px"><input type="checkbox" id="bPub"'+(NET.pub?' checked':'')+'>公開</label>':'<div class="pxc"><b>'+MODES[NET.mode].label+'</b>'+(NET.auto?'<i>隨機配對</i>':'')+'</div>';
  $('#rmModes').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{sfx('ui');NET.mode=b.dataset.m;NET.room.track(roomMeta());hostLobby();renderRoom()});
  const bp=$('#bPub');if(bp)bp.onchange=()=>{sfx('ui');NET.pub=bp.checked;hostLobby();renderRoom()};
  const teams=assignTeams(NET.members,NET.mode),T=MODES[NET.mode].teams;
  const card=(m,tm)=>{if(!m)return NET.auto?'<div class="seat empty" style="cursor:default"><big>…</big><span>等待玩家</span></div>':'<button class="seat empty" data-inv="1"><big>＋</big><span>邀請在線玩家</span><i>或分享代碼 '+esc(NET.code||'')+'</i></button>';
    const c=CHARS[m.char]||CHARS[1];return '<div class="seat" style="--tc:'+(TEAMCOL[tm]||'#4a5cb0')+'">'+(m.host?'<span class="hs">★ 房主</span>':'')+(m.uid===ME.uid?'<span class="me">你</span>':'')+'<canvas width="24" height="40" data-ci="'+CHARS.indexOf(c)+'" data-sk="'+esc((m.cos&&m.cos.skin)||'')+'"></canvas><div class="nm">'+esc(m.name)+'</div><div class="ch">'+esc(c.name)+'・'+esc(c.sub||'')+'</div><div class="st'+(m.ready?' ok':'')+'">'+(m.ready?'✓ 準備完成':'⌛ 未準備')+'</div></div>'};
  let html='';const box=$('#rmList');
  if(NET.mode==='2v2'||NET.mode==='1v1'){const per=NET.mode==='2v2'?2:1,cols=[1,2].map(t=>{const ms=NET.members.map((m,i)=>[m,teams[i]]).filter(x=>x[1]===t);const cs=[];for(let k=0;k<per;k++)cs.push(card(ms[k]&&ms[k][0],t));
      return '<div class="tcol">'+(per>1?'<em style="background:'+TEAMCOL[t]+';color:#14121f;text-shadow:none">'+(t===1?'黃隊':'藍隊')+'</em>':'')+'<div>'+cs.join('')+'</div></div>'});
    html=cols[0]+'<div class="vs">VS</div>'+cols[1];box.classList.remove('many')}
  else{const cs=[];for(let k=0;k<n;k++){const m=NET.members[k];cs.push(card(m,m?teams[k]:T[k]))}html='<div class="tcol"><div>'+cs.join('')+'</div></div>';box.classList.toggle('many',n>=4)}
  box.innerHTML=html;drawPorts(box);box.querySelectorAll('[data-inv]').forEach(b=>b.onclick=()=>invOpen());
  $('#bRmTeam').style.display=NET.mode==='2v2'?'':'none';
  {const me=NET.members.find(m=>m.uid===ME.uid);$('#rmMyChar').textContent='目前：'+(CHARS[me?me.char:selOK()]||CHARS[1]).name}
  const st=$('#bRmStart'),rc=NET.members.filter(m=>m.ready).length,lack=n-NET.members.length;st.style.display='';st.disabled=false;
  st.innerHTML=NET.ready?'取消準備<small>你已準備完成 ✓</small>':'準備完成<small>按下表示可以開打</small>';st.classList.toggle('c-gr',!NET.ready);
  $('#rmMode').innerHTML='<div><b>準備 '+rc+' / '+n+'</b>'+(lack>0?'・等 '+lack+' 位玩家加入':'')+'</div><i>人到齊、全員準備完成後自動開打</i>'}
$('#bRmCopy').onclick=async()=>{sfx('ui');try{await navigator.clipboard.writeText(NET.code||'');toast('已複製代碼 '+(NET.code||''))}catch(_){toast('房間代碼：'+(NET.code||''))}};
function assignTeams(ms,mode){const T=MODES[mode].teams;if(mode!=='2v2')return ms.map((m,i)=>T[i]||i+1);
  const out=[],cnt={1:0,2:0};ms.forEach((m,i)=>{if((m.team===1||m.team===2)&&cnt[m.team]<2){out[i]=m.team;cnt[m.team]++}});
  ms.forEach((m,i)=>{if(!out[i]){out[i]=cnt[1]<=cnt[2]&&cnt[1]<2?1:2;cnt[out[i]]++}});return out}
function hostStart(){const n=MODES[NET.mode].n;if(!NET.host||NET.members.length!==n||NET.started)return;
  const teams=assignTeams(NET.members,NET.mode);const players=NET.members.map((m,i)=>({uid:m.uid,name:m.name,char:m.char|0,team:teams[i],cos:m.cos||null}));
  NET.room.send('start',{players,mode:NET.mode});beginOnline(players,NET.mode,'host')}

// ---------- 對戰 ----------
const SPAWNS={2:[200,900],3:[180,550,920],4:[150,420,680,950],5:[130,340,550,760,970]};
function beginOnline(players,mode,role){clearTimeout(NET.autoTimer);NET.started=true;NET.role=role;NET.queueMode=null;NET.inputs={};NET.pend={};NET.ack={};NET.lastP={};NET.pressQ=[];NET.pressId=0;NET.pressAck=0;NET.pressSent=0;NET.vo={x:0,y:0};NET.wasPred=false;NET.inAt={};NET.q=0;NET.sentAt={};NET.rtt=0;NET.pred=null;NET.hist=[];NET.myWalk=0;NET.fmap=new Map();NET.sndq=[];NET.seq=0;NET.tick=0;NET.snapAt=0;NET.players=players;NET.snapEvery=players.length<=2?3:4;NET.sbuf=[];NET.off=null;NET.atkPred=0;inChOpen(players);NET.p2pN=0;NET.p2pTot=0;NET.p2pSnapAt=0;NET.lastS=0;NET.rq=null;NET.ivT=NET.ivM=1;NET.p2pTry=null;setTimeout(()=>{if(G&&G.online&&NET.room)p2pStart(players)},NET.role==='host'?700:0);if(NET.role!=='host'){NET.peers={}}
  leaveLobby();// 對戰中不收大廳訊息，結束後再回來
  newGame();G.fighters=[];G.dummy=null;G.player=null;G.online={mode,time:MATCH_TIME,over:false,players};cdStart();
  const xs=SPAWNS[players.length]||SPAWNS[4];
  let order=players.map((p,i)=>i);if(mode==='2v2')order.sort((a,b)=>players[a].team-players[b].team);
  if(role==='host'){order.forEach((pi,slot)=>{const p=players[pi],f=makeTeacher(p.char,xs[slot],p.team);f.name=p.name;applyCos(f,p.cos);f.dd=0;f.kos=0;f.netUid=p.uid;f.human=true;f.stocks=STOCKS;f.spawnX=xs[slot];f.face=xs[slot]<WORLD_W/2?1:-1;G.fighters.push(f);if(p.uid===ME.uid)G.player=f})}
  if(role==='host'){G.booths=[];initPassives()}
  const b=CHARS[(players.find(p=>p.uid===ME.uid)||{char:0}).char].btn;$('#s1t').textContent=b[0];$('#s2t').textContent=b[1];$('#s3t').textContent=b[2];$('#s4t').textContent=b[3];
  MUS.next1=pickBattle(NET.code);playMusic('battle');state='play';show(null);$('#ctrl').classList.add('show');last=performance.now();acc=0;
  G.goBanner={text:mode+'　開戰！',t:1.4}}
function netIntent(e){let I=NET.inputs[e.netUid]||{};const P=NET.pend[e.netUid]||{};NET.pend[e.netUid]={};
  if(!NET.inAt[e.netUid]||performance.now()-NET.inAt[e.netUid]>IN_TIMEOUT)I={};
  return{mx:I.mx||0,jump:!!P.jump,atk:!!P.atk||!!I.a,s:[0,!!P.s1,!!P.s2,!!P.s3,!!P.s4],h2:!!I.h2,h3:!!I.h3}}
function atkPredict(now){const me=G.player;if(!me||!me.char||me.alive===false||me.atkT>0||me.cast>0||me.stun>0||me.kbT>0||me.koT>0||me.pp||me.dash)return;
  const combo=(me.comboWin>0&&me.combo<3)?me.combo+1:1,a=me.char.atk&&me.char.atk[combo];if(!a)return;me.combo=combo;me.atkT=me.atkDur=a.dur;NET.atkLoc={dur:a.dur,combo,at:now};NET.atkPred=now}
function clientInput(){const now=performance.now();for(const k in latch)if(latch[k]){NET.pressQ.push([++NET.pressId,k]);if(k==='atk')atkPredict(now);latch[k]=0}
  NET.pressQ=NET.pressQ.filter(x=>x[0]>NET.pressAck);
  const d={u:ME.uid,mx:(kb.right||touch.right?1:0)-(kb.left||touch.left?1:0),a:!!(kb.atk||touch.atk),h2:!!(kb.s2||touch.s2),h3:!!(kb.s3||touch.s3),p:NET.pressQ.slice(-12)};
  const sig=d.mx+'|'+d.a+'|'+d.h2+'|'+d.h3,hasP=NET.pressId>NET.pressSent;
  if((hasP||sig!==NET.lastIn)&&now-NET.lastSend>16||now-NET.lastSend>IN_HEARTBEAT){d.q=++NET.q;NET.sentAt[d.q]=now;if(NET.q%40===0)for(const k in NET.sentAt)if(now-NET.sentAt[k]>3000)delete NET.sentAt[k];
    {const hu=Object.keys(NET.peers||{}).find(k=>p2pOpenTo(k));if(!(hu&&p2pSend(hu,'in',d))){const useIn=NET.inCh&&NET.inReady&&now-(NET.inStart||0)>2000;(useIn?NET.inCh:NET.room)&&(useIn?NET.inCh:NET.room).send('in',d)}}NET.lastSend=now;NET.lastIn=sig;NET.pressSent=NET.pressId}
  return d}
// ---------- 自己角色的即時預測（不用等房主回傳就能移動） ----------
function predictable(e){return!(e.revT>0||e.gravT>0||e.gdive||e.stun>0||e.kbT>0||e.koT>0||e.dash||e.swimD||e.pp||e.channel||e.smash||e.foamT>0||e.rootT>0||e.jailT>0||e.pinT>0||(e.atkT>0&&e.combo===3)||(e.cast>0&&e.castType===4)||G.court||e.alive===false)}
function predictStep(P,e,mx,jp,dt){let sp=120;if(e.atkT>0)sp=35;if(e.cast>0)sp=40;if(G.pool&&!G.pool.closing&&G.pool.owner===e)sp*=1.5;else if(e.inWater)sp*=.7;if(e.slowT>0)sp*=.6;if(e.yzBuffT>0)sp*=1.05;
  P.vx=mx*sp;if(P.onGround)P.jumps=2;if(jp&&P.jumps>0&&!(e.cast>0)){P.vy=P.jumps===2?-360:-320;P.jumps--;P.onGround=false}
  P.vy=Math.min(P.vy+GRAV*dt,620);const b={x:P.x,y:P.y,w:e.w,h:e.h},S=solids();
  for(const s2 of S)if(ov(b,s2)){b.y=s2.y-b.h;P.vy=Math.min(P.vy,0);P.onGround=true}
  const ox=b.x;b.x+=P.vx*dt;for(const s2 of S)if(ov(b,s2)){const nx=P.vx>0?s2.x-b.w:P.vx<0?s2.x+s2.w:b.x;b.x=Math.abs(nx-ox)<=Math.abs(P.vx*dt)+2?nx:ox}
  const pb=b.y+b.h;b.y+=P.vy*dt;P.onGround=false;
  for(const s2 of S)if(ov(b,s2)){if(P.vy>0){b.y=s2.y-b.h;P.vy=0;P.onGround=true}else if(P.vy<0){b.y=s2.y+s2.h;P.vy=0}}
  if(P.vy>=0)for(const pl of PLATS)if(pb<=pl.y+.5&&b.y+b.h>=pl.y&&b.x+b.w>pl.x&&b.x<pl.x+pl.w){b.y=pl.y-b.h;P.vy=0;P.onGround=true}
  P.x=Math.max(0,Math.min(WORLD_W-e.w,b.x));P.y=b.y}
let PID=0;
const SER_SKIP=new Set(['_s','_bx','_by','enMsg','char','pal','hitSet','hit','hitCd','dmgFrom','ai','_sw','_fw','silMsg','_px','_py','_tx','_ty']);
function ser(v,top){if(v==null)return v;const t=typeof v;if(t==='number')return Math.round(v*100)/100;if(t!=='object')return t==='function'?undefined:v;
  if(v instanceof Set||v instanceof Map)return undefined;if(Array.isArray(v))return v.map(x=>ser(x));
  if(!top&&v.kind&&v.team!=null&&v.id)return{$f:v.id};
  const o={};for(const k in v){if(SER_SKIP.has(k))continue;const s=ser(v[k]);if(s!==undefined)o[k]=s}return o}
function newOnly(arr,cap){const o=[];for(const x of arr)if(!x._s){x._s=1;o.push(x)}return o.length>cap?o.slice(-cap):o}
function snapshot(){for(const p of G.projs)if(!p._id)p._id=++PID;
  return{s:++NET.seq,t:Math.round(G.t*100)/100,f:G.fighters.filter(e=>e.alive!==false||e.netUid).map(e=>{const o=ser(e,true);o.cid=e.char.id;return o}),pj:ser(G.projs),tr:ser(G.terrains),fo:ser(G.foams),sw:ser(G.swords),pi:ser(G.pillars),ha:ser(G.hands),wv:ser(G.waves),fx:ser(G.fx),fl:ser(newOnly(G.floats,30)),
    bn:ser(G.banner),dm:ser(G.domain),po:ser(G.pool),bo:ser(G.booths||[]),mk:ser(G.mkts||[]),cr:ser(G.crash),co:ser(G.court),cu:G.cut?{id:G.cut.id,t:G.cut.t,dur:G.cut.dur}:null,ex:ser(G.exec),sk:Math.round(G.shake*10)/10,
    pa:newOnly(G.parts,45).map(p=>p.ring?[p.x|0,p.y|0,0,0,'R',+p.life.toFixed(2),p.max]:[p.x|0,p.y|0,p.vx|0,p.vy|0,p.col,+p.life.toFixed(2),p.max,p.size,p.grav|0]),
    ack:NET.ack,pack:NET.lastP,snd:NET.sndq.splice(0),on:{time:Math.round(G.online.time*10)/10,over:G.online.over,st:G.fighters.filter(e=>e.netUid).map(e=>[e.netUid,e.stocks,e.out?1:0])}}}
function resolveRefs(v){if(v==null||typeof v!=='object')return v;if(Array.isArray(v)){for(let i=0;i<v.length;i++)v[i]=resolveRefs(v[i]);return v}
  if(v.$f!=null)return NET.fmap.get(v.$f)||null;for(const k in v)v[k]=resolveRefs(v[k]);return v}
function applySnap(S){if(!G||!G.online)return;if(S.s&&S.s<=(NET.lastS||0)&&S.s>(NET.lastS||0)-500)return;NET.lastS=S.s||0;NET.ivT=S.iv||1;const now=performance.now(),list=[];
  for(const fo of S.f){let e=NET.fmap.get(fo.id);const nx=fo.x,ny=fo.y;let px=nx,py=ny;if(e){px=e._bx!=null?e._bx:e.x;py=e._by!=null?e._by:e.y;for(const k in e)if(!(k in fo)&&k[0]!=='_')delete e[k]}else{e={};NET.fmap.set(fo.id,e)}
    Object.assign(e,fo);e._px=px;e._py=py;e._tx=nx;e._ty=ny;e.x=px;e.y=py;e.char=CHARS.find(c=>c.id===fo.cid)||CHARS[0];e.pal=fo.isClone?(e.char._inv||(e.char._inv=invertPal(e.char.pal))):fo.skin?skinPal(e.char,fo.skin):e.char.pal;list.push(e)}
  for(const id of[...NET.fmap.keys()])if(!S.f.some(f=>f.id===id))NET.fmap.delete(id);
  for(const e of list)resolveRefs(e);
  {const me=list.find(e=>e.netUid===ME.uid);if(me&&NET.atkLoc&&now-NET.atkPred<(NET.rtt||150)+180&&!(me.atkT>0)){const rem=NET.atkLoc.dur-(now-NET.atkLoc.at)/1000;if(rem>0){me.atkT=rem;me.atkDur=NET.atkLoc.dur;me.combo=NET.atkLoc.combo}}}
  G.fighters=list;G.player=list.find(e=>e.netUid===ME.uid)||G.player;
  const old=new Map(G.projs.map(p=>[p._id,p]));
  G.projs=resolveRefs(S.pj||[]).map(p=>{const o=old.get(p._id);p._px=o?o.x:p.x;p._py=o?o.y:p.y;p._tx=p.x;p._ty=p.y;p.x=p._px;p.y=p._py;return p});
  G.terrains=resolveRefs(S.tr||[]);G.foams=resolveRefs(S.fo||[]);G.swords=resolveRefs(S.sw||[]);G.pillars=resolveRefs(S.pi||[]);G.hands=resolveRefs(S.ha||[]);G.waves=resolveRefs(S.wv||[]);G.fx=resolveRefs(S.fx||[]);for(const f of S.fl||[])G.floats.push(f);if(G.floats.length>60)G.floats.splice(0,G.floats.length-60);
  G.banner=S.bn;G.domain=resolveRefs(S.dm);G.pool=resolveRefs(S.po);G.court=resolveRefs(S.co);G.cut=S.cu||null;G.booths=resolveRefs(S.bo||[]);G.mkts=resolveRefs(S.mk||[]);G.crash=resolveRefs(S.cr);G.exec=resolveRefs(S.ex);G.shake=S.sk||0;
  for(const a of S.pa||[])G.parts.push(a[4]==='R'?{ring:1,x:a[0],y:a[1],life:a[5],max:a[6]}:{x:a[0],y:a[1],vx:a[2],vy:a[3],col:a[4],life:a[5],max:a[6],size:a[7],grav:a[8]});if(G.parts.length>400)G.parts.splice(0,G.parts.length-400);
  {const smp=S.t-now/1000;if(NET.off==null||Math.abs(smp-NET.off)>.35)NET.off=smp;else NET.off+=(smp-NET.off)*(smp>NET.off?.25:.03);
   const fm=new Map(),pm=new Map();for(const fo of S.f)fm.set(fo.id,[fo.x,fo.y,fo.vx||0,fo.vy||0]);for(const pj of G.projs)pm.set(pj._id,[pj._tx,pj._ty,pj.vx||0,pj.vy||0]);
   NET.sbuf.push({t:S.t,f:fm,p:pm});if(NET.sbuf.length>10)NET.sbuf.shift()}
  if(S.pack&&S.pack[ME.uid])NET.pressAck=Math.max(NET.pressAck,S.pack[ME.uid]);
  {const me=G.player,q=S.ack&&S.ack[ME.uid];if(q&&NET.sentAt[q]){const r=now-NET.sentAt[q];NET.rtt=NET.rtt?NET.rtt*.8+r*.2:r}
    if(me&&NET.pred&&predictable(me)){const fo=S.f.find(f=>f.id===me.id);if(fo){const T=now-(NET.rtt||120);let h=NET.hist[0];for(const x of NET.hist)if(Math.abs(x.t-T)<Math.abs(h.t-T))h=x;
      if(h){const ex=fo.x-h.x,ey=fo.y-h.y,big=Math.hypot(ex,ey)>48,fy=big||Math.abs(ey)>14,kx=big?1:.3,ky=fy?1:(fo.onGround&&NET.pred.onGround?.3:.1),dx=ex*kx,dy=fy?fo.y-NET.pred.y:ey*ky;
        if(fy){NET.pred.vy=fo.vy||0;NET.pred.onGround=!!fo.onGround}
        NET.pred.x+=dx;NET.pred.y+=dy;NET.vo.x-=dx;NET.vo.y-=dy;for(const x of NET.hist){x.x+=dx;x.y+=dy}
        if(fo.onGround&&NET.pred.onGround)NET.pred.jumps=2}}
      me.x=me._px=me._tx=NET.pred.x+NET.vo.x;me.y=me._py=me._ty=NET.pred.y+NET.vo.y;me.vx=NET.pred.vx;me.onGround=NET.pred.onGround;me.walkT=NET.myWalk;if(NET.myFace)me.face=NET.myFace}}
  if(!NET.tInit){G.t=S.t;NET.tInit=1}NET.snapAt=now;for(const n of S.snd||[])sfx(n);
  G.online.time=S.on.time;G.online.st=S.on.st;}
function clientFrame(dt){const jp=!!latch.jump,d=clientInput(),now=performance.now(),me=G.player;
  if(me&&me.alive!==false&&predictable(me)){
    if(!NET.pred){NET.pred={x:me.x,y:me.y,vx:me.vx||0,vy:me.vy||0,onGround:!!me.onGround,jumps:me.onGround?2:1};NET.vo={x:0,y:0}}
    predictStep(NET.pred,me,d.mx,jp,dt);if(d.mx&&!(me.atkT>0)&&!(me.cast>0))NET.myFace=d.mx;
    NET.myWalk=NET.pred.onGround&&Math.abs(NET.pred.vx)>15?NET.myWalk+dt:0;
    NET.hist.push({t:now,x:NET.pred.x,y:NET.pred.y});while(NET.hist.length&&now-NET.hist[0].t>1500)NET.hist.shift();
  }else{if(NET.pred&&me){NET.stopAt={x:me.x,y:me.y}}NET.pred=null;NET.hist=[];NET.myFace=0}
  {const k=Math.max(0,1-dt*7);NET.vo.x*=k;NET.vo.y*=k;if(Math.abs(NET.vo.x)>220||Math.abs(NET.vo.y)>220)NET.vo={x:0,y:0}}
  NET.ivM=(NET.ivM||1)+((NET.ivT||1)-(NET.ivM||1))*Math.min(1,dt*4);const iv=snapEvery()/60*NET.ivM,rT=now/1000+(NET.off||0)-iv*1.7;{const est=now/1000+(NET.off||0);G.t+=dt;if(Math.abs(G.t-est)>.3)G.t=est;else G.t+=(est-G.t)*.08}
  const interp=(kind,id,fb)=>{const B=NET.sbuf;if(!B.length)return fb;let A=null,Z=null;for(const s of B){const v=s[kind].get(id);if(!v)continue;if(s.t<=rT)A=[s.t,v];else if(!Z){Z=[s.t,v];break}}
    if(A&&Z){const k=(rT-A[0])/Math.max(.001,Z[0]-A[0]);return[A[1][0]+(Z[1][0]-A[1][0])*k,A[1][1]+(Z[1][1]-A[1][1])*k]}
    if(A){const ex=Math.min(.1,rT-A[0]);return[A[1][0]+A[1][2]*ex,A[1][1]+(A[1][3]>0&&A[1][3]<20?0:A[1][3]*ex*.5)]}
    if(Z){const ex=Math.min(.1,Z[0]-rT);return[Z[1][0]-Z[1][2]*ex,Z[1][1]-Z[1][3]*ex]}return fb};
  // 遠端角色的動畫計時器在兩次快照之間自己往前走，動作才不會一格一格
  for(const e of G.fighters){if(e===me&&NET.pred)continue;for(const k of ['atkT','cast','hurt','kbT','stun','ppSwing','punchT'])if(e[k]>0)e[k]=Math.max(0,e[k]-dt);if(e.onGround&&Math.abs(e.vx||0)>15)e.walkT=(e.walkT||0)+dt}
  if(me&&NET.pred&&me.atkT>0)me.atkT=Math.max(0,me.atkT-dt);
  for(const e of G.fighters){if(e===me&&NET.pred){e._bx=e._by=null;e.x=NET.pred.x+NET.vo.x;e.y=NET.pred.y+NET.vo.y;e.vx=NET.pred.vx;e.onGround=NET.pred.onGround;e.walkT=NET.myWalk;if(NET.myFace)e.face=NET.myFace;continue}if(e._tx!=null){const q=interp('f',e.id,[e._tx,e._ty]);e.x=q[0];e.y=q[1];if(e===me){e._bx=e.x;e._by=e.y;if(NET.stopAt){NET.vo={x:NET.stopAt.x-e.x,y:NET.stopAt.y-e.y};NET.stopAt=null}e.x+=NET.vo.x;e.y+=NET.vo.y}}}
  for(const p of G.projs)if(p._tx!=null){const q=interp('p',p._id,[p._tx,p._ty]);p.x=q[0];p.y=q[1]}
  for(const p of G.parts){p.life-=dt;if(!p.ring){p.vy+=p.grav*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}}G.parts=G.parts.filter(p=>p.life>0);
  for(const f of G.floats){f.life-=dt;f.y+=f.vy*dt;f.vy*=.96}G.floats=G.floats.filter(f=>f.life>0);
  if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}G.shake=Math.max(0,G.shake-dt*20);
  const p=G.player&&G.player.alive!==false?G.player:G.fighters.find(f=>f.netUid);if(p){const target=Math.max(0,Math.min(WORLD_W-W,cx(p)-W/2+p.face*30));G.camX+=(target-G.camX)*Math.min(1,dt*6)}}
function hostAfterUpdate(){if(!G||!G.online)return;NET.tick++;
  if(!G.online.over){G.online.time-=1/60;const live=G.fighters.filter(f=>f.netUid&&!f.out),teams=new Set(live.map(f=>f.team));
    if(teams.size<=1||G.online.time<=0){let win=null;
      if(teams.size===1)win=[...teams][0];
      else if(teams.size>1){const sc={};for(const f of live)sc[f.team]=(sc[f.team]||0)+f.stocks*10000+Math.max(0,f.hp);let best=-1;for(const t in sc){if(sc[t]>best){best=sc[t];win=+t}else if(sc[t]===best)win=null}}
      G.online.over=true;G.online.win=win;if(win!=null)for(const f of G.fighters)if(f.netUid&&f.team===win&&f.emoId)f.emoT=2.6;G.banner={text:win==null?'平手！':'勝負已分！',t:2};sfx('verdict');
      setTimeout(()=>{if(NET.room)NET.room.send('end',{win});showResult(win)},2600)}}
  if(NET.tick%snapEvery()===0&&NET.room){const S=snapshot(),raw=JSON.stringify({e:'snap',d:S});let need=false;
    for(const p of NET.players){if(p.uid===ME.uid)continue;if(!(p2pOpenTo(p.uid)&&p2pSend(p.uid,'snap',S,raw)))need=true}
    if(need)relaySnap(S);else NET.rq=null}
  if(NET.tick%60===0){p2pStatus();p2pRetry()}}
// 備援（走伺服器）：線上人數多時更新次數減半，避免免費額度塞車；略過的特效和音效併到下一包
const RELAY_BUSY=12;
function relaySnap(S){const busy=!LOCAL&&PRES.n>=RELAY_BUSY||window.__relayBusy;if(!busy&&!NET.rq){NET.room.send('snap',S);return}
  const q=NET.rq||(NET.rq={n:0,pa:[],fl:[],snd:[]});q.pa.push(...S.pa);q.fl.push(...(S.fl||[]));q.snd.push(...S.snd);if(busy&&++q.n%2)return;
  NET.room.send('snap',Object.assign({},S,{pa:q.pa.slice(-60),fl:q.fl.slice(-30),snd:q.snd,iv:busy?2:1}));if(busy){q.pa=[];q.fl=[];q.snd=[]}else NET.rq=null}
async function showResult(win){if(!G||!G.online||G.online.done)return;G.online.done=true;const me=NET.players.find(p=>p.uid===ME.uid),won=win!=null&&me&&me.team===win;
  state='menu';$('#ctrl').classList.remove('show');playMusic('menu');
  const rows=G.fighters.filter(f=>f.netUid).map(f=>({uid:f.netUid,name:f.name,team:f.team,ci:CHARS.indexOf(f.char),skin:f.skin,dd:Math.round(f.dd||0),kos:f.kos||0,st:f.out?0:Math.max(0,f.stocks|0),win:win!=null&&f.team===win}));
  rows.sort((a,b)=>(b.win-a.win)||(b.st-a.st)||(b.dd-a.dd));
  const box=$('#result');box.classList.toggle('won',won);box.classList.toggle('lost',!won&&win!=null);
  $('#rsTitle').textContent=win==null?'平手':won?'勝利！':'落敗';$('#rsTitle').style.color=won?'#ffd23f':win==null?'#cfd2f5':'#9aa3d6';
  $('#rsInfo').textContent='結算中…';
  $('#rsBoard').innerHTML='<div class="rh"><span></span><span>玩家</span><span>傷害</span><span>擊倒</span><span>剩餘命</span></div>'+rows.map((r,i)=>'<div class="rr'+(r.uid===ME.uid?' me':'')+(r.win?' w':'')+'" style="animation-delay:'+(0.35+i*.18)+'s"><span class="rk">'+(r.win?'👑':(i+1))+'</span><span class="pn"><canvas width="24" height="40" data-ci="'+r.ci+'" data-sk="'+(r.skin||'')+'"></canvas><b style="color:'+(TEAMCOL[r.team]||'#fff')+'">'+esc(r.name)+'</b><i>'+esc((CHARS[r.ci]||CHARS[1]).name)+'</i></span><span class="nm" data-n="'+r.dd+'">0</span><span>'+r.kos+'</span><span class="hp">'+('♥'.repeat(r.st)||'—')+'</span></div>').join('');
  $('#rsBoard').querySelectorAll('canvas').forEach(cv=>{const c=CHARS[+cv.dataset.ci];if(!c)return;const g2=cv.getContext('2d');const e=baseBody({kind:'teacher',char:c,name:'',x:5,y:4,w:14,h:34,pal:cv.dataset.sk?skinPal(c,cv.dataset.sk):c.pal,face:1,onGround:true});drawTeacher(g2,e,0,0)});
  {const top=rows.slice(0,3),ord=top.length>=3?[1,0,2]:top.length===2?[1,0]:[0];
    $('#rsPod').innerHTML=ord.map(i=>{const r=top[i];if(!r)return'';return '<div class="p'+(i+1)+'">'+(i===0&&r.win?'<span class="cr">♛</span>':'')+'<canvas width="24" height="40" data-ci="'+r.ci+'" data-sk="'+(r.skin||'')+'"></canvas><span class="pn">'+esc(r.name)+(r.uid===ME.uid?'（你）':'')+'</span><div class="blk">'+(i+1)+'</div></div>'}).join('');drawPorts($('#rsPod'))}
  $('#rsConf').innerHTML=won?Array.from({length:40},(_,i)=>'<i style="left:'+(Math.random()*100)+'%;animation-delay:'+(Math.random()*1.2)+'s;animation-duration:'+(1.8+Math.random()*1.6)+'s;background:'+['#ffd23f','#ff6a8a','#5fe0ff','#7aff9a','#c08aff'][i%5]+'"></i>').join(''):'';
  const friendly=!NET.auto&&!!NET.room;$('#bRsRoom').style.display=friendly?'':'none';$('#bRsLobby').style.display=friendly?'none':'';
  show('result');sfx(won?'bell':'ui');
  setTimeout(()=>{$('#rsBoard').querySelectorAll('.nm').forEach(el=>countUp(el,+el.dataset.n,900))},700);
  const c0=ME?ME.coins:0;await AUTH.report(!!won);const c1=ME?ME.coins:0;
  $('#rsInfo').innerHTML='<span>本場獎勵</span>'+(won?'<span>◎ <b id="rsCoin">'+c0+'</b>　<span class="plus">＋'+((c1-c0)||5)+'</span></span>':'<span>◎ <b>'+c1+'</b></span><i>贏了才有金幣喔</i>')+(ME?'<i>勝場 '+ME.wins+'</i>':'');if(won)setTimeout(()=>countUp($('#rsCoin'),c1,700,c0),900);
  if(friendly){inChClose();NET.started=false;NET.role=null;NET.ready=false;try{NET.room.track(roomMeta())}catch(_){}lobbyOpen();if(NET.host)hostLobby();else if(NET.lobby)NET.lobby.track(lobbyMeta({st:'room'}));renderRoom()}
  else{leaveRoom(true);NET.role=null}updAcct()}
function cdStart(){G.cd=3;cdShow(3);setTimeout(()=>{if(!G)return;const yz=G.fighters.some(f=>f.char&&f.char.id==='yingzhu'&&!f.isClone)||(G.online&&(NET.players||[]).some(p=>(CHARS[p.char]||{}).id==='yingzhu'));if(yz)voicePlay('yz_open')},300);try{inputReset()}catch(_){}}
function cdShow(n){const o=$('#cdOv'),b=$('#cdNum');o.classList.add('show');b.textContent=n>0?n:'開打！';b.classList.toggle('go',!(n>0));b.style.animation='none';void b.offsetWidth;b.style.animation='';sfx(n>0?'ui':'cutIn');
  clearTimeout(cdShow.t);if(!(n>0))cdShow.t=setTimeout(()=>o.classList.remove('show'),800)}
function cdTick(dt){const p=Math.ceil(G.cd);G.cd-=dt;G.t+=dt;const n=Math.ceil(G.cd);
  if(G.cd<=0){G.cd=0;cdShow(0);for(const k in kb)kb[k]=0;for(const k in latch)latch[k]=0;last=performance.now();acc=0;if(G.goBanner){G.banner=G.goBanner;G.goBanner=null}if(G.onGo){const f=G.onGo;G.onGo=null;f()}}else if(n!==p)cdShow(n)}
function countUp(el,to,ms,from){if(!el)return;const f0=from||0,t0=performance.now();const st=now=>{const k=Math.min(1,(now-t0)/ms);el.textContent=Math.round(f0+(to-f0)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
function netAbort(msg){if(!G||!G.online||G.online.done)return;G.online.done=true;state='menu';$('#ctrl').classList.remove('show');playMusic('menu');leaveRoom(true);NET.role=null;
  $('#rsTitle').textContent='對戰中止';$('#rsTitle').style.color='#cfd2f5';$('#rsInfo').textContent=msg+'（不計勝負）';$('#rsPod').innerHTML='';$('#rsBoard').innerHTML='';$('#bRsRoom').style.display='none';$('#bRsLobby').style.display='';show('result')}
function netQuit(){if(G&&G.online){G.online.done=true;leaveRoom(true);NET.role=null}}


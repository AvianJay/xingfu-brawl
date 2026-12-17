// ================= 主迴圈 =================
let last=performance.now(),acc=0;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.1,(now-last)/1000);last=now;
  if(state==='play'&&G&&G.cd>0&&!G.paused){cdTick(dt)}
  else if(state==='play'&&G&&NET.role==='client'){clientFrame(dt);updButtons()}
  else if(state==='play'&&G&&!G.paused){acc+=dt;let n=0;while(acc>=1/60&&n<5){update(1/60);if(NET.role==='host')hostAfterUpdate();acc-=1/60;n++}if(n>=5)acc=0;updButtons()}
  else if(state==='scene'&&G)sceneUpdate(dt);
  if(G)render();}

// ================= 選單 =================
function fitScr(){const sc=document.querySelector('.scr.show');if(!sc||sc.id==='rot')return;
  if(sc.id==='menu'){const w=sc.querySelector('.win');if(w){w.style.zoom='';sc.classList.remove('ovf');
    let t=1e9,bt=-1e9;for(const c of sc.children){const cs=getComputedStyle(c);if(cs.position==='absolute'||cs.position==='fixed'||cs.display==='none')continue;const q=c.getBoundingClientRect();t=Math.min(t,q.top);bt=Math.max(bt,q.bottom)}
    const pt=parseFloat(getComputedStyle(sc).paddingTop)||0,pb=parseFloat(getComputedStyle(sc).paddingBottom)||0,clip=Math.max(0,3-t)+Math.max(0,bt-sc.clientHeight+3),over=clip>0?(bt-t)+12-sc.clientHeight:0;if(over>1){const r=w.getBoundingClientRect(),z=Math.max(.68,(r.height-over-4)/r.height);w.style.zoom=z.toFixed(3)}}}
  sc.classList.remove('ovf');if(sc.scrollHeight>sc.clientHeight+1)sc.classList.add('ovf')}
addEventListener('resize',()=>requestAnimationFrame(fitScr));try{document.fonts.ready.then(()=>fitScr())}catch(_){}addEventListener('orientationchange',()=>setTimeout(fitScr,300));
function show(id){document.querySelectorAll('.scr').forEach(s=>{if(s.id!=='rot')s.classList.toggle('show',s.id===id)});try{if(id!=='chat')CHAT.open=false;if(id==='menu'||id==='room'){dockMove(id);requestAnimationFrame(()=>{try{dockLayout()}catch(_){}})}}catch(_){}requestAnimationFrame(()=>{try{fitScr();if(id==='menu')dockLayout()}catch(_){}})}
function buildCards(){$('#bDAtk').style.display=selMode==='solo'?'':'none';$('#bGo').textContent=selMode==='solo'?'開始戰鬥':'選好了';const box=$('#cards');const st0=box.scrollTop;box.innerHTML='';CHARS.forEach((c,i)=>{if(c.id==='maoniang')return;const d=document.createElement('div');const lk=c.ok&&!unlocked(c);d.className='card'+(c.ok?'':' lock')+(lk?' lk':'')+(i===selChar?' sel':'');
  const[pc,pg]=mk(24,40);if(c.ok){drawTeacher(pg,baseBody({kind:'teacher',char:c,name:'',x:5,y:4,w:14,h:34,pal:c.pal,face:1,onGround:true}),0,0);if(lk){pg.globalCompositeOperation='source-atop';pg.fillStyle='rgba(20,18,31,.82)';pg.fillRect(0,0,24,40)}}else{pg.fillStyle='#3b3360';pg.fillRect(6,8,12,28);pg.fillStyle='#8a83b8';pg.font='14px '+FONT;pg.textAlign='center';pg.textBaseline='middle';pg.fillText("?",12,22)}
  d.appendChild(pc);d.insertAdjacentHTML('beforeend','<b>'+(c.ok?c.name:'？？？')+'</b><i>'+(lk?'🔒 故事解鎖':c.ok?c.sub:'敬請期待')+'</i>');
  if(c.ok)d.onclick=()=>{selChar=i;buildCards()};box.appendChild(d)});box.scrollTop=st0;
  const sc=CHARS[selChar],lk=!unlocked(sc),si=STORY.findIndex(S=>S.id===sc.id);$('#cinfo').innerHTML=(lk?'<b>🔒 尚未解鎖</b>：在故事模式'+(si>=0?'「'+STORY[si].ch+'」':'')+'打敗他就能使用。<br>':'')+sc.info;$('#bGo').classList.toggle('dim',lk)}
function startGame(){newGame();applyCos(G.player,myCos());cdStart();playMusic('battle');const b=CHARS[selChar].btn;$('#s1t').textContent=b[0];$('#s3t').textContent=b[2];$('#s4t').textContent=b[3];state='play';show(null);$('#ctrl').classList.add('show');last=performance.now();acc=0}
function setPause(v){if(!G)return;if(v)inputReset();if(G.online){sfx('pause');show(v?'pause':null);$('#bDAtk2').style.display=$('#bResetD').style.display='none';$('#bResume').textContent='繼續（對戰不會暫停）';return}$('#bDAtk2').style.display=$('#bResetD').style.display=G.story?'none':'';$('#bResume').textContent='繼續';sfx('pause');G.paused=v;show(v?'pause':null);musSetVol()}
function dLabel(){const t='人機：'+(dummyAtk?'會攻擊':'不動');$('#bDAtk').textContent=t;$('#bDAtk2').textContent=t}dLabel();
const togD=()=>{dummyAtk=!dummyAtk;try{localStorage.setItem('xfb_datk',dummyAtk?'1':'0')}catch(_){}dLabel()};
$('#bDAtk').onclick=togD;$('#bDAtk2').onclick=togD;
function musLabel(){const t='<span>音樂</span><i class="sw'+(MUS.on?' on':'')+'"></i>';$('#bMus').innerHTML=t;$('#bMus2').innerHTML=t}musLabel();
const togMus=()=>{MUS.on=!MUS.on;try{localStorage.setItem('xfb_mus',MUS.on?'1':'0')}catch(_){}musLabel();musSetVol()};
$('#bMus').onclick=togMus;$('#bMus2').onclick=togMus;
playMusic('menu');
{const tap=document.getElementById('tap');let done=false;const go=e=>{if(done)return;done=true;if(e&&FS.can()&&!FS.on())FS.enter().catch(()=>{});auInit();playMusic('menu',true);try{sfx('ui')}catch(_){}show('menu')};
  tap.addEventListener('click',go);
  // 嘗試不經點擊直接播放：瀏覽器允許就跳過開始畫面
  try{auInit();const chk=()=>{if(!done&&AU.ctx&&AU.ctx.state==='running')go()};if(AU.ctx){AU.ctx.resume().then(chk).catch(()=>{});AU.ctx.onstatechange=chk}setTimeout(chk,400)}catch(_){}addEventListener('keydown',e=>{if(document.getElementById('tap').classList.contains('show'))go(e)})}
// ===== 全螢幕 =====
const FS={el:document.documentElement,
  can(){const d=this.el;return!!(d.requestFullscreen||d.webkitRequestFullscreen)},
  on(){return!!(document.fullscreenElement||document.webkitFullscreenElement)||matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone===true},
  enter(){const d=this.el,f=d.requestFullscreen||d.webkitRequestFullscreen;if(!f)return Promise.reject();
    let r;try{r=f.call(d,{navigationUI:'hide'})}catch(e){return Promise.reject(e)}
    return Promise.resolve(r).then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(_){}})},
  exit(){const f=document.exitFullscreen||document.webkitExitFullscreen;if(f&&(document.fullscreenElement||document.webkitFullscreenElement))try{Promise.resolve(f.call(document)).catch(()=>{})}catch(_){}}};
let toastT=0;function toast(t){const e=$('#toast');e.textContent=t;e.classList.remove('show');void e.offsetWidth;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),3800)}
function fsLabel(){const t='<span>全螢幕</span><i class="sw'+(FS.on()?' on':'')+'"></i>';['#bFs','#bFs2'].forEach(q=>{const b=$(q);if(b)b.innerHTML=t})}
function fsToggle(){if(document.fullscreenElement||document.webkitFullscreenElement){FS.exit();return}
  if(FS.on()){toast('已經是全螢幕（從主畫面開啟）');return}
  if(!FS.can()){toast(/iPhone|iPod/.test(navigator.userAgent)?'iPhone 請用 Safari 的「分享 → 加入主畫面」，從主畫面開啟就是全螢幕':'這個瀏覽器不支援全螢幕');return}
  FS.enter().catch(()=>toast('無法進入全螢幕，請再試一次'))}
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{fsLabel();setTimeout(()=>dispatchEvent(new Event('resize')),60)}));
$('#bFs').onclick=fsToggle;$('#bFs2').onclick=fsToggle;fsLabel();
// 加到主畫面時以全螢幕橫向開啟
try{const mf={name:'興附亂鬥 SHCH Brawl',short_name:'興附亂鬥',start_url:location.href.split('#')[0],scope:location.href.split('#')[0].replace(/[^/]*$/,''),display:'fullscreen',orientation:'landscape',background_color:'#14121f',theme_color:'#14121f'};
  const l=document.createElement('link');l.rel='manifest';l.href=URL.createObjectURL(new Blob([JSON.stringify(mf)],{type:'application/manifest+json'}));document.head.appendChild(l)}catch(_){}
// ===================== 故事模式・貓娘・解鎖 =====================
// ---------- 解鎖 ----------
const UNL={def:['maoniang','guangshun','shishi'],set:new Set(lsGet('xfb_unlock',[]))};
function unlocked(c){return!!(c&&c.ok&&c.id!=='maoniang')}
function selOK(){return unlocked(CHARS[selChar])?selChar:Math.max(0,CHARS.findIndex(c=>unlocked(c)))}
function unlockChar(id){if(UNL.set.has(id))return false;UNL.set.add(id);lsSet('xfb_unlock',[...UNL.set]);
  if(ME&&!LOCAL)sbInit().then(sb=>sb.rpc('xfb_unlock',{cid:id})).catch(()=>{});return true}
function unlSync(list){if(!Array.isArray(list))return;let ch=false;for(const id of list)if(!UNL.set.has(id)){UNL.set.add(id);ch=true}if(ch)lsSet('xfb_unlock',[...UNL.set]);
  if(!LOCAL)for(const id of UNL.set)if(!list.includes(id))sbInit().then(sb=>sb.rpc('xfb_unlock',{cid:id})).catch(()=>{})}

// ---------- 貓娘 ----------
function mnIdx(){return CHARS.findIndex(c=>c.id==='maoniang')}
function nineLives(t){if(!t.char||t.char.id!=='maoniang'||t.isClone||t.nine)return;t.nine=1;t.hp=Math.min(t.maxHp,250);t.invT=2;
  floatT(cx(t),t.y-30,'九條命！','#ffd23f',13,1.5,-18);burst(cx(t),t.y+t.h/2,20,['#ffd23f','#fff','#ff9ad0'],150,.6,2);sfx('refill')}
const MN_T=new Set(['hairball','mcat','mheart','mpaw']);
function mnSkill(e,n){const cd=e.char.cd;
  if(n===1){e.cd[1]=cd[1];e.cast=.32;e.castType=1;e.atkT=0;e.pounce={t:0,dir:e.face,hit:new Set(),re:0};e.vy=-60;e.onGround=false;
    sfx('dash');floatT(cx(e),e.y-14,'喵！','#ffd23f',11,.7,-30)}
  else if(n===2){e.cd[2]=cd[2];e.cast=.3;e.castType=2;e.atkT=0;sfx('summon');floatT(cx(e),e.y-16,'萌萌喵～♥','#ff8ac8',11,1,-25);
    G.projs.push({type:'mheart',x:e.face>0?e.x+e.w:e.x-18,y:e.y+4,w:18,h:16,vx:e.face*270,life:.8,owner:e,hit:new Set(),ph:0})}
  else if(n===3){const tg=frontEnemy(e,80)||nearestEnemy(e,50);
    if(!tg){e.cd[3]=2;e.cast=.3;e.castType=3;e.vx=e.face*140;floatT(cx(e),e.y-14,'沒人可以貼…','#ffb0d0',9,.8,-25);return true}
    e.cd[3]=cd[3];e.atkT=0;e.face=cx(tg)>=cx(e)?1:-1;e.cast=2.1;e.castType=4;e.cling={tg,t:0,tick:0};
    floatT(cx(tg),tg.y-20,'貼貼～♥','#ff9ad0',12,1.2,-18);sfx('summon')}
  else if(n===4){e.cast=.7;e.castType=4;e.atkT=0;e.invT=Math.max(e.invT||0,.7);G.banner={text:'萌萌喵・喵星大軍',t:1.8};sfx('cutIn');G.shake=5;
    const L=G.camX-20,Rr=G.camX+W+20;for(let i=0;i<14;i++){const fromL=i%2===0;
      G.projs.push({type:'mcat',x:fromL?L:Rr,y:GROUND_Y-8,w:11,h:8,vx:(fromL?1:-1)*(240+Math.random()*90),delay:i*.12,life:3.6,owner:e,hit:new Set(),hue:i%4,ph:Math.random()*6})}
    G.projs.push({type:'mpaw',x:0,y:-60,w:40,h:30,delay:1.7,life:3.2,owner:e,vy:0,done:0})}
  return true}
function mnPre(e,dt){
  if(e.pounce){const P=e.pounce;P.t+=dt;e.vx=P.dir*430;e.face=P.dir;
    if(Math.random()<.9)G.fx.push({type:'mnghost',x:e.x,y:e.y,face:e.face,life:.18,max:.18});
    const hb={x:e.x-6,y:e.y-2,w:e.w+12,h:e.h+4};
    for(const t of enemiesOf(e))if(!P.hit.has(t)&&ov(hb,t)){P.hit.add(t);damage(e,t,55,{stun:.5,kb:90,up:70,dir:P.dir,big:true,stop:.04,col:'#ffd23f'});
      for(let i=0;i<3;i++)G.fx.push({type:'mnslash',x:cx(t)+(i-1)*4,y:t.y+6+i*5,dir:P.dir,life:.25,max:.25});
      if(!P.re){P.re=1;e.cd[1]=e.char.cd[1]*.5}}
    if(P.t>=.3){e.pounce=null;e.cast=0;e.vx*=.25}}
  if(e.cling){const C=e.cling,tg=C.tg;C.t+=dt;C.tick-=dt;e.stun=0;e.kbT=0;
    const CL=tg&&tg.boss?1.2:2,end=!tg||!tg.alive||tg.koT>0||e.koT>0||C.t>=CL;
    if(end){e.cling=null;e.cast=0;if(tg&&tg.alive&&tg.koT<=0&&C.t>=CL){damage(e,tg,40,{kb:240,up:170,dir:e.face,big:true,stop:.06,col:'#ff9ad0'});floatT(cx(tg),tg.y-24,'掰掰～♥','#ff9ad0',10,.9,-20)}
      e.vy=-170;e.vx=-e.face*90;e.onGround=false}
    else{e.face=cx(tg)>=cx(e)?1:-1;e.x=Math.max(0,Math.min(WORLD_W-e.w,cx(tg)-e.face*(tg.w/2+3)-e.w/2));e.y=tg.y+tg.h-e.h;e.vx=0;e.vy=0;
      if(!tg.boss){tg.rootT=Math.max(tg.rootT,.12);tg.vx=0}
      if(C.tick<=0){C.tick=.2;damage(e,tg,10,{col:'#ff9ad0'});heal(e,5);G.parts.push({heart:1,x:cx(tg)+(Math.random()-.5)*14,y:tg.y+4,vx:(Math.random()-.5)*20,vy:-40,life:.8,max:.8,col:'#ff6aa8',size:2,grav:0})}}}}
function mnProj(p,dt){
  if(p.type==='mheart'){p.x+=p.vx*dt;p.ph+=dt;if(Math.random()<.5)G.parts.push({x:p.x+p.w/2,y:p.y+Math.random()*p.h,vx:-p.vx*.15,vy:-20,col:Math.random()<.5?'#ff8ac8':'#ffffff',life:.4,max:.4,size:1,grav:0});
    for(const t of enemiesOf(p.owner))if(!p.hit.has(t)&&ov(p,t)){p.hit.add(t);damage(p.owner,t,40,{kb:20,up:10,col:'#ff8ac8',stop:.04});
      t.charmT=t.boss?.4:1.3;t.charmBy=p.owner;floatT(cx(t),t.y-24,'被萌到了♥','#ff8ac8',10,1.2,-18)}
    return}
  if(p.type==='mpaw'){if(p.delay>0){p.delay-=dt;p.life+=dt;if(p.delay<=0){const tg=nearestEnemy(p.owner,9999);p.tx=tg?cx(tg):p.owner.x+p.owner.face*80;p.x=p.tx-p.w/2;p.y=-40;p.vy=300;floatT(p.tx,40,'！！','#ff8ac8',14,.6,0)}return}
    if(!p.done){p.vy+=1400*dt;p.y+=p.vy*dt;if(p.y+p.h>=GROUND_Y){p.y=GROUND_Y-p.h;p.done=1;p.life=Math.min(p.life,.5);G.shake=10;sfx('boom');burst(p.tx,GROUND_Y-4,24,['#ffffff','#ff9ac8','#3a3036'],200,.6,2);
        for(const t of enemiesOf(p.owner))if(Math.abs(cx(t)-p.tx)<44&&t.y+t.h>GROUND_Y-60)damage(p.owner,t,110,{stun:1,kb:160,up:220,big:true,stop:.1,col:'#ff8ac8',ult:1,dir:cx(t)>=p.tx?1:-1})}}
    return}
  if(p.type==='hairball'){p.life=0;return}
  if(p.type==='mcat'){if(p.delay>0){p.delay-=dt;p.life+=dt;return}p.x+=p.vx*dt;p.ph+=dt*18;
    if(Math.random()<.25)part(p.x+p.w/2,p.y+p.h,-p.vx*.1,-20,'#ffffff',.25,1,0);
    for(const t of enemiesOf(p.owner))if(!p.hit.has(t)&&ov({x:p.x,y:p.y-6,w:p.w,h:p.h+6},t)){p.hit.add(t);damage(p.owner,t,22,{kb:90,up:70,dir:Math.sign(p.vx),col:'#ffd23f',ult:1});t.slowT=Math.max(t.slowT||0,1.2);sfx('hit')}
    if(p.x<G.camX-60||p.x>G.camX+W+60)p.life=0}}
const CAT_COL=[['#3a3036','#5a4c54'],['#f0a040','#ffc878'],['#f4f0ea','#ffffff'],['#8a8a92','#b0b0b8']];
function heartPx(g,x,y,s,c){const H=['.##.##.','#######','#######','.#####.','..###..','...#...'];g.fillStyle=c;for(let r=0;r<H.length;r++)for(let q=0;q<7;q++)if(H[r][q]==='#')g.fillRect(x+q*s,y+r*s,s,s)}
function drawMNProj(g,p,x,y,t){
  if(p.type==='mheart'){const k=Math.min(1,p.life/.2),w=1+Math.round(Math.sin(p.ph*20));g.globalAlpha=k;heartPx(g,x,y,2,'#c02a6a');heartPx(g,x+2,y+2,2,'#ff8ac8');g.fillStyle='#fff';g.fillRect(x+4,y+4,2,2);txt(g,'喵',x+9,y-9-w,'#ffffff',8,'center');g.globalAlpha=1;return}
  if(p.type==='mpaw'){if(p.delay>0)return;const X=x,Y=y;g.globalAlpha=p.done?Math.min(1,p.life/.3):1;
    g.fillStyle='#1e1a20';g.fillRect(X+6,Y-30,28,34);g.fillStyle='#2e2830';g.fillRect(X+2,Y+2,36,26);g.fillRect(X,Y+8,40,16);
    g.fillStyle='#ff9ac8';g.fillRect(X+12,Y+12,16,12);g.fillRect(X+14,Y+10,12,16);for(const[dx,dy]of[[3,4],[13,0],[24,0],[33,4]]){g.fillRect(X+dx,Y+dy,5,5)}g.globalAlpha=1;return}
  if(p.type==='mcat'){if(p.delay>0)return;const d=Math.sign(p.vx)||1,[c,cl]=CAT_COL[p.hue||0],R=(dx,dy,w,h,col)=>{g.fillStyle=col;g.fillRect(d>0?x+dx:x+11-dx-w,y+dy,w,h)};
    const lf=Math.floor(p.ph)%2;
    R(0,2,1,3,c);R(-1,1,1,2,c);R(1,2,7,4,c);R(2,2,5,1,cl);R(7,0,4,5,c);R(7,-1,1,1,c);R(10,-1,1,1,c);R(8,1,1,1,'#14121f');R(10,1,1,1,'#14121f');R(9,3,1,1,'#ff8aa8');
    R(1+lf,6,1,2,c);R(3-lf,6,1,2,c);R(6+lf,6,1,2,c);R(8-lf,6,1,2,c);return}}
const MN_FLASH={skin:'#fff',skinD:'#fff',hair:'#fff',hairH:'#fff',dress:'#fff',dressD:'#fff',white:'#fff',whiteD:'#fff',eye:'#fff',mask:'#fff',maskD:'#fff',shoe:'#fff',sock:'#fff',pink:'#fff',bow:'#fff',mouth:'#fff',blush:'#fff'};
function drawMN(g,e,ox,t){
  if(e.invT>0&&e.invT<5&&Math.floor(t*16)%2)return;
  const P=e.hurt>0.08?MN_FLASH:e.pal,f=e.face,X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h);
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx:X-dx-w,by+dy,w,h)};
  const moving=e.onGround&&Math.abs(e.vx)>15,air=!e.onGround,wf=moving?Math.floor(e.walkT*12)%4:0,act=e.atkT>0||e.cast>0;
  const u=moving&&!act?(wf%2===0?1:0):(!moving&&!air&&!act&&Math.floor(t*2.2)%2)?1:0;
  let b1=0,b2=0;if(moving){b1=[-2,0,2,0][wf];b2=-b1}if(air){b1=-1;b2=2}
  const sw=moving?[1,0,-1,0][wf]:Math.round(Math.sin(t*3)*.6);
  // 尾巴
  const ts=Math.round(Math.sin(t*5+e.x*.05)*2),tc=P.hair;
  R(-6,-14+u,2,2,tc);R(-8,-15+u,2,2,tc);R(-10,-17+u,2,3,tc);R(-11,-21+u,2,4,tc);R(-11+(ts>>1),-25+u,2,4,tc);R(-10+ts,-28+u,2,3,tc);R(-9+ts,-29+u,2,1,P.pink);
  // 後髮（垂到背後）
  R(-6,-33+u,4,14,P.hair);R(-6,-20+u,3,1,P.hairH);
  // 後腳
  R(-3+b1,-5,2,3,P.sock);R(-4+b1,-2,4,2,P.shoe);
  // 後手
  if(!(e.cling||e.atkT>0)){R(-6,-23+u,3,4,P.dressD);R(-6,-19+u,3,1,P.whiteD);R(-6,-18+u,3,3,P.skinD)}
  // 裙子（長版女僕裙）
  R(-6,-16+u,12,4,P.dress);R(-7+sw,-12,14,4,P.dress);R(-8+sw,-8,16,4,P.dress);R(-6,-16+u,2,4,P.dressD);R(-7+sw,-12,2,4,P.dressD);R(-8+sw,-8,2,4,P.dressD);
  for(let i=0;i<16;i+=2)R(-8+sw+i,-5,1,1,P.white);R(-8+sw,-4,16,1,P.white);
  // 前腳
  R(1+b2,-5,2,3,P.sock);R(1+b2,-2,4,2,P.shoe);R(3+b2,-2,1,1,P.whiteD);
  // 圍裙
  R(-2,-15+u,6,10,P.white);R(-2,-15+u,1,10,P.whiteD);for(let i=0;i<6;i+=2)R(-2+i,-5,1,1,P.whiteD);
  // 上身
  R(-5,-24+u,10,9,P.dress);R(-5,-24+u,2,9,P.dressD);
  R(-1,-22+u,5,6,P.white);R(-1,-22+u,1,6,P.whiteD);R(-5,-16+u,10,1,P.white);R(-8,-17+u,3,1,P.white);R(-8,-16+u,2,2,P.white);
  R(-2,-24+u,5,2,P.white);R(0,-23+u,2,1,P.bow);
  // 頭
  R(-1,-25+u,3,1,P.skinD);R(-4,-34+u,9,9,P.skin);R(-4,-26+u,9,1,P.skinD);
  // 臉：鼻子、貓咪嘴、腮紅
  R(5,-29+u,1,1,P.skinD);if(e.hurt>0.08||e.stun>0)R(2,-27+u,3,2,P.mouth);else{R(2,-27+u,1,1,P.mouth);R(3,-26+u,1,1,P.mouth);R(4,-27+u,1,1,P.mouth)}R(0,-28+u,2,1,P.blush);R(5,-28+u,1,1,P.blush);
  // 眼睛（睡眼）
  if(e.stun>0){R(0,-31+u,2,1,P.eye);R(4,-31+u,2,1,P.eye)}else{R(1,-31+u,2,1,P.eye);R(4,-31+u,1,1,P.eye);R(1,-32+u,2,1,P.skinD)}
  // 頭髮（中長直髮、中分）
  R(-5,-37+u,10,3,P.hair);R(-5,-34+u,3,6,P.hair);R(-1,-34+u,3,1,P.hair);R(3,-34+u,2,1,P.hair);R(5,-35+u,1,10,P.hair);R(4,-33+u,1,2,P.hair);R(-3,-36+u,3,1,P.hairH);
  // 女僕頭飾＋貓耳
  R(-4,-38+u,8,1,P.white);R(-3,-39+u,1,1,P.white);R(-1,-39+u,1,1,P.white);R(1,-39+u,1,1,P.white);
  R(-5,-41+u,3,3,P.hair);R(-4,-42+u,2,1,P.hair);R(-4,-40+u,1,2,P.pink);
  R(2,-41+u,3,3,P.hair);R(3,-42+u,2,1,P.hair);R(3,-40+u,1,2,P.pink);
  // 前手
  const C=(dx,dy)=>{R(dx,dy-1,2,1,'#ffffff');R(dx,dy+1,2,1,'#ffffff');R(dx+1,dy,2,1,'#ffffff')};
  if(e.cling){R(2,-23+u,6,3,P.dress);R(8,-23+u,1,3,P.white);R(9,-23+u,2,3,P.skin);R(2,-19+u,6,2,P.dressD);R(8,-19+u,2,2,P.skinD)}
  else if(e.atkT>0){const p=1-e.atkT/e.atkDur,ext=p>.25;
    if(ext){R(2,-22+u,7,3,P.dress);R(9,-22+u,1,3,P.white);R(10,-22+u,2,3,P.skin);C(12,-21+u);
      if(p<.8){g.globalAlpha=.85;const L=e.combo===3?3:2;for(let k=0;k<L;k++)for(let i=0;i<7;i++)R(11+i+k*2,-30+k*4+i*2+u,1,2,'#ffffff');g.globalAlpha=1}}
    else{R(1,-27+u,3,5,P.dress);R(1,-28+u,3,1,P.white);R(1,-30+u,3,2,P.skin)}}
  else if(e.pounce){R(2,-21+u,8,3,P.dress);R(10,-21+u,2,3,P.skin);C(12,-20+u);g.globalAlpha=.7;for(let k=0;k<3;k++)R(-9-k*4,-24+k*5,3,1,'#ffd9ec');g.globalAlpha=1}
  else if(e.cast>0&&e.castType===2){R(2,-25+u,3,3,P.dress);R(3,-28+u,3,3,P.skin);heartPx(g,f>0?X+5:X-12,by-40+u,1,'#ff8ac8')}
  else if(e.cast>0&&e.castType===4){R(1,-30+u,3,7,P.dress);R(1,-31+u,3,1,P.white);R(1,-34+u,3,3,P.skin);R(-6,-30+u,3,7,P.dressD);R(-6,-34+u,3,3,P.skinD)}
  else{const fw=moving?[-1,0,1,0][wf]:0;R(2,-23+u,3,4,P.dress);R(2,-19+u,3,1,P.white);R(2+fw,-18+u,3,3,P.skin)}
  // 名牌
  if(!e.name)return;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';
  const ny=by-46+u;g.fillStyle='#000';g.fillText(e.name,X+1,ny+1);g.fillStyle=nameCol(e,t);g.fillText(e.name,X,ny);if(e.ttl)drawTitleTag(g,e.ttl,X,ny-9)}

// ---------- 故事資料 ----------
const PROLOGUE=[
  {s:'nar',t:'興附，一個平凡的早晨。'},
  {s:'nar',t:'主角是興附的學生「貓娘」——雖然名字叫貓娘，但他是男的。日常興趣：騷擾男同學。'},
  {s:'nar',t:'有一天，興附突然被一團黑霧所籠罩。老師們相繼獲得了各種不一樣的能力，並且陷入瘋狂……'},
  {s:'nar',t:'他究竟要如何拯救興附的老師們呢？'}];
const STORY=[
  {id:'guoshi',ch:'第一章',name:'地理大發現',title:'黑霧魔化・巨人士士',song:'king',hp:3000,dm:1.2,enR:0,cdm:1.5,
   pre:[{s:'b',t:'欸啊你報告打完了沒？'},{s:'mn',t:'這也沒變啊'},{fx:'transform'},{s:'mn',t:'這算不算一種……'},{s:'mn',t:'地理大發現',rim:1},{s:'b',t:'超難笑'},{s:'mn',t:'對不起'},{fx:'boss'},{fx:'fight'}],
   post:[{fx:'revert'},{s:'b',t:'謝謝你貓娘'},{s:'mn',t:'天空那到底是什麼'},{s:'b',t:'我也不知道，我們去問問台大數學系畢業的 Bao 老師好了'},{fx:'clear'}]},
  {id:'junbao',ch:'第二章',name:'Bao力份子',title:'黑霧魔化・Bao力份子',song:'spider',hp:3500,dm:1.25,enR:4,cdm:1.5,
   pre:[{s:'mn',t:'嘿 Bao 哥，你還行嗎？應該沒瘋吧'},{s:'b',t:'當然沒有，你在說什麼'},{s:'mn',t:'太好了，還以為你要變成……'},{s:'mn',t:'Bao力份子',rim:1},{s:'nar',t:'因為笑話太難笑，所以 Bao 哥也魔化了。'},{fx:'transform'},{s:'mn',t:'不是吧'},{fx:'boss'},{fx:'fight'}],
   post:[{fx:'revert'},{s:'b',t:'天啊這什麼鬼'},{s:'mn',t:'好像是天空那團黑霧造成的，你知道為什麼嗎？'},{s:'b',t:'我也不知道，但是我們先去找找其他老師看看情況好了'},{fx:'clear'}]},
  {id:'yingzhu',ch:'第三章',name:'遲到等同於殺人',title:'黑霧魔化・開工魔王珠珠姐',song:'glamour',hp:3800,dm:1.3,enR:4.5,cdm:1.5,
   pre:[{s:'b',t:'來小朋友們，我們開工'},{s:'mn',t:'沒時間開工了老師，我們快到……'},{s:'b',t:'貓娘同學，我不是說過，遲到等同於殺人！'},{s:'mn',t:'老師你別激動…'},{fx:'transform'},{s:'mn',t:'……算了。'},{fx:'boss'},{fx:'fight'}],
   post:[{fx:'revert'},{s:'b',t:'天啊，這可以當作文題材了'},{s:'mn',t:'現在不是時候，老師你對天上的黑霧有概念嗎？'},{s:'b',t:'我也不太確定，但是我上次聽到蒼哥有在討論什麼黑霧的。'},{s:'mn',t:'好的，謝謝老師'},{fx:'clear'}]},
  {id:'cangge',ch:'第四章',name:'說謊的味道',title:'黑霧魔化・審判長蒼哥',song:'doom',hp:4300,dm:1.35,enR:3.5,cdm:1.5,
   pre:[{s:'mn',t:'蒼哥蒼哥，天空那一坨到底是什麼'},{s:'b',t:'我…我怎麼知道！'},{s:'mn',t:'是說謊的味道喔，你不說我要跟儀姐告狀喔！'},{s:'b',t:'我真的不…知…道…'},{fx:'transform'},{s:'mn',t:'為什麼每次都這樣🥀'},{fx:'boss'},{fx:'fight'}],
   post:[{fx:'revert'},{s:'mn',t:'老實交代！'},{s:'b',t:'好啦好啦我招我招，但我只是受到指示的，那天…'},{fx:'mem',on:1,bg:'pool'},
     {s:'fog',t:'你也受夠了學生一直說你在碎碎念吧，想要重新獲得大家的喜愛嗎？'},{s:'fog',t:'只要在 6 月 7 日這天到游泳池做三次 67，我就可以讓你重新受到尊重。'},{fx:'mem',on:0},
     {s:'mn',t:'…你確定要繼續講幹話'},{s:'b',t:'真的啦！我一開始也不信，但是我做完 3 次 67 以後就變成現在這樣了，我也不知道為什麼！'},{s:'mn',t:'好，那就先去游泳池調查。'},{fx:'clear'}]},
  {id:'guangshun',ch:'第五章',name:'泳池底下的聲音',title:'黑霧魔化・浪裡白條廣順',song:'peak',bg:'pool',hp:4600,dm:1.35,enR:4,cdm:1.5,
   pre:[{s:'nar',t:'興附游泳池。池水不知道什麼時候變成了深紫色，水面上還飄著一層薄薄的黑霧。'},
     {s:'mn',t:'好臭……這水是不是該換了'},
     {s:'b',t:'貓娘？這時間你跑來游泳池幹嘛，不用上課嗎'},
     {s:'mn',t:'廣順老師！蒼哥說他 6 月 7 日在這裡做了三次 67，然後就變成那樣了'},
     {s:'b',t:'喔對，那天我在顧泳池，看他一個人在池邊比 67，我還以為是什麼新的伸展操'},
     {s:'b',t:'那天之後，池底的排水孔就一直冒泡泡。我撈了好幾次，什麼都撈不到'},
     {s:'mn',t:'該不會……黑霧就是從這裡跑出來的吧'},
     {s:'fog',t:'（……又來一個……從來沒在聽的人……）'},
     {s:'mn',t:'老師，你剛剛有沒有聽到什麼聲音？'},
     {s:'b',t:'聲音？我只聽到我的膝蓋在響'},
     {s:'mn',t:'算了，那我們一起下去找吧。這就叫做……'},
     {s:'mn',t:'「泳」往直前！',rim:1},
     {s:'b',t:'…………'},
     {s:'nar',t:'池水突然翻湧，黑霧從排水孔竄出來，一口氣灌進廣順老師的身體。'},
     {fx:'transform'},{s:'mn',t:'我真的不是故意的🥀'},{fx:'boss'},{fx:'fight'}],
   post:[{fx:'revert'},
     {s:'b',t:'咳咳……我剛剛是不是喝了一整池的水'},
     {s:'mn',t:'老師你剛剛差點把我淹死'},
     {s:'b',t:'抱歉抱歉。不過我在黑霧裡面的時候，好像聽到一大堆人在講話……'},
     {s:'b',t:'有人說「作業太多」、有人說「上課好無聊」，也有人說「學生都不聽我講話」……全部擠在一起，吵到我頭好痛'},
     {s:'mn',t:'聽起來很像我們班的 Line 群組'},
     {s:'nar',t:'黑霧散去之後，排水孔旁邊慢慢浮上來一個泡爛的木箱子。'},
     {s:'mn',t:'這是……「興附意見箱」？'},
     {s:'b',t:'這個我有印象，是公民科之前上「公共參與」用的，後來就不見了'},
     {s:'b',t:'要問的話，應該去找儀姐'},
     {s:'mn',t:'儀姐……就是蒼哥的老婆……我上次才說要跟她告狀耶'},
     {fx:'clear'}]},
  {id:'shishi',ch:'第六章',name:'沒人讀過的紙條',title:'黑霧魔化・經濟恐慌儀姐',song:'finale',hp:4900,dm:1.4,enR:4,cdm:1.5,
   pre:[{s:'nar',t:'公民科辦公室。桌上堆滿了經濟學考卷，空氣裡飄著淡淡的黑霧。'},
     {s:'mn',t:'儀姐……那個，我有東西想給你看'},
     {s:'b',t:'貓娘同學。聽說你上次威脅我老公，說要跟我告狀？'},
     {s:'mn',t:'那是策略！是策略！'},
     {s:'b',t:'嗯哼。那這個箱子是怎麼回事'},
     {s:'mn',t:'這是在游泳池底下撈到的。廣順老師說，是公民課的意見箱'},
     {s:'b',t:'……是我的沒錯。去年上「公共參與」，我讓大家匿名寫下對學校的想法，丟進這個箱子'},
     {s:'b',t:'後來箱子不見了，我還以為被誰丟掉了。裡面的紙條……我一張都還沒讀過'},
     {s:'fog',t:'（沒讀過……對……從來沒有人讀過……）'},
     {s:'nar',t:'意見箱的縫隙裡，黑霧一絲一絲地滲了出來。'},
     {s:'b',t:'貓娘，退後'},
     {s:'mn',t:'等一下，這種時候大家要冷靜，千萬不要有……'},
     {s:'mn',t:'「儀」見不合！',rim:1},
     {s:'b',t:'…………你知道嗎，這就叫做市場失靈'},
     {fx:'transform'},{s:'mn',t:'每一關都是我害的對不對🥀'},{fx:'boss'},{fx:'fight'}],
   post:[{fx:'revert'},
     {s:'b',t:'……我剛剛是不是把整間學校的股市都弄崩了'},
     {s:'mn',t:'你剛剛還宣布我破產'},
     {s:'b',t:'對不起。不過被黑霧附身的時候，我終於聽懂它在說什麼了'},
     {s:'b',t:'它不是從外面來的。它就是這個箱子裡的紙條——所有寫了，卻沒有人讀過的話'},
     {s:'mn',t:'那蒼哥那天在泳池做 67……'},
     {s:'b',t:'67 是你們每天掛在嘴邊、卻沒有任何意思的話。它就是借著那些話，從池底爬出來的'},
     {fx:'mem',on:1,label:'～ 黑霧的聲音 ～',hide:1},
     {s:'fog',t:'你們每天都在說話。學生抱怨老師，老師抱怨學生'},
     {s:'fog',t:'可是沒有人在聽。一句都沒有'},
     {s:'fog',t:'所以我讓他們變強、變大聲。這樣……總該有人聽見了吧'},
     {fx:'mem',on:0},
     {s:'mn',t:'所以黑霧想要的……是「被聽見」？'},
     {s:'b',t:'大概吧。可是它用的方法，只會讓大家更害怕彼此'},
     {s:'nar',t:'儀姐打開意見箱。紙條幾乎都泡爛了，只剩最底下一張還看得清楚。'},
     {s:'mn',t:'這個字……'},
     {s:'mn',t:'這是我的字？可是我不記得我有寫過……'},
     {s:'nar',t:'紙條上只寫了一句話——「拜託有人看看我。」'},
     {s:'mn',t:'……'},
     {s:'b',t:'箱子已經空了，黑霧的本體不在這裡。它會去找下一個「想被聽見」的人'},
     {s:'mn',t:'好。那我們就去把它找出來'},
     {fx:'clear'}]},
  {id:'xiaojie',ch:'第七章',name:'共振',title:'黑霧魔化・重力場小介',song:'throne',hp:5200,dm:1.45,enR:4,cdm:1.5,
   pre:[{s:'nar',t:'物理實驗室。所有的單擺都在同一個節奏下擺動，沒有人推它們。'},
     {s:'mn',t:'小介老師……你的實驗器材在自己動耶'},
     {s:'b',t:'喔，貓娘啊。你來得剛好，過來看這個'},
     {s:'b',t:'從第一章開始，天上那團黑霧每隔一段時間就會鼓起來一次。我量過了，週期剛好是 6.7 秒'},
     {s:'mn',t:'又是 67……'},
     {s:'b',t:'這叫做「共振」。一樣東西如果一直被同一個頻率推，就算每次只推一點點，它也會越晃越大'},
     {s:'b',t:'每次有人說話卻沒人在聽，黑霧就被推一下。全校每天推幾千次，它當然會越來越大'},
     {s:'b',t:'而且大家都同時在講，聲音互相抵消，最後誰也聽不見誰。這個現象叫什麼？'},
     {s:'mn',t:'……干涉？'},
     {s:'b',t:'小朋友你們太小聲了，來跟我一起念'},
     {s:'b',t:'干～～～涉～～～～',rim:1},
     {s:'mn',t:'干～～涉～～……我為什麼要跟著念'},
     {s:'mn',t:'所以黑霧到底要去哪裡？'},
     {s:'b',t:'共振的東西，會往振幅最大的地方跑。也就是全校最想被聽見、卻最沒人在聽的那個人'},
     {s:'nar',t:'所有的單擺，同時轉向貓娘。'},
     {s:'mn',t:'…………老師，你的器材在看我'},
     {s:'b',t:'嗯，我也發現了。大家先別緊張，我們來做個運動放鬆一下'},
     {s:'mn',t:'什麼運動？'},
     {s:'b',t:'「撿鞋」運動！',rim:1},
     {s:'mn',t:'…………老師，那叫「簡諧」運動吧'},
     {s:'fog',t:'（……又是……沒有人想聽的笑話……）'},
     {s:'nar',t:'黑霧從窗縫灌進實驗室，小介老師的腳慢慢離開了地面。'},
     {fx:'transform'},{s:'mn',t:'這次真的不是我害的🥀'},{fx:'boss'},{fx:'fight'}],
   post:[{fx:'revert'},
     {s:'b',t:'……我剛剛是不是把整間實驗室的重力都調成十倍了'},
     {s:'mn',t:'老師你還一直拿鞋子丟我'},
     {s:'b',t:'那是教學示範。不過被附身的時候，我量到一個很奇怪的數據'},
     {s:'b',t:'黑霧的頻率，跟你說話的聲音一模一樣'},
     {s:'mn',t:'……什麼意思'},
     {s:'b',t:'意思是，黑霧不是要去找你。它本來就是在找你'},
     {s:'mn',t:'可是我根本不記得我寫過那張紙條……'},
     {s:'b',t:'真的不記得？還是不想記得？'},
     {fx:'mem',on:1,label:'～ 一年前，公民課 ～'},
     {s:'mn',t:'（大家都在寫意見……我要寫什麼）'},
     {s:'mn',t:'（如果寫認真的，應該會被笑吧）'},
     {s:'mn',t:'（反正平常講什麼，大家都當我在搞笑……那寫一次真的，應該也沒差）'},
     {s:'nar',t:'他寫完，把紙條摺得很小很小，塞進箱子的最底層。'},
     {s:'mn',t:'（……還是不要被看到好了）'},
     {fx:'mem',on:0},
     {s:'mn',t:'……原來是我自己把它藏起來的'},
     {s:'b',t:'所以你每天講冷笑話、到處鬧同學，是因為……'},
     {s:'mn',t:'因為鬧的時候，至少大家會看我一眼'},
     {s:'b',t:'嗯。這也是一種「作用力與反作用力」'},
     {s:'b',t:'你推別人一下，別人才會推回來。可是被推回來，不等於被聽見'},
     {s:'nar',t:'窗外的黑霧突然停止了擺動，接著往學校最高的地方飄去。'},
     {s:'b',t:'它往頂樓去了。那裡離所有人最遠，也最安靜'},
     {s:'mn',t:'那我要去。這次……我想自己跟它說'},
     {s:'b',t:'等一下，帶著這個'},
     {s:'nar',t:'小介老師把一隻鞋子塞進貓娘手裡。'},
     {s:'mn',t:'……這是要幹嘛'},
     {s:'b',t:'撿鞋運動。撿起來的人會回血'},
     {s:'mn',t:'老師你還在講那個笑話'},
     {s:'b',t:'物理老師的笑話是有週期的。每 6.7 秒講一次'},
     {fx:'clear',end:'未完待續……',next:'黑霧往頂樓去了——這一次，貓娘要親口對它說什麼？'}]}];
const BOSS_AI={
  guoshi:{1:[20,240],2:[130,320],3:[0,170]},
  junbao:{1:[0,210],2:[50,280],3:[0,320],4:[0,380]},
  yingzhu:{1:[0,210],2:[0,170],3:[30,250],4:[0,999]},
  cangge:{1:[0,170],2:[60,320],3:[0,140],4:[0,999]},
  guangshun:{1:[40,400],2:[0,200],3:[30,260],4:[0,999]},
  shishi:{1:[20,260],2:[40,200],3:[0,9999],4:[0,999]},
  xiaojie:{1:[30,300],2:[30,280],3:[20,200],4:[0,999]}};

// ---------- 故事對戰 ----------
function chapterOpen(i){return i===0||UNL.set.has(STORY[i-1].id)}
function newStoryGame(ci){const S=STORY[ci];newGame();G.fighters=[];G.dummy=null;
  const p=makeTeacher(mnIdx(),250,1),b=makeTeacher(CHARS.findIndex(c=>c.id===S.id),330,2);b.name='';
  p.face=1;b.face=-1;p.stocks=3;p.spawnX=140;b.spawnX=560;G.player=p;G.fighters.push(p,b);G.fogs=[];
  G.story={ci,S,boss:b,fighting:0,mem:0,won:0,lost:0,bg:S.bg||null};G.camX=Math.max(0,Math.min(WORLD_W-W,(cx(p)+cx(b))/2-W/2))}
function setBossForm(b,k){const s=1+.5*Math.max(0,Math.min(1,k)),feet=b.y+b.h;b.scale=s>1.001?s:0;b.w=Math.round(14*(b.scale||1));b.h=Math.round(34*(b.scale||1));b.y=feet-b.h}
function storyFight(){const S=G.story,C=S.S,b=S.boss,p=G.player;S.fighting=1;S.lift=0;state='play';$('#dlg').style.display='none';
  b.boss={ph2:0,cdm:C.cdm,enR:C.enR,fog:6,cl:4,echo:[],wk:12,weakT:0};b.maxHp=b.hp=C.hp;b.dmgMul=C.dm;b.name='';b.en=0;b.x=Math.max(b.x,cx(p)+150);fixOverlap(b);
  initPassives();setBtnLabels(p.char);$('#ctrl').classList.add('show');last=performance.now();acc=0;playMusic(C.song);
  cdStart();
  if(C.id==='guoshi')G.onGo=()=>{b.cd[4]=0;useSkill0(b,4);const d=G.domain;if(d){d.t=1e9;d.perm=1;const c=d.clone;if(c){c.hp=c.maxHp=70;c.storyClone=1;c.dmgMul=.3}}}}
function spawnBossClone(b){const c=baseBody({kind:'teacher',char:b.char,name:'土土',x:cx(b)-b.face*40,y:GROUND_Y-34,w:14,h:34,hp:70,maxHp:70,team:b.team,pal:invertPal(b.char.pal),dmgMul:.3,isClone:true,storyClone:1,face:b.face,owner:b,ai:{t:0,lastX:0,stuck:0}});
  fixOverlap(c);G.fighters.push(c);burst(cx(c),c.y+17,20,['#ff9a5a','#ffd23f','#fff'],130,.5,2);sfx('summon');floatT(cx(c),c.y-14,'分身・土土','#ff9a5a',9,1,-20)}
function bossEcho(e,n){const B=e.boss;if(!B||n>3)return;if(e.char.id==='cangge'&&n===3)return;if(!B.ph2)return;B.echo.push({n,t:.5})}
function bossIntent(e){const it={mx:0,jump:false,atk:false,s:[0,0,0,0,0],h2:false,h3:false},S=G.story,p=G.player;
  if(!S||!S.fighting||S.won||!p||p.alive===false||p.koT>0||e.koT>0){if(e.onGround)e.vx*=.8;return it}
  const B=e.boss,A=e.ai||(e.ai={th:.8,lastX:e.x,stuck:0});A.th-=1/60;
  const dx=cx(p)-cx(e),adx=Math.abs(dx),dy=(p.y+p.h)-(e.y+e.h);
  if(A.th<=0&&e.cast<=0&&e.atkT<=0){A.th=(B.ph2?.3:.5)+Math.random()*.3;const tab=BOSS_AI[e.char.id]||{};
    for(const n of[4,1,2,3].sort(()=>Math.random()-.5)){const r=tab[n];if(!r)continue;if(n===4&&(e.en||0)<EN_MAX)continue;if(n<4&&e.cd[n]>0)continue;if(e.char.id==='shishi'&&n===3&&e.hp>e.maxHp*.75)continue;if(n===4&&e.char.id==='guangshun'&&G.pool)continue;
      if(adx<r[0]||adx>r[1])continue;if(n<4&&Math.abs(dy)>70&&n!==2)continue;if(Math.random()<.35)continue;
      e.face=Math.sign(dx)||e.face;it.s[n]=true;return it}}
  const reach=e.w/2+p.w/2+(e.char.atk[1].range*(e.scale||1))*.7;
  if(adx>reach){it.mx=Math.sign(dx);
    if(e.onGround&&Math.abs(e.x-A.lastX)<.3){A.stuck+=1/60;if(A.stuck>.3){it.jump=true;A.stuck=0}}else A.stuck=0}
  else{e.face=Math.sign(dx)||e.face;if(Math.random()<(B.ph2?.5:.3))it.atk=true}
  if(e.onGround&&dy<-40&&adx<110&&Math.random()<.04)it.jump=true;
  A.lastX=e.x;return it}
function storyBossDown(b){const S=G.story;if(S.won)return;S.won=1;S.winT=2.6;b.koT=999;b.stun=0;b.hp=0;
  G.player.invT=99;G.fogs=[];{const pc=myCos();if(pc.emote){G.player.emoId=pc.emote;G.player.emoT=2.6}}G.freeze=Math.max(G.freeze,.35);G.shake=9;sfx('ko');sfx('boom');
  floatT(cx(b),b.y-20,'擊敗！','#ffd23f',18,2,-15);burst(cx(b),b.y+b.h/2,40,['#c08aff','#2a1a3a','#fff','#ffd23f'],220,.9,2);
  if(G.domain){G.domain.closing=true}for(const f of G.fighters)if(f.isClone&&f.alive){f.alive=false;burst(cx(f),f.y+17,14,['#ff9a5a','#fff'],100,.4)}
  G.fighters=G.fighters.filter(f=>f.alive!==false||!f.isClone)}
function storyTick(dt){const S=G.story;if(!S)return;const b=S.boss,p=G.player;
  if(S.won){S.winT-=dt;if(S.winT<=0&&!S.posted){S.posted=1;storyPost()}return}
  if(S.lost){S.loseT-=dt;if(S.loseT<=0&&!S.lshown){S.lshown=1;storyEnd(false)}return}
  if(p.out){S.lost=1;S.loseT=2;sfx('doom');return}
  if(!S.fighting)return;const B=b.boss;
  for(let i=1;i<4;i++)if(b.cd[i]>0)b.cd[i]=Math.max(0,b.cd[i]-dt*((B.ph2?B.cdm+.5:B.cdm)-1));
  if(B.enR&&!(b.ultLock>0))b.en=Math.min(EN_MAX,(b.en||0)+dt*B.enR*(B.ph2?1.6:1));
  if(!B.ph2&&b.hp<b.maxHp*.5){B.ph2=1;b.dmgMul*=1.15;G.banner={text:'狂暴化！',t:1.8};sfx('doom');G.shake=8;b.stun=0;b.kbT=0;
    burst(cx(b),b.y+b.h/2,30,['#c08aff','#2a1a3a','#ff3a5a'],200,.8,2);floatT(cx(b),b.y-20,'黑霧加深……','#c08aff',11,1.6,-15)}
  if(B.weakT>0){B.weakT-=dt;b.stun=Math.max(b.stun,.1);b.atkT=0;b.cast=0;b.channel=null;
    if(Math.random()<.3)G.parts.push({x:cx(b)+(Math.random()-.5)*b.w,y:b.y+Math.random()*10,vx:0,vy:-30,col:'#ffd23f',life:.5,max:.5,size:2,grav:0});
    if(B.weakT<=0){floatT(cx(b),b.y-12,'弱點消失','#cccccc',9,1,-20)}}
  else{B.wk-=dt;if(B.wk<=0&&b.koT<=0&&!G.court&&!G.cut&&!(b.cling)){B.wk=B.ph2?13:16;B.weakT=3.5;b.stun=Math.max(b.stun,3.5);b.vx=0;
    G.banner={text:'弱點出現！快攻擊！',t:1.4};sfx('stun');G.shake=5;floatT(cx(b),b.y-24,'破綻！','#ffd23f',14,1.4,-15);burst(cx(b),b.y+b.h/2,20,['#ffd23f','#ffffff'],160,.5,2)}}
  if(b.char.id==='guoshi'){B.cl-=dt;if(B.cl<=0){B.cl=B.ph2?11:15;const n=G.fighters.filter(f=>f.isClone&&f.alive!==false&&f.team===b.team&&f.hp>0).length;if(n<1&&b.koT<=0)spawnBossClone(b)}}
  B.fog-=dt;if(B.fog<=0&&b.koT<=0){B.fog=B.ph2?5.5:9;const off=B.ph2?[-70,0,70]:[-45,45];for(const k of off)G.fogs.push({x:Math.max(10,Math.min(WORLD_W-10,cx(p)+k+(Math.random()-.5)*16)),t:0,hit:0});sfx('rumble')}
  for(const f of G.fogs){f.t+=dt;if(f.t>=.9&&!f.hit){f.hit=1;sfx('boom');G.shake=Math.max(G.shake,4);burst(f.x,GROUND_Y-4,14,['#c08aff','#2a1a3a','#ffffff'],150,.5,2);
      if(Math.abs(cx(p)-f.x)<20&&p.y+p.h>GROUND_Y-80)damage(b,p,36,{kb:60,up:320,col:'#c08aff',big:true,dir:cx(p)>=f.x?1:-1})}}
  G.fogs=G.fogs.filter(f=>f.t<1.4);
  for(let i=B.echo.length-1;i>=0;i--){const E=B.echo[i];E.t-=dt;if(E.t<=0){B.echo.splice(i,1);if(b.koT>0)continue;const c=b.cd[E.n];b.cd[E.n]=0;if(!useSkill0(b,E.n))b.cd[E.n]=c;else floatT(cx(b),b.y-10,'×2','#ff6a8a',10,.6,-30)}}
  if(Math.random()<(B.ph2?.8:.45))part(b.x+Math.random()*b.w,b.y+b.h-Math.random()*b.h*.6,(Math.random()-.5)*20,-30-Math.random()*30,Math.random()<.6?'#2a1a3a':'#7a3aa8',.7,Math.random()<.3?2:1,-20)}

// ---------- 過場 ----------
let SC=null;
const SPK={mn:{n:'貓娘',c:'#ffd23f'},nar:{n:'旁白',c:'#cfd2f5'},fog:{n:'黑霧',c:'#c08aff'}};
function storyStart(ci){auInit();newStoryGame(ci);const S=STORY[ci];SC={steps:[...(ci===0?PROLOGUE:[]),...S.pre],i:-1};
  state='scene';show(null);$('#ctrl').classList.remove('show');playMusic('none');$('#dlg').style.display='block';scNext()}
function storyPost(){const S=G.story,p=G.player,b=S.boss;S.fighting=0;state='scene';$('#ctrl').classList.remove('show');
  for(const k of['court','exec','domain','cut','pool','crash'])G[k]=null;for(const k of['fogs','projs','terrains','swords','hands','foams','mkts','booths','waves','pillars'])G[k]=[];
  G.fighters=[p,b];
  for(const f of[p,b]){Object.assign(f,{koT:0,stun:0,kbT:0,foamT:0,pinT:0,jailT:0,rootT:0,silenceT:0,atkT:0,cast:0,channel:null,pp:null,dash:null,essay:null,soup:null,pounce:null,cling:null,swimD:null,smash:null,vx:0,vy:0,invT:0,hurt:0,slowT:0,weakT:0,inWater:false});f.y=GROUND_Y-f.h;f.onGround=true}
  b.hp=b.maxHp;p.hp=Math.max(p.hp,1);b.x=Math.max(260,Math.min(WORLD_W-260,cx(p)+40));p.x=b.x-60;p.face=1;b.face=-1;
  SC={steps:S.S.post,i:-1};playMusic('none');$('#dlg').style.display='block';scNext()}
function scSpk(s){if(s==='b'){const b=G.story.boss;return{n:G.story.S.id==='guoshi'?'士士':b.char.name,c:'#ff9a9a',e:b}}const o=SPK[s]||SPK.nar;return Object.assign({},o,s==='mn'?{e:G.player}:{})}
function scDrawPortrait(s){const c=$('#dlgP'),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,c.width,c.height);
  if(s==='nar'){c.style.display='none';return}c.style.display='';
  if(s==='fog'){drawFogFace(g,20,22,9,G.t);return}
  const sp=scSpk(s);if(sp.e)drawActor(g,sp.e,20,70,s==='mn'?1:-1,1.6,{hurt:0})}
function scLine(st){const sp=scSpk(st.s);SC.typ={t:0,full:st.t};$('#dlgN').textContent=sp.n;$('#dlgN').style.color=sp.c;$('#dlgT').textContent='';
  $('#dlg').classList.toggle('nar',st.s==='nar');$('#dlg').classList.toggle('fogv',st.s==='fog');$('.dbox').style.visibility='';scDrawPortrait(st.s);
  if(st.rim){SC.rim=.55}sfx('talk')}
function scNext(){if(!SC)return;SC.i++;const st=SC.steps[SC.i];if(!st)return;SC.st=st;SC.t=0;SC.typ=null;
  if(!st.fx)return scLine(st);
  $('.dbox').style.visibility='hidden';const S=G.story,b=S.boss;
  if(st.fx==='transform'){SC.dur=3;sfx('doom');playMusic(S.S.song)}
  else if(st.fx==='revert'){SC.dur=1.8;sfx('summon')}
  else if(st.fx==='boss'){SC.dur=2.4;sfx('cutIn');G.shake=6}
  else if(st.fx==='mem'){S.mem=st.on;S.memLabel=st.label||'～ 回憶 ～';S.memHide=!!st.hide;S.bg=st.on?(st.bg||S.S.bg||null):(S.S.bg||null);if(st.on){S.memX=b.x;b.x=G.camX+W/2-b.w/2;b.face=1}else{b.x=S.memX;b.face=-1}sfx('swap');scNext()}
  else if(st.fx==='fight'){storyFight()}
  else if(st.fx==='clear'){storyClear(st)}}
function scFinishFx(st){const b=G.story.boss;if(st.fx==='transform'){setBossForm(b,1);b.redEye=1}else if(st.fx==='revert'){setBossForm(b,0);b.redEye=0}}
function scTap(){if(!SC||state!=='scene'||!SC.st)return;const st=SC.st;if(st.fx)return;
  if(SC.typ&&SC.typ.t*36<SC.typ.full.length){SC.typ.t=99;$('#dlgT').textContent=SC.typ.full;return}scNext()}
function scSkip(){if(!SC||state!=='scene')return;let i=SC.i;if(SC.st&&SC.st.fx&&(SC.st.fx==='transform'||SC.st.fx==='revert'))scFinishFx(SC.st);
  for(i=SC.i+1;i<SC.steps.length;i++){const st=SC.steps[i];if(st.fx==='fight'||st.fx==='clear')break;
    if(st.fx==='transform'||st.fx==='revert')scFinishFx(st);if(st.fx==='mem'){const S=G.story,b=S.boss;S.mem=st.on;S.memLabel=st.label||'～ 回憶 ～';S.memHide=!!st.hide;S.bg=st.on?(st.bg||S.S.bg||null):(S.S.bg||null);if(!st.on&&S.memX!=null){b.x=S.memX;b.face=-1}}}
  SC.i=i-1;SC.rim=0;scNext()}
function sceneUpdate(dt){if(!G||!SC)return;G.t+=dt;SC.t+=dt;const st=SC.st,S=G.story,b=S.boss,p=G.player;S.lift=(S.lift||0)+(40-(S.lift||0))*Math.min(1,dt*4);
  for(const q of G.parts){q.life-=dt;if(!q.ring){q.vy+=q.grav*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}}G.parts=G.parts.filter(q=>q.life>0);
  for(const f of G.floats){f.life-=dt;f.y+=f.vy*dt;f.vy*=.96}G.floats=G.floats.filter(f=>f.life>0);
  if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}G.shake=Math.max(0,G.shake-dt*20);
  for(const f of G.fighters){f.hurt=Math.max(0,f.hurt-dt);if(!f.onGround){f.vy=Math.min(f.vy+GRAV*dt,620);f.y+=f.vy*dt;if(f.y+f.h>=GROUND_Y){f.y=GROUND_Y-f.h;f.vy=0;f.onGround=true}}}
  const mid=S.mem?cx(b):(cx(p)+cx(b))/2,tg=Math.max(0,Math.min(WORLD_W-W,mid-W/2));G.camX+=(tg-G.camX)*Math.min(1,dt*4);
  if(SC.rim!=null&&SC.rim>0){SC.rim-=dt;if(SC.rim<=0){SC.rim=0;sfx('rim');floatT(cx(p)+14,p.y-30,'咚 咚 吃～','#ffd23f',12,1.6,-14)}}
  if(S.mem&&S.S.id==='cangge'&&Math.random()<dt*1.4)floatT(cx(b)+(Math.random()<.5?-10:10),b.y-8,Math.random()<.5?'6～':'7～','#ffe8a8',10,1,-25);
  if(SC.typ){SC.typ.t+=dt;const n=Math.min(SC.typ.full.length,Math.floor(SC.typ.t*36));const s=[...SC.typ.full].slice(0,n).join('');if($('#dlgT').textContent!==s&&SC.typ.t<99)$('#dlgT').textContent=s}
  if(!st||!st.fx)return;const k=SC.t/SC.dur;
  if(st.fx==='transform'){
    for(let i=0;i<3;i++){const a=Math.random()*Math.PI*2,r=60+Math.random()*60;G.parts.push({x:cx(b)+Math.cos(a)*r,y:b.y-40+Math.sin(a)*r*.5,vx:-Math.cos(a)*r*1.4,vy:-Math.sin(a)*r*.7+40,col:Math.random()<.6?'#2a1a3a':'#7a3aa8',life:.7,max:.7,size:2,grav:0})}
    const g=Math.max(0,Math.min(1,(k-.3)/.45));setBossForm(b,g*g*(3-2*g));G.shake=Math.max(G.shake,k>.3&&k<.8?3:1);
    if(k>=.55&&!b.redEye){b.redEye=1;sfx('cutIn');G.shake=8;floatT(cx(b),b.y-14,'！！','#ff3030',14,1,-20)}
    if(k>=1){scFinishFx(st);scNext()}}
  else if(st.fx==='revert'){if(Math.random()<.8)part(b.x+Math.random()*b.w,b.y+Math.random()*b.h,(Math.random()-.5)*30,-80-Math.random()*60,Math.random()<.6?'#2a1a3a':'#7a3aa8',.9,2,-40);
    setBossForm(b,1-Math.min(1,k/.7));if(k>.5)b.redEye=0;if(k>=1){scFinishFx(st);scNext()}}
  else if(st.fx==='boss'){if(k>=1)scNext()}}
function storyClear(st){const S=G.story,id=S.S.id,ci=S.ci,c=CHARS.find(x=>x.id===id);const fresh=unlockChar(id);
  $('#dlg').style.display='none';SC=null;state='over';playMusic('menu');
  $('#seT').textContent=st.end||S.S.ch+' 通關！';
  $('#seI').innerHTML='成功把<b>'+c.name+'（'+c.sub+'）</b>從黑霧中救回來了！'+(st.next?'<br><br><b>'+st.next+'</b>':'');
  spriteTo($('#seC'),CHARS.indexOf(c),false);$('#seC').style.display='';
  $('#bSeNext').style.display=ci+1<STORY.length?'':'none';$('#bSeNext').textContent='下一章';$('#bSeNext').onclick=()=>storyStart(ci+1);
  show('stEnd');if(fresh)sfx('bell')}
function storyEnd(win){const S=G.story,ci=S.ci;SC=null;state='over';$('#dlg').style.display='none';$('#ctrl').classList.remove('show');playMusic('menu');
  $('#seT').textContent='貓娘倒下了…';$('#seI').innerHTML=S.S.ch+'「'+S.S.name+'」挑戰失敗<br>再試一次吧！提示：躲開地上的黑霧標記，大招能量滿了就放「喵星大軍」。';
  $('#seC').style.display='none';$('#bSeNext').style.display='';$('#bSeNext').textContent='重新挑戰';$('#bSeNext').onclick=()=>storyStart(ci);show('stEnd')}

// ---------- 繪圖 ----------
function drawFogFace(g,x,y,r,t){for(let i=0;i<6;i++){const a=i/6*Math.PI*2+t*.8;pcircle(g,Math.round(x+Math.cos(a)*r*.6),Math.round(y+Math.sin(a)*r*.4),Math.round(r*.7),'#2a1a3a')}
  pcircle(g,x,y,r,'#14081c');const bl=Math.floor(t*1.5)%5===0&&(t*1.5%1)<.25;g.fillStyle='#ff2a3a';if(!bl){g.fillRect(x-5,y-2,3,2);g.fillRect(x+3,y-2,3,2)}else{g.fillRect(x-5,y-1,3,1);g.fillRect(x+3,y-1,3,1)}
  g.fillStyle='#7a3aa8';g.fillRect(x-3,y+4,7,1)}
function drawFogSky(g,ox,t){const S=G.story;if(S.mem)return;g.fillStyle='rgba(30,8,44,.34)';g.fillRect(0,0,W,130);g.fillStyle='rgba(30,8,44,.16)';g.fillRect(0,130,W,50);
  const sx=ox*.15;for(let x=0;x<W;x+=2){const y1=Math.round(30+Math.sin((x+sx)*.045+t*.6)*8+Math.sin((x+sx)*.13-t*.9)*3),y2=Math.round(y1+16+Math.sin((x+sx)*.07+t*.4)*6);
    g.fillStyle='rgba(16,4,26,.6)';g.fillRect(x,0,2,y1);g.fillStyle='rgba(56,16,76,.38)';g.fillRect(x,y1,2,y2-y1)}
  for(let i=0;i<26;i++){const x=Math.round(((i*53+t*(8+i%5*3)-sx)%W+W)%W),y=Math.round(20+(i*29%60)+Math.sin(t+i)*4);g.fillStyle=i%3?'rgba(120,60,160,.5)':'rgba(10,2,16,.6)';g.fillRect(x,y,2,2)}}
function drawStoryWorld(g,ox,t){const S=G.story,b=S&&S.boss;
  if(b&&b.boss&&b.boss.weakT>0){const X=Math.round(cx(b)-ox),Y=Math.round(b.y+b.h*.45),r=10+Math.round(Math.sin(t*10)*2);g.fillStyle=Math.floor(t*8)%2?'#ffd23f':'#ff5a3a';
    g.fillRect(X-r,Y,r-4,2);g.fillRect(X+5,Y,r-4,2);g.fillRect(X,Y-r,2,r-4);g.fillRect(X,Y+5,2,r-4);for(const[a,c]of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.fillRect(X+a*r-(a<0?0:2),Y+c*r-(c<0?0:2),3,2);g.fillRect(X+a*r-(a<0?0:1),Y+c*r-(c<0?0:3),2,3)}
    txt(g,'弱點',X+1,Math.round(b.y)-14,'#ffd23f',9,'center')}
  if(!G.fogs)return;for(const f of G.fogs){const x=Math.round(f.x-ox);
    if(f.t<.9){const a=.4+.4*Math.abs(Math.sin(f.t*14));g.globalAlpha=a;g.fillStyle='#c08aff';g.fillRect(x-18,GROUND_Y-2,36,2);g.fillStyle='#2a1a3a';g.fillRect(x-14,GROUND_Y-1,28,1);
      txt(g,'!',x,GROUND_Y-16,'#ff4a6a',12,'center');g.globalAlpha=1}
    else{const k=(f.t-.9)/.5,h=Math.round(150*Math.min(1,k*4)),w=Math.round(30*(1-k*.6));g.globalAlpha=1-k*.7;
      g.fillStyle='#14081c';g.fillRect(x-w/2-2,GROUND_Y-h,w+4,h);g.fillStyle='#4a1a6a';g.fillRect(x-w/2,GROUND_Y-h,w,h);g.fillStyle='#c08aff';g.fillRect(x-2,GROUND_Y-h,4,h);g.globalAlpha=1}}}
function drawFighter(g,e,ox,t){let sf=e.face,sy=e.y,dn=e.emoT>0&&e.emoId==='dance';if(dn){e.y-=Math.round(Math.abs(Math.sin(t*9))*6);e.face=Math.floor(t*3)%2?1:-1}
  try{drawFighter0(g,e,ox,t)}finally{if(dn){e.face=sf;e.y=sy}}drawUltFx(g,e,ox,t);drawEmote(g,e,ox,t)}
function drawFighter0(g,e,ox,t){
  if(G.story&&G.story.mem&&(e===G.player||G.story.memHide))return;
  if(e.scale){g.save();g.translate(Math.round(cx(e)-ox),Math.round(e.y+e.h));g.scale(e.scale,e.scale);const s={x:e.x,y:e.y,w:e.w,h:e.h};e.w=14;e.h=34;e.x=-7;e.y=-34;
    try{drawTeacher(g,e,0,t);drawStars(g,e,0,t);drawStatus(g,e,0,t)}finally{Object.assign(e,s)}g.restore();return}
  if(e.kind==='dummy')drawDummy(g,e,ox,t);else drawTeacher(g,e,ox,t);drawStars(g,e,ox,t);drawStatus(g,e,ox,t)}
function redEyes(g,e,ox,t){const f=e.face,X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h),moving=e.onGround&&Math.abs(e.vx)>15,wf=moving?Math.floor(e.walkT*12)%4:0;
  const u=moving&&e.atkT<=0&&e.cast<=0?(wf%2===0?1:0):(!moving&&e.onGround&&e.atkT<=0&&e.cast<=0&&Math.floor(t*2.2)%2)?1:0,ln=moving&&e.atkT<=0&&e.cast<=0?1:0;
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx+ln:X-dx-w-ln,by+dy,w,h)};
  g.globalAlpha=.4+.2*Math.sin(t*8);R(0,-31+u,3,3,'#ff2020');R(3,-31+u,3,3,'#ff2020');g.globalAlpha=1;R(1,-30+u,1,1,'#ff3030');R(4,-30+u,1,1,'#ff3030')}
function drawStoryHUD(g){const S=G.story,p=G.player,b=S.boss;
  if(S.mem){g.save();g.globalCompositeOperation='color';g.fillStyle='rgba(176,138,90,.85)';g.fillRect(0,0,W,H);g.restore();
    g.fillStyle='rgba(30,20,10,.35)';g.fillRect(0,0,W,10);g.fillRect(0,H-10,W,10);g.fillRect(0,0,14,H);g.fillRect(W-14,0,14,H);
    drawFogFace(g,W/2,64,22,G.t);txt(g,S.memLabel||'～ 回憶 ～',W/2,22,'#f2e2c0',10,'center')}
  if(state==='scene'){g.fillStyle='#000';g.fillRect(0,0,W,16);g.fillRect(0,H-16,W,16);
    const st=SC&&SC.st;
    if(st&&st.fx==='transform'){const k=SC.t/SC.dur;g.fillStyle='rgba(20,6,30,'+Math.min(.5,k*.9)+')';g.fillRect(0,16,W,H-32);if(k>.55&&k<.62){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(0,0,W,H)}}
    if(st&&st.fx==='boss'){const k=SC.t/SC.dur,sl=Math.max(0,1-k*5),a=k>.85?(1-k)/.15:1;g.globalAlpha=a;const y=H/2-34;
      g.fillStyle='#14121f';g.fillRect(0,y-4,W,76);g.fillStyle='#4a0d1a';g.fillRect(0,y,W,68);
      for(let i=-1;i<W/12+1;i++){const xx=((i*12+G.t*80)%(W+12))-12;g.fillStyle='#ffd23f';g.fillRect(xx,y,6,4);g.fillRect(W-xx-6,y+64,6,4)}
      txt(g,'WARNING ・ BOSS',W/2-sl*W,y+10,'#ff5a5a',10,'center');txt(g,S.S.title,W/2+sl*W,y+24,'#ffffff',20,'center');txt(g,S.S.ch+'「'+S.S.name+'」',W/2-sl*W,y+50,'#ffcf73',9,'center');g.globalAlpha=1}
    banner2(g);return}
  meMarker(g,p,'#ffd23f');lowHpFx(g,p);
  card(g,p,5,4,176,{col:'#f7c23a',name:p.name,tag:p.char.sub,me:true,stocks:p.stocks});
  const bx=280,bw=W-bx-6;pxBox(g,bx,4,bw,32,'#2a0f2a',b.boss&&b.boss.ph2?(Math.floor(G.t*4)%2?'#ff3a5a':'#c08aff'):'#c02a4a');
  txt(g,S.S.title,bx+6,7,'#ffb0c0',8);if(S.S.id==='guoshi'&&!(b.boss&&b.boss.weakT>0))txt(g,'領域常駐・分身會出現',bx+6,27,'#ffcf73',7);if(b.boss&&b.boss.weakT>0)txt(g,'弱點出現！傷害 ×2',bx+bw-6,27,Math.floor(G.t*6)%2?'#ffd23f':'#ffffff',8,'right');if(b.boss&&b.boss.ph2)txt(g,'狂暴',bx+bw-6,7,'#ff5a7a',8,'right');
  const k=Math.max(0,b.hp/b.maxHp);if(b._tk==null||k>b._tk)b._tk=k;b._tk+= (k-b._tk)*Math.min(1,HUD2.dt*3);
  const hx=bx+6,hw=bw-12;g.fillStyle='#14121f';g.fillRect(hx-1,17,hw+2,9);g.fillStyle='#3a1424';g.fillRect(hx,18,hw,7);
  g.fillStyle='#ffffff';g.fillRect(hx,18,Math.round(hw*b._tk),7);g.fillStyle=k>.5?'#d8304a':'#a03ad8';g.fillRect(hx,18,Math.round(hw*k),7);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(hx,18,Math.round(hw*k),2);
  g.fillStyle='#14121f';g.fillRect(hx+Math.round(hw/2),17,1,9);
  if(S.S.enR)enBar2(g,b,hx,29,hw,3);
  comboFx(g);banner2(g);if(G.court)drawCourt(g,G.court);if(G.cut)drawCut(g,G.cut)}
function spriteTo(cv,ci,lock){const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,cv.width,cv.height);const c=CHARS[ci];
  const[pc,pg]=mk(24,40);drawTeacher(pg,baseBody({kind:'teacher',char:c,name:'',x:5,y:4,w:14,h:34,pal:c.pal,face:1,onGround:true}),0,0);
  if(lock){pg.globalCompositeOperation='source-atop';pg.fillStyle='#14121f';pg.fillRect(0,0,24,40)}g.drawImage(pc,0,0,cv.width,cv.height)}
function setBtnLabels(c){const b=c.btn;$('#s1t').textContent=b[0];$('#s3t').textContent=b[2];$('#s4t').textContent=b[3];if(typeof s2t!=='undefined'&&s2t)s2t.textContent=b[1]}
function buildStory(){const box=$('#chList');box.innerHTML='';chsDrag(box);const curI=Math.max(0,STORY.findIndex((S,i)=>chapterOpen(i)&&!UNL.set.has(S.id)));
  if(buildStory.sel==null||!STORY[buildStory.sel])buildStory.sel=curI;let doneN=0;
  STORY.forEach((S,i)=>{const open=chapterOpen(i),done=UNL.set.has(S.id),c=CHARS.find(x=>x.id===S.id);if(done)doneN++;
    const d=document.createElement('button');d.className='stn'+(open?'':' lock')+(done?' done':'')+(open&&!done?' cur':'')+(i===buildStory.sel?' sel':'');
    d.innerHTML='<span class="nd">'+(done?'✓':open?(i+1):'🔒')+'</span><span class="lb">'+(i+1)+' '+(open?esc(S.name):'？？？')+'<i>'+(open?esc(c.name):'未解鎖')+'</i></span>';
    d.onclick=()=>{if(box._moved)return;auInit();sfx('ui');buildStory.sel=i;buildStory()};box.appendChild(d)});
  $('#stProg').textContent='進度 '+doneN+' / '+STORY.length;
  const i=buildStory.sel,S=STORY[i],open=chapterOpen(i),done=UNL.set.has(S.id),c=CHARS.find(x=>x.id===S.id);
  $('#stDet').innerHTML='<em>'+esc(S.ch)+'</em><b>'+(open?esc(S.name):'？？？')+'</b><div class="stboss"><canvas width="48" height="80" id="stBossCv"></canvas><span>BOSS<i>'+(open?esc(S.title||c.name):'？？？')+'</i></span></div>'+
    '<p>'+(done?'已通關！'+esc(c.name)+' 已經在所有模式解鎖，可以再挑戰一次。':open?'Boss 每隔一段時間會露出弱點，抓準時機猛攻。過關後 '+esc(c.name)+' 會在所有模式解鎖。':'先通過'+esc(STORY[i-1].ch)+'才能挑戰。')+'</p>'+
    '<button class="mb'+(open?'':' ghost')+'" id="bStGo"'+(open?'':' disabled')+'>'+(done?'再挑戰一次':open?'開始'+esc(S.ch):'🔒 尚未解鎖')+'</button>';
  spriteTo($('#stBossCv'),CHARS.indexOf(c),!open);
  $('#bStGo').onclick=()=>{if(!open)return;auInit();sfx('ui');storyStart(i)};
  const cur=box.children[buildStory.sel];requestAnimationFrame(()=>{if(cur)box.scrollLeft=cur.offsetLeft-(box.clientWidth-cur.offsetWidth)/2})}
function chsDrag(box){if(box._dg)return;box._dg=1;let down=false,sx=0,sl=0;
  box.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;box._moved=false;sx=e.clientX;sl=box.scrollLeft});
  addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>5){box._moved=true;box.classList.add('drag')}box.scrollLeft=sl-dx});
  addEventListener('pointerup',()=>{if(!down)return;down=false;box.classList.remove('drag');setTimeout(()=>box._moved=false,0)});
  box.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){box.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false})}

window.__xf={get state(){return state},vbuf:VBUF,vsrc:VSRC,xjs:(e,n)=>useSkill(e,n),dmg:damage,gss:guangshunSkill,touch,padPtr,touchSync,inputReset,BTNS,padUpd,get AUTH(){return AUTH},upd:()=>updAcct(),kb,latch,SC:()=>SC,ST:STORY,UNL,ss:storyStart,sk:scSkip,tap:scTap,AU,MUS,us:useSkill,pm:playMusic,mk:makeTeacher,ip:initPassives,SONGS,prepSong,musStep,dT:drawTeacher,bb:baseBody,CH:CHARS,get G(){return G},NET};
function sfxLabel(){$('#bSfx').innerHTML='<span>音效</span><i class="sw'+(AU.on?' on':'')+'"></i>'}sfxLabel();
$('#bSfx').onclick=()=>{AU.on=!AU.on;try{localStorage.setItem('xfb_sfx',AU.on?'1':'0')}catch(_){}sfxLabel()};
document.querySelectorAll('.mb,.card').forEach(b=>b.addEventListener('click',()=>{auInit();sfx('ui')}));
document.getElementById('cards').addEventListener('click',()=>{auInit();sfx('ui')});
let selMode='solo';
$('#bStory').onclick=()=>{buildStory();show('story');playMusic('menu')};$('#bStBack').onclick=()=>show('menu');
$('#bSeMenu').onclick=()=>{G=null;state='menu';buildStory();show('story')};
$('#dlg').addEventListener('pointerdown',e=>{if(e.target.closest('#dlgSkip'))return;e.preventDefault();scTap()});$('#dlgSkip').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();scSkip()});
addEventListener('keydown',e=>{if(state==='scene'&&(e.code==='Space'||e.code==='Enter'||e.code==='KeyJ')){e.preventDefault();scTap()}});
selChar=selOK();
$('#bSolo').onclick=()=>{selMode='solo';buildCards();show('sel')};
$('#bHelp').onclick=()=>show('help');$('#bHelpBack').onclick=()=>show('menu');
$('#bBack').onclick=()=>{if(selMode==='online'){show('online');renderOnline()}else if(selMode==='room'){show('room');renderRoom()}else show('menu')};
$('#bGo').onclick=()=>{if(!unlocked(CHARS[selChar])){toast('這位老師還沒解鎖，去故事模式打敗他吧！');return}if(selMode==='solo')return startGame();if(selMode==='room'&&NET.room){NET.room.track(roomMeta());show('room');renderRoom()}else{show('online');renderOnline()}};
$('#pz').addEventListener('pointerdown',e=>{e.preventDefault();setPause(true)});
$('#bResume').onclick=()=>setPause(false);
$('#bResetD').onclick=()=>{const d=G.dummy;if(!d)return;d.hp=d.maxHp;d.koT=0;d.x=d.homeX;d.y=GROUND_Y-d.h;d.vx=d.vy=0;d.stun=0;G.total=0;G.maxCombo=0;G.combo=0;setPause(false)};
$('#bQuit').onclick=()=>{$('#dlg').style.display='none';SC=null;netQuit();ctrlEl.style.visibility='';state='menu';G=null;playMusic('menu');$('#ctrl').classList.remove('show');ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);show('menu')};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play'&&G&&!G.paused)setPause(true)});


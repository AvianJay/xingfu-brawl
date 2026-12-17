// ================= 繪圖 =================
function drawYZ(g,e,ox,t){
  const fl=e.hurt>0.08,PP=e.pal,P=new Proxy({},{get:(_,k)=>fl?'#ffffff':(PP[k]||'#ff00ff')}),f=e.face;
  const X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h);
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx:X-dx-w,by+dy,w,h)};
  const moving=e.onGround&&Math.abs(e.vx)>15,air=!e.onGround,wf=moving?Math.floor(e.walkT*12)%4:0;
  const u=(!moving&&!air&&e.atkT<=0&&e.cast<=0&&Math.floor(t*2.2)%2)?1:0;
  let b1=0,b2=0,l1=0,l2=0;if(moving){b1=[-2,0,2,0][wf];b2=-b1;l1=wf===1?1:0;l2=wf===3?1:0}if(air){b1=-2;b2=2;l2=2}
  // 寬褲（後腳）＋鞋尖
  R(-5+b1,-13,6,11-l1,P.pantsD);R(-6+b1,-3-l1,7,2,P.pantsD);R(-1+b1,-1-l1,3,1,P.sole);
  R(-4+b1,-10,2,2,P.pat);R(-3+b1,-10,1,1,P.pantsD);R(-2+b1,-6-l1,2,2,P.pat);
  // 後手：寬袖＋前臂
  if(!e.swimPose){R(-8,-24+u,3,5,P.shirtD);R(-8,-20+u,3,1,P.collar);R(-7,-19+u,2,5,P.skinD)}
  // 寬鬆襯衫
  R(-6,-25+u,12,13,P.shirt);R(-5,-12+u,10,1,P.shirt);R(-6,-25+u,2,13,P.shirtD);R(-5,-12+u,2,1,P.shirtD);R(5,-24+u,1,12,P.shirtD);
  for(const[a,b]of[[-2,-22],[2,-18],[-3,-16],[3,-14],[0,-13],[-1,-19]])R(a,b+u,1,1,P.shirtL);
  R(1,-21+u,1,8,P.shirtD);R(2,-21+u,1,1,P.shirtD);
  // V 領＋大翻領＋項鍊
  R(0,-25+u,3,1,P.skin);R(1,-24+u,2,1,P.skin);R(1,-23+u,1,1,P.skin);R(1,-23+u,1,1,P.neck);
  R(-4,-25+u,4,1,P.collar);R(-4,-24+u,2,1,P.collar);R(3,-25+u,3,1,P.collar);R(3,-24+u,2,1,P.collar);R(5,-24+u,1,1,P.shirtD);
  // 前腳
  R(0+b2,-13,6,11-l2,P.pants);R(0+b2,-3-l2,7,2,P.pants);R(4+b2,-1-l2,3,1,P.shoe);R(6+b2,-1-l2,1,1,P.sole);
  R(1+b2,-11,2,2,P.pat);R(2+b2,-11,1,1,P.pants);R(3+b2,-7,2,2,P.pat);R(4+b2,-7,1,1,P.pants);R(1+b2,-4-l2,2,1,P.pat);
  // 頭
  R(-2,-26+u,4,1,P.skinD);
  R(-4,-34+u,9,8,P.skin);R(-3,-26+u,7,1,P.skin);R(-3,-26+u,7,1,P.skinD);R(4,-29+u,1,1,P.skinD);
  // 頭髮：往後梳、低髮髻、灰髮絲
  R(-5,-36+u,10,2,P.hair);R(-4,-37+u,8,1,P.hair);R(-2,-38+u,5,1,P.hair);R(-5,-34+u,3,6,P.hair);R(-4,-28+u,1,1,P.hair);
  R(1,-34+u,4,1,P.hair);R(4,-33+u,1,1,P.hair);R(-1,-34+u,2,1,P.hair);
  R(-8,-33+u,3,4,P.hair);R(-7,-34+u,2,1,P.hair);R(-7,-29+u,2,1,P.hair);R(-8,-32+u,1,1,P.hairH);
  R(-3,-36+u,1,1,P.hairH);R(0,-36+u,1,1,P.hairH);R(2,-35+u,1,1,P.hairH);
  R(-2,-31+u,2,3,P.skinD);
  // 五官
  R(0,-33+u,2,1,P.brow);R(3,-33+u,1,1,P.brow);
  if(e.stun>0){R(0,-30+u,1,1,P.eye);R(1,-29+u,1,1,P.eye);R(3,-29+u,1,1,P.eye);R(4,-30+u,1,1,P.eye)}
  else{R(1,-31+u,1,2,P.eye);R(4,-31+u,1,2,P.eye);R(2,-31+u,1,1,P.eye);R(5,-31+u,1,1,P.eye)}
  if(e.cast>0&&e.castType===1)R(2,-28+u,3,2,P.mouth);else{R(2,-27+u,2,1,P.mouth);R(4,-28+u,1,1,P.mouth)}
  // 頭戴麥克風
  R(-3,-28+u,1,2,P.mic);R(-2,-26+u,1,1,P.mic);R(-1,-25+u,1,1,P.mic);R(3,-23+u,1,1,P.mic);R(3,-22+u,2,2,P.mic);
  // 前手
  if(e.swimPose){}else if(e.atkT>0||e.cast>0)drawBookArm(g,R,e,u,P,{short:1,watch:1});
  else{R(4,-24+u,3,5,P.shirt);R(4,-20+u,3,1,P.collar);R(3,-19+u,2,4,P.skin);R(0,-15+u,5,2,P.skin);R(-1,-15+u,1,2,P.skinD);R(0,-15+u,1,1,P.skinD);R(3,-16+u,2,1,P.watch)}
  if(!e.name)return;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';
  const ny=by-44+u;g.fillStyle='#000';g.fillText(e.name,X+1,ny+1);g.fillStyle=nameCol(e,t);g.fillText(e.name,X,ny);if(e.ttl)drawTitleTag(g,e.ttl,X,ny-9);
}
function gavelH(R,hx,hy){R(hx,hy,9,1,'#8a5a2b');R(hx+9,hy-4,4,9,'#5a3418');R(hx+9,hy-4,4,1,'#7a4a24');R(hx+10,hy-4,1,9,'#d9b44a')}
function gavelV(R,hx,hy){R(hx,hy-9,1,9,'#8a5a2b');R(hx-4,hy-13,9,4,'#5a3418');R(hx-4,hy-13,9,1,'#7a4a24');R(hx-1,hy-13,1,4,'#d9b44a')}
function scrollH(R,hx,hy){R(hx,hy-1,10,3,'#f2e6c4');R(hx,hy+1,10,1,'#d8c79c');R(hx+2,hy,6,1,'#8a6a4a');R(hx-1,hy-2,2,5,'#a0281e');R(hx+9,hy-2,2,5,'#a0281e')}
function scrollV(R,hx,hy){R(hx-1,hy-10,3,10,'#f2e6c4');R(hx+1,hy-10,1,10,'#d8c79c');R(hx,hy-8,1,6,'#8a6a4a');R(hx-2,hy-11,5,2,'#a0281e');R(hx-2,hy-1,5,2,'#a0281e')}
function drawSS(g,e,ox,t){
  const fl=e.hurt>0.08,PP=e.pal,P=new Proxy({},{get:(_,k)=>fl?'#ffffff':(PP[k]||'#ff00ff')}),f=e.face;
  const X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h);
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx:X-dx-w,by+dy,w,h)};
  const moving=e.onGround&&Math.abs(e.vx)>15,air=!e.onGround,wf=moving?Math.floor(e.walkT*12)%4:0;
  const act=e.atkT>0||e.cast>0;
  const u=moving&&!act?(wf%2===0?1:0):(!moving&&!air&&!act&&Math.floor(t*2.2)%2)?1:0;
  let b1=0,b2=0,l1=0,l2=0;if(moving){b1=[-2,0,2,0][wf];b2=-b1;l1=wf===1?1:0;l2=wf===3?1:0}if(air){b1=-2;b2=2;l2=3}
  const PD=new Proxy({},{get:(_,k)=>k==='card'?'#121216':k==='skin'?P.skinD:P[k]});
  // 後側長髮（在身體後面）
  R(-7,-35+u,4,13,P.hair);R(-7,-23+u,3,1,P.hairH);R(-6,-22+u,2,1,P.hair);
  // 後腳（只露出鞋）
  R(-5+b1,-2-l1,5,2,P.shoeD);R(-5+b1,-1-l1,5,1,P.sole);
  // 遠側手
  const arm=(dx,dy,len,PX)=>{R(dx,dy,3,3,PX.card);R(dx+3,dy,len-3,3,PX.skin)};
  if(e.swimPose){}else if(e.atkT>0){const p=1-e.atkT/e.atkDur;
    if(e.combo===1){if(p<.35){R(1,-31+u,3,8,PD.skin);R(1,-24+u,3,3,PD.card);scrollV(R,2,-30+u)}else{arm(2,-22+u,7,PD);scrollH(R,10,-22+u)}}
    else if(e.combo===2){if(p<.35){R(-3,-24+u,4,3,PD.skin);scrollV(R,-4,-23+u)}else{arm(2,-20+u,7,PD);scrollH(R,10,-20+u)}}
    else{if(p<.44){R(0,-33+u,3,9,PD.skin);R(0,-24+u,3,3,PD.card);scrollV(R,1,-33+u)}else{arm(2,-21+u,7,PD);R(9,-19+u,2,3,PD.skin);scrollV(R,11,-9);if(p<.65){g.globalAlpha=.6;R(2,-1,24,1,'#fff');R(6,-3,16,1,'#fff');g.globalAlpha=1}}}}
  else if(e.cast>0&&e.castType===6){R(1,-34+u,3,10,PD.skin);R(1,-24+u,3,2,PD.card)}
  else if(e.cast>0){arm(2,-23+u,7,PD);R(9,-23+u,3,2,PD.skin)}
  else if(moving){const fw=[-2,0,2,0][wf],fh=fw>>1;R(2,-24+u,3,3,PD.card);R(2+fh,-21+u,3,3,PD.skin);R(2+fw,-18+u,3,3,PD.skin);R(2+fw,-15+u,3,2,PD.skin)}
  else{R(2,-24+u,3,3,PD.card);R(3,-21+u,2,4,PD.skin);R(2,-17+u,3,2,PD.skinD)}
  // 格紋洋裝（A 字裙）
  {const sw=moving?[-1,0,1,0][wf]:air?-1:0;R(-6,-16+u,13,5,P.dress);R(-7,-11+u,15,4,P.dress);R(-8+sw,-7,16,4,P.dress);R(-8+sw,-3,16,1,P.dressD);
   R(-6,-14+u,13,1,P.plaid);R(-7,-10+u,15,1,P.plaid);R(-8+sw,-6,16,1,P.plaid);R(-3,-16+u,1,9,P.dressL);R(2,-16+u,1,9,P.dressL);R(-3+sw,-7,1,4,P.dressL);R(2+sw,-7,1,4,P.dressL);R(-6,-16+u,1,7,P.dressD);R(-8+sw,-7,1,4,P.dressD)}
  // 上身：洋裝＋黑色短袖開襟外套
  R(-5,-25+u,11,10,P.dress);R(-1,-24+u,3,9,P.plaid);R(0,-25+u,1,10,P.dressL);
  R(-5,-25+u,4,10,P.card);R(3,-25+u,3,10,P.card);R(-5,-25+u,1,10,P.cardL);R(-5,-16+u,11,1,P.card);
  R(3,-23+u,1,1,P.btn);R(3,-20+u,1,1,P.btn);R(3,-17+u,1,1,P.btn);R(-1,-25+u,3,1,P.skinD);
  // 前腳
  R(0+b2,-2-l2,5,2,P.shoe);R(0+b2,-1-l2,5,1,P.sole);R(1+b2,-2-l2,2,1,P.shoeD);
  const ln=moving&&!act?1:0,RH=(dx,dy,w,h,c)=>R(dx+ln,dy,w,h,c);
  // 頭：臉、瀏海、側髮
  RH(-4,-34+u,9,8,P.skin);RH(-3,-26+u,7,1,P.skinD);RH(5,-31+u,1,3,P.skin);
  RH(-5,-37+u,10,3,P.hair);RH(-4,-38+u,7,1,P.hair);RH(-5,-34+u,2,10,P.hair);RH(-3,-34+u,6,1,P.hair);RH(1,-35+u,4,1,P.hair);RH(3,-34+u,3,1,P.hair);
  RH(-2,-37+u,1,1,P.hairH);RH(2,-36+u,1,1,P.hairH);RH(-3,-33+u,1,4,P.hair);
  // 眼鏡
  RH(-1,-31+u,7,1,P.glass);RH(-1,-30+u,1,2,P.glass);RH(2,-30+u,1,2,P.glass);RH(5,-30+u,1,2,P.glass);RH(-1,-29+u,3,0,P.glass);RH(-3,-31+u,2,1,P.glass);
  if(e.stun>0){RH(0,-30+u,1,1,P.eye);RH(4,-29+u,1,1,P.eye)}else{RH(0,-30+u,1,1,P.eye);RH(3,-30+u,1,1,P.eye)}
  RH(4,-27+u,1,1,P.skinD);
  if(e.hurt>0||e.stun>0)RH(2,-27+u,2,1,P.mouth);else{RH(2,-27+u,3,1,P.mouth);RH(1,-28+u,1,1,P.mouth);RH(5,-28+u,1,1,P.mouth)}
  // 近側手（白色手錶）
  if(e.swimPose){}else if(act&&e.castType===6&&e.cast>0){R(-7,-24+u,3,3,P.card);R(-7,-33+u,3,9,P.skin);R(-7,-29+u,3,1,P.watch)}
  else if(act){R(-7,-24+u,3,3,P.card);R(-7,-21+u,3,5,P.skin);R(-7,-18+u,3,1,P.watch)}
  else if(moving){const sw=[2,0,-2,0][wf],sh=sw>>1;R(-7,-24+u,3,3,P.card);R(-7+sh,-21+u,3,3,P.skin);R(-7+sw,-18+u,3,3,P.skin);R(-7+sw,-17+u,3,1,P.watch);R(-7+sw,-15+u,3,2,P.skin)}
  else{R(-7,-24+u,3,3,P.card);R(-7,-21+u,2,4,P.skin);R(-7,-19+u,2,1,P.watch);R(-6,-17+u,2,2,P.skin)}
  if(!e.name)return;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';
  const ny=by-44+u;g.fillStyle='#000';g.fillText(e.name,X+1,ny+1);g.fillStyle=nameCol(e,t);g.fillText(e.name,X,ny);if(e.ttl)drawTitleTag(g,e.ttl,X,ny-9);
}
function drawStatus(g,e,ox,t){const X=Math.round(cx(e)-ox),Y=Math.round(e.y+e.h/2);
  if(e.shieldHp>0){const a=.35+.15*Math.sin(t*8);g.globalAlpha=a;g.strokeStyle='#9fe8ff';g.lineWidth=2;g.beginPath();g.ellipse(X,Y,13,22,0,0,Math.PI*2);g.stroke();g.globalAlpha=a*.35;g.fillStyle='#9fe8ff';g.fill();g.globalAlpha=1}
  if(e.shaveT>0){g.fillStyle='#ffffff';for(let i=0;i<10;i++){const an=t*2+i*.63,r=14+Math.sin(t*5+i)*2;g.globalAlpha=.75;g.fillRect(Math.round(X+Math.cos(an)*r)-1,Math.round(Y+Math.sin(an)*20)-1,3,3)}g.globalAlpha=1}
  if(e.slowT>0){g.globalAlpha=.6;g.fillStyle='#9fd8ff';g.fillRect(X-7,Math.round(e.y+e.h)-2,14,2);g.globalAlpha=1}
  if(e.regenT>0&&Math.floor(t*6)%3===0){g.fillStyle='#7dff9a';const px=X-8+((Math.floor(t*6)*7)%17),py=Math.round(e.y)+4-((t*30)%14);g.fillRect(px,py,3,1);g.fillRect(px+1,py-1,1,3)}
  if(e.fieldReady){g.fillStyle='#8ff0c8';g.fillRect(X-1,Math.round(e.y)-18,3,3);g.fillStyle='#14121f';g.fillRect(X,Math.round(e.y)-17,1,1)}}
function drawCG(g,e,ox,t){
  const fl=e.hurt>0.08,PP=e.pal,P=new Proxy({},{get:(_,k)=>fl?'#ffffff':(PP[k]||'#ff00ff')}),f=e.face;
  const X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h);
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx:X-dx-w,by+dy,w,h)};
  const moving=e.onGround&&Math.abs(e.vx)>15,air=!e.onGround,wf=moving?Math.floor(e.walkT*12)%4:0;
  const act=e.atkT>0||e.cast>0||e.channel;
  const u=moving&&!act?(wf%2===0?1:0):(!moving&&!air&&!act&&Math.floor(t*2.2)%2)?1:0;
  let b1=0,b2=0,l1=0,l2=0;if(moving){b1=[-2,0,2,0][wf];b2=-b1;l1=wf===1?1:0;l2=wf===3?1:0}if(air){b1=-2;b2=2;l2=3}
  const arm=(dx,dy,len)=>{R(dx,dy,3,3,P.shirt);R(dx+3,dy,len-3,3,P.skin)};
  // 後腳（牛仔褲）
  R(-4+b1,-12,4,10-l1,P.pantsD);R(-3+b1,-10,2,3,P.pants);R(-4+b1,-2-l1,5,2,P.shoe);R(-4+b1,-1-l1,5,1,P.sole);
  const PD=new Proxy({},{get:(_,k)=>k==='shirt'?P.shirtD:k==='skin'?P.skinD:P[k]});
  // 遠側手（深色）
  if(e.swimPose){}else if(e.atkT>0){const p=1-e.atkT/e.atkDur;
    if(e.combo===1){if(p<.35){R(1,-31+u,3,8,PD.skin);R(1,-24+u,3,3,PD.shirt);gavelV(R,2,-31+u)}else{arm(2,-22+u,7);R(9,-22+u,2,3,PD.skin);gavelH(R,11,-21+u)}}
    else if(e.combo===2){if(p<.35){R(-3,-24+u,4,3,PD.skin);gavelV(R,-4,-24+u)}else{arm(2,-20+u,7);R(9,-20+u,2,3,PD.skin);gavelH(R,11,-19+u)}}
    else{if(p<.44){R(0,-33+u,3,9,PD.skin);R(0,-24+u,3,3,PD.shirt);gavelV(R,1,-33+u)}else{arm(2,-21+u,7);R(9,-19+u,2,3,PD.skin);R(10,-17,1,8,'#8a5a2b');R(6,-9,9,4,'#5a3418');R(6,-9,9,1,'#7a4a24');R(9,-9,1,4,'#d9b44a');if(p<.65){g.globalAlpha=.6;R(2,-1,24,1,'#fff');R(6,-3,16,1,'#fff');g.globalAlpha=1}}}
  }else if(e.channel){R(2,-24+u,3,3,PD.shirt);R(4,-25+u,2,4,PD.skin);R(5,-28+u,2,3,PD.skin);R(6,-27+u,1,1,PD.skinD)}
  else if(e.cast>0&&e.castType===4){R(1,-31+u,3,8,PD.skin);R(1,-24+u,3,3,PD.shirt);gavelV(R,2,-31+u)}
  else if(e.cast>0&&e.castType===5){arm(2,-21+u,7);R(9,-21+u,2,3,PD.skin);gavelH(R,11,-17+u)}
  else if(e.cast>0){arm(2,-23+u,7);R(9,-23+u,3,2,PD.skin);R(12,-23+u,2,1,PD.skin)}
  else if(moving){const fw=[-2,0,2,0][wf],fh=fw>>1;R(2,-24+u,3,3,PD.shirt);R(2+fh,-21+u,3,3,PD.skin);R(2+fw,-18+u,3,3,PD.skin);R(2+fw,-17+u,3,1,PD.watch);R(2+fw,-15+u,3,2,PD.skin)}
  else{R(2,-24+u,3,3,PD.shirt);R(3,-21+u,2,4,PD.skin);R(3,-19+u,2,1,PD.watch);R(2,-17+u,3,2,PD.skinD);R(1,-15+u,4,1,PD.pantsD)}
  // 深灰 T 恤
  R(-5,-25+u,11,12,P.shirt);R(-5,-25+u,2,12,P.shirtD);R(5,-24+u,1,11,P.shirtD);R(-5,-13+u,11,1,P.shirtD);
  R(-1,-25+u,4,1,P.shirtL);R(0,-26+u,2,1,P.skinD);
  R(2,-21+u,2,1,P.logo);R(4,-21+u,1,1,'#9a9a9a');
  for(const[a,b]of[[-2,-20],[1,-16],[-3,-15]])R(a,b+u,1,1,P.shirtL);
  // 前腳
  R(0+b2,-12,4,10-l2,P.pants);R(1+b2,-11,2,4,P.pantsL);R(0+b2,-2-l2,6,2,P.shoe);R(0+b2,-1-l2,6,1,P.sole);
  const ln=moving&&!act?1:0,RH=(dx,dy,w,h,c)=>R(dx+ln,dy,w,h,c);
  // 頭
  RH(-4,-34+u,9,8,P.skin);RH(-3,-26+u,7,1,P.skin);RH(-3,-26+u,7,1,P.skinD);RH(5,-30+u,1,2,P.skin);RH(4,-28+u,1,1,P.skinD);
  RH(-5,-36+u,10,2,P.hair);RH(-4,-37+u,7,1,P.hair);RH(-5,-34+u,3,5,P.hair);RH(-2,-38+u,2,1,P.hair);RH(2,-38+u,1,1,P.hair);
  RH(1,-34+u,3,1,P.hair);RH(4,-35+u,2,2,P.hair);RH(5,-34+u,1,1,P.hair);RH(-1,-35+u,1,1,P.hairH);RH(3,-36+u,1,1,P.hairH);
  RH(-3,-31+u,2,3,P.skinD);
  RH(0,-32+u,2,1,P.hair);RH(3,-32+u,2,1,P.hair);
  if(e.stun>0){RH(0,-30+u,1,1,P.eye);RH(1,-29+u,1,1,P.eye);RH(3,-29+u,1,1,P.eye);RH(4,-30+u,1,1,P.eye)}else{RH(0,-30+u,2,1,P.eye);RH(3,-30+u,2,1,P.eye)}
  if(e.channel){RH(1,-28+u,4,3,P.mouth);RH(1,-28+u,4,1,P.teeth)}
  else if(e.hurt>0||e.stun>0)RH(2,-27+u,2,1,P.mouth);
  else{RH(1,-28+u,1,1,P.mouth);RH(2,-28+u,3,1,P.teeth);RH(2,-27+u,3,1,P.mouth);RH(5,-28+u,1,1,P.mouth);RH(0,-28+u,1,1,P.skinD)}
  // 近側手（亮色、最上層）
  if(e.swimPose){}else if(act){R(-7,-24+u,3,3,P.shirt);R(-7,-21+u,3,5,P.skin);R(-7,-16+u,3,2,P.skin)}
  else if(moving){const sw=[2,0,-2,0][wf],sh=sw>>1;R(-7,-24+u,3,3,P.shirt);R(-7+sh,-21+u,3,3,P.skin);R(-7+sw,-18+u,3,3,P.skin);R(-7+sw,-15+u,3,2,P.skin)}
  else{R(-7,-24+u,3,3,P.shirt);R(-7,-21+u,2,4,P.skin);R(-6,-17+u,2,2,P.skin)}
  if(!e.name)return;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';
  const ny=by-44+u;g.fillStyle='#000';g.fillText(e.name,X+1,ny+1);g.fillStyle=nameCol(e,t);g.fillText(e.name,X,ny);if(e.ttl)drawTitleTag(g,e.ttl,X,ny-9);
}
function racket(R,hx,hy,up){if(up){R(hx,hy-6,1,6,'#222');R(hx-3,hy-15,7,9,'#d22b2b');R(hx-2,hy-14,5,7,'#e8e8e8');for(let i=0;i<3;i++){R(hx-2,hy-13+i*2,5,1,'#b0b0b0')}R(hx,hy-14,1,7,'#b0b0b0')}
  else{R(hx,hy,6,1,'#222');R(hx+6,hy-4,9,7,'#d22b2b');R(hx+7,hy-3,7,5,'#e8e8e8');for(let i=0;i<3;i++)R(hx+8+i*2,hy-3,1,5,'#b0b0b0');R(hx+7,hy-1,7,1,'#b0b0b0')}}
function paddle(R,hx,hy,sw){if(sw){R(hx,hy-3,2,3,'#c08040');R(hx-1,hy-9,5,6,'#d22b2b');R(hx-1,hy-9,5,1,'#f05050')}else{R(hx,hy,3,2,'#c08040');R(hx+3,hy-2,5,6,'#d22b2b');R(hx+3,hy-2,1,6,'#811')}}
function drawGS(g,e,ox,t){
  const fl=e.hurt>0.08,PP=e.pal,P=new Proxy({},{get:(_,k)=>fl?'#ffffff':(PP[k]||'#ff00ff')}),f=e.face;
  const PD=new Proxy({},{get:(_,k)=>k==='shirt'?P.shirtD:k==='skin'?P.skinD:P[k]});
  const X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h);
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx:X-dx-w,by+dy,w,h)};
  const moving=e.onGround&&Math.abs(e.vx)>15,air=!e.onGround,wf=moving?Math.floor(e.walkT*12)%4:0;
  const act=e.atkT>0||e.cast>0||e.pp||e.swimD;
  const u=moving&&!act?(wf%2===0?1:0):(!moving&&!air&&!act&&Math.floor(t*2.2)%2)?1:0;
  let b1=0,b2=0,l1=0,l2=0;if(moving){b1=[-2,0,2,0][wf];b2=-b1;l1=wf===1?1:0;l2=wf===3?1:0}if(air){b1=-2;b2=2;l2=3}
  // 後腳：球褲＋小腿＋襪＋跑鞋
  R(-5+b1,-13,5,6,P.shortsD);R(-5+b1,-8,5,1,P.stripe);R(-4+b1,-7,3,4-l1,P.skinD);R(-4+b1,-3-l1,3,1,P.sock);R(-5+b1,-2-l1,5,2,P.shoeD);R(-5+b1,-1-l1,5,1,P.sole);
  // 遠側手（深色，在身體後面）
  if(e.swimPose){}else if(e.atkT>0){const p=1-e.atkT/e.atkDur;
    if(e.combo===1){if(p<.3){R(2,-22+u,4,3,PD.shirt);R(5,-22+u,3,3,PD.skin)}else{R(2,-22+u,3,3,PD.shirt);R(5,-22+u,6,3,PD.skin);R(11,-23+u,4,4,P.skin);R(11,-23+u,1,4,P.skinD);if(p<.7){g.globalAlpha=.5;R(16,-24+u,6,1,'#fff');R(17,-20+u,5,1,'#fff');g.globalAlpha=1}}}
    else if(e.combo===2){if(p<.3){R(2,-20+u,4,3,PD.shirt);R(5,-20+u,3,3,PD.skin)}else{R(2,-21+u,3,3,PD.shirt);R(5,-20+u,5,3,PD.skin);R(10,-21+u,4,4,P.skin);R(10,-21+u,1,4,P.skinD);if(p<.7){g.globalAlpha=.5;R(15,-22+u,6,1,'#fff');g.globalAlpha=1}}}
    else{if(p<.38){R(2,-22+u,3,3,PD.shirt);R(3,-18+u,3,4,PD.skin);R(3,-15+u,4,4,P.skin)}else{R(2,-24+u,3,3,PD.shirt);R(4,-31+u,3,8,PD.skin);R(4,-35+u,4,4,P.skin);R(4,-35+u,1,4,P.skinD);if(p<.7){g.globalAlpha=.55;R(9,-38+u,1,8,'#fff');R(2,-40+u,1,6,'#fff');g.globalAlpha=1}}}}
  else if(e.cast>0&&e.castType===1){if(e.cast>.29){R(2,-33+u,3,9,PD.skin);R(2,-24+u,3,3,PD.shirt);racket(R,3,-33+u,1)}else{R(2,-23+u,3,3,PD.shirt);R(5,-23+u,5,3,PD.skin);racket(R,10,-22+u,0);g.globalAlpha=.5;R(8,-36+u,12,1,'#fff');R(16,-32+u,6,1,'#fff');g.globalAlpha=1}}
  else if(e.pp||(e.cast>0&&e.castType===6)){R(2,-22+u,3,3,PD.shirt);R(5,-22+u,4,3,PD.skin);paddle(R,9,-21+u,e.ppSwing>0||e.castType===6)}
  else if(e.cast>0&&e.castType===3){R(2,-31+u,3,8,PD.skin);R(2,-24+u,3,3,PD.shirt);R(2,-33+u,3,2,PD.skin)}
  else if(e.cast>0&&e.castType===4){R(2,-32+u,3,9,PD.skin);R(2,-24+u,3,3,PD.shirt);R(2,-34+u,3,2,PD.skin)}
  else if(e.swimD){R(2,-23+u,3,3,PD.shirt);R(5,-24+u,7,3,PD.skin)}
  else if(moving){const fw=[-2,0,2,0][wf],fh=fw>>1;R(2,-24+u,3,3,PD.shirt);R(2+fh,-21+u,3,3,PD.skin);R(2+fw,-18+u,3,2,P.watch);R(2+fw,-16+u,3,2,PD.skin);R(4+fw,-19+u,2,4,P.phone)}
  else{R(2,-24+u,3,3,PD.shirt);R(4,-21+u,2,4,PD.skin);R(4,-18+u,2,1,P.watch);R(5,-17+u,2,2,PD.skin);R(6,-21+u,2,5,P.phone)}
  // 黑色運動衫：黃色滾邊與側邊
  R(-5,-25+u,11,12,P.shirt);R(-5,-13+u,11,1,P.shirtD);
  R(-5,-22+u,1,9,P.yel);R(5,-22+u,1,9,P.yel);R(-4,-21+u,1,6,P.yel);R(4,-21+u,1,6,P.yel);
  R(-3,-25+u,1,1,P.yel);R(-4,-24+u,1,1,P.yel);R(4,-25+u,1,1,P.yel);R(5,-24+u,1,1,P.yel);
  R(0,-25+u,3,1,P.skin);R(1,-24+u,1,1,P.skin);R(0,-24+u,1,1,P.shirtD);R(2,-24+u,1,1,P.shirtD);
  // 前腳
  R(0+b2,-13,5,6,P.shorts);R(0+b2,-9,5,1,P.stripe);R(0+b2,-8,5,1,P.shortsD);R(3+b2,-12,1,1,'#dddddd');
  R(1+b2,-7,3,4-l2,P.skin);R(2+b2,-6,1,1,P.skinD);R(1+b2,-4-l2,1,1,P.skinD);R(1+b2,-3-l2,3,1,P.sock);R(0+b2,-2-l2,6,2,P.shoe);R(2+b2,-2-l2,2,1,P.shoeL);R(0+b2,-1-l2,6,1,P.sole);
  // 頭：圓臉、黑粗框眼鏡、側分短髮
  const ln=moving&&!act?1:0,RH=(dx,dy,w,h,c)=>R(dx+ln,dy,w,h,c);
  RH(-1,-26+u,3,1,P.skinD);RH(-4,-34+u,9,8,P.skin);RH(-4,-26+u,9,1,P.skin);RH(-3,-25+u,7,1,P.skinD);RH(5,-29+u,1,2,P.skin);
  RH(-5,-36+u,10,2,P.hair);RH(-4,-37+u,8,1,P.hair);RH(-5,-34+u,3,4,P.hair);RH(0,-34+u,5,1,P.hair);RH(3,-33+u,2,1,P.hair);RH(-2,-37+u,2,1,P.hairH);RH(-1,-38+u,4,1,P.hair);
  RH(-3,-31+u,2,3,P.skinD);
  RH(-2,-31+u,8,1,P.glass);RH(-1,-30+u,1,2,P.glass);RH(2,-30+u,1,2,P.glass);RH(5,-30+u,1,2,P.glass);RH(-1,-28+u,7,1,P.glass);RH(0,-30+u,2,2,P.lens);RH(3,-30+u,2,2,P.lens);
  if(e.stun>0){RH(0,-30+u,1,1,P.eye);RH(1,-29+u,1,1,P.eye);RH(3,-29+u,1,1,P.eye);RH(4,-30+u,1,1,P.eye)}else{RH(1,-30+u,1,1,P.eye);RH(4,-30+u,1,1,P.eye)}
  if(e.cast>0&&e.castType===4){RH(2,-27+u,3,2,P.mouth);RH(5,-27+u,3,1,'#dddddd')}else{RH(2,-27+u,3,1,P.mouth);RH(5,-28+u,1,1,P.skinD)}
  // 近側手（亮色、最上層）：平常握拳比讚、走路擺手
  if(e.swimPose){}else if(e.atkT>0||e.pp||e.swimD){R(-7,-24+u,3,3,P.shirt);R(-6,-22+u,2,4,P.skin);R(-4,-25+u,3,3,P.skin)}
  else if(e.cast>0&&(e.castType===4||e.castType===3)){R(-7,-24+u,3,3,P.shirt);R(-8,-32+u,3,8,P.skin);R(-8,-35+u,3,3,P.skin)}
  else if(moving){const sw=[2,0,-2,0][wf],sh=sw>>1;R(-7,-24+u,3,3,P.shirt);R(-7+sh,-21+u,3,3,P.skin);R(-7+sw,-18+u,3,3,P.skin);R(-7+sw,-15+u,3,2,P.skin)}
  else{const pump=Math.floor(t*2.2)%2;R(-7,-24+u,3,3,P.shirt);R(-9,-23+u,2,3,P.skin);R(-9,-29+u-pump,3,6,P.skin);R(-9,-32+u-pump,4,3,P.skin);R(-9,-32+u-pump,4,1,P.skinD);R(-6,-31+u-pump,1,2,P.skinD)}
  if(!e.name)return;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';
  const ny=by-44+u;g.fillStyle='#000';g.fillText(e.name,X+1,ny+1);g.fillStyle=nameCol(e,t);g.fillText(e.name,X,ny);if(e.ttl)drawTitleTag(g,e.ttl,X,ny-9);
}
function drawSwimmer(g,e,ox,t){
  const f=e.face,sy=GROUND_Y-15,X=Math.round(cx(e)-ox),pal=e.hurt>.08?FLASH:e.pal,sk=pal.skin||'#f0c0a0',skD=pal.skinD||sk,sh=pal.shirt||sk,shD=pal.shirtD||sh;
  const th=t*(e.swimD?15:9),shX=X+f*9,shY=sy+1;
  const arm=(ph,dark)=>{const a=th+ph,c=Math.cos(a),sn=Math.sin(a),hx=shX+f*c*14,hy=shY+sn*10,ex=shX+(hx-shX)*.5,ey=shY+(hy-shY)*.5-(sn<0?4:0);
    pline(g,shX,shY,ex,ey,3,dark?shD:sh);pline(g,ex,ey,hx,hy,2,dark?skD:sk);g.fillStyle=dark?skD:sk;g.fillRect(Math.round(hx)-1,Math.round(hy)-1,3,3);
    if(c>.3&&Math.abs(sn)<.25&&Math.random()<.6)part(hx+ox,GROUND_Y-12,(Math.random()-.5)*50,-60-Math.random()*70,'#ffffff',.35,1,400)};
  arm(Math.PI,1);
  g.save();g.translate(X,sy);g.rotate(f*Math.PI/2);
  drawTeacher(g,Object.assign({},e,{x:-e.w/2,y:-e.h/2,vx:100,walkT:t*2.2,onGround:true,atkT:0,cast:0,stun:0,name:'',swimPose:1,pp:null,swimD:null,channel:null,face:f}),0,t);g.restore();
  arm(0,0);
  if(Math.random()<.5)part(cx(e)-f*(16+Math.random()*4),GROUND_Y-12,-f*30+(Math.random()-.5)*30,-40-Math.random()*50,Math.random()<.5?'#ffffff':'#cfefff',.3,1,400);
  if(e.name){g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';g.fillStyle='#000';g.fillText(e.name,X+1,sy-12);g.fillStyle=nameCol(e,t);g.fillText(e.name,X,sy-13);if(e.ttl)drawTitleTag(g,e.ttl,X,sy-22)}
}
function drawTeacher(g,e,ox,t){
  if(e.char.id==='guangshun')return drawGS(g,e,ox,t);
  if(e.char.id==='xiaojie')return drawXJ(g,e,ox,t);
  if(e.char.id==='cangge')return drawCG(g,e,ox,t);
  if(e.redEye&&!e._re){e._re=1;try{drawTeacher(g,e,ox,t)}finally{e._re=0}redEyes(g,e,ox,t);return}
  if(e.char.id==='maoniang'&&!e._mnIn)return drawMN(g,e,ox,t);
  if(e.char.id==='shishi')return drawSS(g,e,ox,t);
  if(e.char.id==='yingzhu')return drawYZ(g,e,ox,t);
  const P=e.hurt>0.08?FLASH:e.pal,f=e.face;
  const X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h);
  const R=(dx,dy,w,h,c)=>{g.fillStyle=c;g.fillRect(f>0?X+dx:X-dx-w,by+dy,w,h)};
  const moving=e.onGround&&Math.abs(e.vx)>15,air=!e.onGround;
  const wf=moving?Math.floor(e.walkT*12)%4:0;
  const u=moving&&e.atkT<=0&&e.cast<=0?(wf%2===0?1:0):(!moving&&!air&&e.atkT<=0&&e.cast<=0&&Math.floor(t*2.2)%2)?1:0;
  let b1=0,b2=0,l1=0,l2=0;
  if(moving){b1=[-2,0,2,0][wf];b2=-b1;l1=wf===1?1:0;l2=wf===3?1:0}
  if(air){b1=-2;b2=2;l2=3}
  if(e.stun>0){b1=-1;b2=1}
  // 後腳、後手
  const LK=e.char.look||{};
  if(LK.wide){R(-5+b1,-12,5,10-l1,P.pantsD);R(-4+b1,-9,2,1,P.pat);R(-3+b1,-5-l1,2,1,P.pat)}else R(-4+b1,-12,4,10-l1,P.pantsD);
  R(-4+b1,-2-l1,5,2,P.shoe);if(LK.sole)R(-4+b1,-1-l1,5,1,P.sole);
  const act0=e.atkT>0||e.cast>0||e.dash;const sw=moving&&!act0?[2,0,-2,0][wf]:0,sh=sw>>1;e._fw=moving&&!act0?[-2,0,2,0][wf]:0;
  const PD=new Proxy({},{get:(_,k)=>k==='shirt'?P.shirtD:k==='skin'?P.skinD:P[k]});
  // 遠側手（深色、在身體後面）
  const S=e.char.weapon==='paw'?'rgba(0,0,0,0)':P.stick,T=e.char.weapon==='paw'?S:P.tip;
  if(e.swimPose){}else if(e.char.weapon==='tri')drawTriArm(g,R,e,u,PD);
  else if(e.char.weapon==='book')drawBookArm(g,R,e,u,PD,LK);
  else if(e.atkT>0){
    const p=1-e.atkT/e.atkDur;
    if(e.combo===1){if(p<.3){R(1,-26+u,3,5,PD.shirt);R(1,-28+u,3,2,PD.skin);R(-6,-29+u,9,1,S)}else{R(2,-22+u,7,3,PD.shirt);R(9,-22+u,2,3,PD.skin);R(11,-21+u,14,1,S);R(25,-21+u,2,1,T)}}
    else if(e.combo===2){if(p<.33){R(1,-31+u,3,8,PD.shirt);R(1,-33+u,3,2,PD.skin);R(2,-45+u,1,12,S);R(2,-47+u,1,2,T)}
      else{R(2,-21+u,6,3,PD.shirt);R(8,-20+u,2,3,PD.skin);for(let i=0;i<13;i++)R(10+i,-19+u+(i>>1),1,1,S);R(23,-13+u,2,1,T);
        if(p<.7){g.globalAlpha=.55;for(let a=0;a<9;a++){const an=-1.3+a*0.22;R(Math.round(6+Math.cos(an)*20),Math.round(-20+u+Math.sin(an)*20),2,1,'#ffffff')}g.globalAlpha=1}}}
    else{if(p<.36){R(-3,-22+u,5,3,PD.shirt);R(-5,-22+u,2,3,PD.skin);R(-15,-21+u,10,1,S)}
      else{R(2,-22+u,9,3,PD.shirt);R(11,-22+u,2,3,PD.skin);R(13,-21+u,19,1,S);R(32,-22+u,2,3,T);if(p<.7){g.globalAlpha=.5;R(-2,-25+u,10,1,'#fff');R(-6,-19+u,12,1,'#fff');g.globalAlpha=1}}}
  }else if(e.cast>0&&(e.castType===3||e.castType===4)){R(1,-32+u,3,9,PD.shirt);R(1,-34+u,3,2,PD.skin);R(2,-45+u,1,11,S);R(2,-46+u,1,1,T)}
  else if(e.cast>0){R(2,-23+u,7,3,PD.shirt);R(9,-23+u,2,3,PD.skin)}
  else{const fw=e._fw||0,fh=fw>>1;if(LK.short){R(2,-23+u,3,3,PD.shirt);R(2+fh,-20+u,3,2,PD.skin);R(2+fw,-18+u,3,3,PD.skin)}else{R(2,-23+u,3,4,PD.shirt);R(2+fh,-19+u,3,4,PD.shirt)}R(2+fw,-15+u,3,2,PD.skin);for(let i=0;i<10;i++)R(5+fw+(i>>2),-15+u+i,1,1,S);R(7+fw,-5+u,1,1,T)}
  // 身體
  R(-5,-24+u,11,11,P.shirt);R(-5,-24+u,2,11,P.shirtD);R(5,-24+u,1,11,P.shirtD);
  if(LK.vneck){R(-4,-24+u,4,1,P.collar);R(3,-24+u,3,1,P.collar);R(0,-24+u,3,1,P.skin);R(1,-23+u,1,2,P.skin);R(-3,-23+u,2,1,P.collar);R(1,-20+u,1,6,P.shirtD);R(-5,-15+u,2,2,P.shirtD)}else if(LK.tie){R(-1,-24+u,5,2,P.collar);R(1,-22+u,2,7,P.tie);R(1,-16+u,2,1,P.tieD)}else if(LK.tee){R(-2,-25+u,6,1,P.collar);R(-2,-24+u,1,1,P.collar);R(3,-24+u,1,1,P.collar);R(-1,-24+u,4,1,P.skinD);R(-5,-24+u,2,1,P.shirtD);R(4,-24+u,2,1,P.shirtD)}else if(LK.polo){R(-3,-24+u,8,1,P.collar);R(-3,-23+u,2,1,P.collar);R(3,-23+u,2,1,P.collar);R(-1,-23+u,1,1,P.skinD);R(0,-23+u,2,1,P.skin);R(1,-22+u,1,3,P.shirtD);R(0,-21+u,1,1,P.collar);R(-3,-24+u,8,1,P.collar)}else{R(-2,-24+u,7,2,P.collar);R(1,-22+u,1,3,P.shirtD);R(0,-21+u,1,1,P.collar);R(0,-19+u,1,1,P.collar)}
  if(LK.vneck||LK.plain){}else if(LK.pocket){R(-4,-21+u,4,1,P.shirtD);R(-4,-20+u,1,3,P.shirtD);R(-1,-20+u,1,3,P.shirtD);R(-4,-18+u,4,1,P.shirtD)}else{R(-3,-21+u,3,3,P.shirtD);R(-2,-22+u,1,2,P.pen)}
  if(LK.untuck){R(-5,-13+u,11,1,P.shirt);R(-5,-13+u,2,1,P.shirtD);R(-5,-12+u,11,1,P.shirtD)}else{R(-5,-13+u,11,1,P.belt);R(1,-13+u,2,1,P.buckle)}
  // 前腳
  if(LK.wide){R(0+b2,-12,5,10-l2,P.pants);R(1+b2,-10,2,1,P.pat);R(3+b2,-7,1,2,P.pat);R(1+b2,-5-l2,2,1,P.pat);R(4+b2,-4-l2,1,1,P.pat)}else R(0+b2,-12,4,10-l2,P.pants);
  R(0+b2,-2-l2,6,2,P.shoe);if(LK.sole){R(0+b2,-1-l2,6,1,P.sole);R(4+b2,-2-l2,1,1,P.sole)}
  const ln=moving&&e.atkT<=0&&e.cast<=0?1:0,RH=(dx,dy,w,h,c)=>R(dx+ln,dy,w,h,c);
  // 頭
  RH(-2,-25+u,4,1,P.skinD);
  RH(-4,-34+u,9,9,P.skin);RH(-4,-26+u,9,1,P.skinD);if(LK.bowl)RH(4,-29+u,1,1,P.skinD);else RH(5,-29+u,1,2,P.skin);
  if(LK.bowl){RH(-3,-39+u,7,1,P.hair);RH(-5,-38+u,10,1,P.hair);RH(-6,-37+u,12,4,P.hair);RH(-6,-33+u,4,4,P.hair);RH(-6,-29+u,2,1,P.hair);RH(-1,-33+u,7,1,P.hair);RH(0,-32+u,2,1,P.hair);RH(3,-32+u,2,1,P.hair);RH(5,-32+u,1,1,P.hair);RH(-3,-38+u,3,1,P.hairH);RH(1,-37+u,2,1,P.hairH)}else if(LK.bun){RH(-5,-36+u,10,2,P.hair);RH(-4,-37+u,8,1,P.hair);RH(-5,-34+u,3,5,P.hair);RH(-8,-35+u,4,4,P.hair);RH(-7,-36+u,2,1,P.hair);RH(-8,-33+u,1,1,P.hairH);RH(0,-34+u,5,1,P.hair);RH(3,-33+u,2,1,P.hair);RH(-2,-36+u,2,1,P.hairH);RH(1,-36+u,1,1,P.hairH)}else{RH(-5,-36+u,10,3,P.hair);RH(-5,-34+u,3,5,P.hair);RH(3,-34+u,3,1,P.hair);RH(-3,-36+u,3,1,P.hairH)}if(LK.spiky===2){RH(-5,-38+u,2,2,P.hair);RH(-3,-39+u,2,3,P.hair);RH(-1,-40+u,2,4,P.hair);RH(1,-39+u,2,3,P.hair);RH(3,-38+u,2,2,P.hair);RH(5,-36+u,1,2,P.hair);RH(-6,-36+u,1,3,P.hair);RH(-2,-38+u,1,1,P.hairH);RH(2,-37+u,1,1,P.hairH);RH(4,-35+u,2,1,P.hair)}else if(LK.spiky){RH(-4,-38+u,2,2,P.hair);RH(-1,-39+u,2,3,P.hair);RH(2,-38+u,2,2,P.hair);RH(4,-37+u,2,1,P.hair);RH(0,-38+u,1,1,P.hairH)}
  RH(-3,-31+u,2,3,P.skinD);
  if(LK.glasses){RH(-1,-31+u,7,1,P.glass);RH(0,-30+u,2,2,P.lens);RH(3,-30+u,2,2,P.lens);RH(2,-30+u,1,1,P.glass);RH(-1,-30+u,1,2,P.glass);RH(5,-30+u,1,2,P.glass);RH(-2,-31+u,1,1,P.glass)}else if(LK.bun){RH(0,-32+u,2,1,P.hairH);RH(3,-32+u,2,1,P.hairH);RH(0,-30+u,1,1,P.hair);RH(5,-30+u,1,1,P.hair)}else{RH(0,-32+u,2,1,P.hair);RH(3,-32+u,2,1,P.hair)}
  if(e.stun>0){RH(0,-30+u,1,1,P.eye);RH(1,-29+u,1,1,P.eye);RH(3,-29+u,1,1,P.eye);RH(4,-30+u,1,1,P.eye)}else{RH(1,-30+u,1,1,P.eye);RH(4,-30+u,1,1,P.eye)}
  if(e.cast>0&&e.castType===1)RH(2,-28+u,3,2,P.mouth);else if(LK.smile&&e.hurt<=0&&e.stun<=0){RH(1,-28+u,1,1,P.mouth);RH(2,-27+u,3,1,P.teeth||'#fff');RH(5,-28+u,1,1,P.mouth);RH(2,-26+u,3,1,P.skinD)}else if(LK.gentle){RH(2,-27+u,2,1,P.mouth);RH(4,-28+u,1,1,P.mouth)}else RH(2,-27+u,2,1,P.mouth);
  if(LK.headset&&LK.tee){RH(-3,-28+u,1,3,P.mic);R(-2,-25+u,1,1,P.mic);R(-1,-24+u,1,1,P.mic);R(4,-24+u,1,2,P.mic);R(3,-22+u,1,2,P.mic);R(3,-21+u,2,2,P.mic)}else if(LK.headset){RH(-3,-28+u,1,3,P.mic);RH(-2,-25+u,4,1,P.mic);RH(2,-25+u,1,1,P.mic);RH(3,-25+u,2,2,P.mic)}
  // 近側手（亮色、在最上層）
  if(!e.swimPose){if(LK.short){R(-7,-23+u,3,3,P.shirt);if(LK.tee)R(-7,-21+u,3,1,P.collar);R(-7+sh,-20+u,3,2,P.skin);R(-7+sw,-18+u,3,3,P.skin)}else{R(-7,-23+u,3,4,P.shirt);R(-7+sh,-19+u,3,4,P.shirt)}R(-7+sw,-15+u,3,2,P.skin);if(LK.bracelet){R(-7+sw,-16+u,3,1,P.bead);R(-6+sw,-16+u,1,1,'#f0c060')}}
  // 名牌
  if(!e.name)return;g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';
  const ny=by-44+u;g.fillStyle='#000';g.fillText(e.name,X+1,ny+1);g.fillStyle=e.isClone?'#ff9a5a':e===G?.player?'#ffd23f':'#fff';g.fillText(e.name,X,ny);
}
function bookR(R,dx,dy,w,h){R(dx,dy,w,h,'#b8323a');R(dx,dy,1,h,'#7e1f26');R(dx+w-1,dy+1,1,h-2,'#f4efe0');R(dx+2,dy+2,w-4,1,'#f3d27a');if(h>8)R(dx+2,dy+h-3,w-4,1,'#f3d27a')}
function drawBookArm(g,R,e,u,P,LK){
  const armH=(dx,dy,len)=>{if(LK.short){R(dx,dy,3,3,P.shirt);R(dx+3,dy,len-3,3,P.skin)}else R(dx,dy,len,3,P.shirt)};
  const armV=(dx,dy,len)=>{if(LK.short){R(dx,dy+len-3,3,3,P.shirt);R(dx,dy,3,len-3,P.skin)}else R(dx,dy,3,len,P.shirt)};
  if(e.atkT>0){const p=1-e.atkT/e.atkDur;
    if(e.combo===1){if(p<.3){R(-3,-24+u,4,3,P.skin);bookR(R,-11,-28,7,9)}else{armH(2,-22+u,7);R(9,-22+u,2,3,P.skin);bookR(R,11,-27,8,11);if(p<.7){g.globalAlpha=.5;R(14,-31+u,8,1,'#fff');R(20,-15+u,6,1,'#fff');g.globalAlpha=1}}}
    else if(e.combo===2){if(p<.33){armV(1,-31+u,8);R(1,-33+u,3,2,P.skin);bookR(R,-1,-42+u,9,8)}else{armH(2,-21+u,6);R(8,-20+u,2,3,P.skin);bookR(R,10,-21+u,8,11);if(p<.7){g.globalAlpha=.5;for(let a=0;a<7;a++){const an=-1.2+a*.32;R(Math.round(8+Math.cos(an)*20),Math.round(-18+u+Math.sin(an)*18),2,1,'#fff')}g.globalAlpha=1}}}
    else{if(p<.4){armV(0,-33+u,9);R(0,-35+u,3,2,P.skin);bookR(R,-3,-46+u,11,10)}else{armH(2,-22+u,8);R(10,-22+u,2,3,P.skin);bookR(R,10,-13,11,13);if(p<.6){g.globalAlpha=.6;R(8,-1,26,1,'#fff');R(12,-3,18,1,'#fff');g.globalAlpha=1}}}
  }else if(e.cast>0&&e.castType===4){armV(1,-32+u,9);R(1,-34+u,3,2,P.skin);R(-3,-42+u,12,8,'#f4efe0');R(2,-42+u,1,8,'#b8323a');for(let i=0;i<3;i++){R(-1,-40+u+i*2,3,1,'#7a7a8a');R(4,-40+u+i*2,4,1,'#7a7a8a')}}
  else if(e.cast>0&&e.castType===3){armV(1,-32+u,9);R(1,-34+u,3,2,P.skin);R(2,-36+u,1,2,P.skin)}
  else if(e.cast>0){armH(2,-23+u,7);R(9,-23+u,3,2,P.skin);R(12,-23+u,2,1,P.skin)}
  else{armV(2,-23+u,8);R(2,-15+u,3,2,P.skin);if(LK.watch)R(2,-16+u,3,1,P.watch);bookR(R,3,-19+u,5,9)}
}
function triR(R,dx,dy,s,dirY,P){const fill='#d6ecfa',edge='#4f86ad';
  for(let r=0;r<s;r++){const w=s-r,yy=dirY<0?dy-r:dy+r;R(dx,yy,w,1,fill);R(dx,yy,1,1,edge);R(dx+w-1,yy,1,1,edge)}
  R(dx,dy,s,1,edge);if(s>9){const hy=dirY<0?dy-3:dy+2;R(dx+2,hy,2,2,'#9cc4dd')}
  for(let i=3;i<s-2;i+=3)R(dx+i,dirY<0?dy-1:dy+1,1,1,'#2f5f80')}
function drawTriArm(g,R,e,u,P){
  if(e.atkT>0){const p=1-e.atkT/e.atkDur;
    if(e.combo===1){if(p<.33){R(-3,-24+u,4,3,P.shirt);R(-5,-24+u,2,3,P.skin);triR(R,-14,-22+u,10,-1,P)}
      else{R(2,-22+u,7,3,P.shirt);R(9,-22+u,2,3,P.skin);triR(R,11,-20+u,15,-1,P);if(p<.75){g.globalAlpha=.5;R(4,-37+u,10,1,'#fff');R(18,-30+u,8,1,'#fff');g.globalAlpha=1}}}
    else if(e.combo===2){if(p<.33){R(1,-31+u,3,8,P.shirt);R(1,-33+u,3,2,P.skin);triR(R,2,-34+u,12,-1,P)}
      else{R(2,-21+u,6,3,P.shirt);R(8,-20+u,2,3,P.skin);triR(R,10,-21+u,15,1,P);if(p<.75){g.globalAlpha=.5;for(let a=0;a<8;a++){const an=-1.2+a*0.3;R(Math.round(8+Math.cos(an)*22),Math.round(-18+u+Math.sin(an)*20),2,1,'#fff')}g.globalAlpha=1}}}
    else{if(p<.4){R(0,-33+u,3,9,P.shirt);R(0,-35+u,3,2,P.skin);triR(R,-2,-36+u,18,-1,P)}
      else{R(2,-22+u,8,3,P.shirt);R(10,-22+u,2,3,P.skin);triR(R,12,-19+u,19,1,P);if(p<.6){g.globalAlpha=.6;R(10,-1,24,1,'#fff');R(14,-3,16,1,'#fff');g.globalAlpha=1}}}
  }else if(e.cast>0&&e.castType===4){R(2,-23+u,8,3,P.shirt);R(10,-23+u,3,3,P.skin);R(13,-23+u,5,1,P.skin);R(11,-26+u,1,3,P.skin);R(12,-21+u,1,1,P.skinD);triR(R,-8,-14+u,8,1,P)}
  else if(e.cast>0&&e.castType===2){R(2,-22+u,7,3,P.shirt);R(9,-22+u,2,3,P.skin);triR(R,11,-19+u,13,-1,P)}
  else if(e.cast>0&&e.castType===3){R(1,-32+u,3,9,P.shirt);R(1,-34+u,3,2,P.skin);R(2,-37+u,1,3,P.skin);triR(R,-8,-14+u,8,1,P)}
  else if(e.cast>0){R(2,-23+u,7,3,P.shirt);R(9,-23+u,2,3,P.skin);triR(R,-8,-14+u,8,1,P)}
  else{const fw=e._fw||0,fh=fw>>1;R(2,-23+u,3,4,P.shirt);R(2+fh,-19+u,3,4,P.shirt);R(2+fw,-15+u,3,2,P.skin);triR(R,3+fw,-14+u,10,1,P)}
}
function pline(g,x0,y0,x1,y1,t,col){g.fillStyle=col;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0;for(let i=0;i<=n;i++){const k=n?i/n:0;g.fillRect(Math.round(x0+(x1-x0)*k),Math.round(y0+(y1-y0)*k),t,t)}}
function drawRoot(g,x,y,w,h,col,t=3){pline(g,x,y+h*.6,x+w*.16,y+h*.5,t,col);pline(g,x+w*.16,y+h*.5,x+w*.34,y+h,t,col);pline(g,x+w*.34,y+h,x+w*.56,y,t,col);pline(g,x+w*.56,y,x+w,y,t,col)}
function drawDummy(g,e,ox,t){
  const X=Math.round(e.x+e.w/2-ox),by=Math.round(e.y+e.h)-(dummyAtk&&e.onGround&&Math.abs(e.vx)>20?Math.round(Math.abs(Math.sin(G.t*14))*3):0);const fl=e.hurt>0.08;
  const wob=e.hurt>0?Math.round(Math.sin(t*60)*e.hurt*14):0;
  const R=(dx,dy,w,h,c)=>{g.fillStyle=fl?'#fff':c;g.fillRect(X+dx,by+dy,w,h)};
  R(-7,-2,15,2,'#5a3a22');R(-1,-16,3,14,'#7a5230');R(0,-16,1,14,'#9a7048');
  const w1=Math.round(wob*0.5);
  if(e.punchT>0){const el=.42-e.punchT,ext=el<.16?-3:el<.3?12:4;if(e.face>0){R(-12+w1,-30,22+ext,2,'#7a5230');R(-13+w1,-31,3,5,'#e7c77f');R(10+ext+w1,-32,4,6,'#e7c77f')}else{R(-10-ext+w1,-30,22+ext,2,'#7a5230');R(10+w1,-31,3,5,'#e7c77f');R(-14-ext+w1,-32,4,6,'#e7c77f')}}
  else{R(-12+w1,-30,24,2,'#7a5230');R(-13+w1,-31,3,5,'#e7c77f');R(10+w1,-31,3,5,'#e7c77f')}
  R(-6+w1,-31,13,16,'#d9b26a');R(-6+w1,-31,2,16,'#b8914c');R(-6+w1,-23,13,1,'#8a6a3a');R(-6+w1,-17,13,1,'#8a6a3a');
  if(!fl){pcircle(g,X+w1,by-24,4,'#e23b3b');pcircle(g,X+w1,by-24,2,'#ffffff');g.fillStyle='#e23b3b';g.fillRect(X+w1,by-24,1,1)}
  R(-4+wob,-41,9,10,'#e2c07a');R(-4+wob,-41,9,1,'#c9a35e');R(-4+wob,-32,9,1,'#b8914c');
  R(-3+wob,-38,1,1,'#3a2a1e');R(-1+wob,-36,1,1,'#3a2a1e');R(-1+wob,-38,1,1,'#3a2a1e');R(-3+wob,-36,1,1,'#3a2a1e');
  R(2+wob,-38,1,1,'#3a2a1e');R(4+wob,-36,1,1,'#3a2a1e');R(4+wob,-38,1,1,'#3a2a1e');R(2+wob,-36,1,1,'#3a2a1e');
  R(-2+wob,-34,5,1,'#8a5a3a');
  g.font='8px '+FONT;g.textAlign='center';g.textBaseline='bottom';g.fillStyle='#000';g.fillText('人機',X+1,by-44);g.fillStyle='#ffb0b0';g.fillText('人機',X,by-45);
}
function drawStars(g,e,ox,t){if(e.stun<=0||e.gravT>0||e.foamT>0||e.pinT>0||e.jailT>0)return;const X=cx(e)-ox,y=e.y-6;for(let i=0;i<3;i++){const a=t*7+i*2.09,px=Math.round(X+Math.cos(a)*9),py=Math.round(y+Math.sin(a)*2.5);g.fillStyle='#ffe24a';g.fillRect(px-1,py,3,1);g.fillRect(px,py-1,1,3)}}

function drawTerrain(g,tr,ox,t){
  const x=Math.round(tr.x-ox),h=Math.round(tr.h),y=Math.round(tr.base-h);if(h<1)return;
  if(tr.kind==='mount'){
    for(let r=0;r<h;r++){const k=r/tr.fullH;const ww=Math.max(6,Math.round(tr.w*(0.4+0.6*Math.min(1,k*1.15))));const xx=x+Math.floor((tr.w-ww)/2);
      g.fillStyle=k<0.1?'#9a9c94':k<0.55?'#4f9a3f':'#7a5a3a';g.fillRect(xx,y+r,ww,1);
      g.fillStyle=k<0.1?'#7a7c75':k<0.55?'#3c7a31':'#5e4329';g.fillRect(xx+Math.floor(ww*0.62),y+r,Math.ceil(ww*0.38),1);
      if(k>0.12&&k<0.55&&(r%5===2)){g.fillStyle='#2f6a28';g.fillRect(xx+2+((r*7)%Math.max(1,ww-4)),y+r,2,2)}}
  }else if(tr.kind==='plateau'){
    const cols=['#b5532f','#c96a3a','#a04628','#bd5d33'];
    for(let r=0;r<h;r++){const k=r+tr.fullH-h;g.fillStyle=k<3?'#6cbf4a':k<4?'#4f9a3f':cols[Math.floor((k-4)/6)%4];g.fillRect(x,y+r,tr.w,1)}
    g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x+tr.w-4,y+3,4,h-3);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,y+3,2,h-3);
    g.fillStyle='#e0b080';for(let i=0;i<10;i++){const px=x+((i*37)%(tr.w-6))+3,py=y+6+((i*13)%Math.max(1,h-8));if(py<y+h)g.fillRect(px,py,2,1)}
  }else if(tr.kind==='stream'){
    g.globalAlpha=.88;g.fillStyle='#2f7fd0';g.fillRect(x,y,tr.w,h);g.fillStyle='#4f9fe6';g.fillRect(x,y,tr.w,2);
    g.fillStyle='#bfe8ff';for(let i=0;i<26;i++){const px=((i*41+t*150*tr.dir)%tr.w+tr.w)%tr.w;g.fillRect(x+Math.floor(px),y+2+(i*5)%Math.max(1,h-3),5,1)}
    g.fillStyle='#ffffff';const fx=tr.dir>0?x+tr.w-3:x;g.fillRect(fx,y-2,3,h+2);g.globalAlpha=1;
  }
}
function drawBG(g,set,ox){g.drawImage(set.far,0,0);g.drawImage(set.mid,-Math.round(ox*0.5),0);g.drawImage(set.ground,-Math.round(ox),GROUND_Y);
  for(const p of PLATS){const x=Math.round(p.x-ox);g.fillStyle=set.plat[0];g.fillRect(x,p.y,p.w,6);g.fillStyle=set.plat[1];g.fillRect(x,p.y,p.w,2);g.fillStyle=set.plat[2];g.fillRect(x,p.y+6,p.w,1);for(let i=10;i<p.w;i+=18)g.fillRect(x+i,p.y+2,1,4);g.fillRect(x+6,p.y+7,3,3);g.fillRect(x+p.w-9,p.y+7,3,3)}}
function bar(g,x,y,w,h,k,col,back='#151a44'){g.fillStyle='#14121f';g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle=back;g.fillRect(x,y,w,h);g.fillStyle=col;g.fillRect(x,y,Math.round(w*Math.max(0,Math.min(1,k))),h);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,y,Math.round(w*Math.max(0,Math.min(1,k))),1)}
function pxPanel(g,x,y,w,h,hc){g.fillStyle='#14121f';g.fillRect(x+1,y-1,w-2,h+2);g.fillRect(x-1,y+1,w+2,h-2);g.fillRect(x,y,w,h);g.fillStyle='#27306a';g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle='#4a5cb0';g.fillRect(x+1,y+1,w-2,1);g.fillStyle=hc||'#3a50c2';g.fillRect(x+1,y+1,w-2,2);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+1,y+1,w-2,1)}
function hpCol(k){return k>.6?'#4fd35a':k>.3?'#f2d23a':k>.15?'#f28a2e':'#e8342e'}
function enBar(g,x,y,w,h,v){const k=Math.max(0,Math.min(1,v/EN_MAX)),full=k>=1;g.fillStyle='#14121f';g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle='#2a1838';g.fillRect(x,y,w,h);
  g.fillStyle=full?(Math.floor(G.t*6)%2?'#ffffff':'#ff7ac0'):'#ff7ac0';g.fillRect(x,y,Math.round(w*k),h);if(h>=4){g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x,y,Math.round(w*k),1)}}
function hpBar(g,x,y,w,h,k){k=Math.max(0,Math.min(1,k));let col=hpCol(k);if(k<=.15&&k>0&&Math.floor(G.t*6)%2)col='#ff9a8a';
  bar(g,x,y,w,h,k,col);const pc=k>0&&k<.01?'<1%':Math.ceil(k*100)+'%';
  g.font='8px '+FONT;g.textAlign='right';g.textBaseline='middle';g.fillStyle='#000';g.fillText(pc,x+w-2,y+h/2+1);g.fillStyle='#fff';g.fillText(pc,x+w-3,y+h/2)}
function txt(g,s,x,y,col='#fff',size=9,al='left'){g.font=size+'px '+FONT;g.textAlign=al;g.textBaseline='top';g.fillStyle='#000';g.fillText(s,x+1,y+1);g.fillStyle=col;g.fillText(s,x,y)}

function render(){
  ctx.setTransform(RS,0,0,RS,0,0);ctx.imageSmoothingEnabled=false;const g=ctx,t=G.t;let ox=Math.round(G.camX);
  const sh=G.shake>0?Math.round((Math.random()-.5)*G.shake*2):0,sv=G.shake>0?Math.round((Math.random()-.5)*G.shake):0;
  const lift=G.story&&G.story.lift||0;if(lift){g.fillStyle='#000';g.fillRect(0,0,W,H)}g.save();g.translate(sh,sv-Math.round(lift));
  drawBG(g,G.story&&G.story.bg?BG[G.story.bg]:BG.school,ox);if(G.story)drawFogSky(g,ox,t);
  const d=G.domain;
  if(d&&d.k>0){g.save();g.beginPath();g.arc(d.ox-ox,d.oy,Math.max(1,d.k*d.k*640),0,Math.PI*2);g.clip();drawBG(g,BG.dali,ox);g.restore();
    if(d.k<1){g.strokeStyle='#ffd23f';g.lineWidth=2;g.beginPath();g.arc(d.ox-ox,d.oy,d.k*d.k*640,0,Math.PI*2);g.stroke()}}
  const PL=G.pool;let poolR=0;
  if(PL&&PL.k>0){poolR=Math.max(1,PL.k*PL.k*640);g.save();g.beginPath();g.arc(PL.ox-ox,PL.oy,poolR,0,Math.PI*2);g.clip();drawBG(g,BG.pool,ox);g.restore();
    if(PL.k<1){g.strokeStyle='#7fd3f7';g.lineWidth=2;g.beginPath();g.arc(PL.ox-ox,PL.oy,poolR,0,Math.PI*2);g.stroke()}}
  for(const tr of G.terrains)if(tr.kind!=='stream')drawTerrain(g,tr,ox,t);
  for(const e of G.fighters){if(e.inWater||e.alive===false)continue;g.fillStyle='rgba(0,0,0,.28)';const sy=surfaceBelow(cx(e),e.y+e.h-2);const sw=Math.max(6,14-Math.round((sy-e.y-e.h)/8));g.fillRect(Math.round(cx(e)-ox-sw/2),sy-1,sw,2)}
  const order=G.fighters.slice().sort((a,b)=>(a===G.player)-(b===G.player));
  for(const e of order){if(e.alive===false)continue;if(e.koT>0&&e.kind==='teacher'&&Math.floor(t*10)%2)continue;
    const oy=e.y,swimH=e.inWater&&e.kind==='teacher'&&(e.swimD||(Math.abs(e.vx)>15&&!(e.atkT>0||e.cast>0||e.pp||e.channel)));
    if(swimH){drawSwimmer(g,e,ox,t)}
    else{if(e.inWater)e.y+=13+Math.round(Math.sin(t*4+e.x*.1));
      drawFighter(g,e,ox,t);
      if(e.inWater){const sx=Math.round(cx(e)-ox),rr=6+((t*14+e.x)%8);g.globalAlpha=.6*(1-(rr-6)/8);g.strokeStyle='#e8f8ff';g.lineWidth=1;g.beginPath();g.ellipse(sx,GROUND_Y-12,rr+4,2,0,0,Math.PI*2);g.stroke();g.globalAlpha=1}}
    e.y=oy}
  drawXJFx(g,ox,t);
  if(G.story)drawStoryWorld(g,ox,t);
  if(PL&&PL.k>0){g.save();g.beginPath();g.arc(PL.ox-ox,PL.oy,poolR,0,Math.PI*2);g.clip();
    g.fillStyle='rgba(40,140,215,.6)';g.fillRect(0,GROUND_Y-12,W,H-GROUND_Y+12);g.fillStyle='rgba(180,230,255,.9)';
    for(let x=0;x<W;x+=4){const yy=GROUND_Y-12+Math.round(Math.sin((x+ox)*.08+t*4)*1.2);g.fillRect(x,yy,3,1)}
    g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<14;i++){const xx=((i*73+t*30)%W);g.fillRect(Math.round(xx),GROUND_Y-8+(i%3)*2,4,1)}
    for(const w of G.waves){const x=Math.round(w.x-ox),h=Math.round(w.h);for(let r=0;r<h;r++){const ww=Math.round(10+(h-r)*.5);g.fillStyle=r<3?'#ffffff':r<6?'#9fdcff':'#2f8fd6';g.fillRect(w.dir>0?x-ww+Math.round(r*.2):x-Math.round(r*.2),GROUND_Y-h+r,ww,1)}
      g.fillStyle='#ffffff';g.fillRect(w.dir>0?x:x-4,GROUND_Y-h-2,4,3)}
    g.restore()}
  for(const tr of G.terrains)if(tr.kind==='stream')drawTerrain(g,tr,ox,t);
  for(const e of G.fighters){
    if(e.rootT>0&&!(e.rootT<.4&&Math.floor(t*12)%2)){const X=Math.round(e.x-ox)-10,Y=Math.round(e.y)-8;drawRoot(g,X-1,Y+1,e.w+22,e.h+10,'#1d4a6e',3);drawRoot(g,X,Y,e.w+22,e.h+10,'#9fe8ff',2)}
    if(e.foamT>0){const k=Math.min(1,(3-e.foamT)/1.2),n=Math.round(3+k*9);for(let i=0;i<n;i++){const a=i*2.4,rx=Math.round(cx(e)-ox+Math.cos(a)*(e.w/2+1)*((i%3)/2+.3)),ry=Math.round(e.y+e.h*0.5+Math.sin(a*1.3)*e.h*0.42);pcircle(g,rx,ry,2+(i%3),'#ffffff');g.fillStyle='#d6ebf7';g.fillRect(rx-1,ry+2,3,1)}}}
  for(const e of G.fighters)if(e.channel){const f=e.face,x0=f>0?Math.round(e.x+e.w-ox):Math.round(e.x-ox),y0=Math.round(e.y+9),L=150,ct=e.channel.t,pulse=.5+.5*Math.sin(G.t*30);
    const gr=g.createLinearGradient(x0,0,x0+f*L,0);gr.addColorStop(0,'rgba(255,110,165,'+(.6+.2*pulse)+')');gr.addColorStop(.6,'rgba(255,80,140,.3)');gr.addColorStop(1,'rgba(255,90,140,0)');
    g.fillStyle=gr;g.beginPath();g.moveTo(x0,y0-3);g.lineTo(x0+f*L,y0-28);g.lineTo(x0+f*L,y0+30);g.lineTo(x0,y0+5);g.closePath();g.fill();
    for(let k=0;k<7;k++){const r=((G.t*210+k*23)%L)+4,al=1-r/L;g.globalAlpha=al*.95;g.strokeStyle=k%3===0?'#ffffff':k%3===1?'#ff7aa8':'#ffd23f';g.lineWidth=r<40?3:2;g.beginPath();
      const sp=.22+.28*(r/L);g.arc(x0,y0+1,r,f>0?-sp:Math.PI-sp,f>0?sp:Math.PI+sp);g.stroke()}
    g.globalAlpha=.9;for(let k=0;k<10;k++){const rr=((G.t*420+k*37)%L),yy=y0+1+Math.sin(k*7.3)*(4+rr*.17);g.fillStyle=k%2?'#ffffff':'#ffc0d8';g.fillRect(Math.round(x0+f*rr)-(f>0?0:8),Math.round(yy),8,1)}
    const mr=3+((G.t*40)%8);g.globalAlpha=.8;g.strokeStyle='#ffffff';g.lineWidth=1;g.beginPath();g.arc(x0,y0+1,mr,0,Math.PI*2);g.stroke();
    if(Math.floor(G.t*8)%2){txt(g,'！！',x0+f*10,y0-16,'#ff5a8a',10,'center')}
    g.globalAlpha=1;g.fillStyle='rgba(255,90,140,.9)';g.fillRect(x0+(f>0?0:-Math.round(L*Math.min(1,ct/3))),Math.round(e.y)-6,Math.round(L*Math.min(1,ct/3)),2);
    for(const t of enemiesOf(e))if(t.pinT>0){const tx=Math.round(cx(t)-ox),ty=Math.round(t.y+t.h/2),rr=6+((G.t*60)%14);g.globalAlpha=1-(rr-6)/14;g.strokeStyle='#ff7aa8';g.lineWidth=2;g.beginPath();g.arc(tx,ty,rr,0,Math.PI*2);g.stroke();g.globalAlpha=1}}
  for(const e of G.fighters)if(e.pp&&e.pp.ball&&e.pp.ball.x!=null){const b=e.pp.ball,n=e.pp.hits,hot=n>=4,fire=n>=7;
    const c1=fire?'#ff3a2a':hot?'#ff8a2a':'#ffe9a0',c2=fire?'#ffd23f':'#ffffff';
    for(let i=1;i<b.tr.length;i++){const k=i/b.tr.length;g.globalAlpha=k*.55;pline(g,b.tr[i-1][0]-ox,b.tr[i-1][1],b.tr[i][0]-ox,b.tr[i][1],Math.max(1,Math.round(k*(hot?5:3))),c1);g.globalAlpha=k;pline(g,b.tr[i-1][0]-ox,b.tr[i-1][1],b.tr[i][0]-ox,b.tr[i][1],1,c2)}
    g.globalAlpha=.35;pcircle(g,Math.round(b.x-ox),Math.round(b.y),hot?5:4,c1);g.globalAlpha=1;
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(Math.round(b.x-ox)-1,GROUND_Y-1,3,1);pcircle(g,Math.round(b.x-ox),Math.round(b.y),2,'#ffffff');g.fillStyle=hot?'#ff8a2a':'#ffd8a0';g.fillRect(Math.round(b.x-ox),Math.round(b.y)+1,2,1);
    if(e===G.player){g.globalAlpha=.25;g.strokeStyle='#ffe0b0';g.setLineDash([3,3]);g.beginPath();g.ellipse(Math.round(cx(e)-ox),GROUND_Y-1,PP_RANGE,6,0,0,Math.PI*2);g.stroke();g.setLineDash([]);g.globalAlpha=1}
    if(e.ppSwing>0){const px=Math.round(cx(e)-ox)+e.face*14,py=Math.round(e.y+11);g.globalAlpha=e.ppSwing/.12;g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.arc(px-e.face*4,py,9,e.face>0?-1.2:Math.PI-1.2+2.4-2.4,e.face>0?1.2:Math.PI+1.2);g.stroke();g.globalAlpha=1}
    if(e.pp.hits>1)txt(g,'×'+e.pp.hits,Math.round(cx(e)-ox),Math.round(e.y)-18,'#ffe0b0',8,'center')}
  for(const pl of G.pillars){if(!pl.h)continue;const x=Math.round(pl.x-ox),h=Math.round(pl.h),y=Math.round(pl.base-h);
    g.fillStyle='#d8d2c0';g.fillRect(x-7,y+3,14,h-3);g.fillStyle='#b9b2a0';g.fillRect(x+3,y+3,4,h-3);g.fillStyle='#efeadb';g.fillRect(x-6,y+3,2,h-3);
    for(let i=-4;i<=4;i+=4){g.fillStyle='#a8a090';g.fillRect(x+i,y+5,1,Math.max(0,h-8))}
    g.fillStyle='#efeadb';g.fillRect(x-9,y,18,3);g.fillStyle='#a8a090';g.fillRect(x-9,y+3,18,1);
    if(h>20)txt(g,pl.lb[0],x,y+8,'#5a4a30',9,'center')}
  for(const h of G.hands){const tg=h.target,k=h.t;const X=Math.round(cx(tg)-ox),dy=k<.3?-60+k*40:k<.45?-48+(k-.3)/.15*36:-12-(k-.45)*80;const Y=Math.round(tg.y+dy),closed=k>=.4;
    g.globalAlpha=Math.min(.7,k*3)*(k>.75?(.9-k)/.15:1);const c='#fff3c8',d='#e8c878';
    g.fillStyle=c;g.fillRect(X-8,Y,16,12);g.fillStyle=d;g.fillRect(X-8,Y+11,16,1);
    if(closed){g.fillStyle=c;g.fillRect(X-8,Y+12,16,5);g.fillStyle=d;for(let i=0;i<4;i++)g.fillRect(X-7+i*4,Y+13,1,4)}
    else{for(let i=0;i<4;i++){g.fillStyle=c;g.fillRect(X-8+i*4,Y+12,3,8);g.fillStyle=d;g.fillRect(X-8+i*4,Y+19,3,1)}g.fillStyle=c;g.fillRect(X+8,Y+2,5,4)}
    g.fillStyle=c;g.fillRect(X-5,Y-10,10,10);g.globalAlpha=1}
  for(const e of G.fighters){const X=Math.round(cx(e)-ox);
    if(e.jailT>0){const y0=Math.round(e.y)-4,h=e.h+6;g.fillStyle='#55585e';g.fillRect(X-12,y0,24,2);g.fillRect(X-12,y0+h-2,24,2);for(let i=-11;i<=11;i+=4){g.fillStyle='#8a8e96';g.fillRect(X+i,y0,2,h)}txt(g,'監禁 '+e.jailT.toFixed(1),X,y0-10,'#cfd3da',8,'center')}
    if(e.pinT>0&&e.jailT<=0){g.fillStyle='#c9c9c9';g.fillRect(X-1,Math.round(e.y)-8,2,8);g.fillStyle='#e23b3b';g.fillRect(X-3,Math.round(e.y)-11,6,3)}
    if(e.silenceT>0){const Y=Math.round(e.y)-(e.jailT>0?24:18);g.fillStyle='#3a2a6a';g.fillRect(X-14,Y,28,10);txt(g,'沒收 '+Math.ceil(e.silenceT),X,Y+1,'#ffd23f',7,'center')}}
  if(G.exec){const X=G.exec,tx=Math.round(cx(X.target)-ox),ty=Math.round(X.target.y)-24;txt(g,'死刑 '+X.t.toFixed(1),tx,ty,Math.floor(G.t*6)%2?'#ff2020':'#ffffff',9,'center');
    g.globalAlpha=.35+Math.sin(G.t*10)*.15;g.strokeStyle='#ff2020';g.lineWidth=2;g.strokeRect(Math.round(X.caster.x-ox)-3,Math.round(X.caster.y)-3,X.caster.w+6,X.caster.h+6);g.globalAlpha=1}
  for(const f of G.fx)if(f.type==='streak'){const k0=f.life/f.max;for(let i=1;i<f.pts.length;i++){const k=i/f.pts.length;g.globalAlpha=k*k0*.6;pline(g,f.pts[i-1][0]-ox,f.pts[i-1][1],f.pts[i][0]-ox,f.pts[i][1],Math.max(1,Math.round(k*4)),'#5fd0ff');g.globalAlpha=k*k0;pline(g,f.pts[i-1][0]-ox,f.pts[i-1][1],f.pts[i][0]-ox,f.pts[i][1],1,'#ffffff')}g.globalAlpha=1}
  for(const sw of G.swords){const x=Math.round(sw.x-ox),y=Math.round(sw.y);const a=sw.slashT>0?(-1.4+ (1-sw.slashT/.2)*2.8)*sw.dir:Math.sin(G.t*6)*.4-1.57+ (sw.owner.face>0?0:0);
    const ux=Math.cos(a),uy=Math.sin(a),bx=x,by2=y+12;
    if(sw.slashT>0){g.globalAlpha=.45;for(let k=0;k<8;k++){const aa=(-1.4+k*.35)*sw.dir;g.fillStyle='#cfd9ff';g.fillRect(Math.round(bx+Math.cos(aa)*16),Math.round(by2+Math.sin(aa)*16),2,2)}g.globalAlpha=1}
    pline(g,bx,by2,bx+ux*16,by2+uy*16,2,'#dfe6ee');pline(g,bx+ux*2,by2+uy*2,bx+ux*15,by2+uy*15,1,'#ffffff');
    pline(g,bx-uy*3,by2+ux*3,bx+uy*3,by2-ux*3,1,'#d9b44a');pline(g,bx,by2,bx-ux*4,by2-uy*4,2,'#5a3a22')}
  for(const e of G.fighters){if(e.essay){const X=Math.round(cx(e)-ox),Y=Math.round(e.y)-30,es=e.essay;g.fillStyle='#000';g.fillRect(X-16,Y-1,9,11);g.fillStyle='#fffdf2';g.fillRect(X-15,Y,7,9);g.fillStyle='#9aa';for(let i=0;i<3;i++)g.fillRect(X-14,Y+2+i*2,5,1);
      const hot=es.t>8&&Math.floor(G.t*8)%2;txt(g,es.t.toFixed(1)+'s',X-5,Y-1,'#ffd23f',8);txt(g,'+'+essayDmg(es.t),X-5,Y+7,hot?'#ffffff':'#ff5a5a',8)}
    if(e.soup){const X=Math.round(cx(e)-ox),Y=Math.round(e.y)-(e.essay?56:e.weakT>0?44:30);
      g.fillStyle='#3a1a10';g.fillRect(X-9,Y+2,18,1);g.fillRect(X-8,Y+3,16,4);g.fillRect(X-5,Y+7,10,2);g.fillStyle='#ffffff';g.fillRect(X-8,Y+3,16,3);g.fillRect(X-7,Y+6,14,1);g.fillRect(X-4,Y+7,8,1);
      g.fillStyle='#d23a2a';g.fillRect(X-8,Y+5,16,1);g.fillStyle='#f2b13a';g.fillRect(X-8,Y+2,16,1);g.fillStyle='#e07a2a';g.fillRect(X-3,Y+2,2,1);
      g.globalAlpha=.85;g.fillStyle='#ffffff';const st=Math.floor(G.t*6)%2;for(const[a,h]of[[-4,4],[0,6],[4,4]]){g.fillRect(X+a+st,Y-h,1,h-1);g.fillRect(X+a+1-st,Y-h-2,1,2)}g.globalAlpha=1;
      txt(g,Math.ceil(e.soup.t)+'s',X+11,Y+1,'#ffd27a',8)}
    if(e.weakT>0){const X=Math.round(cx(e)-ox),Y=Math.round(e.y)-(e.essay?44:30);g.fillStyle='#7e1f26';g.fillRect(X-12,Y-1,24,10);g.fillStyle='#d92d2d';g.fillRect(X-11,Y,22,8);txt(g,'死當39%',X,Y,'#fff',7,'center')}}
  for(const f of G.foams){const fade=f.t<.3?f.t/.3:1;
    for(const c of f.clouds){const k=Math.min(1,Math.max(0,(f.el-c.pop)/.12))*fade;if(k<=0)continue;
      const r=Math.max(1,Math.round(c.r*k+c.kick)),px=Math.round(c.x-ox),py=Math.round(c.y+Math.sin(G.t*5+c.ph)*1.2);
      pcircle(g,px-r+1,py+1,r,'#5f8fb2');pcircle(g,px+r-1,py+1,r,'#5f8fb2');pcircle(g,px,py,r+1,'#5f8fb2');      pcircle(g,px-r+1,py+1,Math.max(1,r-1),'#e2f0fa');pcircle(g,px+r-1,py+1,Math.max(1,r-1),'#e2f0fa');pcircle(g,px,py,r,'#ffffff');
      g.fillStyle='#b9d6ea';g.fillRect(px-r,py+r,r*2+1,1);g.fillStyle='#ffffff';if(c.kick>.5)g.fillRect(px-1,py-r-2,2,1)}}
  for(const f of G.fx)if(f.type==='graph'){const a=Math.min(1,f.life/f.max*2);g.globalAlpha=a*.5;g.fillStyle='#ffffff';
    const xs=f.pts.map(q=>q[0]),x0=Math.min(...xs)-8,x1=Math.max(...xs)+8;g.fillRect(Math.round(x0-ox),Math.round(f.oy),Math.round(x1-x0),1);g.fillRect(Math.round(f.ox-ox),Math.round(f.oy)-40,1,60);
    g.globalAlpha=a;for(let i=0;i<f.pts.length-1;i++)pline(g,f.pts[i][0]-ox,f.pts[i][1],f.pts[i+1][0]-ox,f.pts[i+1][1],2,'#7ad7ff');
    const mid=f.pts[Math.floor(f.pts.length/2)];let my=Math.min(...f.pts.map(q=>q[1]))-14;txt(g,f.label,Math.round(mid[0]-ox),Math.max(44,Math.round(my)),'#9fe8ff',10,'center');g.globalAlpha=1}
  for(const M of G.mkts||[]){const X=Math.round(M.x-ox),Y=Math.round(M.y),k=Math.min(1,M.t/.35),a=M.t>.6?Math.max(0,(.9-M.t)/.3):1;g.globalAlpha=a;
    pline(g,X-50,Y-60,X-50+100*k,Y-60+60*k,2,'#ff8a8a');pline(g,X-50,Y,X-50+100*k,Y-60*k,2,'#9fd8ff');txt(g,'S',X+52,Y-66,'#9fd8ff',8);txt(g,'D',X+52,Y-4,'#ff8a8a',8);
    if(k>=1){g.fillStyle='#ffd23f';g.fillRect(X-3,Y-33,6,6);g.globalAlpha=a*.25;g.beginPath();g.arc(X,Y-30,120*(M.t<.5?(M.t-.35)/.15:1),0,Math.PI*2);g.fillStyle='#ffd23f';g.fill();g.globalAlpha=a;txt(g,'均衡',X,Y-46,'#ffd23f',8,'center')}g.globalAlpha=1}
  if(G.crash){const C=G.crash,k=Math.min(1,C.t/.55),a=C.t>1?Math.max(0,(1.3-C.t)/.3):1;g.globalAlpha=a*.25;g.fillStyle='#ff2020';g.fillRect(0,0,W,H);g.globalAlpha=a;
    const pts=[[0,40],[60,60],[110,50],[170,110],[220,95],[290,170],[340,160],[420,240],[W,270]],n=Math.max(1,Math.floor(k*(pts.length-1)));
    for(let i=1;i<=n;i++){const A=pts[i-1],B=pts[i];pline(g,A[0],A[1],B[0],B[1],5,'#14121f');pline(g,A[0],A[1],B[0],B[1],3,'#ff3a3a')}
    if(k>=1){const B=pts[pts.length-1];txt(g,'▼ -99.9%',W-90,H-40,'#ff4a4a',14)}g.globalAlpha=1}
  for(const B of G.booths||[]){const X=Math.round(B.x-ox),Y=Math.round(B.y),a=Math.min(1,B.t*2);
    g.globalAlpha=a*(.18+.06*Math.sin(G.t*6));g.fillStyle='#9fd8ff';g.beginPath();g.ellipse(X,Y-2,62,10,0,0,Math.PI*2);g.fill();g.globalAlpha=a*.7;g.strokeStyle='#9fd8ff';g.lineWidth=1;g.stroke();g.globalAlpha=a;
    g.fillStyle='#14121f';g.fillRect(X-8,Y-13,16,13);g.fillStyle='#ffffff';g.fillRect(X-7,Y-12,14,11);g.fillStyle='#3a6ad8';g.fillRect(X-7,Y-8,14,3);g.fillStyle='#14121f';g.fillRect(X-4,Y-12,8,1);
    g.fillStyle='#f6f0d8';g.fillRect(X-2,Y-16-Math.round((G.t*20)%4),4,5);txt(g,'投票所',X,Y-28,'#9fd8ff',7,'center');g.globalAlpha=1}
  for(const f of G.fx){if(f.type==='mnghost'){g.globalAlpha=f.life/f.max*.45;g.fillStyle='#ff9ac8';const gx=Math.round(f.x-ox),gy=Math.round(f.y);g.fillRect(gx-1,gy-6,16,7);g.fillRect(gx,gy,14,12);g.fillRect(gx-2,gy+12,18,20);g.globalAlpha=1}
    else if(f.type==='mnslash'){g.globalAlpha=f.life/f.max;g.fillStyle='#ffffff';const sx=Math.round(f.x-ox),sy=Math.round(f.y);for(let i=0;i<8;i++)g.fillRect(sx-4*f.dir+i*f.dir,sy-4+i,1,2);g.globalAlpha=1}}
  for(const f of G.fx)if(f.type==='ring'){const k=1-f.life/f.maxL;g.globalAlpha=Math.max(0,f.life/f.maxL);g.strokeStyle=f.col;g.lineWidth=2;g.beginPath();g.arc(Math.round(f.x-ox),Math.round(f.y),f.max*k,0,Math.PI*2);g.stroke();g.globalAlpha=1}
  for(const p of G.projs){const x=Math.round(p.x-ox),y=Math.round(p.y);if(MN_T.has(p.type)){drawMNProj(g,p,x,y,t);continue}if(XJ_T.has(p.type)){drawXJProj(g,p,x,y,t);continue}
    if(p.type==='cash'){for(let k=0;k<3;k++){const yy=y+k*2-2,xx=x+(k-1)*2;g.fillStyle='#14121f';g.fillRect(xx-1,yy-1,p.w+2,p.h+2);g.fillStyle='#bfe8a0';g.fillRect(xx,yy,p.w,p.h);g.fillStyle='#5aa040';g.fillRect(xx+1,yy+1,p.w-2,1);g.fillRect(xx+1,yy+p.h-2,p.w-2,1);g.fillStyle='#5aa040';g.fillRect(xx+p.w/2-2,yy+2,4,p.h-4)}continue}
    if(p.type==='ballot'){g.fillStyle='#14121f';g.fillRect(x-1,y-1,p.w+2,p.h+2);g.fillStyle='#ffffff';g.fillRect(x,y,p.w,p.h);g.fillStyle='#3a6ad8';g.fillRect(x,y+4,p.w,2);g.fillStyle='#14121f';g.fillRect(x+3,y,4,1);continue}
    if(p.type==='text'){g.fillStyle='#3a1a10';g.fillRect(x,y+1,p.w,p.h-2);g.fillRect(x+1,y,p.w-2,p.h);g.fillStyle='#fff6d8';g.fillRect(x+1,y+1,p.w-2,p.h-2);g.fillStyle='#ffd23f';g.fillRect(x+1,y+p.h-3,p.w-2,2);
      const tx=p.vx>0?x:x+p.w-4;g.fillStyle='#3a1a10';g.fillRect(tx,y+p.h,4,2);g.fillStyle='#fff6d8';g.fillRect(tx+1,y+p.h-1,2,2);
      g.font='11px '+FONT;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#c2361b';g.fillText(p.text,x+4,y+p.h/2+0.5)}
    else if(p.type==='shuttle'&&p.tr&&p.tr.length>1&&(()=>{for(let i=1;i<p.tr.length;i++){const k=i/p.tr.length;g.globalAlpha=k*.5;pline(g,p.tr[i-1][0]-ox,p.tr[i-1][1],p.tr[i][0]-ox,p.tr[i][1],Math.max(1,Math.round(k*5)),'#5fd0ff');g.globalAlpha=k;pline(g,p.tr[i-1][0]-ox,p.tr[i-1][1],p.tr[i][0]-ox,p.tr[i][1],Math.max(1,Math.round(k*2)),'#ffffff')}g.globalAlpha=1;return false})()){}
    else if(p.type==='shuttle'){const a=Math.atan2(p.vy,p.vx),ux=Math.cos(a),uy=Math.sin(a),cxp=x+3,cyp=y+3;g.fillStyle='#e8c08a';g.fillRect(Math.round(cxp+ux*2)-1,Math.round(cyp+uy*2)-1,3,3);
      pline(g,cxp,cyp,cxp-ux*7-uy*3,cyp-uy*7+ux*3,1,'#ffffff');pline(g,cxp,cyp,cxp-ux*7+uy*3,cyp-uy*7-ux*3,1,'#ffffff');pline(g,cxp,cyp,cxp-ux*8,cyp-uy*8,1,'#e8e8e8')}
    else if(p.type==='bball'){pcircle(g,x+4,y+4,4,'#e8761e');g.fillStyle='#2a1a10';const c=Math.cos(p.rot),s2=Math.sin(p.rot);pline(g,x+4-c*4,y+4-s2*4,x+4+c*4,y+4+s2*4,1,'#2a1a10');pline(g,x+4+s2*4,y+4-c*4,x+4-s2*4,y+4+c*4,1,'#2a1a10');g.fillStyle='#ffb070';g.fillRect(x+2,y+1,2,1)}
    else if(p.type==='ppmiss'){pcircle(g,x,Math.round(p.y),2,'#ffffff');g.globalAlpha=.4;pcircle(g,x,Math.round(p.y),4,'#ffe9a0');g.globalAlpha=1}
    else if(p.type==='ppdrop'){g.globalAlpha=Math.min(1,p.life*2);pcircle(g,x,Math.round(p.y),2,'#ffffff');g.globalAlpha=1}
    else if(p.type==='nag'){const a=Math.min(1,p.life/.25),age=.75-p.life,sz=age<.08?8+age/.08*4:12-Math.min(2,age*4);const cols=['#ffb0d0','#ffd23f','#ffffff','#9fe8ff'];
      g.globalAlpha=a;g.font=Math.round(sz)+'px '+FONT;g.textAlign='center';g.textBaseline='top';const yy=y+Math.round(Math.sin(age*30+p.hue*9)*1.5);
      g.fillStyle='#4a0a24';for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1],[1,1]])g.fillText(p.text,x+dx,yy+dy);g.fillStyle=cols[Math.floor(p.hue*4)];g.fillText(p.text,x,yy);g.globalAlpha=1}
    else if(p.type==='wave'){const d=Math.sign(p.vx);g.globalAlpha=.7;for(let k=0;k<3;k++){const ax=x+(d>0?p.w-2-k*5:2+k*5);for(let yy=0;yy<p.h;yy+=2){const off=Math.round(Math.sqrt(Math.max(0,1-((yy-p.h/2)/(p.h/2))**2))*4)*d;g.fillStyle=k===0?'#fff6c8':'#ffd23f';g.fillRect(ax+off,y+yy,1,1)}}g.globalAlpha=1;
      txt(g,'退',x+p.w/2,y+7,'#ffd23f',15,'center')}
    else if(p.type==='stamp'){g.fillStyle='#7e1f26';g.fillRect(x-1,y-1,p.w+2,p.h+2);g.fillStyle='#d92d2d';g.fillRect(x,y,p.w,p.h);g.fillStyle='#ffe2e2';g.fillRect(x+1,y+1,p.w-2,1);g.font='7px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('死',x+p.w/2,y+4.5);g.fillText('當',x+p.w/2,y+11.5)}
    else if(p.type==='compass'){if(p.arc){g.globalAlpha=.75;for(const[a,b]of p.arc){g.fillStyle='#ffe08a';g.fillRect(Math.round(a-ox),Math.round(b),2,2)}g.globalAlpha=1}
      const sp=G.t*20;g.fillStyle='#c9c9c9';pline(g,x+4,y+4,Math.round(x+4+Math.cos(sp)*6),Math.round(y+4+Math.sin(sp)*6),1,'#d0d0d0');pline(g,x+4,y+4,Math.round(x+4-Math.cos(sp+.6)*6),Math.round(y+4-Math.sin(sp+.6)*6),1,'#e23b3b');pcircle(g,x+4,y+4,2,'#555');
      if(p.arc&&p.arc.length>3)txt(g,'r = 3',Math.round(p.cxp-ox),Math.round(p.cyp-4),'#ffe08a',8,'center')}
    else if(p.type==='root'){drawRoot(g,x-2,y+2,p.w+4,p.h,'#1d4a6e',4);drawRoot(g,x,y,p.w,p.h,'#9fe8ff',3)}
    else if(p.type==='foam'){const z=p.sz||1;pcircle(g,x+1,y+1,z+1,'#6f9cbc');pcircle(g,x+1,y+1,z,'#ffffff');g.fillStyle='#cfe6f5';g.fillRect(x+1-z,y+1+z,z*2+1,1)}
    else{g.fillStyle='#9a9a9a';g.fillRect(x+2,y+4,1,4);pcircle(g,x+2,y+2,3,'#e23b3b');g.fillStyle='#fff';g.fillRect(x+1,y+1,1,1)}}
  for(const p of G.parts){if(p.ring){const k=1-p.life/p.max;g.strokeStyle='rgba(255,230,140,'+(1-k)+')';g.lineWidth=2;g.beginPath();g.arc(p.x-ox,p.y,6+k*34,0,Math.PI*2);g.stroke();continue}
    g.globalAlpha=Math.min(1,p.life/p.max*1.5);g.fillStyle=p.col;g.fillRect(Math.round(p.x-ox),Math.round(p.y),p.size,p.size)}
  g.globalAlpha=1;
  for(const f of G.floats){g.globalAlpha=Math.min(1,f.life/f.max*2);txt(g,f.text,Math.round(f.x-ox),Math.round(f.y),f.col,f.size,'center')}
  g.globalAlpha=1;g.restore();
  // HUD
  {const n=performance.now();HUD2.dt=Math.min(.05,(n-(HUD2.last||n))/1000);HUD2.last=n}
  if(G.story){drawStoryHUD(g);return}
  if(G.online){drawOnlineHUD2(g);return}
  drawSoloHUD2(g);return;
  const p=G.player,dm=G.dummy;
  pxPanel(g,6,4,150,36,'#f7c23a');txt(g,p.name+'　'+p.char.sub,10,9,'#ffd23f',9);hpBar(g,10,19,140,10,p.hp/p.maxHp);enBar(g,10,32,140,4,p.en||0);
  pxPanel(g,W-156,4,150,43,'#f6a5b8');txt(g,dummyAtk?'人機（會攻擊）':'人機（訓練）',W-152,9,'#ffb0b0',9);hpBar(g,W-152,19,140,10,dm.hp/dm.maxHp);
  txt(g,'總傷害 '+G.total+'　最高連擊 '+G.maxCombo,W-152,32,'#cfd2f5',8);
  if(G.combo>1)txt(g,G.combo+' HIT!',12,44,'#ffd23f',14);
  if(G.pool){const P=G.pool;pxPanel(g,W/2-62,d?44:24,124,17,'#47cdf0');txt(g,'游泳池 '+Math.max(0,P.t).toFixed(1)+'s',W/2,d?45:25,'#7fd3f7',9,'center');bar(g,W/2-56,d?56:36,112,2,P.t/12,'#7fd3f7')}
  if(d){pxPanel(g,W/2-62,24,124,17,'#f7c23a');txt(g,'地理實察 '+Math.max(0,d.t).toFixed(1)+'s',W/2,25,'#ffcf73',9,'center');bar(g,W/2-56,36,112,2,d.t/10,'#ffcf73')}
  if(G.banner){const k=G.banner.t;g.globalAlpha=Math.min(1,k*2);g.fillStyle='#14121f';g.fillRect(0,H/2-36,W,34);g.fillStyle='#3a50c2';g.fillRect(0,H/2-34,W,30);g.fillStyle='#7593f5';g.fillRect(0,H/2-34,W,12);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,H/2-34,W,2);txt(g,G.banner.text,W/2,H/2-30,'#ffd23f',20,'center');g.globalAlpha=1}
  if(G.court)drawCourt(g,G.court);if(G.cut)drawCut(g,G.cut);
}

// ===================== 新版對戰 UI（預覽） =====================
const HUD2={last:0,dt:0,combo:{n:0,t:0,pop:0},ko:[]};
function pxBox(g,x,y,w,h,fill,edge){g.fillStyle='#14121f';g.fillRect(x+1,y-1,w-2,h+2);g.fillRect(x-1,y+1,w+2,h-2);g.fillRect(x,y,w,h);g.fillStyle=edge||'#4a5cb0';g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle=fill||'#27306a';g.fillRect(x+2,y+2,w-4,h-4)}
function portrait(g,e,x,y,sz,col,face){pxBox(g,x,y,sz,sz,'#1c2252',col);g.save();g.beginPath();g.rect(x+2,y+2,sz-4,sz-4);g.clip();
  g.fillStyle='rgba(255,255,255,.08)';g.fillRect(x+2,y+2,sz-4,(sz-4)/2);
  if(e&&(e.char||e.kind==='dummy'))drawActor(g,e,x+sz/2,y+Math.round(((e.scale?34:e.h)||34)*1.25)+(e.kind==='dummy'?-4:1),face||1,1.25,{hurt:e.hurt>0?e.hurt:0});g.restore();
  if(e&&(e.alive===false||e.out)){g.fillStyle='rgba(20,18,31,.7)';g.fillRect(x+2,y+2,sz-4,sz-4);txt(g,'KO',x+sz/2,y+sz/2-5,'#ff6a6a',9,'center')}}
function hpBar2(g,e,x,y,w,h){const k=Math.max(0,Math.min(1,e.hp/e.maxHp));if(e._tk==null||k>e._tk)e._tk=k;if(G.t-(e._hitT||-9)>.45)e._tk=Math.max(k,e._tk-HUD2.dt*.55);if(k<(e._lk??k))e._hitT=G.t;e._lk=k;
  g.fillStyle='#14121f';g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle='#151a44';g.fillRect(x,y,w,h);
  g.fillStyle='#ffffff';g.fillRect(x,y,Math.round(w*e._tk),h);
  let col=hpCol(k);if(k<=.2&&k>0&&Math.floor(G.t*6)%2)col='#ff9a8a';g.fillStyle=col;g.fillRect(x,y,Math.round(w*k),h);
  g.fillStyle='rgba(255,255,255,.4)';g.fillRect(x,y,Math.round(w*k),1);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,y+h-1,Math.round(w*k),1);
  for(let i=1;i<10;i++){g.fillStyle='rgba(20,18,31,.35)';g.fillRect(x+Math.round(w*i/10),y,1,h)}
  const hp=Math.max(0,Math.ceil(e.hp));g.font='8px '+FONT;g.textBaseline='middle';g.textAlign='right';g.fillStyle='#000';g.fillText(hp,x+w-1,y+h/2+1);g.fillStyle='#fff';g.fillText(hp,x+w-2,y+h/2)}
function enBar2(g,e,x,y,w,h){const v=Math.max(0,Math.min(EN_MAX,e.en||0)),k=v/EN_MAX,full=k>=1,seg=4,sw=(w-(seg-1))/seg;
  for(let i=0;i<seg;i++){const sx=Math.round(x+i*(sw+1)),f=Math.max(0,Math.min(1,k*seg-i));g.fillStyle='#14121f';g.fillRect(sx-1,y-1,Math.round(sw)+2,h+2);g.fillStyle='#2a1838';g.fillRect(sx,y,Math.round(sw),h);
    g.fillStyle=full?(Math.floor(G.t*8)%2?'#ffffff':'#ff7ac0'):f>=1?'#ff7ac0':'#c4508f';g.fillRect(sx,y,Math.round(sw*f),h);if(f>0){g.fillStyle='rgba(255,255,255,.45)';g.fillRect(sx,y,Math.round(sw*f),1)}}
  if(full){g.globalAlpha=.55+.45*Math.sin(G.t*10);g.fillStyle='#ff7ac0';g.fillRect(x-2,y-2,w+4,1);g.fillRect(x-2,y+h+1,w+4,1);g.globalAlpha=1}}
function stocks2(g,n,x,y,col,right){for(let i=0;i<STOCKS;i++){const X=right?x-i*8:x+i*8,on=i<n;g.fillStyle='#14121f';g.fillRect(X,y+1,7,4);g.fillRect(X+1,y,2,6);g.fillRect(X+4,y,2,6);g.fillRect(X+3,y+5,1,2);
  g.fillStyle=on?col:'#3a3550';g.fillRect(X+1,y+1,2,3);g.fillRect(X+4,y+1,2,3);g.fillRect(X+2,y+3,3,2);g.fillRect(X+3,y+5,1,1);if(on){g.fillStyle='rgba(255,255,255,.6)';g.fillRect(X+1,y+1,1,1)}}}
function card(g,e,x,y,w,o){const col=o.col,R=o.right,ps=22;pxBox(g,x,y,w,32,'#27306a',col);
  g.fillStyle=col;g.fillRect(x+2,y+2,w-4,1);
  const px=R?x+w-ps-3:x+3;portrait(g,e,px,y+5,ps,col,R?-1:1);
  const bx=R?x+4:x+ps+7,bw=w-ps-12;
  txt(g,o.name,R?bx+bw:bx,y+4,o.me?'#ffd23f':'#ffffff',8,R?'right':'left');
  const ultOk=e&&(e.en||0)>=EN_MAX&&!e.out;if(ultOk){o=Object.assign({},o,{tag:'大招 OK'});o.tagCol=Math.floor(G.t*6)%2?'#ffffff':'#ff7ac0'}
  let tw=0;if(o.tag){g.font='7px '+FONT;tw=g.measureText(o.tag).width+4;const tx=R?bx:bx+bw-tw;g.fillStyle=o.tagCol||col;g.fillRect(tx,y+4,tw,9);g.fillStyle='#14121f';g.textAlign='left';g.textBaseline='top';g.fillText(o.tag,tx+2,y+5)}
  if(o.stocks!=null){const sw=STOCKS*8;stocks2(g,o.stocks,R?bx+tw+4:bx+bw-tw-4-sw,y+5,col,false)}
  if(e&&!(e.out)){hpBar2(g,e,bx,y+15,bw,7);enBar2(g,e,bx,y+25,bw,3)}else txt(g,'出局',bx,y+15,'#ff8a8a',8)}
function timerBadge(g,t,cx0){const tm=Math.max(0,Math.ceil(t)),s=Math.floor(tm/60)+':'+String(tm%60).padStart(2,'0'),warn=tm<=20;
  pxBox(g,cx0-24,3,48,18,warn&&Math.floor(G.t*4)%2?'#5a1a2a':'#1c2252',warn?'#ff6a6a':'#ffd23f');txt(g,s,cx0+3,6,warn?'#ff8a8a':'#ffffff',11,'center')}
function comboFx(g){const C=HUD2.combo;if(G.combo>1&&G.combo!==C.n){C.n=G.combo;C.pop=1;C.t=1.3}if(G.combo<=1&&C.t<=0)C.n=0;C.t-=HUD2.dt;C.pop=Math.max(0,C.pop-HUD2.dt*5);
  if(C.n>1&&C.t>0){const a=Math.min(1,C.t*3),sc=1+C.pop*.5,big=C.n>=10;g.save();g.globalAlpha=a;g.translate(16,92);g.scale(sc,sc);g.rotate(-.06);
    txt(g,String(C.n),0,-14,big?'#ff7ac0':'#ffd23f',22);g.font='22px '+FONT;const w=g.measureText(String(C.n)).width;txt(g,'HIT',w+4,-6,'#ffffff',10);txt(g,big?'超神連擊！':'連擊',2,10,big?'#ff9ad0':'#ffcf73',8);g.restore()}}
function lowHpFx(g,p){if(!p||p.alive===false||p.out)return;const k=p.hp/p.maxHp;if(k>.25||k<=0)return;const a=(.25-k)/.25*.35+.1*(.5+.5*Math.sin(G.t*6));
  const gr=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);gr.addColorStop(0,'rgba(255,0,40,0)');gr.addColorStop(1,'rgba(255,0,40,'+a.toFixed(3)+')');g.fillStyle=gr;g.fillRect(0,0,W,H)}
function meMarker(g,e,col){if(!e||e.alive===false)return;const X=Math.round(cx(e)-Math.round(G.camX)),Y=Math.round(e.y)-25+Math.round(Math.sin(G.t*5)*1.5);
  g.fillStyle='#14121f';g.fillRect(X-4,Y-1,9,2);g.fillRect(X-3,Y+1,7,1);g.fillRect(X-2,Y+2,5,1);g.fillRect(X-1,Y+3,3,1);g.fillStyle=col;g.fillRect(X-3,Y,7,1);g.fillRect(X-2,Y+1,5,1);g.fillRect(X-1,Y+2,3,1)}
function ultBadge(g,label,t,max,col,y){pxBox(g,W/2-60,y,120,16,'#1c2252',col);txt(g,label+' '+Math.max(0,t).toFixed(1)+'s',W/2,y+3,col,8,'center');g.fillStyle='#14121f';g.fillRect(W/2-55,y+12,110,2);g.fillStyle=col;g.fillRect(W/2-55,y+12,Math.round(110*Math.max(0,t/max)),2)}
function banner2(g){if(!G.banner)return;const k=G.banner.t,a=Math.min(1,k*2),slide=Math.max(0,1-(2.2-k)*6);g.globalAlpha=a;const y=H/2-30;
  g.fillStyle='#14121f';g.fillRect(0,y-2,W,36);g.fillStyle='#3a50c2';g.fillRect(0,y,W,32);g.fillStyle='#7593f5';g.fillRect(0,y,W,13);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(0,y,W,2);
  for(let i=-1;i<W/16+1;i++){g.fillStyle='rgba(255,255,255,.07)';g.fillRect(((i*16+G.t*60)%(W+16))-16,y,8,32)}
  txt(g,G.banner.text,W/2+slide*W,y+6,'#ffd23f',20,'center');g.globalAlpha=1}
function drawSoloHUD2(g){const p=G.player,dm=G.dummy;
  meMarker(g,p,'#ffd23f');lowHpFx(g,p);
  card(g,p,5,4,176,{col:'#f7c23a',name:p.name,tag:p.char.sub,me:true});
  card(g,dm,W-181,4,176,{col:'#f6a5b8',name:dummyAtk?'人機・會攻擊':'人機・訓練',right:true});
  pxBox(g,W-181,40,176,14,'#1c2252','#4a5cb0');txt(g,'總傷害 '+G.total,W-176,42,'#cfd2f5',8);txt(g,'最高 '+G.maxCombo+' 連擊',W-10,42,'#ffcf73',8,'right');
  comboFx(g);
  const d=G.domain;if(G.pool)ultBadge(g,'游泳池',G.pool.t,12,'#7fd3f7',d?66:46);if(d)ultBadge(g,'地理實察',d.t,10,'#ffcf73',46);
  banner2(g);if(G.court)drawCourt(g,G.court);if(G.cut)drawCut(g,G.cut)}
function drawOnlineHUD2(g){const ps=G.fighters.filter(f=>f.netUid),ox=Math.round(G.camX),all=G.online.players||[],st=new Map((G.online.st||[]).map(a=>[a[0],a]));
  for(const e of ps){if(e.alive===false||e===G.player)continue;const X=Math.round(cx(e)-ox),Y=Math.round(e.y)-12,c=TEAMCOL[e.team]||'#fff';g.font='7px '+FONT;const nm=e.name||'';const tw=g.measureText(nm).width+6;g.fillStyle='rgba(20,18,31,.75)';g.fillRect(X-tw/2,Y-9,tw,9);g.fillStyle=c;g.fillRect(X-tw/2,Y-1,tw,1);g.textAlign='center';g.textBaseline='top';g.fillStyle='#fff';g.fillText(nm,X,Y-8)}
  meMarker(g,G.player,TEAMCOL[G.player&&G.player.team]||'#ffd23f');lowHpFx(g,G.player);
  const n=all.length,hl=Math.ceil(n/2),cw=n<=2?176:Math.min(150,Math.floor((W-64)/2/Math.max(1,hl))-4);
  all.forEach((pl,i)=>{const e=ps.find(f=>f.netUid===pl.uid),left=i<hl,j=left?i:i-hl,c=TEAMCOL[pl.team]||'#fff',
    x=left?5+(n<=2?0:0):W-5-cw,y=4+j*36;const sk=e?e.stocks:(st.get(pl.uid)||[0,0])[1];
    card(g,e,x,y,cw,{col:c,name:(pl.uid===ME.uid?'▶ ':'')+pl.name,tag:e&&e.char?e.char.sub:'',me:pl.uid===ME.uid,right:!left,stocks:sk})});
  timerBadge(g,G.online.time||0,W/2);
  {const pk=Object.keys(NET.peers||{}),on=pk.filter(k=>p2pOpenTo(k)).length,tot=NET.role==='host'?Math.max(0,(NET.players||[]).length-1):1,ok=tot>0&&on>=tot,part=on>0&&!ok,c=ok?'#5df08a':part?'#ffd23f':'#9aa3c8';
   g.fillStyle='#14121f';g.fillRect(W/2-21,9,5,5);g.fillStyle=c;g.fillRect(W/2-20,10,3,3)}
  const d=G.domain;if(G.pool)ultBadge(g,'游泳池',G.pool.t,12,'#7fd3f7',46);if(d)ultBadge(g,'地理實察',d.t,10,'#ffcf73',G.pool?66:46);
  banner2(g);
  if(G.player&&G.player.alive===false&&!G.online.over){pxBox(g,W/2-70,H-34,140,18,'#1c2252','#9aa3c8');txt(g,'你已出局，觀戰中…',W/2,H-30,'#cfd2f5',9,'center')}
  if(NET.role==='client'&&!G.fighters.length)txt(g,'等待房主同步…',W/2,H/2,'#ffffff',12,'center');
  if(G.court)drawCourt(g,G.court);if(G.cut)drawCut(g,G.cut)}
function drawOnlineHUD(g){const ps=G.fighters.filter(f=>f.netUid),n=ps.length,ox=Math.round(G.camX);
  for(const e of ps){if(e.alive===false)continue;const X=Math.round(cx(e)-ox),Y=Math.round(e.y)-50,c=TEAMCOL[e.team]||'#fff';g.fillStyle=c;g.fillRect(X-3,Y,7,2);g.fillRect(X-2,Y+2,5,1);g.fillRect(X-1,Y+3,3,1);g.fillRect(X,Y+4,1,1);if(e===G.player)txt(g,'你',X,Y-10,c,8,'center')}
  const st=new Map((G.online.st||[]).map(a=>[a[0],a]));
  const all=G.online.players||[];const w=Math.min(120,Math.floor((W-70)/Math.max(1,all.length))-4);
  all.forEach((pl,i)=>{const e=ps.find(f=>f.netUid===pl.uid),hl=Math.ceil(all.length/2),x=i<hl?6+i*(w+4):W-6-(all.length-i)*(w+4)+4,c=TEAMCOL[pl.team]||'#fff';
    pxPanel(g,x,3,w,33,c);
    txt(g,(pl.uid===ME.uid?'▶':'')+pl.name,x+3,10,c,8);const sk=e?e.stocks:(st.get(pl.uid)||[0,0])[1];
    for(let k=0;k<STOCKS;k++){g.fillStyle=k<sk?c:'#3a3550';g.fillRect(x+w-6-k*6,11,4,4)}
    if(e&&!e.out){hpBar(g,x+3,22,w-6,8,e.hp/e.maxHp);enBar(g,x+3,31,w-6,3,e.en||0)}else txt(g,'出局',x+3,22,'#ff8a8a',8)});
  const tm=Math.max(0,Math.ceil(G.online.time||0));txt(g,Math.floor(tm/60)+':'+String(tm%60).padStart(2,'0'),W/2,40,tm<=20?'#ff6a6a':'#ffffff',10,'center');
  {const pk=Object.keys(NET.peers||{}),on=pk.filter(k=>p2pOpenTo(k)).length,tot=NET.role==='host'?Math.max(0,(NET.players||[]).length-1):1,ok=tot>0&&on>=tot,part=on>0&&!ok;txt(g,ok?'● 直連':part?'● 部分直連':'● 伺服器',W/2,52,ok?'#5df08a':part?'#ffd23f':'#9aa3c8',7,'center')}
  const d=G.domain;if(G.pool){txt(g,'游泳池 '+Math.max(0,G.pool.t).toFixed(1)+'s',W/2,54,'#7fd3f7',9,'center')}if(d)txt(g,'地理實察 '+Math.max(0,d.t).toFixed(1)+'s',W/2,G.pool?66:54,'#ffcf73',9,'center');
  if(G.banner){const k=G.banner.t;g.globalAlpha=Math.min(1,k*2);g.fillStyle='#14121f';g.fillRect(0,H/2-36,W,34);g.fillStyle='#3a50c2';g.fillRect(0,H/2-34,W,30);g.fillStyle='#7593f5';g.fillRect(0,H/2-34,W,12);g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,H/2-34,W,2);txt(g,G.banner.text,W/2,H/2-30,'#ffd23f',20,'center');g.globalAlpha=1}
  if(G.player&&G.player.alive===false&&!G.online.over)txt(g,'你已出局，觀戰中…',W/2,H-30,'#cfd2f5',10,'center');
  if(NET.role==='client'&&!G.fighters.length)txt(g,'等待房主同步…',W/2,H/2,'#ffffff',12,'center');
  if(G.court)drawCourt(g,G.court);if(G.cut)drawCut(g,G.cut)}
function drawActor(g,ent,px,py,face,sc,extra){const c=Object.assign({},ent,{x:-(ent.scale?14:ent.w)/2,y:-(ent.scale?34:ent.h),w:ent.scale?14:ent.w,h:ent.scale?34:ent.h,vx:0,vy:0,onGround:true,atkT:0,cast:0,hurt:0,stun:0,foamT:0,punchT:0,walkT:0,koT:0,channel:null,name:'',face},extra||{});
  g.save();g.translate(px,py);g.scale(sc,sc);if(c.kind==='dummy'){const keep=G.t;drawDummy(g,c,0,keep)}else drawTeacher(g,c,0,G.t);g.restore()}
// ===== 大招過場（真人照片去背）=====
const ULT_CUT=1.9,ULT_CUTS={
  yingzhu:{src:'assets/cut-yingzhu.png',name:'收作文囉',sub:'珠珠姐・國文科',tag:'— 遲交一秒，加倍奉還 —',bg:'#05081a',band:'#1e3a8a',edge:'#ffd23f',sil:'#fff6e0',tagc:'#ffd8a0',hitS:'bell'},
  junbao:{src:'assets/cut-junbao.png',name:'Bao力份子',sub:'Bao哥・數學科',tag:'— 台大數學系 —',bg:'#050d1c',band:'#1a4aa8',edge:'#7fd3f7',sil:'#e8f6ff',tagc:'#9fd8ff',mode:'lr',hitS:'bang',dur:1.15},
  cangge:{src:'assets/cut-cangge.png',name:'公民審判',sub:'蒼哥・公民科',tag:'— 終極奧義 —',bg:'#14060a',band:'#7a0e1c',edge:'#ffd23f',sil:'#fff7c2',tagc:'#ff9a9a'},
  guoshi:{src:'assets/cut-guoshi.png',name:'地理實察',sub:'士士・地理科',tag:'— 大里杙 —',bg:'#04141a',band:'#0d5c4c',edge:'#8ff0c8',sil:'#e8fff4',tagc:'#9ff0d0'}};
for(const k in ULT_CUTS){const D=ULT_CUTS[k];D.img=new Image();D.img.onload=()=>{try{const c=document.createElement('canvas');c.width=D.img.width;c.height=D.img.height;const x=c.getContext('2d');x.drawImage(D.img,0,0);x.globalCompositeOperation='source-in';x.fillStyle=D.sil;x.fillRect(0,0,c.width,c.height);D.silc=c}catch(_){}};D.img.src=D.src}
function drawCut(g,C){drawUltCut(g,(C.dur||ULT_CUT)-C.t,C.t,ULT_CUTS[C.id])}
function drawUltCut(g,k,remain,D){if(!D)return;const T=G.t;g.save();g.imageSmoothingEnabled=false;
  const fade=k<.08?k/.08:remain<.22?Math.max(0,remain/.22):1;
  g.globalAlpha=Math.min(1,k/.1);g.fillStyle=D.bg;g.fillRect(0,0,W,H);g.globalAlpha=fade;
  const sl=Math.min(1,k/.18),y0=H*.72,y1=H*(.72-.62*sl);g.fillStyle=D.band;g.beginPath();g.moveTo(0,y0);g.lineTo(W*sl,y1);g.lineTo(W*sl,y1+64);g.lineTo(0,y0+64);g.fill();
  g.fillStyle=D.edge;g.beginPath();g.moveTo(0,y0-4);g.lineTo(W*sl,y1-4);g.lineTo(W*sl,y1);g.lineTo(0,y0);g.fill();
  g.beginPath();g.moveTo(0,y0+64);g.lineTo(W*sl,y1+64);g.lineTo(W*sl,y1+68);g.lineTo(0,y0+68);g.fill();
  for(let i=0;i<26;i++){const y=(i*37)%H,len=40+(i*53)%90,x=((i*97)+T*900*(1+(i%3)*.4))%(W+len)-len;g.fillStyle=i%4?'rgba(255,255,255,.18)':D.edge;g.globalAlpha=fade*(i%4?1:.45);g.fillRect(D.mode==='lr'?x:W-x,y,len,i%5?1:2)}g.globalAlpha=fade;
  const im=D.img;if(im.complete&&im.width){const ih=Math.min(H*1.02,300),iw=im.width*ih/im.height,ent=Math.min(1,k/.22),ease=1-Math.pow(1-ent,3);
    let x=W-iw-6+(1-ease)*(iw+60)+Math.sin(T*3)*2-(k*8),vel=0;const y=H-ih+8;
    if(D.mode==='lr'){const xa=W*.1,xb=W*.1+40,t1=.18,t2=.78,TD=D.dur||ULT_CUT;
      if(k<t1){const q=k/t1,e3=1-Math.pow(1-q,4);x=-iw-20+(xa+iw+20)*e3;vel=1-q}
      else if(k<t2){const q=(k-t1)/(t2-t1);x=xa+(xb-xa)*(q*q*(3-2*q));vel=0}
      else{const q=Math.min(1,(k-t2)/(TD-t2-.04));x=xb+(W+40-xb)*q*q*q;vel=q}
      if(D.silc&&vel>.05){for(let j=1;j<=4;j++){g.globalAlpha=fade*vel*.22*(5-j)/4;g.drawImage(D.silc,x-j*vel*26,y,iw,ih)}g.globalAlpha=fade}}
    if(D.silc)for(const[dx,dy]of[[-3,0],[3,0],[0,-3],[0,3]])g.drawImage(D.silc,x+dx,y+dy,iw,ih);
    g.drawImage(im,x,y,iw,ih);
    if(k<.3){g.globalAlpha=fade*(1-k/.3)*.8;g.fillStyle='#fff';g.fillRect(0,0,W,H);g.globalAlpha=fade}}
  if(k>.22){const q=Math.min(1,(k-.22)/.12),sc=1+(1-q)*1.6;g.save();g.translate(D.mode==='lr'?W-150:150,H*.5);g.scale(sc,sc);g.rotate(-.08);g.globalAlpha=fade*q;
    txt(g,D.sub,0,-46,'#ffd23f',12,'center');g.font='44px '+FONT;g.textAlign='center';g.textBaseline='middle';
    for(const[dx,dy]of[[-3,0],[3,0],[0,-3],[0,3],[-3,-3],[3,3],[-3,3],[3,-3],[0,6]]){g.fillStyle='#14121f';g.fillText(D.name,dx,dy)}
    g.fillStyle='#ffffff';g.fillText(D.name,0,0);g.fillStyle=D.band;g.globalAlpha=fade*q*.6;g.fillText(D.name,0,2);g.globalAlpha=fade*q;g.fillStyle='#ffffff';g.fillText(D.name,0,-1);
    txt(g,D.tag,0,30,D.tagc,10,'center');g.restore()}
  g.restore()}
function drawCourt(g,C){if(C.intro>0){drawUltCut(g,ULT_CUT-C.intro,C.intro,ULT_CUTS.cangge);return}const t=C.t,a=t<.3?t/.3:t>4.9?Math.max(0,(5.2-t)/.3):1;g.save();g.globalAlpha=a;
  g.fillStyle='#4a301c';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=32){g.fillStyle='#5a3a22';g.fillRect(x+2,20,28,120);g.fillStyle='#3e2816';g.fillRect(x,0,2,H)}
  g.fillStyle='#6b4a2f';g.fillRect(0,128,W,8);g.fillStyle='#7a5a3a';g.fillRect(0,222,W,66);for(let x=0;x<W;x+=24){g.fillStyle='#6b4a2f';g.fillRect(x,222,1,66)}
  g.fillStyle='#2a1a0e';g.fillRect(222,6,68,28);g.fillStyle='#d9b44a';g.fillRect(224,8,64,24);g.fillStyle='#2a1a0e';g.fillRect(226,10,60,20);txt(g,'公民審判',256,13,'#ffd23f',11,'center');
  // 審判長（蒼哥）
  const hitPhase=[3.3,3.6,3.9].some(s=>t>=s&&t<s+.12);drawActor(g,C.caster,256,178,1,2,{cast:1,castType:hitPhase?5:4});
  g.fillStyle='#3a2414';g.fillRect(170,146,172,46);g.fillStyle='#5a3a22';g.fillRect(170,146,172,4);g.fillStyle='#2a1a0e';g.fillRect(178,156,156,30);g.fillStyle='#d9b44a';g.fillRect(232,162,48,12);txt(g,'審判長',256,163,'#2a1a0e',8,'center');
  g.fillStyle='#2a1a0e';g.fillRect(278,142,22,4);
  // 被告／原告
  drawActor(g,C.target,96,222,1,2);drawActor(g,C.caster,416,222,-1,2);
  for(const[x,lb]of[[40,'被告席'],[360,'原告席']]){g.fillStyle='#3a2414';g.fillRect(x,192,112,30);g.fillStyle='#5a3a22';g.fillRect(x,192,112,3);g.fillStyle='#d9b44a';g.fillRect(x+34,200,44,12);txt(g,lb,x+56,201,'#2a1a0e',8,'center')}
  // 文字
  g.fillStyle='rgba(0,0,0,.65)';g.fillRect(0,226,W,62);
  if(t>.5)txt(g,'被告：'+C.target.name+'　原告：'+C.caster.name+(t>1.6?'　（累計傷害 '+C.v.d+'）':''),256,229,'#ffffff',9,'center');
  if(t>2.6)txt(g,'罪名：'+C.v.crime+'（'+C.v.law+'）',256,242,'#ffd23f',10,'center');
  if(t>=4){txt(g,'判決：'+C.v.pun,256,258,C.v.death?'#ff2020':C.v.none?'#cccccc':'#ff6a4a',14,'center')}else if(t>2.6)txt(g,'審判長宣判中……',256,262,'#9aa3d6',9,'center');
  if(hitPhase){g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,0,W,H)}
  g.restore()}

// 冷卻顯示
const sBtns=[null,$('#s1'),$('#s2'),$('#s3'),$('#s4')];const s2t=$('#s2t');
{const fitLbl=sp=>{const n=[...sp.textContent].length;sp.classList.toggle('l3',n===3);sp.classList.toggle('l4',n>=4)};
 document.querySelectorAll('#ctrl .b span').forEach(sp=>{fitLbl(sp);new MutationObserver(()=>fitLbl(sp)).observe(sp,{childList:true,characterData:true,subtree:true})})}
const ctrlEl=document.getElementById('ctrl');function updButtons(){const p=G.player;if(!p||!p.char)return;const cv2=G.court?'hidden':'';if(ctrlEl.style.visibility!==cv2)ctrlEl.style.visibility=cv2;{const b4=sBtns[4],ek=Math.min(1,(p.en||0)/EN_MAX),full=ek>=1;b4.style.setProperty('--e',ek.toFixed(3));b4.style.setProperty('--p','0');if(b4.classList.contains('full')!==full)b4.classList.toggle('full',full);const n4=b4.querySelector('.cdn'),t4=full?'':Math.floor(ek*100)+'%';if(n4.dataset.t!==t4){n4.dataset.t=t4;n4.textContent=t4}}
  for(let i=1;i<4;i++){const b=sBtns[i],c=p.cd[i],k=c>0?Math.min(1,c/(i===2&&c<=1.5&&G.domain?1.5:p.char.cd[i])):0;b.style.setProperty('--p',k.toFixed(3));const n=b.querySelector('.cdn');const s=c>0?(c<1?c.toFixed(1):Math.ceil(c)+''):'';if(n.textContent!==s)n.textContent=s;if(b.classList.contains('cd')!==(c>0))b.classList.toggle('cd',c>0)}
  const sw=G.domain&&!G.domain.closing&&G.domain.owner===p?'換位':p.char.btn[1];if(s2t.textContent!==sw)s2t.textContent=sw;
  const s3l=p.char.id==='guangshun'&&G.pool&&!G.pool.closing?'衝刺':p.char.btn[2];const s3e=document.getElementById('s3t');if(s3e.textContent!==s3l)s3e.textContent=s3l}


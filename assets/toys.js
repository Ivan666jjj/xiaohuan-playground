(() => {
 'use strict';
 const mode=document.body.dataset.mode,canvas=document.querySelector('#toy'),ctx=canvas.getContext('2d');
 const stat=document.querySelector('#stat'),shape=document.querySelector('#shape'),extra=document.querySelector('#extra');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let W=0,H=0,DPR=1,t=0,last=performance.now(),raf=0,total=0,nextAuto=0,auto=false;
 let particles=[],rockets=[],flowers=[],strokes=[],strokeId=0,pointer={x:.5,y:.5,active:false};
 let drawing=false,lastPoint=null,fireflies=[];
 const palettes=[['#ffcf86','#ed9ebc','#90d8f2','#c0d6a0'],['#f7a3cb','#c1a5fa','#a6e5da','#fff0c8'],['#a9dab3','#b6dcec','#efd09c','#f1f0d5']];
 let palette=0;
 const colors=()=>palettes[palette],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const glowCache=new Map();
 function glow(color){
  if(glowCache.has(color))return glowCache.get(color);
  const cv=document.createElement('canvas');cv.width=cv.height=48;
  const c=cv.getContext('2d'),g=c.createRadialGradient(24,24,0,24,24,24);
  g.addColorStop(0,'#ffffff');g.addColorStop(.12,color);g.addColorStop(.5,color+'55');g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(0,0,48,48);glowCache.set(color,cv);return cv;
 }
 function dot(x,y,r,col,alpha=1){
  ctx.globalAlpha=clamp(alpha,0,1);ctx.drawImage(glow(col),x-r,y-r,r*2,r*2);
 }
 function count(){stat.textContent=mode==='fireworks'?`放了 ${total} 束烟花`:mode==='stardraw'?`画了 ${strokes.length} 笔星光`:`种了 ${flowers.length} 朵花`;}
 function resize(){
  W=innerWidth;H=innerHeight;DPR=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.round(W*DPR);canvas.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);
  ctx.fillStyle='#071015';ctx.fillRect(0,0,W,H);
  if(reduced.matches)render(performance.now());
 }
 function addParticle(x,y,vx,vy,col,life=1,size=2){
  if(particles.length>=1800)particles.shift();
  particles.push({x,y,vx,vy,col,life,max:life,size});
 }
 function launch(x,y,record=true){
  if(record){total++;count();}
  if(reduced.matches){explode(x,y);render(performance.now());return;}
  if(rockets.length>=20)rockets.shift();
  rockets.push({x0:x+rnd(-W*.09,W*.09),y0:H+15,x,y,start:t,duration:rnd(.55,.85),lastX:x,lastY:H,col:colors()[total%4]});
 }
 function explode(x,y){
  const col=colors()[total%4],kind=shape.value,n=kind==='heart'?220:230,scale=Math.min(W,H)*rnd(.14,.20);
  for(let i=0;i<n;i++){
   const a=i/n*Math.PI*2;
   let dx=Math.cos(a),dy=Math.sin(a),f=i%3?rnd(.75,1):rnd(.15,.65);
   if(kind==='heart'){dx=Math.pow(Math.sin(a),3);dy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16;f=rnd(.9,1.05);}
   if(kind==='star'){f=(i%2?.62:1)*(1+.17*Math.cos(a*5));}
   const speed=scale*f*rnd(.8,1.25);
   addParticle(x+(reduced.matches?dx*speed*.6:0),y+(reduced.matches?dy*speed*.6:0),dx*speed,dy*speed,col,rnd(1.7,2.7),rnd(1.2,3));
  }
 }
 function plant(x,y,record=true){
  if(flowers.length>=24)flowers.shift();
  flowers.push({x:clamp(x/W,.04,.96),y:clamp(y/H,.16,.87),born:reduced.matches?t-4:t,r:rnd(24,48),seed:Math.random()*6.28,kind:shape.value,col:colors()[flowers.length%4]});
  if(record)count();
  if(reduced.matches)render(performance.now());
 }
 function drawStrokePoint(x,y){
  const p={x:x/W,y:y/H};
  if(lastPoint&&Math.hypot(x-lastPoint.x*W,y-lastPoint.y*H)<5)return;
  const stroke=strokes[strokes.length-1];
  if(!stroke)return;
  if(stroke.points.length>=700)stroke.points.shift();
  stroke.points.push(p);
  for(let k=0;k<3;k++)addParticle(x,y,rnd(-15,15),rnd(-20,12),stroke.col,rnd(.8,1.7),rnd(.8,2));
  lastPoint=p;
 }
 function input(e){
  const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height};
 }
 canvas.addEventListener('pointerdown',e=>{
  const p=input(e);pointer={x:p.x/W,y:p.y/H,active:true};
  canvas.setPointerCapture(e.pointerId);
  if(mode==='fireworks')launch(p.x,p.y);
  if(mode==='firefly')plant(p.x,p.y);
  if(mode==='stardraw'){
   drawing=true;lastPoint=null;if(strokes.length>=50)strokes.shift();
   strokes.push({id:++strokeId,points:[],col:colors()[strokeId%4]});drawStrokePoint(p.x,p.y);count();
   if(reduced.matches)render(performance.now());
  }
 });
 canvas.addEventListener('pointermove',e=>{
  const p=input(e);pointer={x:p.x/W,y:p.y/H,active:true};
  if(mode==='stardraw'&&drawing){drawStrokePoint(p.x,p.y);if(reduced.matches)render(performance.now());}
 });
 function end(){drawing=false;lastPoint=null;}
 canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
 canvas.addEventListener('pointerleave',()=>{pointer.active=false;});
 canvas.addEventListener('keydown',e=>{
  if(e.code!=='Space'&&e.key!=='Enter')return;e.preventDefault();
  if(mode==='fireworks')launch(rnd(.2,.8)*W,rnd(.3,.65)*H);
  if(mode==='firefly')plant(rnd(.15,.85)*W,rnd(.3,.75)*H);
  if(mode==='stardraw'){
   if(strokes.length>=50)strokes.shift();
   const x=rnd(.2,.65),y=rnd(.3,.65);
   strokes.push({id:++strokeId,col:colors()[strokeId%4],points:[{x,y},{x:x+.08,y:y-.10},{x:x+.17,y:y+.04},{x:x+.25,y:y-.07}]});count();
  }
  if(reduced.matches)render(performance.now());
 });
 function background(){
  const g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,mode==='stardraw'?'#10102a':'#07111d');
  g.addColorStop(1,mode==='firefly'?'#091b13':'#091219');
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const haze=ctx.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,Math.min(W,H)*.65);
  haze.addColorStop(0,mode==='stardraw'?'#61518710':'#5d987710');haze.addColorStop(1,'#00000000');
  ctx.fillStyle=haze;ctx.fillRect(0,0,W,H);
  for(let i=0;i<85;i++){
   const x=((i*7919)%997)/997*W,y=((i*3571)%991)/991*H;
   dot(x,y,.8+(i%3)*.4,'#c6d5e9',.18+.12*Math.sin(t*.5+i));
  }
 }
 function fireworks(dt){
  if(auto&&t>nextAuto){launch(rnd(.15,.85)*W,rnd(.23,.65)*H);nextAuto=t+1.2;}
  ctx.globalCompositeOperation='lighter';
  for(let i=rockets.length-1;i>=0;i--){
   const r=rockets[i],age=clamp((t-r.start)/r.duration,0,1),ease=1-Math.pow(1-age,2);
   const x=r.x0+(r.x-r.x0)*ease,y=r.y0+(r.y-r.y0)*ease;
   ctx.globalAlpha=.6;ctx.strokeStyle=r.col;ctx.lineWidth=1;
   ctx.beginPath();ctx.moveTo(x-(x-r.lastX)*3,y-(y-r.lastY)*3);ctx.lineTo(x,y);ctx.stroke();dot(x,y,4,r.col,.9);
   r.lastX=x;r.lastY=y;
   if(age>=1){explode(r.x,r.y);rockets.splice(i,1);}
  }
 }
 function starDrawing(){
  ctx.globalCompositeOperation='lighter';
  for(const stroke of strokes){
   const pts=stroke.points;if(!pts.length)continue;
   ctx.strokeStyle=stroke.col;ctx.lineWidth=shape.value==='ribbon'?5:3;ctx.globalAlpha=.13;
   ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x*W,p.y*H):ctx.moveTo(p.x*W,p.y*H));ctx.stroke();
   ctx.lineWidth=shape.value==='ribbon'?2:1;ctx.globalAlpha=.75;ctx.stroke();
   pts.forEach((p,i)=>{if(i%2===0||pts.length<12)dot(p.x*W,p.y*H,shape.value==='ribbon'?6:4,stroke.col,.65+.20*Math.sin(t+i));
    if(i%9===0||pts.length<12){ctx.globalAlpha=.75;ctx.strokeStyle=stroke.col;const x=p.x*W,y=p.y*H,L=shape.value==='ribbon'?5:8;ctx.beginPath();ctx.moveTo(x-L,y);ctx.lineTo(x+L,y);ctx.moveTo(x,y-L);ctx.lineTo(x,y+L);ctx.stroke();}
   });
  }
 }
 function garden(dt){
  ctx.globalCompositeOperation='lighter';
  for(const flower of flowers){
   const age=Math.max(0,t-flower.born),growth=1-Math.exp(-age*1.3),x=flower.x*W,y=flower.y*H;
   const sway=Math.sin(t*.7+flower.seed)*3,stem=55+flower.r*.6;
   ctx.globalAlpha=.35*growth;ctx.strokeStyle='#93c8a0';ctx.lineWidth=1;
   ctx.beginPath();ctx.moveTo(x,y+stem);ctx.quadraticCurveTo(x+8,y+stem*.55,x+sway,y);ctx.stroke();
   const r=flower.r*growth,petals=flower.kind==='rose'?7:flower.kind==='star'?5:10;
   dot(x+sway,y,r*1.1,flower.col,.13*growth);
   for(let k=0;k<petals;k++){
    const a=k/petals*Math.PI*2+flower.seed,steps=flower.kind==='rose'?55:40;
    for(let j=0;j<steps;j++){
     const u=j/steps*Math.PI*2;
     const radial=r*(.55+.33*Math.cos(u)),side=r*.21*Math.sin(u);
     const px=x+sway+Math.cos(a)*radial-Math.sin(a)*side,py=y+Math.sin(a)*radial+Math.cos(a)*side;
     dot(px,py,2.1,flower.col,.68*growth*(.8+.2*Math.sin(t+j*.2)));
    }
   }
   dot(x+sway,y,8,flower.col,growth);
  }
  for(const f of fireflies){
   let tx=f.homeX+Math.sin(t*.35+f.phase)*.1,ty=f.homeY+Math.cos(t*.42+f.phase)*.06;
   if(pointer.active){tx=pointer.x+Math.cos(f.phase)*.10;ty=pointer.y+Math.sin(f.phase)*.11;}
   f.x+=(tx-f.x)*Math.min(1,dt*.7);f.y+=(ty-f.y)*Math.min(1,dt*.7);
   dot(f.x*W,f.y*H,2.2+Math.sin(t+f.phase),'#d4e4a4',.3+.3*Math.sin(t*1.3+f.phase));
  }
 }
 function render(now){
  const dt=reduced.matches?0:Math.min(50,now-last)/1000;last=now;t+=dt;
  background();
  if(mode==='fireworks')fireworks(dt);
  if(mode==='stardraw')starDrawing();
  if(mode==='firefly')garden(dt);
  ctx.globalCompositeOperation='lighter';
  for(let i=particles.length-1;i>=0;i--){
   const p=particles[i];p.life-=dt;if(p.life<=0){particles.splice(i,1);continue;}
   const oldX=p.x,oldY=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
   p.vx*=Math.exp(-dt*.45);p.vy*=Math.exp(-dt*.45);if(mode==='fireworks')p.vy+=19*dt;
   const a=p.life/p.max;ctx.globalAlpha=a*.6;ctx.strokeStyle=p.col;ctx.lineWidth=p.size*.4;
   const tail=mode==='fireworks'?.14:.04;
   ctx.beginPath();ctx.moveTo(oldX-p.vx*tail,oldY-p.vy*tail);ctx.lineTo(p.x,p.y);ctx.stroke();
   dot(p.x,p.y,p.size*2.7,p.col,a*.95);
  }
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(!reduced.matches)raf=requestAnimationFrame(render);
 }
 document.querySelector('#reset').addEventListener('click',()=>{
  particles=[];rockets=[];flowers=[];strokes=[];total=0;count();if(reduced.matches)render(performance.now());
 });
 document.querySelector('#palette').addEventListener('click',()=>{
  palette=(palette+1)%palettes.length;document.querySelector('#palette').textContent='配色 '+(palette+1)+' / 3';
 });
 extra.addEventListener('click',()=>{
  if(mode==='fireworks'){auto=!auto;extra.setAttribute('aria-pressed',String(auto));extra.textContent=auto?'停止表演':'自动表演';nextAuto=t;}
  if(mode==='stardraw'){strokes.pop();count();}
  if(mode==='firefly'){for(let i=0;i<4;i++)plant(rnd(.12,.88)*W,rnd(.32,.75)*H,false);count();}
  if(reduced.matches)render(performance.now());
 });
 document.querySelector('#save').addEventListener('click',()=>{
  const link=document.createElement('a');link.download=document.title.split(' · ')[0]+'.png';link.href=canvas.toDataURL('image/png');link.click();
 });
 shape.addEventListener('change',()=>{if(reduced.matches)render(performance.now());});
 for(let i=0;i<70;i++){const x=Math.random(),y=rnd(.2,.9);fireflies.push({x,y,homeX:x,homeY:y,phase:rnd(0,Math.PI*2)});}
 resize();count();
 if(mode==='firefly'){plant(W*.31,H*.58,false);plant(W*.53,H*.70,false);plant(W*.72,H*.45,false);count();}
 if(mode==='fireworks'&&!reduced.matches){launch(W*.35,H*.36,false);launch(W*.68,H*.49,false);}
 if(mode==='stardraw'){
  strokes.push({id:0,col:colors()[2],points:[{x:.26,y:.64},{x:.38,y:.43},{x:.53,y:.53},{x:.67,y:.36},{x:.77,y:.56}]});count();
 }
 if(!reduced.matches)raf=requestAnimationFrame(render);else render(performance.now());
 reduced.addEventListener('change',()=>{
  cancelAnimationFrame(raf);auto=false;extra.setAttribute('aria-pressed','false');last=performance.now();render(last);
  if(mode==='fireworks')extra.disabled=reduced.matches;
 });
 if(mode==='fireworks')extra.disabled=reduced.matches;
 addEventListener('resize',resize);
})();

function rng(seed){let n=seed;return()=>((n=(n*1664525+1013904223)>>>0)/4294967296);}
function setup(canvas){
 const w=canvas.clientWidth||420,h=canvas.clientHeight||320,d=Math.min(devicePixelRatio||1,2);
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);}
 const ctx=canvas.getContext('2d');ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);return{ctx,w,h};
}
function point(ctx,x,y,r,color,a=1){ctx.globalAlpha=a;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
function star(ctx,x,y,r,alpha=1){ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle='#f9eed2';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x-r,y);ctx.lineTo(x+r,y);ctx.moveTo(x,y-r);ctx.lineTo(x,y+r);ctx.stroke();point(ctx,x,y,1.5,'#fff9e3',alpha);ctx.restore();}
function tree(ctx,w,h,t,hero){
 const r=rng(41),cx=w*.5,top=h*(hero?.12:.12),base=h*(hero?.83:.89),height=base-top,radius=Math.min(w*.29,height*.38);
 const halo=ctx.createRadialGradient(cx,h*.5,0,cx,h*.5,w*.55);halo.addColorStop(0,'#85925b19');halo.addColorStop(1,'#12231900');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='lighter';
 for(let i=0;i<(hero?2400:1500);i++){
  const z=1-Math.sqrt(1-r()),a=i*2.39996+t*.16,rr=(1-z)*radius*(.7+r()*.3);
  const depth=(Math.cos(a)+1)/2;
  const x=cx+Math.sin(a)*rr,y=base-z*height+Math.cos(a)*rr*.15;
  const tw=.4+.6*(.5+.5*Math.sin(t*1.4+i*.76));
  point(ctx,x,y,.35+r()*.68,r()<.2?'#f0efd4':'#b8cb81',(.2+.6*depth)*tw);
 }
 for(let k=0;k<3;k++)for(let j=0;j<420;j++){
  const z=j/419,a=k*2.094+z*20+t*.16,rr=(1-z)*radius*1.09;
  const x=cx+Math.sin(a)*rr,y=base-z*height+Math.cos(a)*rr*.15;
  const glow=Math.pow(.5+.5*Math.sin(z*25-t*1.8),6);
  point(ctx,x,y,.6+glow*.65,'#f1e6b4',(.23+.55*((Math.cos(a)+1)/2))*(.45+glow));
 }
 for(let i=0;i<60;i++){const x=r()*w,y=(r()*h+t*(1+r()*3))%h;point(ctx,x,y,.35+r()*.75,'#eeeccb',.13+r()*.27);}
 for(let i=0;i<100;i++){const a=i*.9-t*.05,rad=(.85+r()*.4)*radius;point(ctx,cx+Math.cos(a)*rad,base+Math.sin(a)*radius*.10,.4+r()*.6,'#c8d69a',.15);}
 star(ctx,cx,top-4,hero?13:10,.8+.2*Math.sin(t));
 ctx.globalAlpha=.12;ctx.strokeStyle='#b6c787';ctx.beginPath();ctx.ellipse(cx,base+7,radius*1.4,radius*.17,0,0,Math.PI*2);ctx.stroke();
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function rose(ctx,w,h){
 const r=rng(12),cx=w*.48,cy=h*.39;
 const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,w*.45);glow.addColorStop(0,'#c7708633');glow.addColorStop(1,'#28131b00');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='lighter';
 for(let k=0;k<8;k++)for(let i=0;i<400;i++){
  const a=r()*Math.PI*2,rad=(.08+k*.027)*w*(.5+.5*r()),petal=1+.19*Math.sin(a*(4+k%4)+k*.9);
  const x=cx+Math.cos(a)*rad*petal,y=cy+Math.sin(a)*rad*petal*.63+k*1.3;
  point(ctx,x,y,.35+r()*.7,['#f5b5c0','#d57894','#fae2d5'][i%3],.25+r()*.5);
 }
 ctx.globalAlpha=.48;ctx.strokeStyle='#b99a91';ctx.lineWidth=.6;
 for(let i=0;i<14;i++){const x=cx+(i-7)*6;ctx.beginPath();ctx.moveTo(x,cy+h*.10);ctx.lineTo(cx+(i-7)*2,h*.82);ctx.stroke();}
 for(let i=0;i<450;i++){const y=h*(.5+r()*.33),width=(y/h-.48)*w*.6;point(ctx,cx+(r()-.5)*width,y,.4+r()*.5,'#debbbd',.19);}
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function seal(ctx,w,h,id){
 const colors={emojis:['#ded8bd','#514b38','#9c563c'],ink:['#bcbfa6','#263b2a','#7a382e'],'seal-card':['#e2dbc7','#524530','#9a5242'],'character-life':['#d3d3b8','#3a442f','#925e44']};
 const [bg,ink,red]=colors[id];ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);const r=rng(29);
 for(let i=0;i<500;i++)point(ctx,r()*w,r()*h,r()*.5,'#453a28',.03);
 ctx.globalAlpha=1;
 if(id==='ink'){
  ctx.strokeStyle=ink;ctx.lineCap='round';
  for(let i=0;i<16;i++){ctx.lineWidth=1+r()*3.7;ctx.globalAlpha=.12+r()*.6;ctx.beginPath();let x=w*.2+r()*w*.6,y=h*.16;ctx.moveTo(x,y);
   for(let k=0;k<5;k++){ctx.bezierCurveTo(x+w*(r()-.5)*.42,y+25,x+w*(r()-.5)*.45,y+48,x+w*(r()-.5)*.20,y+55);y+=h*.12;}ctx.stroke();}
  ctx.globalAlpha=.55;ctx.strokeStyle=red;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(w*.16,h*.76);ctx.lineTo(w*.81,h*.34);ctx.stroke();
 }else if(id==='emojis'){
  ctx.fillStyle=ink;ctx.font=`${h*.38}px "Kaiti SC","STKaiti",serif`;ctx.textAlign='center';ctx.fillText('开心',w*.5,h*.62);
  for(let i=0;i<8;i++)star(ctx,w*(.12+r()*.76),h*(.16+r()*.68),3+r()*4,.75);
 }else if(id==='seal-card'){
  ctx.strokeStyle='#998d7055';ctx.strokeRect(w*.12,h*.11,w*.76,h*.77);ctx.fillStyle=ink;ctx.font=`${h*.31}px "Kaiti SC","STKaiti",serif`;ctx.textAlign='center';ctx.fillText('山 水',w*.48,h*.54);ctx.font=`${h*.046}px "Songti SC",serif`;ctx.fillText('把名字写进一张卡片里',w*.5,h*.73);
 }else{
  const chars=['日','日','日','日'];ctx.fillStyle=ink;ctx.textAlign='center';
  for(let i=0;i<4;i++){ctx.font=`${h*(.20+(i===0?.03:0))}px "${i<2?'Kaiti SC':'Songti SC'}",serif`;ctx.fillText(chars[i],w*(.17+i*.22),h*.55);}
  ctx.strokeStyle='#827f5655';ctx.beginPath();ctx.moveTo(w*.13,h*.68);ctx.lineTo(w*.86,h*.68);ctx.stroke();ctx.font=`${h*.035}px sans-serif`;['甲骨','小篆','繁体','简体'].forEach((c,i)=>ctx.fillText(c,w*(.17+i*.22),h*.79));
 }
 ctx.globalAlpha=1;ctx.fillStyle=red;ctx.fillRect(w*.79,h*.77,h*.08,h*.08);ctx.fillStyle=bg;ctx.font=`${h*.06}px serif`;ctx.textAlign='center';ctx.fillText('印',w*.79+h*.04,h*.77+h*.063);
}
function maple(ctx,w,h){
 const cx=w*.5,cy=h*.45;ctx.save();ctx.translate(cx,cy);ctx.rotate(-.2);const s=Math.min(w,h)*.37;
 const leaf=ctx.createLinearGradient(-s,-s,s,s);leaf.addColorStop(0,'#8e6c3a');leaf.addColorStop(.45,'#e5d49e');leaf.addColorStop(.6,'#8a703f');leaf.addColorStop(1,'#d1b57a');
 ctx.fillStyle=leaf;ctx.shadowColor='#00000077';ctx.shadowBlur=20;ctx.shadowOffsetY=14;
 ctx.beginPath();const vertices=[[0,-1.1],[.18,-.55],[.43,-.82],[.46,-.3],[.86,-.43],[.69,-.04],[1.02,.12],[.58,.26],[.61,.55],[.15,.48],[.08,.89],[-.08,.89],[-.16,.48],[-.61,.55],[-.58,.26],[-1.02,.12],[-.69,-.04],[-.86,-.43],[-.46,-.3],[-.43,-.82],[-.18,-.55]];
 vertices.forEach(([x,y],i)=>i?ctx.lineTo(x*s,y*s):ctx.moveTo(x*s,y*s));ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='#f5e8bd77';ctx.lineWidth=1;ctx.stroke();
 ctx.strokeStyle='#69522d';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,s*.72);ctx.lineTo(0,-s*.92);for(const [x,y] of [[.75,.1],[.72,-.3],[.38,-.66],[-.75,.1],[-.72,-.3],[-.38,-.66]]){ctx.moveTo(0,s*.38);ctx.lineTo(x*s,y*s);}ctx.stroke();ctx.restore();
 ctx.strokeStyle='#72816925';ctx.beginPath();ctx.ellipse(w*.5,h*.87,w*.33,h*.025,0,0,6.283);ctx.stroke();
}
function toys(ctx,w,h,id){
 const r=rng(87);ctx.globalCompositeOperation='lighter';
 if(id==='fireworks'){
  for(let k=0;k<3;k++){
   const x=w*[.30,.65,.48][k],y=h*[.32,.41,.67][k],radius=h*[.23,.19,.11][k],col=['#e5bd81','#c499bd','#93c4dc'][k];
   for(let i=0;i<100;i++){const a=i/100*Math.PI*2,rr=radius*(.65+r()*.35);ctx.globalAlpha=.5;ctx.strokeStyle=col;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*rr*.7,y+Math.sin(a)*rr*.7);ctx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);ctx.stroke();point(ctx,x+Math.cos(a)*rr,y+Math.sin(a)*rr,.7+r()*.7,col,.85);}
  }
 }else if(id==='stardraw'){
  const pts=[[.16,.64],[.28,.40],[.43,.53],[.55,.28],[.69,.43],[.85,.37],[.76,.70]];
  ctx.globalAlpha=.5;ctx.strokeStyle='#c4b8e2';ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h));ctx.stroke();
  pts.forEach(([x,y])=>{star(ctx,x*w,y*h,9,.85);point(ctx,x*w,y*h,2,'#dac9f4',.9);});
 }else{
  for(let k=0;k<6;k++){
   const x=w*(.18+k*.13),y=h*(.4+(k%3)*.16),rad=17+(k%2)*8;
   ctx.strokeStyle='#8cb599';ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+5,y+65);ctx.stroke();
   for(let j=0;j<7;j++){const a=j/7*Math.PI*2;for(let i=0;i<35;i++){const u=i/35*Math.PI*2,rr=rad*(.6+.3*Math.cos(u)),side=rad*.23*Math.sin(u);point(ctx,x+Math.cos(a)*rr-Math.sin(a)*side,y+Math.sin(a)*rr+Math.cos(a)*side,.65,k%2?'#d3c4b0':'#b2d2a3',.8);}}
   point(ctx,x,y,1.8,'#ede8bd',.9);
  }
 }
 for(let i=0;i<45;i++)point(ctx,r()*w,r()*h,.5+r()*.7,'#d4dec0',.14+r()*.25);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
export function drawArt(canvas,id,time=8,hero=false){
 const {ctx,w,h}=setup(canvas);
 const bgs={christmas:'#17231b',rose:'#2c1b24',maple:'#242b22',fireworks:'#19212a',stardraw:'#202033',firefly:'#18271e'};
 ctx.fillStyle=bgs[id]||'#1e261e';ctx.fillRect(0,0,w,h);
 if(id==='christmas')tree(ctx,w,h,time,hero);else if(id==='rose')rose(ctx,w,h);else if(id==='maple')maple(ctx,w,h);else if(['fireworks','stardraw','firefly'].includes(id))toys(ctx,w,h,id);else seal(ctx,w,h,id);
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}

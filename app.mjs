import {works,categories,selectWorks} from './catalog.mjs';
import {drawArt} from './art.mjs';
const $=s=>document.querySelector(s);
$('#work-count').textContent=String(works.length).padStart(2,'0');
const params=new URLSearchParams(location.search);
let category=categories.includes(params.get('category'))?params.get('category'):'全部';
$('#search').value=params.get('q')||'';
const filters=$('.filters');
for(const name of categories){
 const button=document.createElement('button');button.type='button';button.className='filter';button.textContent=name;
 button.dataset.category=name;button.setAttribute('aria-pressed',String(name===category));
 button.addEventListener('click',()=>{category=name;render();});filters.append(button);
}
function render(){
 const query=$('#search').value,items=selectWorks(works,category,query);
 filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
 const container=$('#works');container.replaceChildren();
 for(const w of items){
  const article=document.createElement('article');article.className='work';
  const n=String(works.indexOf(w)+1).padStart(2,'0');
  article.innerHTML=`<a class="work-cover" href="play.html?id=${w.id}" aria-label="游玩${w.title}"><canvas data-art="${w.id}" aria-hidden="true"></canvas><span class="cover-index">NO. ${n}</span><span class="cover-open" aria-hidden="true">↗</span></a><div class="work-meta"><h3><a href="play.html?id=${w.id}">${w.title}</a></h3><span>${w.category}</span></div><p class="work-description">${w.description}</p><div class="work-actions"><a class="play-link" href="play.html?id=${w.id}">立即游玩 <span aria-hidden="true">↗</span></a><a class="download-link" href="${w.download}" download>下载离线版 ↓</a></div>`;
  container.append(article);
 }
 $('#empty').hidden=items.length>0;
 $('#result-status').textContent=`${category==='全部'?'全部作品':category} · ${items.length} 件${query?' · 搜索结果':''}`;
 const url=new URL(location.href);url.search='';
 if(category!=='全部')url.searchParams.set('category',category);
 if(query)url.searchParams.set('q',query);
 history.replaceState(null,'',url);
 requestAnimationFrame(()=>container.querySelectorAll('canvas').forEach(cv=>drawArt(cv,cv.dataset.art)));
}
$('#search').addEventListener('input',render);
$('#clear').addEventListener('click',()=>{category='全部';$('#search').value='';render();$('#search').focus();});
$('#random').addEventListener('click',()=>{
 const value=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
 location.href=`play.html?id=${works[Math.floor(value*works.length)].id}`;
});
render();
const hero=$('#hero-canvas'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let visible=true,raf=0,time=8,last=performance.now();
function animate(now){
 raf=0;const dt=Math.min(50,now-last)/1000;last=now;
 if(visible&&!document.hidden&&!reduced.matches){time+=dt;drawArt(hero,'christmas',time,true);}
 if(!reduced.matches)raf=requestAnimationFrame(animate);
}
drawArt(hero,'christmas',time,true);
if(!reduced.matches)raf=requestAnimationFrame(animate);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{threshold:.02}).observe(hero);
reduced.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;last=performance.now();drawArt(hero,'christmas',time,true);if(!reduced.matches)raf=requestAnimationFrame(animate);});
let resizeTimer;
addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{
 document.querySelectorAll('canvas[data-art]').forEach(cv=>drawArt(cv,cv.dataset.art));drawArt(hero,'christmas',time,true);
},100);});

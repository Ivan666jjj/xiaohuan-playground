import {findWork} from './catalog.mjs';
const params=new URLSearchParams(location.search),work=findWork(params.get('id'));
if(!work){
 document.querySelector('.player-bar').hidden=true;
 document.querySelector('.player-info').hidden=true;
 const main=document.querySelector('main');
 main.className='player-error';
 main.innerHTML='<h1>这个小玩具不在展厅里。</h1><p>可能是链接写错了，回到游乐场找找吧。</p><a class="button primary" href="./#collection">回到作品集</a>';
 document.title='作品未找到 · 小焕的创意游乐场';
}else{
 document.title=work.title+' · 小焕的创意游乐场';
 document.querySelector('#title').textContent=work.title;
 document.querySelector('#guide').textContent=work.guide;
 document.querySelector('#source').href=work.source;
 document.querySelector('#download').href=work.download;
 const select=document.querySelector('#variant'),frame=document.querySelector('#frame'),loading=document.querySelector('#loading');
 work.variants.forEach((v,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=v.name;select.append(o);});
 const initial=Number(params.get('version')||0);
 select.value=Number.isInteger(initial)&&initial>=0&&initial<work.variants.length?String(initial):'0';
 function load(){
  loading.hidden=false;
  const v=work.variants[Number(select.value)];
  frame.title=work.title+' · '+v.name;
  frame.src=v.path;
  const url=new URL(location.href);url.searchParams.set('version',select.value);
  history.replaceState(null,'',url);
 }
 frame.addEventListener('load',()=>{loading.hidden=true;});
 select.addEventListener('change',load);load();
 document.querySelector('#fullscreen').addEventListener('click',async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else await document.querySelector('#frame-shell').requestFullscreen();
  }catch{document.querySelector('#fullscreen').textContent='浏览器不支持全屏';}
 });
}

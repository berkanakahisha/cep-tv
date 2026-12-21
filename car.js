'use strict';
(()=>{
const car=$('car'),grid=$('carGrid'),title=$('carTitle'),back=$('carBack'),more=$('carMore'),bar=$('carBar'),now=$('carNow');
const LABEL={fav:'★ Favoriler',canli:'Canlı TV',film:'Filmler',dizi:'Diziler'};
const PAGE=60;
let state='home',cType='canli',cGroup=null,cLimit=PAGE,active=false;
const items=(t,g)=>channels.filter(c=>inType(c,t)&&(g==null||c.group===g));
function groupCounts(t){const m=new Map();for(const c of channels)if(inType(c,t))m.set(c.group,(m.get(c.group)||0)+1);return [...m].sort((a,b)=>a[0].localeCompare(b[0],'tr'));}
function tile(text,sub,onclick,cls){const b=document.createElement('button');b.type='button';b.className='tile'+(cls?' '+cls:'');const t=document.createElement('span');t.className='t';t.textContent=text;b.append(t);if(sub!=null){const s=document.createElement('small');s.textContent=sub;b.append(s);}b.onclick=onclick;return b;}
function show(s){state=s;cLimit=PAGE;draw();grid.scrollTop=0;}
function openType(t){cType=t;cGroup=null;if(t==='fav'||groupCounts(t).length<=1)show('list');else show('groups');}
function draw(){
 if(!active)return;
 const f=document.createDocumentFragment();more.hidden=true;
 if(state==='home'){
  title.textContent='Araç modu';back.hidden=true;grid.className='car-grid home';
  const n=updateTypes();
  for(const t of ['fav','canli','film','dizi']){const b=tile(LABEL[t],n[t].toLocaleString('tr'),()=>openType(t),'big');b.disabled=!n[t];f.append(b);}
  if(!channels.length){const p=document.createElement('p');p.className='car-empty';p.textContent='Önce listeni yükle. Araç modundan çıkıp “M3U seç” ya da link ile ekleyebilirsin.';f.append(p);}
 }else if(state==='groups'){
  title.textContent=LABEL[cType];back.hidden=false;grid.className='car-grid';
  const gs=groupCounts(cType);let total=0;for(const g of gs)total+=g[1];
  f.append(tile('Tümü',total.toLocaleString('tr'),()=>{cGroup=null;show('list');},'all'));
  for(const [g,n] of gs.slice(0,cLimit))f.append(tile(g||'Diğer',n.toLocaleString('tr'),()=>{cGroup=g;show('list');}));
  more.hidden=gs.length<=cLimit;
 }else{
  title.textContent=cGroup??LABEL[cType];back.hidden=false;grid.className='car-grid';
  const list=items(cType,cGroup);
  for(const c of list.slice(0,cLimit)){const b=tile(c.name,null,()=>{ctx=list.map(x=>x.i);startPlay(c.i);});if(favs.has(c.url))b.classList.add('is-fav');f.append(b);}
  if(!list.length){const p=document.createElement('p');p.className='car-empty';p.textContent=cType==='fav'?'Henüz favorin yok. Kanal açıkken ☆ düğmesiyle ekleyebilirsin.':'Bu bölüm boş.';f.append(p);}
  more.hidden=list.length<=cLimit;
 }
 grid.replaceChildren(f);
}
function startPlay(i){document.body.classList.add('car-playing');car.hidden=true;bar.hidden=false;play(i);}
function toList(){stop();document.body.classList.remove('car-playing');bar.hidden=true;car.hidden=false;draw();}
function enter(){active=true;document.body.classList.add('car');car.hidden=false;bar.hidden=true;show('home');store.set('car',1);}
function exit(){active=false;document.body.classList.remove('car','car-playing');car.hidden=true;bar.hidden=true;store.set('car',0);render();}
back.onclick=()=>{if(state==='list'&&cType!=='fav'&&groupCounts(cType).length>1)show('groups');else show('home');};
more.onclick=()=>{cLimit+=PAGE;draw();};
$('carMode').onclick=enter;$('carExit').onclick=exit;
$('cPrev').onclick=()=>step(-1);$('cNext').onclick=()=>step(1);$('cList').onclick=toList;
$('cAudio').onclick=()=>setAudio(!audioOnly);$('cFav').onclick=()=>{if(selected!==null)toggleFav(channels[selected]);};
$('cExit').onclick=()=>{bar.hidden=true;exit();};
window.carOnPlay=c=>{now.textContent=c.name;const one=ctx.length<2;$('cPrev').disabled=one;$('cNext').disabled=one;};
window.carRefresh=()=>{if(active&&!document.body.classList.contains('car-playing'))draw();};
window.carFavChanged=()=>{if(active&&!document.body.classList.contains('car-playing'))draw();};
new MutationObserver(()=>{$('carState').textContent=$('badge').textContent;}).observe($('badge'),{childList:true,characterData:true,subtree:true});
store.get('car').then(v=>{if(v===1)enter();});
})();

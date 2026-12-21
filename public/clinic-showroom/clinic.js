'use strict';
const $ = s => document.querySelector(s);
const root = $('.canvas'), drawer = $('.drawer'), list = $('.drawer-body');
const products = cats.flatMap(g => g.items);
const find = id => products.find(p => p.id === id);
// A temporary preview-server or network failure should not leave a broken icon.
// Keep every fallback tied to the very same product, never a different model.
document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  const url = new URL(img.src, location.href);
  const match = url.pathname.match(/^(?:\/clinic-showroom)?\/thumb\/([^/]+)\.webp$/);
  if (!match || !find(match[1])) return;
  const attempt = Number(img.dataset.retry || '0');
  const id = match[1];
  const alternatives = [`/thumb/${id}.webp?retry=1`, `/clinic-showroom/thumb/${id}.webp?retry=2`];
  if (attempt < alternatives.length) { img.dataset.retry = String(attempt+1); img.src = alternatives[attempt]; }
  else { img.alt = 'Image unavailable'; img.removeAttribute('src'); }
}, true);
const iconPaths = {
  bookmark: 'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',
  arrow: 'M5 12H19M13 6L19 12L13 18',
  back: 'M19 12H5M11 6L5 12L11 18',
  next: 'M9 6L15 12L9 18',
  out: 'M5 19L19 5M6 5H19V18',
  plus: 'M5 12H19M12 5V19',
  cross: 'M5 5L19 19M5 19L19 5',
  search:'M17 17L21.5 21.5M18.5 10.5A8 8 0 1 1 2.5 10.5A8 8 0 1 1 18.5 10.5Z',
  box:'M12 2L22 7.3V17L12 22L2 17V7.3ZM2 7.3L12 12.6L22 7.3M12 12.6V22',
  eye:'M2 12Q12 -4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
  hidden:'M3 3L21 21M9 5Q16 3 22 12L19 16M15 19Q8 21 2 12L5 8M10 10A3 3 0 0 0 14 14',
  expand:'M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15',
  contract:'M3 9H9V3M15 3V9H21M3 15H9V21M15 21V15H21',
  grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
  play:'M7 4L20 12L7 20Z',
  pause:'M8 5V19M16 5V19',
  check:'M4 12L9 17L20 6'
};
const icon = (name, size = 19) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${iconPaths[name]}"/></svg>`;
const areas = [
  {name:'Dental chairs', short:'Dental chairs', cats:['chairs'], spot:[46,61], hit:[31,37], hero:'chair-chamundi-plus'},
  {name:'Imaging', short:'Imaging & digital', cats:['imaging'], spot:[24.6,35.5], hit:[15,19], hero:'intraoral-camera'},
  {name:'Handpieces & motors', short:'Handpieces & motors', cats:['handpieces'], spot:[65,49], hit:[10,10], hero:'air-motor'},
  {name:'Sterilization', short:'Sterilization', cats:['sterilization'], spot:[89,38], hit:[13,23], hero:'uv-chamber'},
  {name:'Clinic essentials', short:'Clinic essentials', cats:['infrastructure'], spot:[83.3,69], hit:[15,21], hero:'dental-trolley'},
  {name:'Endodontics', short:'Endodontics', cats:['endo'], spot:[55,30], hit:[6,16], hero:'endo-motor-wireless'},
  {name:'Restorative', short:'Restorative', cats:['restorative'], spot:[77.6,36.6], hit:[6.4,14], hero:'curing-light'},
  {name:'Surgery & laser', short:'Surgery & laser', cats:['surgery'], spot:[83.3,53], hit:[9,14], hero:'laser-lx16'},
  {name:'X-ray & RVG', short:'X-ray & RVG', cats:['xray'], spot:[71.4,79.5], hit:[13.8,26], hero:'woodpecker-ai-ray'},
  {name:'Dental stools',short:'Dental stools',cats:['stools'],spot:[28,68],hit:[14,31],hero:'confident-surgi-stool'},
  {name:'Dental operating lights',short:'Operating lights',cats:['lights'],spot:[38.6,33.1],hit:[9.6,9.4],hero:'light-6-round'}
];
const compact = window.matchMedia('(max-width: 760px), (max-aspect-ratio: 10/11)');
let view = null, product = null, query = '', filter = '', scroll = 0, origin, expanded = false;
let saved = new Set();
const key = 'provident-clinic-shortlist-v1';
try {saved = new Set(JSON.parse(localStorage.getItem(key) || '[]').filter(find));} catch {}
$('#catCount').textContent = cats.length + ' categories';
$('#browse').innerHTML = `Browse all products ${icon('arrow',21)}`;
const jump=$('#areaSelect');
jump.innerHTML='<option value="" disabled selected>Choose a category</option>'+areas.map((a,i)=>`<option value="${i}">${a.name}</option>`).join('');
jump.onchange=()=>{const area=jump.value; jump.value=''; show(area,jump);};
$('.return').innerHTML = icon('back') + ' Back to clinic';
$('.view-name').innerHTML = icon('box',17) + ' Concept view';
const chairViews = [
  {id:'chair-chamundi-plus',src:'overview-teal.webp',colour:'#12605b',finish:'Deep teal'},
  {id:'chair-meenakshi',src:'overview-blue.webp',colour:'#1282c3',finish:'Ocean blue'},
  {id:'chair-chamundi-magic',src:'overview-red.webp',colour:'#c22a32',finish:'Ruby red'}
];
let chairId=chairViews[0].id, roomChairId=chairId;
function chooseChair(id) {
  if(find(id)?.cat!=='chairs')return;
  chairId=id;
  if(!chairViews.some(c=>c.id===id)||roomChairId===id)return;
  roomChairId=id;
  const image=$('.room-view');
  image.src=chairViews.find(c=>c.id===id).src;
  image.alt='Clinic concept featuring the '+find(id).name;
  positionHotspots();
}
function showMarkers(visible){
  root.classList.toggle('clean',!visible);
  const button=$('[data-action="markers"]');
  button.innerHTML=icon(visible?'hidden':'eye',17)+(visible?'Hide hotspots':'Show hotspots');
  button.title=visible?'Hide equipment hotspots':'Show equipment hotspots';
  button.setAttribute('aria-label','Equipment hotspots');
  button.setAttribute('aria-pressed',String(visible));
}
showMarkers(false);
function setExpanded(next) {
  expanded = next;
  root.classList.toggle('expanded', next);
  const btn = $('[data-action="expand"]');
  btn.innerHTML = icon(next?'contract':'expand');
  btn.setAttribute('aria-label', next?'Return to standard view':'Expand clinic view');
  btn.setAttribute('aria-pressed', String(next));
  if (!view) $('.intro').inert = next && !compact.matches;
}
setExpanded(false);

function roomVariant(){return roomChairId==='chair-meenakshi'?'blue':roomChairId==='chair-chamundi-magic'?'red':'teal';}
function areaGeometry(i){
  const a=areas[i];
  return (typeof overviewGeometry!=='undefined'&&overviewGeometry[roomVariant()]?.[i])||[...a.spot,...a.hit];
}
function positionHotspots(){
  $('.markers').innerHTML=areas.map((a,i)=>{
    const [cx,cy,cw,ch]=areaGeometry(i);
    return `<button type="button" class="hotspot${a.cats[0]==='stools'?' stool-hotspot':''}" data-action="area" data-area="${i}" style="--hx:${cx}%;--hy:${cy}%;--hw:${cw}%;--hh:${ch}%" aria-label="Explore ${a.name}"><span class="hotspot-indicator" aria-hidden="true"></span><span class="hotspot-tip">${a.name} ${icon('out',13)}</span></button>`;
  }).join('');
}
positionHotspots();
$('.lines').replaceChildren();
$('.category-rail').style.setProperty('--area-count',areas.length);
$('.category-rail').innerHTML=areas.map((a,i)=>{
  const count=cats.find(c=>c.id===a.cats[0]).items.length;
  return `<button type="button" class="category-link" data-action="area" data-area="${i}" aria-label="${a.name}, ${count} models"><span><small>${count} models</small><strong>${a.short}</strong></span>${icon('out',14)}</button>`;
}).join('');
function highlightArea(area,on){root.dataset.highlight=on?String(area):'';}
for(const event of ['pointerover','focusin']){
  root.addEventListener(event,e=>{
    const target=e.target.closest?.('[data-area]');
    if(target&&!root.classList.contains('is-open'))highlightArea(target.dataset.area,true);
  });
}
for(const event of ['pointerout','focusout']){
  root.addEventListener(event,e=>{
    const target=e.target.closest?.('[data-area]');
    if(target&&!target.contains(e.relatedTarget))highlightArea(target.dataset.area,false);
  });
}
function activeMarks(){return Array.from(root.querySelectorAll('[data-area]'));}
function updateCount(){
  const n=saved.size;
  $('.shortlist').innerHTML = `${icon('bookmark',17)} Shortlist <b>${n}</b>`;
  if ($('.nav-saved')) $('.nav-saved').innerHTML = `${icon('bookmark',17)} Shortlist (${n})`;
}
updateCount();

function textHeading(name) {
  const parts=name.split(' '), accent=parts.pop();
  return parts.join(' ') + ' <em>'+accent+'</em>';
}
function saveButton(p, long=false) {
  const on=saved.has(p.id);
  const label=on?'Remove '+p.name+' from shortlist':'Save '+p.name;
  return `<button data-action="save" class="save ${long?'long':''}" aria-label="${label}" title="${label}" data-id="${p.id}" aria-pressed="${on}">${icon('bookmark',19)}${long?(on?'Saved':'Shortlist'):''}</button>`;
}
function renderList(){
  const search = query.toLowerCase().trim();
  const groups = cats.filter(c => (!filter||filter===c.id))
    .map(c => ({...c,items:c.items.filter(p => (view!=='saved'||saved.has(p.id)) &&
      search.split(/\s+/).every(w => [p.name,c.name,...p.features].join(' ').toLowerCase().includes(w)))}))
    .filter(c => c.items.length);
  if (!groups.length) {
    $('.entries').innerHTML = view==='saved' ?
      `<div class="empty">${icon('bookmark',30)}<h3>Your shortlist is empty</h3><p>Use the bookmark next to a model to save it here.</p><button data-action="all" class="light">Browse equipment ${icon('arrow')}</button></div>` :
      '<div class="empty"><h3>No matches</h3><button class="light" data-action="clear">Clear search and filters</button></div>';
    return;
  }
  $('.entries').innerHTML = groups.map(g =>
    `<section><h3 class="sub">${g.name} <span>${g.items.length}</span></h3>
    ${g.items.map(p=>`<div class="result">
      <button class="item" data-action="detail" data-id="${p.id}" ${p.id===chairId?'aria-current="true"':''}>
        <span class="product-pic"><img loading="lazy" decoding="async" src="thumb/${p.id}.webp" alt=""></span>
        <span class="desc"><strong>${p.name.replace(' Chair Unit','')}</strong><small>${p.id===roomChairId?'Shown in the room':p.features[p.cat==='chairs'?1:0]}</small></span>
        ${icon('next',15)}
      </button>${saveButton(p)}
    </div>`).join('')}</section>`).join('');
}
function setEnd() {
  const count=saved.size;
  const msg=product ? 'Hello Provident, could you share the price and details for the '+product.name+(currentStoolShade(product.id)?' in '+currentStoolShade(product.id).name+' (shade '+currentStoolShade(product.id).code+')':'')+'?' :
    view==='saved' ? 'Hello Provident, could you send a quote for the following equipment?\n'+[...saved].map(id=>'• '+find(id).name).join('\n') :
    'Hello Provident, could you help me choose equipment for my clinic'+(areas[view]?'? I am interested in '+areas[view].name.toLowerCase()+'.':'?');
  const request=product ? 'Ask price on WhatsApp' : view==='saved'?'Get quote on WhatsApp':'Ask on WhatsApp';
  const end=$('.drawer-end');
  end.hidden=view==='saved' && !count && !product;
  end.innerHTML=(product ? saveButton(product,true):'')+(count&&view!=='saved'&&!product ?
    `<button class="primary" data-action="saved">Review shortlist (${count}) ${icon('arrow')}</button>`:
    `<a class="primary" target="_blank" rel="noopener" href="https://wa.me/${phone}?text=${encodeURIComponent(msg)}">${request} ${icon('out',17)}</a>`);
}
function topBar(){
  const left = product && !areas[view] ? `<button data-action="back">${icon('back')} Back</button>` :
    view==='all' ? `<button data-action="close">${icon('back')} Clinic</button>` :
    `<button data-action="all">${icon('grid',16)} All products</button>`;
  $('.navbar').innerHTML=left+`<div></div>${view==='saved'?'':'<button class="nav-saved" data-action="saved"></button>'}
    <button class="round" data-action="close" aria-label="Close panel">${icon('cross')}</button>`;
  updateCount();
}
function draw(){
  topBar();
  const group=areas[view];
  if(group) {
    series.render();
  } else if(product) {
    const p=product;
    list.innerHTML=`<div class="detail">
      <div class="hero-product"><img src="p/${p.id}.webp" alt="${p.name}">
        ${p.clinic?`<button data-action="photo" class="light" aria-pressed="false">View in clinic ${icon('box',16)}</button>`:''}
      </div>
      <div class="sub">${cats.find(g=>g.id===p.cat).name}</div>
      <h2 tabindex="-1">${textHeading(p.name.replace(' Chair Unit',''))}</h2>
      <ul>${p.features.map(f=>`<li>${icon('check',17)} ${f}</li>`).join('')}</ul>
    </div>`;
  } else {
    const heading=view==='saved'?'My shortlist':'All products';
    list.innerHTML=`<h2 tabindex="-1">${textHeading(heading)}</h2>
      ${view==='all'?'<a class="primary spare-catalog-link" href="/products/?category=spares" target="_top">Browse dental spare parts ↗</a>':''}
      ${view==='all'?`<div class="filters">
        <label>${icon('search',17)}<input type="search" placeholder="Search equipment" aria-label="Search equipment"></label>
        <select aria-label="Filter by category"><option value="">All categories</option>${cats.map(g=>`<option value="${g.id}">${g.name}</option>`).join('')}</select></div>`:''}
      <div class="entries"></div>`;
    if($('input')){
      const search=$('input'), select=$('.filters select');
      search.value=query; select.value=filter;
      search.oninput=()=>{query=search.value; renderList();list.scrollTop=0;};
      select.onchange=()=>{filter=select.value;renderList();list.scrollTop=0;};
    }
    renderList();
  }
  setEnd();
  list.scrollTop=product ? 0 : scroll;
  const first=view==='all'&&!product ? $('input') : $('h2');
  first.focus({preventScroll:true});
}
function adjust(){
  const shown=view!==null;
  for(const sel of ['.bar','.intro','.tools','.category-rail']) $(sel).inert=shown;
  $('.scene').inert=shown&&(compact.matches||!!areas[view]);
  $('.return').inert=!shown||compact.matches||!!areas[view];
  if(!shown) setExpanded(expanded);
}
compact.addEventListener('change', adjust);
adjust();
function show(which,btn,sku){
  if(view===null) origin=btn;
  const area=areas[which], prev=view;
  if(areas[prev]) series.stop();
  if(!area && areas[prev]) tour.reset();
  root.classList.toggle('touring',!!area);
  view=which; product=null; query=''; filter=''; scroll=0;
  if(area) series.open(area.cats[0],sku,area.cats[0]==='chairs'?chairId:area.hero);
  activeMarks().forEach(m=>m.setAttribute('aria-pressed',String(m.dataset.area===String(view))));
  highlightArea('',false);
  drawer.hidden=false;
  root.classList.add('is-open');
  window.ClinicEmbed?.syncSize();
  adjust(); draw();
  if(area) tour.visit(Number(which),!!areas[prev]);
}
function dismiss(){
  view=null; product=null;
  root.classList.remove('is-open'); drawer.hidden=true;
  window.ClinicEmbed?.syncSize();
  activeMarks().forEach(m=>m.removeAttribute('aria-pressed'));
  adjust(); origin?.focus({preventScroll:true});
}
function closePanel(){
  if(areas[view]) {series.stop();tour.leave();}
  else dismiss();
}
root.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b) return;
  const {action,id,area}=b.dataset;
  if(areas[view] && (action==='save'||action==='photo')) series.pause();
  if(action==='markers') showMarkers(root.classList.contains('clean'));
  if(action==='expand') setExpanded(!expanded);
  if(action==='close') closePanel();
  if(action==='area') show(area,b,b.dataset.sku);
  if(action==='all'||action==='saved') show(action,b);
  if(action==='clear'){query=filter='';scroll=0;draw();}
  if(action==='detail'){
    const selected=find(id);
    const target=areas.findIndex(a=>a.cats.includes(selected.cat));
    if(target>=0)show(String(target),b,id);
  }
  if(action==='back'){
    const was=product.id;
    product=null;draw();

    document.querySelector('.item[data-id="'+was+'"]')?.focus({preventScroll:true});
  }
  if(action==='photo'){
    if(areas[view]) return tour.togglePhoto();
    const image=$('.hero-product img'), on=b.getAttribute('aria-pressed')!=='true';
    image.src=on?'.'+product.clinic:'p/'+product.id+'.webp';
    image.alt=product.name+(on?' in an illustrative clinic setting':'');
    image.classList.toggle('photo',on);
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML=on?'Show product '+icon('box',16):'View in clinic '+icon('box',16);
  }
  if(action==='save'){
    if(saved.has(id))saved.delete(id);else saved.add(id);
    try{localStorage.setItem(key,JSON.stringify([...saved]));}catch{}
    $('#notice').textContent=find(id).name+(saved.has(id)?' added to shortlist':' removed from shortlist');
    if(!product && view==='saved')renderList();
    else if(!product)b.outerHTML=saveButton(find(id));
    setEnd();updateCount();
    (document.querySelector('.save[data-id="'+id+'"]')||$('h2')).focus({preventScroll:true});
  }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(view!==null) closePanel();
    else if(expanded)setExpanded(false);
  }
});



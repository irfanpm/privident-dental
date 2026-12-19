'use strict';

// One selection per clinic area. Returning to an area restores the last model.
const series = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const last = new Map();
  const delay = 6000;
  let group, at, auto, timer, gesture;
  const pad = n=>String(n).padStart(2,'0');
  function open(cat,sku,representative) {
    group=cats.find(g=>g.id===cat);
    at=sku||representative?Math.max(0,group.items.findIndex(p=>p.id===(sku||representative))):(last.get(cat)??0);
    product=group.items[at];
    auto=!sku && cat!=='chairs' && !reduced.matches;
    last.set(cat,at);
    if(cat==='chairs')chooseChair(product.id);
  }
  function render(){
    const chairs=group.id==='chairs';
    const controls=chairs?
      `<div class="finishes"><div class="swatches" role="group" aria-label="Chair colour">
      ${chairViews.map((c,i)=>`<button type="button" data-model="${i}" aria-label="${c.finish}, ${find(c.id).name}" title="${c.finish}" style="--colour:${c.colour}"></button>`).join('')}
      </div><div class="choice"><small>Chair colour</small><strong></strong></div></div>`:
      `<div class="model-select">
        <div class="model-row">
          <span>Model <strong></strong> / ${pad(group.items.length)}</span>
          <button data-cycle aria-label="Pause models"></button>
          <button data-step="-1" aria-label="Previous model">${icon('back',18)}</button>
          <button data-step="1" aria-label="Next model">${icon('arrow',18)}</button>
        </div>
        <div class="model-strip" role="group" aria-label="Choose a model">
        ${group.items.map((p,i)=>`<button data-model="${i}" aria-label="${p.name}" title="${p.name}"><img decoding="async" src="thumb/${p.id}.webp" alt=""></button>`).join('')}
        </div>
      </div>`;
    const rows=Math.max(...group.items.map(p=>p.features.length));
    list.innerHTML=`<section class="model-info ${chairs?'':'multiple'}" style="--rows:${rows}">
      <div class="model-group">${group.name}</div>
      <h2 tabindex="-1"></h2>
      ${controls}
      <ul></ul>
    </section>`;
    details();
    syncTimer();
  }
  function details(){
    const heading=$('.model-info h2');
    heading.innerHTML=textHeading(product.name.replace(' Chair Unit',''));
    const facts=$('.model-info ul');
    facts.innerHTML=product.features.map(f=>`<li>${icon('check',17)}${f}</li>`).join('');
    for(const b of list.querySelectorAll('[data-model]'))b.setAttribute('aria-pressed',String(Number(b.dataset.model)===at));
    if(group.id==='chairs') $('.choice strong').textContent=chairViews.find(c=>c.id===product.id).finish;
    else $('.model-row strong').textContent=pad(at+1);
    if(!reduced.matches)for(const el of [heading,facts]){
      el.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:340,easing:'ease-out'});
    }
  }
  function syncTimer(){
    clearTimeout(timer);
    const button=$('[data-cycle]');
    if(!button)return;
    const playing=auto && !document.hidden && root.classList.contains('arrived');
    button.innerHTML=icon(auto?'pause':'play',16);
    button.title=auto?'Pause models':'Play models';
    button.setAttribute('aria-label',button.title);
    if(playing){
      const bar=document.createElement('i');
      bar.style.animationDuration=delay+'ms';
      button.append(bar);
      timer=setTimeout(()=>select(at+1,false),delay);
    }
  }
  function pause(){
    auto=false;
    syncTimer();
  }
  function stop(){
    clearTimeout(timer);
    group=null;
    auto=false;
    gesture=null;
  }
  function select(i,manual=true){
    if(!group || !root.classList.contains('arrived'))return;
    if(manual) pause();
    const n=group.items.length;
    at=(i+n)%n;
    last.set(group.id,at);
    product=group.items[at];
    if(group.id==='chairs')chooseChair(product.id);
    details();
    setEnd();
    tour.model(product);
    if(manual)$('#notice').textContent=product.name;
    syncTimer();
  }
  list.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!group||!b)return;
    if(b.hasAttribute('data-cycle')){
      auto=!auto;
      syncTimer();
    }else if(b.dataset.step)select(at+Number(b.dataset.step));
    else if(b.dataset.model!==undefined)select(Number(b.dataset.model));
  });
  const photos=$('.photos');
  photos.addEventListener('pointerdown',e=>{
    if(!group || !e.isPrimary || e.button!==0)return;
    gesture=[e.clientX,e.clientY];
    photos.setPointerCapture(e.pointerId);
    pause();
  });
  photos.addEventListener('pointerup',e=>{
    if(!gesture || !e.isPrimary)return;
    const dx=e.clientX-gesture[0],dy=e.clientY-gesture[1];
    gesture=null;
    if(Math.abs(dx)>35 && Math.abs(dx)>Math.abs(dy)*1.4) select(at+(dx>0?-1:1));
  });
  photos.addEventListener('pointercancel',()=>{gesture=null});
  document.addEventListener('keydown',e=>{
    if(!group || e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      select(at+(e.key==='ArrowRight'?1:-1));
    }
  });
  document.addEventListener('visibilitychange',()=>{if(group)syncTimer()});
  reduced.addEventListener('change',()=>{if(group&&reduced.matches)pause()});
  for(const event of ['pointerenter','focusin','pointerdown']){
    $('.drawer-end').addEventListener(event,()=>{if(group && auto)pause()});
  }
  return {open,render,pause,stop,ready:syncTimer};
})();


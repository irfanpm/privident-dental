'use strict';

// The room and each detail are separate camera framings. Match the scale and
// centre of the selected object at the cut, independently of the window size.
const tour = (() => {
  const camera=$('.camera'), lens=$('.lens'), photos=$('.photos'), room=$('.model');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const frames=[
    {center:[47,55],   width:.319, fill:.64, y:.5},
    {center:[24.7,35], width:.131, fill:.74, y:.44},
    {center:[64.3,51], width:.095, fill:.59, y:.44},
    {center:[89,38],  width:.119, fill:.62, y:.5},
    {center:[83.5,67], width:.146, fill:.59, y:.54},
    {center:[55,32],   width:.072, fill:.52, y:.53},
    {center:[77,36],   width:.05,  fill:.44, y:.50},
    {center:[83,54],   width:.08,  fill:.55, y:.54},
    {center:[71.4,79.5], width:.132, fill:.60, y:.50},
    {center:[28,68],width:.14,fill:.64,y:.5},
    {center:[38.6,33.1],width:.084,fill:.68,y:.46},
  ];
  // The surface stays put for the entire category. Only its foreground changes.
  const surfaces=['chair','monitor','tray','counter','floor','counter','counter','tray','counter','floor','chair'];
  // Frame the complete scene, not a transparent catalogue cutout pasted onto furniture.
  const positions={
    'endo-motor-wireless':66, 'endo-motor':63, 'endo-mate-dt':78, 'endo-pace-pro':90,
    'apex-locator':65, 'rvg-sensor':6, 'i-sensor':79, 'intraoral-camera':57,
    'air-motor':82, 'straight-handpiece':70, 'contra-angle':51, 'portable-turbine':50,
    'portable-unit':42, 'lab-micromotor':39, 'curing-light':65, 'curing-light-1s':58,
    'laser-lx16':62, 'implanter':53, 'uv-chamber':73, 'ultrasonic-cleaner':25,
    'water-distiller':82, 'suction-system':50, 'mobile-suction':47, 'dental-trolley':51,
    'operating-stool':46
  };
  const pad=n=>String(n).padStart(2,'0');
  const exit=$('.exit-tour'), nav=$('.tour-nav'), caption=$('.caption');
  exit.innerHTML=icon('back',17)+' Back to clinic';
  let index=0,showingCutout=false,revision=0;
  let activeAnimations=[];
  function controls(){
    const next=(index+1)%areas.length, prev=(index+areas.length-1)%areas.length;
    nav.innerHTML=`<button data-go="${prev}" aria-label="Previous category, ${areas[prev].name}">${icon('back',18)}</button>
      <span>Area ${pad(index+1)}<i>/</i>${pad(areas.length)}</span>
      <button data-go="${next}" aria-label="Next category, ${areas[next].name}">${icon('arrow',18)}</button>`;
    caption.innerHTML='<span class="view-disclaimer">AI-assisted clinic visualization</span>';
  }
  nav.addEventListener('click', e=>{
    const b=e.target.closest('[data-go]');
    if(b) show(b.dataset.go,b);
  });
  function stage(){
    const kind=surfaces[index];
    photos.dataset.surface=kind;
    photos.dataset.category=product.cat;
    photos.replaceChildren();
    if(kind!=='chair'){
      const bg=new Image();
      bg.className='surface';
      bg.alt='';
      bg.src='station-'+kind+'.webp';
      photos.append(bg);
    }
  }
  const sceneSource=(p)=>p.officialPhoto?'p/'+p.id+'.webp':typeof aiStation!=='undefined'&&aiStation.has(p.id)
    ? 'ai-station/'+p.id+'.webp'
    : (chairViews.find(c=>c.id===p.id)?.src || 'p-clinic/'+p.id+'.webp');
  let warmImage;
  function warmProduct(p,priority='low'){
    if(!p)return;
    const src=sceneSource(p);
    if(warmImage?.src.endsWith('/'+src))return;
    const im=new Image();
    im.fetchPriority=priority;
    im.decoding='async';
    im.src=src;
    warmImage=im;
  }
  function model(p,cutout=false){
    const version=++revision;
    showingCutout=cutout;
    const shot=document.createElement('div');
    shot.dataset.sku=p.id;
    const chair=chairViews.some(c=>c.id===p.id)&&!cutout;
    shot.className='model-shot '+(p.officialPhoto?'catalog-shot official-shot':cutout?'catalog-shot':chair?'chair-shot':'scene-shot');
    const img=new Image();
    img.draggable=false;
    img.fetchPriority='high';
    img.decoding='async';
    img.alt=p.name+(cutout||p.officialPhoto?'':' in a clinic concept');
    const fallback=chair?chairViews.find(c=>c.id===p.id).src:'p-clinic/'+p.id+'.webp';
    const hasNew=typeof aiStation!=='undefined'&&aiStation.has(p.id);
    if(p.officialPhoto){img.src='p/'+p.id+'.webp';}
    else if(hasNew){shot.className='model-shot scene-shot fixed-station';img.src='ai-station/'+p.id+'.webp';if(p.cat==='xray'||p.id.endsWith('-stool'))shot.style.setProperty('--station-image',`url("${img.src}")`);}
    else {
      img.src=fallback;
      if(!chair)img.style.objectPosition=(positions[p.id]??50)+'% 52%';
    }
    shot.append(img);
    const insert=()=>{
      if(version!==revision || camera.hidden)return;
      caption.innerHTML=p.officialPhoto?'<span class="view-disclaimer official-caption">'+(p.photoCaption||'Product reference photo')+'</span>':'<span class="view-disclaimer">AI-assisted clinic visualization</span>';
      photos.querySelector('.outgoing')?.remove();
      const old=photos.querySelector('.model-shot');
      if(old)old.replaceWith(shot);
      else photos.append(shot);
      // Only warm the adjacent model once the selected photo is actually visible.
      if(!navigator.connection?.saveData && !/(^|slow-)2g/.test(navigator.connection?.effectiveType||'')){
        const group=cats.find(c=>c.id===p.cat)?.items;
        if(group?.length>1){
          const next=group[(group.findIndex(item=>item.id===p.id)+1)%group.length];
          if(next?.id!==p.id)warmProduct(next);
        }
      }
      if(!old||reduced.matches)return;
      {
        shot.before(old);
        old.classList.add('outgoing');
        old.setAttribute('aria-hidden','true');
        const fade=old.animate([{opacity:1},{opacity:0}],{duration:330,easing:'ease-out'});
        fade.onfinish=()=>old.remove();
      }
    };
    const ready=()=>{const shade=currentStoolShade(p.id);if(!shade){insert();return;}const source=sceneSource(p);stoolRecolour.render(p.id,source,shade).then(src=>{if(version!==revision)return;img.src=src;img.alt=p.name+' in '+shade.name;shot.style.setProperty('--station-image',`url("${src}")`);return img.decode().then(insert);}).catch(insert);};
    if(img.complete&&img.naturalWidth)ready();
    else img.decode().then(ready).catch(()=>{
      if(version!==revision)return;
      if(p.officialPhoto){
        img.src='/p/'+p.id+'.webp?retry=1';
        img.decode().then(insert).catch(()=>{if(version!==revision)return;img.src='/thumb/'+p.id+'.webp';img.decode().then(insert).catch(()=>{if(version!==revision)return;img.removeAttribute('src');img.alt=p.name+' - image unavailable';insert();});});
      }else if(hasNew){
        shot.className='model-shot '+(chair?'chair-shot':'scene-shot');
        img.style.objectPosition=(positions[p.id]??50)+'% 52%';
        img.src=fallback;
        img.decode().then(insert).catch(()=>{});
      }
    });
  }
  function togglePhoto(){
    if(product)model(product);
  }

  // Each effect uses the same clock so the return trip can reverse precisely.
  function animateCamera(){
    const stool=product.id.endsWith('-stool'); const frame=stool?{width:.14,fill:.64,y:.5}:frames[index], [x,y]=stool?[28,68]:areaGeometry(index);
    const box=$('.scene').getBoundingClientRect(), dest=lens.getBoundingClientRect();
    const screen=camera.getBoundingClientRect(), size=Math.max(screen.width,screen.height);
    const dx=screen.left+screen.width/2-(box.left+box.width*x/100);
    const dy=screen.top+screen.height/2+size*(frame.y-.5)-(box.top+box.height*y/100);
    const zoom=Math.min(11,Math.max(1.45,size*frame.fill/(box.width*frame.width)));
    room.style.transformOrigin=x+'% '+y+'%';
    const move=(offset,travel,scale)=>({
      offset,transform:`translate3d(${dx*travel}px,${dy*travel}px,0) scale(${scale})`
    });
    const duration=1180, toSide=dest.width===screen.width?'translateY(100%)':'translateX(100%)';
    const play=(node,steps)=>node.animate(steps,{duration,fill:'both'});
    // Preserve the room geometry. First track the target, then tighten the field of view.
    const travel=play(room,[
      {...move(0,0,1),easing:'cubic-bezier(.4,0,.68,.55)'},
      {...move(.27,.5,1+(zoom-1)*.32),easing:'cubic-bezier(.27,.4,.44,1)'},
      move(.56,1,zoom),move(1,1,zoom)
    ]);
    const frameIn=play(camera,[
      {offset:0,opacity:0},{offset:.415,opacity:0},
      {offset:.51,opacity:1},{offset:1,opacity:1}
    ]);
    // Fill the screen at the end of the push, then reframe with the moving panel.
    const easing='cubic-bezier(.18,.81,.21,1)';
    const focus=play(lens,[
      {offset:0,width:'100%',height:'100%'},
      {offset:.56,width:'100%',height:'100%',easing},
      {offset:1,width:dest.width+'px',height:dest.height+'px'}
    ]);
    const tray=play(drawer,[
      {offset:0,transform:toSide},{offset:.56,transform:toSide,easing},
      {offset:1,transform:'none'}
    ]);
    const reveal=[$('.camera-bar'),caption].map(el=>play(el,[
      {offset:0,opacity:0},{offset:.68,opacity:0},{offset:.96,opacity:1},{offset:1,opacity:1}
    ]));
    activeAnimations=[travel,frameIn,focus,tray,...reveal];
  }
  function cancelAnimations(){
    for(const a of activeAnimations){a.onfinish=null;a.cancel()}
    activeAnimations=[];
    room.style.transformOrigin='';
  }
  function settle(){
    cancelAnimations();
    root.classList.remove('moving');
    root.classList.add('arrived');
    series.ready();
  }
  function visit(n,swapping){
    warmProduct(product,"high");
    function approach(){
      index=n;showingCutout=false;
      camera.hidden=false;
      camera.inert=false;
      drawer.inert=false;
      controls();
      stage();
      model(product);
      if(reduced.matches){settle();return;}
      root.classList.remove('arrived');
      root.classList.add('moving');
      animateCamera();
      activeAnimations[0].onfinish=settle;
    }
    if(swapping&&!reduced.matches&&root.classList.contains('arrived')){
      root.classList.remove('arrived');
      root.classList.add('moving');
      drawer.inert=true;
      camera.inert=true;
      animateCamera();
      activeAnimations[0].onfinish=()=>{
        cancelAnimations();
        approach();
      };
      for(const a of activeAnimations){
        a.currentTime=a.effect.getTiming().duration;
        a.playbackRate=-2.2;
        a.play();
      }
    }else{
      cancelAnimations();
      approach();
    }
  }
  function reset(){
    cancelAnimations();
    ++revision;
    camera.hidden=true;
    photos.replaceChildren();
    drawer.inert=false;
    root.classList.remove('touring','moving','arrived','leaving');
  }
  function leave(){
    if(root.classList.contains('leaving'))return;
    const finish=()=>{reset();dismiss()};
    if(reduced.matches)return finish();
    if(showingCutout)model(product);
    const returning=activeAnimations.length===0;
    root.classList.remove('arrived');
    root.classList.add('moving','leaving');
    drawer.inert=true;
    camera.inert=true;
    if(returning)animateCamera();
    activeAnimations[0].onfinish=finish;
    for(const a of activeAnimations){
      if(returning)a.currentTime=a.effect.getTiming().duration;
      a.playbackRate=-1.55;
      a.play();
    }
  }
  reduced.addEventListener('change',()=>{
    if(!activeAnimations.length)return;
    if(root.classList.contains('leaving')){reset();dismiss()}
    else settle();
  });
  return {visit,reset,leave,model,togglePhoto};
})();






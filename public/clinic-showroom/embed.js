"use strict";
if (window.parent !== window) {
  const send=(type,delta,input)=>parent.postMessage({source:"provident-clinic",type,delta,input},location.origin);
  const canvas=document.querySelector(".canvas");
  const frame=window.frameElement;
  // The embedded overview should scroll with the page, not inside a second
  // viewport. Keep its vh-based design tied to the host viewport; the tour
  // itself retains the original viewport-sized camera and scrollable drawer.
  function syncSize() {
    if (!frame || !canvas) return;
    const height=parent.innerHeight, width=frame.clientWidth;
    if (!height || !width) return;
    const compact=width<=760 || width/height<=10/11;
    document.documentElement.style.setProperty("--clinic-vh",`${height/100}px`);
    document.documentElement.classList.toggle("embedded-short",width<=520 && height<=720);
    const open=canvas.classList.contains("is-open");
    const next=compact && !open ? `${Math.max(height,Math.ceil(canvas.getBoundingClientRect().height))}px` : "";
    if (frame.style.height!==next) {
      frame.style.height=next;
      // Flush the viewport resize before the camera measures its start/end positions.
      frame.getBoundingClientRect();
      send("layout");
    }
    if (open && document.scrollingElement.scrollTop) document.scrollingElement.scrollTop=0;
  }
  window.ClinicEmbed={syncSize};
  let resizeRaf=0;
  const scheduleSize=()=>{
    if (!resizeRaf) resizeRaf=requestAnimationFrame(()=>{resizeRaf=0;syncSize()});
  };
  new ResizeObserver(scheduleSize).observe(canvas);
  parent.addEventListener("resize",scheduleSize);
  addEventListener("pagehide",e=>{if(!e.persisted)parent.removeEventListener("resize",scheduleSize)});
  addEventListener("pageshow",scheduleSize);
  syncSize();
  function canScroll(target,dy) {
    for (let el=target;el && el!==document.documentElement;el=el.parentElement) {
      if (el.scrollHeight > el.clientHeight+2 && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
        if (dy<0 ? el.scrollTop>1 : el.scrollTop+el.clientHeight<el.scrollHeight-1) return true;
      }
    }
    const doc=document.scrollingElement;
    // A locked mobile document may still report a positive scrollHeight.
    // It cannot consume real wheel/touch input; only the drawer can.
    return doc && !/hidden|clip/.test(getComputedStyle(document.body).overflowY) &&
      !/hidden|clip/.test(getComputedStyle(document.documentElement).overflowY) &&
      (dy<0 ? doc.scrollTop>1 : doc.scrollTop+doc.clientHeight<doc.scrollHeight-1);
  }
  addEventListener("wheel",e=>{
    if(!e.cancelable || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX)>Math.abs(e.deltaY) || canScroll(e.target,e.deltaY))return;
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
    e.preventDefault();send("scroll",delta,"wheel");
  },{passive:false});
  let last;
  // Screen coordinates stay stable as the parent scrolls beneath the finger.
  // Iframe-relative clientY changes when the iframe moves, causing alternating
  // positive and negative deltas on a continuous upward swipe.
  addEventListener("touchstart",e=>{const t=e.touches[0];last=[t.screenX,t.screenY]},{passive:true});
  addEventListener("touchmove",e=>{
    if(e.touches.length!==1||!last)return;
    const t=e.touches[0],dx=last[0]-t.screenX,dy=last[1]-t.screenY;
    last=[t.screenX,t.screenY];
    if(!e.cancelable || Math.abs(dy)<=Math.abs(dx)||canScroll(e.target,dy))return;
    e.preventDefault(); send("scroll",dy,"touch");
  },{passive:false});
  addEventListener("touchend",()=>{last=null},{passive:true});
  addEventListener("touchcancel",()=>{last=null},{passive:true});
  let opened=false;
  new MutationObserver(()=>{
    const next=canvas.classList.contains("is-open");
    if(next!==opened)syncSize();
    if(next&&!opened)send("focus");
    opened=next;
  }).observe(canvas,{attributes:true,attributeFilter:["class"]});
}

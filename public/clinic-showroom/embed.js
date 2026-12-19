"use strict";
if (window.parent !== window) {
  const send=(type,delta)=>parent.postMessage({source:"provident-clinic",type,delta},location.origin);
  function canScroll(target,dy) {
    for (let el=target;el && el!==document.documentElement;el=el.parentElement) {
      if (el.scrollHeight > el.clientHeight+2 && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
        if (dy<0 ? el.scrollTop>1 : el.scrollTop+el.clientHeight<el.scrollHeight-1) return true;
      }
    }
    const doc=document.scrollingElement;
    return doc && (dy<0 ? doc.scrollTop>1 : doc.scrollTop+doc.clientHeight<doc.scrollHeight-1);
  }
  addEventListener("wheel",e=>{
    if(e.ctrlKey || Math.abs(e.deltaX)>Math.abs(e.deltaY) || canScroll(e.target,e.deltaY))return;
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
    e.preventDefault();send("scroll",delta);
  },{passive:false});
  let last;
  addEventListener("touchstart",e=>{const t=e.touches[0];last=[t.clientX,t.clientY]},{passive:true});
  addEventListener("touchmove",e=>{
    if(e.touches.length!==1||!last)return;
    const t=e.touches[0],dx=last[0]-t.clientX,dy=last[1]-t.clientY;
    last=[t.clientX,t.clientY];
    if(Math.abs(dy)<=Math.abs(dx)||canScroll(e.target,dy))return;
    if(e.cancelable)e.preventDefault(); send("scroll",dy);
  },{passive:false});
  const canvas=document.querySelector(".canvas");
  let opened=false;
  new MutationObserver(()=>{
    const next=canvas.classList.contains("is-open");
    if(next&&!opened)send("focus");
    opened=next;
  }).observe(canvas,{attributes:true,attributeFilter:["class"]});
}

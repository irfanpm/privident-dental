'use strict';
// Local, on-demand upholstery previews. RGB changes are limited to the
// originally coloured seat/backrest pixels; the clinic, metal and lighting stay put.
const upholsteryShades=[
  {id:'pink',name:'Pink',code:'019',hex:'#df716d'},
  {id:'red',name:'Red',code:'018',hex:'#b93d3e'},
  {id:'ind-copper',name:'Ind Copper',code:'010',hex:'#a7744d'},
  {id:'purple',name:'Purple',code:'016',hex:'#765473'},
  {id:'sky-blue',name:'Sky Blue',code:'015',hex:'#2869b4'},
  {id:'dark-orange',name:'Dark Orange',code:'013',hex:'#ed7939'},
  {id:'yellow',name:'Yellow',code:'012',hex:'#c8b82c'},
  {id:'sea-green',name:'Sea Green',code:'010',hex:'#649891'},
  {id:'parrot-green',name:'Parrot Green',code:'009',hex:'#8eae55'},
  {id:'black',name:'Black',code:'007',hex:'#222222'},
  {id:'grey',name:'Grey',code:'006',hex:'#929292'},
  {id:'navy-blue',name:'Navy Blue',code:'005',hex:'#23358e'},
  {id:'maroon',name:'Maroon',code:'004',hex:'#791d39'},
  {id:'half-white',name:'Half White',code:'001',hex:'#b3ae98'}
];
const stoolDefaultShades={'confident-surgi-stool':'sea-green','saddle-dental-stool':'navy-blue','operating-stool':'sky-blue'};
const stoolShadeSelections=new Map();
const currentStoolShade=id=>upholsteryShades.find(s=>s.id===(stoolShadeSelections.get(id)||stoolDefaultShades[id]));
const stoolRecolour=(()=>{
  const sourceCache=new Map(), previewCache=new Map();
  const clamp=(n,l=0,h=255)=>Math.max(l,Math.min(h,n));
  const smooth=(a,b,v)=>{let t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
  function weight(r,g,b,x,y,id){
    // Restrict recolouring to the photographed upholstered seat and backrest.
    const teal=id==='confident-surgi-stool';
    const comfort=id==='operating-stool';
    if(x<(comfort?.35:.27)||x>(comfort?.72:.75)||y<(comfort?.15:.055)||y>(comfort?.53:.52))return 0;
    const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
    if(!d||!max)return 0;
    let h=max===r?60*((g-b)/d%6):max===g?60*((b-r)/d+2):60*((r-g)/d+4);if(h<0)h+=360;
    const sat=d/max;
    const hueWeight=teal?smooth(103,127,h)*(1-smooth(199,220,h)):smooth(163,183,h)*(1-smooth(249,268,h));
    return hueWeight*smooth(.035,.16,sat)*smooth(3,14,d);
  }
  function source(id,src){
    if(sourceCache.has(src))return sourceCache.get(src);
    const job=(async()=>{
      const im=new Image();im.src=src;await im.decode();
      const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
      const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
      const original=ctx.getImageData(0,0,c.width,c.height);
      const weights=new Float32Array(c.width*c.height);
      let sum=0,mass=0;
      for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const j=y*c.width+x,i=j*4;const r=original.data[i],g=original.data[i+1],b=original.data[i+2],w=weight(r,g,b,x/c.width,y/c.height,id);weights[j]=w;if(w>.65){sum+=(.2126*r+.7152*g+.0722*b)*w;mass+=w;}}
      return {c,ctx,original,weights,mean:mass?sum/mass:95};
    })();
    sourceCache.set(src,job);job.catch(()=>sourceCache.delete(src));return job;
  }
  async function render(id,src,shade){
    if(!shade)return src;
    const key=src+'|'+shade.id;
    if(previewCache.has(key))return previewCache.get(key);
    const {c,ctx,original,weights,mean}=await source(id,src);
    const selected=shade.hex.match(/[^#]{2}/g).map(v=>parseInt(v,16));
    const result=new ImageData(new Uint8ClampedArray(original.data),c.width,c.height);
    for(let j=0;j<weights.length;j++){const w=weights[j];if(w<.015)continue;const i=j*4;const r=original.data[i],g=original.data[i+1],b=original.data[i+2],l=.2126*r+.7152*g+.0722*b;const factor=clamp(l/mean,.28,1.85);
      // Preserve form and highlights, with neutral specular reflection.
      const light=Math.max(0,factor-1.22)*37;
      for(let k=0;k<3;k++){const target=clamp(selected[k]*Math.pow(factor,.9)+light);result.data[i+k]=original.data[i+k]*(1-w)+target*w;}
    }
    ctx.putImageData(result,0,0);
    const url=c.toDataURL('image/webp',.90);
    if(previewCache.size>=12)previewCache.delete(previewCache.keys().next().value);
    previewCache.set(key,url);return url;
  }
  return {render};
})();

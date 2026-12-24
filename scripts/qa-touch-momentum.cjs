const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'C:/Users/hp/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
await Promise.all([[390,844],[320,568]].map(async ([width,height])=>{
const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
const c=await p.context().newCDPSession(p);
await p.goto('http://localhost:3009/#story');
const f=p.frameLocator('#story iframe'),chair=f.locator('.category-link[data-area="0"]');
await chair.waitFor();await p.waitForTimeout(800);
async function swipe(label){
await p.evaluate(()=>window.__lenis.scrollTo(document.querySelector('#story'),{immediate:true}));await p.waitForTimeout(400);
const y=()=>p.evaluate(()=>scrollY), start=await y();
const ts=Date.now()/1000-0.2;for(let i=0;i<=8;i++){await c.send('Input.dispatchTouchEvent',{timestamp:ts+i*.016,type:i?'touchMove':'touchStart',touchPoints:[{x:120,y:Math.round(height*.72)-20*i}]});}
await c.send('Input.dispatchTouchEvent',{timestamp:ts+.13,type:'touchEnd',touchPoints:[]});const lift=await y();await p.waitForTimeout(650);const end=await y();console.log(width,label,'drag',lift-start,'coast',end-lift);
assert(lift>start || end>start);
}
await swipe('overview');if(!process.env.BASELINE){
await p.evaluate(()=>window.__lenis.scrollTo(document.querySelector('#story'),{immediate:true}));await chair.tap();await f.locator('.canvas.arrived').waitFor();await f.getByRole('button',{name:/Chamundi Magic/}).tap();await f.locator('.exit-tour').tap();await f.locator('.canvas:not(.is-open)').waitFor();await swipe('after Back');}
await p.close()}))}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})


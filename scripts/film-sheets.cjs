const sharp = require("sharp");
const fs = require("node:fs/promises");
const path = require("node:path");
const root = path.join(__dirname, "..", "public", "film");
const count = 84, group = 12;
async function make(mode, width, height, cols, first, size, name, quality) {
  const cells = await Promise.all(Array.from({length:size}, async (_,i) => ({
    input: await sharp(path.join(root,mode,String(first+i+1).padStart(4,"0")+".webp")).resize(width,height,{fit:"fill"}).toBuffer(),
    left:(i%cols)*width, top:Math.floor(i/cols)*height
  })));
  await sharp({create:{width:cols*width,height:Math.ceil(size/cols)*height,channels:3,background:"#071c18"}})
    .composite(cells).webp({quality,effort:4}).toFile(path.join(root,mode,name));
}
(async()=>{
  for(const mode of ["d","m"]){
    const [w,h,lw,lh] = mode==="d" ? [1152,648,384,216] : [600,800,240,320];
    await make(mode,lw,lh,7,0,count,"film-preview.webp",75);
    for(let g=0;g<count/group;g++) await make(mode,w,h,3,g*group,group,"film-sheet-"+g+".webp",85);
    const files=(await fs.readdir(path.join(root,mode))).filter(x=>x.startsWith("film-"));
    console.log(mode,await Promise.all(files.map(async x=>[x,(await fs.stat(path.join(root,mode,x))).size])));
  }
})().catch(e=>{console.error(e);process.exit(1)});


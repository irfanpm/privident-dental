const fs=require('fs'),sharp=require('sharp');
const read=n=>fs.readFileSync('lib/'+n+'.ts','utf8');
const shots=Function('return '+read('shots').split(' = {').slice(1).map(s=>'{'+s).join(''))();
const products=Function('return ['+read('products').split('PRODUCTS: Product[] = [')[1].split('...SPARE_PARTS')[0]+']')();
(async()=>{const cards={},stats=[0,0];fs.mkdirSync('public/p-card',{recursive:true});for(const p of products){const s=shots[p.id],src='public'+(s?.clinic||s?.studio||'/p-square/'+p.id+'.webp');const buf=await sharp(src).resize({width:480,withoutEnlargement:true}).webp({quality:77}).toBuffer();const size=fs.statSync(src).size;if(buf.length>=size)continue;cards[p.id]='/p-card/'+p.id+'.webp';fs.writeFileSync('public'+cards[p.id],buf);if(p.cat==='chairs'){stats[0]+=size;stats[1]+=buf.length}}fs.writeFileSync('lib/card-images.ts','export const cardImages: Record<string,string> = '+JSON.stringify(cards,null,2)+';\n');console.log(Object.keys(cards).length,stats)})()

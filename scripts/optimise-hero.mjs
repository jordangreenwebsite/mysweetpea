import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
const dir='public/images/2026/01';
await mkdir(dir,{recursive:true});
for(const [source,target,width] of [['sweet-pea-scaled.jpg','sweet-pea-mobile.webp',768],['sweet-pea-scaled.jpg','sweet-pea-desktop.webp',1536],['flowers-1-scaled.jpg','flowers-1-web.webp',1200]]){
 await sharp(dir+'/'+source).resize({width,withoutEnlargement:true}).webp({quality:78}).toFile(dir+'/'+target);
}

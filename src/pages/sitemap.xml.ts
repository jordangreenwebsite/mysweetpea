import {pages,pageUrl} from '../data/seo';
export const prerender=true;
export function GET(){return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(pages).map(route=>'<url><loc>'+pageUrl(route)+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}})}

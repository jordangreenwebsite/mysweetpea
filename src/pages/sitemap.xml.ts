import {pages,pageUrl} from '../data/seo';import {sales} from '../data/sales';import {journal} from '../data/journal';
export const prerender=true;
export function GET(){const routes=[...Object.keys(pages),...sales.map(p=>p.route),'shop','flower-journal',...journal.map(p=>p.route)];return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(route=>'<url><loc>'+pageUrl(route)+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}})}

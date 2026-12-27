import site from './index.html';
import api from './worker.mjs';
export default {fetch(req,env){
 const url=new URL(req.url);
 if(url.pathname.startsWith('/api/'))return api.fetch(req,env);
 if(!['/','/index.html'].includes(url.pathname))return new Response('Not found',{status:404});
 return new Response(site,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'}});
}}

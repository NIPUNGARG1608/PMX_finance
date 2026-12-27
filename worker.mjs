// Fixed origin, public-product lookup only. No forwarded credentials or redirects.
export function listingUrl(input){
 const u=new URL(input);
 if(u.protocol!=='https:'||u.username||u.password||u.port)throw Error();
 if(['amazon.in','www.amazon.in'].includes(u.hostname)){
  const asin=u.pathname.match(/\/(?:dp|gp\/product)\/([a-z0-9]{10})(?:\/|$)/i)?.[1];
  if(asin)return 'https://www.amazon.in/dp/'+asin.toUpperCase();
 }
 if(['www.flipkart.com','flipkart.com'].includes(u.hostname)&&/^\/[a-z0-9-]{1,200}\/p\/[a-z0-9]{6,50}\/?$/i.test(u.pathname)){
  const pid=u.searchParams.get('pid');
  return 'https://www.flipkart.com'+u.pathname+(pid&&/^[a-z0-9]{8,32}$/i.test(pid)?'?pid='+pid:'');
 }
 throw Error()
}
export function offers(html){
 const out=[];
 for(let m of html.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script\s*>/gi)){
  let doc;try{doc=JSON.parse(m[1])}catch{continue}
  for(let p of [].concat(doc?.['@graph']||doc)){
   if(![].concat(p?.['@type']).includes('Product'))continue;
   for(let offer of [].concat(p.offers||[])){
    if(offer?.priceCurrency!=='INR'||/OutOfStock|Discontinued|SoldOut/i.test(offer.availability))continue;
    let price=Number(String(offer.price).replaceAll(',',''));
    if(price>=1&&price<=1e8)out.push({name:String(p.name||'Product').slice(0,100),price})
   }
  }
 }
 return out.slice(0,5)
}
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
export default {async fetch(req,env){
 let path=new URL(req.url).pathname;
 if(path==='/api/status')return json({version:2,retail:true});
 if(path!=='/api/price')return path.startsWith('/api/')?json({},404):env.ASSETS.fetch(req);
 if(req.method!=='POST'||req.headers.get('Origin')!==new URL(req.url).origin||req.headers.get('Content-Type')!=='application/json'||Number(req.headers.get('content-length'))>4096)return json({},403);
 let url;try{url=listingUrl((await req.json()).url)}catch{return json({},400)}
 try{
  let response=await fetch(url,{redirect:'manual',headers:{Accept:'text/html'},signal:AbortSignal.timeout(9000)});
  if(!response.ok||!response.headers.get('content-type')?.includes('text/html'))return json({},422);
  const reader=response.body.getReader(),decoder=new TextDecoder();let size=0,text='';
  while(size<3500000){let {done,value}=await reader.read();if(done)break;size+=value.length;text+=decoder.decode(value,{stream:true})}
  await reader.cancel();let prices=offers(text);
  return json({prices,at:new Date().toISOString()},prices.length?200:422)
 }catch{return json({},502)}
}}

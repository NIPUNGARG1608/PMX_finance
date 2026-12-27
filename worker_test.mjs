import worker,{offers,listingUrl} from './worker.mjs';
import assert from 'node:assert/strict';
assert.equal(listingUrl('https://www.amazon.in/example/dp/B012345678/?tag=test'),'https://www.amazon.in/dp/B012345678');
assert.equal(listingUrl('https://flipkart.com/sample/p/itm123456?pid=FICTIONAL123&ref=x'),'https://www.flipkart.com/sample/p/itm123456?pid=FICTIONAL123');
for(let s of ['http://www.amazon.in/dp/B012345678','https://unrelated.example','https://www.amazon.in/search'])assert.throws(()=>listingUrl(s));
const html='<script type="application/ld+json">'+JSON.stringify({'@type':'Product',name:'Demo',offers:[{price:120000,priceCurrency:'INR'},{price:5,priceCurrency:'USD'},{price:6,priceCurrency:'INR',availability:'OutOfStock'}]})+'</script>';
assert.deepEqual(offers(html),[{name:'Demo',price:120000}]);
const req=()=>new Request('https://demo.test/api/price',{method:'POST',headers:{Origin:'https://demo.test','Content-Type':'application/json'},body:JSON.stringify({url:'https://amazon.in/dp/B012345678'})});
globalThis.fetch=async()=>new Response(html,{headers:{'Content-Type':'text/html'}});
assert.equal((await (await worker.fetch(req())).json()).prices[0].price,120000);
globalThis.fetch=async()=>new Response('no prices',{headers:{'Content-Type':'text/html'}});
assert.equal((await worker.fetch(req())).status,422);
console.log('Retail fixtures passed')

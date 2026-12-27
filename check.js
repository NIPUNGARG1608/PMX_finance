const fs=require('node:fs');
const {rates,compare,benchmark,simulate,quoteForecast}=new Function(fs.readFileSync(__dirname+'/engine.js','utf8')+';return {rates,compare,benchmark,simulate,quoteForecast}')();
const assert=require('node:assert/strict'),data=[119091,120716].map(c=>require('./'+c+'.json')),r=rates(data);
let p={n:24,save:40000,pay:3000,price:120000,inf:.05,after:0,cashRate:.03,loss:0,event:'base',stable:false,reserve:true,flex:false};
for(let d of [0,.5,1]){
 const b=benchmark(p,d),calc=x=>40000*(1+x)**2+3000*(12+x*5.5)*(2+x);
 assert(Math.abs(b.v-(1-d)*calc(.03)-d*calc(.07))<1e-6);
 assert(simulate(p,d,0,null,b.extra,false).v>=b.t);
 assert(simulate(p,d,0,null,b.extra-1,false).v<b.t)
}
assert(!quoteForecast(Array(11).fill(5),24,5));assert(!quoteForecast(Array(12).fill(5),24,5).pass);
assert(quoteForecast(Array.from({length:12},(_,i)=>100*1.01**i),24,110).pass);
assert.equal(compare(p,r).length,1);
for(let n=6;n<=36;n++)for(let d of [0,.25,.5,.75,1]){
 let b=simulate({...p,n,cashRate:0},d,0,Array(n).fill([0,0]));
 assert(Math.abs(b.v-40000-3000*n)<1e-6)
}
let q={...p,stable:true,loss:4000},diff=[];
for(let i=60;i<=r.length-24;i+=6){
 let a=compare(q,r.slice(0,i)).at(-1),real=simulate(q,a.d,a.e,r.slice(i,i+24));diff.push(real.v-benchmark(q,0).v);
 console.log(i,a.d,Math.round(real.v),Math.round(diff.at(-1)))
}
console.log(diff.length,diff.filter(x=>x>0).length,Math.min(...diff),Math.max(...diff))
const {classify}=new Function(fs.readFileSync(__dirname+'/decisions.js','utf8')+';return {classify}')();
for(const [phrase,key] of [['I lost my job yesterday','job'],['my dealer raised the price','inflation'],['market gir gaya','dip'],['RBI cut the repo rate','cut'],['nifty gained yesterday','rally'],['I got a salary hike','raise'],['the rupee weakened','fx'],['what should I do',null],['invest everything',null],['I did not lose my job',null]])assert.equal(classify(phrase),key);
for(const [event,after,expected,extra] of [['base',0,116521,639],['dip',18,116521,2614],['rally',12,116521,1298],['cut',6,116521,859],['job',14,110363,2170],['inflation',12,116521,1815],['raise',12,116521,1298]]){
 const x=benchmark({...p,event,after},0);assert.equal(Math.round(x.v),expected);assert.equal(x.extra,extra)
}
assert.equal(compare({...q,save:140000,loss:40000},r).length,1);
assert.equal(compare({...q,save:0,pay:0},r).length,1);

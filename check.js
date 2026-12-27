'use strict';
const sum=a=>a.reduce((s,x)=>s+x,0), split=(v,d,e)=>[v*(1-d-e),v*d,v*e];
function rates(data){
 let months=data.map((a,k)=>{
 if(+a.meta.scheme_code!==[119091,120716][k])throw Error('scheme');
 let out={},last=0,now=new Date(Date.now()+19800000).toISOString().slice(0,10);
 for(const r of a.data.slice().reverse()){
 let date=r.date.split('-').reverse().join('-'),v=+r.nav;
 if(date<'2016-01-01')continue;
 if(!/^\d{4}-\d\d-\d\d$/.test(date)||date>now||!Number.isFinite(v)||v<=0||last&&Math.abs(v/last-1)>.18)throw Error('NAV anomaly');
 last=v;if(date.slice(0,7)<now.slice(0,7))out[date.slice(0,7)]=v;
 }return out});
 let keys=Object.keys(months[0]).sort();if(keys.length<60)throw Error('history');
 return keys.slice(1).map((m,i)=>{
 if(!months[1][m]||!months[1][keys[i]]||Date.parse(m+'-01')-Date.parse(keys[i]+'-01')>32*86400000)throw Error('missing month');
 return months.map(o=>o[m]/o[keys[i]]-1)
 })
}
function quoteForecast(list,h,base){
 if(list.length<12)return null;
 function estimate(a){let s=[];for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)s.push(Math.log(a[i]/a[j])/(i-j));return s.sort((x,y)=>x-y)[Math.floor(s.length/2)]}
 let err=0,flat=0;
 for(let i=6;i<list.length;i++){err+=Math.abs(list[i-1]*Math.exp(estimate(list.slice(0,i)))-list[i]);flat+=Math.abs(list[i]-list[i-1])}
 let slope=estimate(list),pass=err<flat&&Math.abs(slope)<.03;
 return {err:err/(list.length-6),flat:flat/(list.length-6),pass,price:base*Math.exp(pass?slope*Math.min(6,h):0)}
}
function simulate(p,d,e,series=null,extra=0,glide=true){
 let {n,price,save,pay,inf,event}=p,t=price*(1+inf)**(n/12);
 if(event==='inflation'&&n>=12)t=price*1.1*(1+inf)**((n-12)/12);
 if(event==='fx')t*=1.02;
 let bal=split(save,d,e),owed=[0,0,0],path=[save],trades=[],first=save>=t?0:null;
 for(let i=1;i<=n;i++){
 let left=n-i+1,eq=glide?Math.min(e,left<=12?0:left<=24?.1:.2):e,db=glide&&left<=6?0:d;
 if(glide&&sum(bal)+sum(owed)>=t)eq=db=0;
 if(glide&&(i===1||[24,12,6].includes(left)||db+eq===0&&bal[1]+bal[2]>0)){
 let change=split(sum(bal),db,eq);
 if(change.some((x,j)=>Math.abs(x-bal[j])>.005))trades.push([i,bal.slice(),change.slice()]);
 bal=change;
 }
 for(let k=0;k<3;k++){
 if(series&&k)bal[k]*=1+series[i-1][k-1];
 else owed[k]+=bal[k]*[p.cashRate,event==='cut'&&i>6?.065:.07,0][k]/12;
 }
 if(event==='dip'&&i===18)bal[2]*=.85;
 if(event==='rally'&&i===12)bal[2]*=1.25;
 let dep=split(event==='job'&&[13,14].includes(i)?0:pay+(i>p.after?extra:0),db,eq);
 bal=bal.map((v,j)=>v+dep[j]+(i%12===0||i===n?owed[j]:0));
 if(i%12===0||i===n)owed=[0,0,0];
 let total=sum(bal)+sum(owed);path.push(total);if(first===null&&total>=t)first=i;
 }
 let v=path[n];return {t,v,path,first,trades,gap:Math.max(0,t-v)}
}
function benchmark(p,d){
 let a=simulate(p,d,0,null,0,false),factor=simulate(p,d,0,null,1,false).v-a.v;
 return {...a,extra:a.gap<1e-7?0:factor<=0?null:Math.ceil(a.gap/factor-1e-8)}
}
function compare(p,rs){
 let all=[],safe=p.reserve&&p.stable&&p.n>6;
 for(let E=0;E<=(safe&&p.flex&&p.n>24?4:0);E++)for(let D=0;D<=(safe?20-E:0);D++){
 let d=D/20,e=E/20,stress=(.05*d+.25*e)*(p.save+p.n*p.pay);
 if(stress>p.loss+1e-6)continue;
 let results=[];
 for(let j=0;j<=rs.length-p.n;j++)results.push(simulate(p,d,e,rs.slice(j,j+p.n)));
 results.sort((a,b)=>a.v-b.v);
 let at=q=>results[Math.floor((results.length-1)*q)],mid=at(.5);
 all.push({d,e,stress,low:at(.1).v,high:at(.9).v,mid,count:results.length,hit:results.filter(x=>x.gap<.005).length});
 }
 let base=all[0],best=all.slice().sort((a,b)=>b.low-a.low||a.stress-b.stress)[0],least=all.filter(a=>a.low>=a.mid.t).sort((a,b)=>a.stress-b.stress)[0];
 let middle=all.filter(a=>a.stress<=best.stress/2).sort((a,b)=>b.low-a.low||a.stress-b.stress)[0];
 return [...new Set([base,least&&least!==base&&least!==best?least:middle,best])];
}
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

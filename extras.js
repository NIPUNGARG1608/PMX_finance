$('illustration').innerHTML=bike;
$('product').onchange=()=>{
 try{let u=new URL($('product').value);if(!['https:','http:'].includes(u.protocol))throw Error();
 let slug=decodeURIComponent(u.pathname).split('/').filter(x=>x.length>5).sort((a,b)=>b.length-a.length)[0];if(!slug)throw Error();
 $('name1').value=slug.replace(/[-_]+/g,' ').slice(0,50);$('hint').textContent='Suggested name from '+u.hostname+'. Confirm the variant and price manually. Choose Check retailer price to request an offer.';render()
 }catch{$('hint').textContent='No readable product title. Enter the goal manually.'}
}
$('pic').onchange=()=>{let f=$('pic').files[0];if(!f||!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>5000000){$('hint').textContent='Choose a JPG, PNG or WebP under 5 MB.';return}let im=new Image();im.id='photo';im.alt='Local goal preview';im.src=URL.createObjectURL(f);im.onload=()=>URL.revokeObjectURL(im.src);$('illustration').replaceChildren(im)}
function clearProduct(){$('product').value=$('pic').value='';$('illustration').innerHTML=bike;$('hint').textContent='Optional local preview. Confirm price and variant manually.'}
$('reset').addEventListener('click',clearProduct)
function repair(){
 let p={n:val('n'),price:val('price'),save:val('save'),pay:val('pay'),inf:val('inf')/100,event:$('shock').value,after:month[$('shock').selectedIndex],cashRate:val('cr')/100};
 if(!$('inputs').checkValidity()){$('repair').innerHTML='';return}
 let b=benchmark(p,0);
 $('repair').innerHTML='<aside><b>Cash route • '+(b.gap>.005?'Recovery options':'Target covered in this scenario')+'</b><p>'+(b.gap>.005?((b.extra?'If affordable, add '+rsf(b.extra)+' per remaining funded month, or ':'')+'find a purchase within '+rsf(b.v)+' at the deadline. No automatic change.'):'Check the final invoice and keep '+rsf(b.t)+' accessible. Estimated surplus '+rsf(b.v-b.t)+'.')+'</p></aside>'
}
function moveMarket(){
 let g=state.goal;if(!g.parts[2]&&!g.parts[1])return info('No market exposure','Direct funds are in savings. Any linked holdings remain exposed and are tracked separately.');
 info('Stress-test your goal','<p>Apply a fictional change to the current invested balance. Savings stay unchanged. Each confirmed change affects the demo ledger.</p><select id=stress><option value="-0.15">Equity −15%</option><option value="0.25">Equity +25%</option><option value="-0.05">Debt −5%</option><option value="0.03">Debt +3%</option></select><p><button onclick="impact()">Review impact</button></p>')
}
function impact(){
 let g=state.goal,j=$('stress').selectedIndex<2?2:1,r=val('stress'),delta=roundCash(g.parts[j]*r),newValue=roundCash(markToMarket()+delta);
 let text=(j===2?'Equity ':'Debt ')+pc(r)+' · change '+money(delta)+' · total including unchanged linked holdings '+money(newValue)+' · remaining gap '+money(Math.max(0,g.t-newValue));
 closePop();if(!delta)return info('Hold steady',text+'. No material exposure.');
 ask('Apply simulated return?',text,()=>{g.parts[j]=roundCash(g.parts[j]+delta);record(text);go('Portfolio')})
}


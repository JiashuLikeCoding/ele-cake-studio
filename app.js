const $=s=>document.querySelector(s),main=$('main'),d=$('dialog'),ico=(n)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+({
search:'M18 10a8 8 0 11-16 0 8 8 0 0116 0m-2 6 6 6',minus:'M5 12h14',heart:'M12 21 3.8 13C-2 6 6 0 12 6c6-6 14 0 8.2 7Z',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',fruit:'M12 8C-1 2 4 19 9 21q3-2 6 0C20 19 25 2 12 8Zm0-2q1-5 6-4-1 4-6 4Z',choc:'M2 16 15 3l7 7-13 13zM6 12l7 7m-3-11 7 7M6 19 19 6',whole:'M3 21V11h18v10ZM8 11V7m8 4V7m-4 4V5M3 15q3 4 6 0 3 4 6 0 3 4 6 0',bag:'M4 7h16l1 14H3L4 7M8 10V6a4 4 0 018 0v4',pin:'M12 22S4 14 4 10a8 8 0 1116 0c0 4-8 12-8 12M15 10a3 3 0 11-6 0 3 3 0 016 0',home:'M3 10l9-8 9 8v11h-7v-7h-4v7H3Z',cake:'M3 10l9-6q8 1 9 6v10H3zM3 10h18M3 15h18',order:'M5 3h14v19l-4-2-3 2-3-2-4 2zM9 9h6M9 14h5',plus:'M5 12h14M12 5v14',arrow:'M3 12h18m-7-7 7 7-7 7',right:'M9 6l6 6-6 6',close:'M6 6l12 12M6 18L18 6',check:'M3 12l6 6L21 5'
})[n]+'"/></svg>',ele='<svg viewBox="0 0 66 54" class="ele"><path d="M6 34Q4 12 24 12C35-2 56 6 56 22v7q0 6 6 0 3 12-10 11l-5-2v7q0 4-4 4h-7q-4 0-4-9h-9q0 9-4 9h-8q-5 0-5-15ZM6 26Q1 29 2 35M36 14C21 3 15 27 29 32q9 3 10-8"/><circle cx="47" cy="21" r="2" fill="currentColor" stroke="none"/></svg>'
const products=[['草莓雪绒戚风',38,168,258,'鲜草莓切片，配上轻盈的香草奶油和松软的戚风胚。'],['金芒鲜奶戚风',36,158,248,'香甜芒果果肉与鲜奶油层层相叠。'],['黑巧可可戚风',39,178,268,'可可戚风胚夹入黑巧奶油，点缀微苦巧克力卷。'],['蓝莓云朵戚风',38,168,258,'蓝莓果酱融入奶油，搭配整颗新鲜蓝莓。']],sizes=['单片','6 寸','8 寸'],storeName='ElE 体验店',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),get=k=>{try{return JSON.parse(localStorage[k])||[]}catch{return []}}
let cart=get('eleChiffonBag'),orders=[],page=0,filter=0,a,edit=-1,draft={},current
function save(){try{localStorage.eleChiffonBag=JSON.stringify(cart)}catch{}}
const photo=(i,s=0)=>`<span class="photo ${s?"whole":""}" style="--x:${i%2?100:0}%;--y:${i>1?100:0}%"></span>`,unit=v=>v.recipe?customPrice(v):products[v.i][1+v.s]+(v.c?5:0),total=()=>cart.reduce((n,v)=>n+unit(v)*v.q,0),btn=(t,f,c='btn')=>`<button class="${c}" onclick="${f}">${t}</button>`,pop=h=>{d.classList?.remove?.('cakeStage');document.body?.classList.remove('studioOpen');d.innerHTML=btn(ico('close'),'d.close()','circle close')+h;if(!d.open)d.showModal();d.scrollTop=0}
d.onclick=e=>{if(e.target===d&&e.clientY<d.getBoundingClientRect().top)d.close()}
const categories=['人气推荐','水果蛋糕','经典可可','整糕预约','我的收藏'],names=['Strawberry','Mango','Dark Chocolate','Blueberry'],flavors=['鲜草莓 · 香草奶油','金芒果 · 鲜奶油','黑巧克力 · 可可戚风胚','蓝莓果酱 · 鲜果'],favorites=get('eleFav')
let query=''
const count=()=>cart.reduce((n,v)=>n+v.q,0)
function head(){
$('header').innerHTML=btn(ele+'ElE','resetMenu()','brand')+'<div class="mid">'+btn(ico('search'),'searchMenu()','search')+btn(ico('order')+' 我的订单','go(2)','orders')+btn(ki('switch')+'管理端','openAdmin()','toAdmin')+'</div>'
}
function resetMenu(){filter=0;query='';go(0)}
function searchMenu(){pop('<div class="pad"><h2>搜索蛋糕</h2><input id="search" type="search" placeholder="试试草莓、芒果、可可…" oninput="results(this.value)"><div id="hits"></div></div>');results('');$('#search').focus()}
function results(q){$('#hits').innerHTML=products.map((v,i)=>[v[0],names[i],flavors[i]].join('').toLowerCase().includes(q.trim().toLowerCase())?btn(photo(i)+v[0]+ico('right'),'openItem('+i+',0)','line full'):'').join('')||'<p>没有找到这个口味</p>'}
function go(p){
 if(cloudPaying)return
 if(p===2)refreshMine(true)
 document.body?.classList.toggle('isMenu',p<2)
 document.body?.classList.toggle('pastPage',p===2)
 if(p===2)historyIndex=0
 menuPage=0
 document.body?.classList.toggle('viewOrder',p===3||p===4);stopClock();purchaseMode=0;d.close();page=p;head();scrollTo(0,0);if(p===3)return checkout();if(p===2)return historyPage();if(p===4)return receipt()
main.innerHTML=`<section class="row location">${btn(ico('pin')+storeName+ico('right'),'shop()','store')}<div class="locActions"><a href="./ElE-Phone.mp4"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg>看演示</a><button onclick="shareWorkshop(this)"><svg viewBox="0 0 24 24"><path d="M12 14V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2"/></svg>分享</button></div></section>
<div id="clientStatus">${clientAlert()}</div><button class="banner" onclick="diy()">${drawCake(demoRecipe(2))}<span class="kicker">CHIFFON STUDIO · 模拟点单</span><strong>DIY 蛋糕工坊</strong><span class="link">开始搭配 ${ico('arrow')}</span></button>
<div class="browse"><aside></aside><section class="items"></section></div><div class="dock"></div>`;catalog()}
function selectCat(j){filter=j;menuPage=0;catalog()}
function catalog(){
$('aside').innerHTML=btn(ico('cake')+'DIY 工坊','diy()','make')+categories.map((t,j)=>btn(ico(['star','fruit','choc','whole','heart'][j])+t,'selectCat('+j+')',filter===j?'picked':'')).join('')
let ids=[[0,1,2,3],[0,1,3],[2],[0,1,2,3],favorites][filter],s=filter===3?1:0
$('.items').innerHTML='<div class="title">'+categories[filter]+'<em>'+['Best Sellers','Fruit','Chocolate','Whole Cakes','Favorites'][filter]+'</em></div><div class="foods">'+ids.map(i=>{
let v=products[i],n=cart.filter(a=>a.i===i&&a.s===0).reduce((n,v)=>n+v.q,0)
return `<article><button class="product" onclick="openItem(${i},${s})">${photo(i,s)}<span class="info"><strong>${v[0]}</strong><small>${s?'6 寸 / 8 寸 · 提前 4 小时':flavors[i]}</small><b>¥${v[s+1]}<small>${s?' 起':' / 片'}</small></b></span></button>
<button aria-label="收藏${v[0]}" aria-pressed="${favorites.includes(i)}" class="fav" onclick="favorite(${i})">${ico('heart')}</button><div class="quick">${s?btn('选规格','openItem('+i+',1)','mini'):((n?btn(ico('minus'),'quick('+i+',-1)','less')+n:'')+btn(ico('plus'),'quick('+i+',1)','more'))}</div></article>`}).join('')+'</div>'+(!ids.length?'<div class="center">'+ele+'<p>轻点爱心，收藏喜欢的口味</p></div>':'')
$('.items').insertAdjacentHTML?.('beforeend','<div id="menuFlip"></div>');dock();fitMenu()}
function favorite(i){let k=favorites.indexOf(i);if(k<0)favorites.push(i);else favorites.splice(k,1);try{localStorage.eleFav=JSON.stringify(favorites)}catch{}catalog()}
function quick(i,x){let k=cart.findIndex(v=>v.i===i&&!v.s);if(k<0&&x>0)cart.push({i,s:0,q:1,c:0,msg:''});else if(k>=0){cart[k].q=Math.min(99,cart[k].q+x);if(!cart[k].q)cart.splice(k,1)}save();catalog()}
function dock(){let n=count();$('.dock').innerHTML=btn('<span class="basket">'+ico('bag')+(n?'<b>'+n+'</b>':'')+'</span>'+(n?'¥'+total():'购物袋是空的'),'bag()','summary')+(n?btn('去结算 '+ico('arrow'),'go(3)'):'<span class="hint">点击 ＋ 加购</span>')}
function shop(){pop('<div class="pad"><h2>ElE 体验店</h2><p>到店自取 · 北京时间 10:00 – 20:00</p>示例地址 · 云朵路 18 号一层<br>到店后请向取餐台出示取餐码。<p>此为体验门店，不接受真实订单。</p>'+btn('知道了','d.close()','btn full')+'</div>')}
const choices=(arr,k,fn)=>'<div class="opts">'+arr.map((t,j)=>btn(t,fn(j),k===j?'on':'')).join('')+'</div>'
function openItem(i,s,k=-1){if(cart[k]?.recipe)return diy(k);edit=k;a=k<0?{i,s,q:1,c:0,msg:''}:{...cart[k]};detail()}
function qty(q,f){return '<div class="mid quantity">'+btn('−',f+'-1)','')+q+btn('+',f+'1)','')+'</div>'}
function detail(){let v=products[a.i],c=a.s?['不需要','生日蜡烛 +¥5']:[];pop(photo(a.i,a.s)+`<div class="pad"><div class="row"><h2>${v[0]}</h2><b class="price">¥${unit(a)}</b></div><p>${v[4]}<br>含乳、蛋、小麦</p>选择规格${choices(['单片 · 1 人','6 寸 · 4–6 人','8 寸 · 6–8 人'],a.s,j=>'a.s='+j+';if(!a.s){a.c=0;a.msg=String()}detail()')}${a.s?'庆祝配件'+choices(c,a.c,j=>'a.c='+j+';detail()')+'<input placeholder="免费祝福卡片（选填，限 20 字）" maxlength="20" oninput="a.msg=this.value" value="'+esc(a.msg)+'">':''}</div><div class="bar row">${qty(a.q,'modify(')}${btn((edit<0?'加入购物袋':'保存修改')+'　¥'+unit(a)*a.q,'add()')}</div>`)}
function modify(x){a.q=Math.min(99,Math.max(1,a.q+x));let top=d.scrollTop;detail();d.scrollTop=top}
function add(){if(edit>=0)cart.splice(edit,1);let same=!a.recipe&&cart.find(v=>['i','s','c','msg'].every(k=>v[k]===a[k])&&v.q+a.q<=99);if(same)same.q+=a.q;else cart.push(a);save();if(page===3)go(3);else if(page<2)catalog();bag()}
function change(i,x){cart[i].q=Math.min(99,cart[i].q+x);if(!cart[i].q)cart.splice(i,1);save();if(page===3)go(3);else if(page<2)catalog();bag()}
function bag(){pop('<div class="pad"><h2>购物袋</h2>'+(cart.length?lines(cart,true):'<div class="center">'+ele+'<p>购物袋还是空的</p></div>')+'</div><div class="bar row">'+btn('继续选购','resetMenu()','soft')+(cart.length?btn('去结算　¥'+total(),'go(3)'):'')+'</div>')}

const options=(arr,sel)=>arr.map(t=>'<option '+(t===sel?'selected':'')+'>'+t+'</option>').join('')
function again(i){cart.push(...orders[i].items.map(v=>({...v})));save();if(page===3)go(3);else if(page<2)catalog();bag()}


const optionsByType={
base:[
['original','原味',0,3,'#ebbb70','黄油蛋香'],
['thai','泰式奶茶',8,5,'#d87629','浓郁茶乳'],
['matcha','抹茶',8,2,'#7d9954','回甘微苦'],
['earl','伯爵红茶',8,2,'#99694a','佛手柑香'],
['cocoa','黑可可',8,2,'#683f35','深烘可可'],
['pandan','斑斓',8,3,'#8cbb73','清新草本']],
cream:[
['vanilla','香草鲜奶油',0,4,'#fff7e5','轻盈柔滑'],
['cheese','海盐芝士',8,3,'#ffe6b2','微咸浓醇'],
['coconut','椰香奶油',8,4,'#faf8f1','南洋椰香'],
['yogurt','酸奶奶油',6,2,'#f7f4ec','清爽微酸'],
['choco','黑巧奶油',12,5,'#96624a','丝滑可可']],
sauce:[
['none','不加酱',0,0,'#fafafa','保留原味'],
['chocolate','巧克力酱',8,4,'#563027','浓郁微苦'],
['pandan','斑斓酱',8,3,'#82a653','清香椰韵'],
['custard','卡士达酱',8,4,'#f1c866','香草蛋乳'],
['berry','混合莓果酱',8,2,'#bc3c65','微酸果粒'],
['caramel','海盐焦糖酱',8,6,'#ae5622','焦香咸甜'],
['passion','百香果酱',8,2,'#ffae08','明亮酸香']],
syrup:[
['none','不加糖浆',0,0,'#fbfbfa','只留食材甜味'],
['plain','普通糖浆',0,10,'#f5e4b8','纯净清甜'],
['maple','枫糖浆',5,11,'#ac5023','木质焦香'],
['honey','蜂蜜糖浆',5,12,'#efab18','柔和花香']],
fruit:[
['strawberry','草莓',12,2,'#e84f55','清甜微酸'],
['mango','芒果',10,5,'#ffb821','香甜软糯'],
['blueberry','蓝莓',12,2,'#49517c','果香爆汁'],
['kiwi','奇异果',8,1,'#91ac41','酸甜多汁'],
['peach','白桃',12,4,'#ffafa3','清雅柔甜'],
['banana','香蕉',8,5,'#ffe190','绵密香甜'],
['raspberry','覆盆子',15,1,'#c12e58','酸香鲜明'],
['grape','青提',12,5,'#c2d26a','清脆多汁']],
top:[
['choco','黑巧碎',6,2,'#5b3027','醇香'],
['pistachio','开心果碎',8,0,'#95a847','坚果香'],
['almond','烤杏仁碎',6,0,'#d59c66','烘烤香'],
['cookie','可可饼干碎',6,3,'#422f28','酥脆'],
['oat','燕麦脆',5,1,'#c6975d','谷物香'],
['coconut','椰蓉',5,1,'#faf6ea','轻软'],
['caramel','焦糖脆粒',6,4,'#b26a25','焦甜'],
['crisp','冻干草莓碎',6,1,'#ce3659','酸脆'],
['honeycomb','蜂巢蜜',12,6,'#e9a42c','浓甜'],
['candle','生日蜡烛',5,0,'#7196e2','配件']]
}
const keysDIY=['base','cream','sauce','syrup','fruit','top'],fields=['戚风胚','奶油','酱料','糖浆','水果','装饰'],sweetNames=['','清淡','微甜','适中','香甜','浓甜']
const item=(key,id)=>optionsByType[key].find(z=>z[0]===id),
flavor=(key,id)=>item(key,id)?.[1]||'',
levelText=n=>n===100?'全糖':n===0?'0%':n+'%',
valuesOf=(r,key)=>Array.isArray(r[key])?r[key]:r[key]?[r[key]]:[],
sumFor=(r,key,col)=>valuesOf(r,key).reduce((n,id)=>n+item(key,id)[col],0)
function taste(r){
 const pts=k=>sumFor(r,k,3)
 const parts=[pts('base'),pts('cream'),pts('sauce'),pts('syrup')*r.level/100,pts('fruit')/Math.max(1,r.fruit.length),Math.min(7,pts('top'))]
 const score=Math.round(parts.reduce((n,t)=>n+t,0)*10)/10
 const lit=1+[9,15,21,27].filter(t=>score>=t).length
 return {lit,parts,score,label:sweetNames[lit]}
}
function customPrice(v){return (v.s===1?148:228)+keysDIY.reduce((n,k)=>n+sumFor(v.recipe,k,2),0)}
function recipeRows(r){
 return keysDIY.map((k,i)=>[i===5?'Topping':fields[i],valuesOf(r,k).map(id=>flavor(k,id)).join('、')+(k==='syrup'?' '+levelText(r.level):'')||'不添加'])
}
function recipe(v){return recipeRows(v.recipe).map(x=>x[1]).join(' · ')}
const combos=[
 ['泰芒椰云','thai','coconut','custard','maple',60,['mango'],['coconut']],
 ['抹茶初雪','matcha','yogurt','none','none',0,['kiwi'],['almond']],
 ['伯爵莓语','earl','cheese','berry','plain',30,['strawberry','blueberry'],['pistachio']],
 ['草莓香草颂','original','vanilla','custard','plain',30,['strawberry'],['crisp']],
 ['可可焦糖夜','cocoa','choco','caramel','honey',100,['banana'],['choco','honeycomb']],
 ['南洋斑斓','pandan','coconut','pandan','plain',30,['mango','grape'],['coconut','oat']]
]
function demoRecipe(n){
 let [title,base,cream,sauce,syrup,level,fruit,top]=combos[n];return {i:-1,s:1,q:1,c:0,msg:'',title,recipe:{base,cream,sauce,syrup,level,fruit:[...fruit],top:[...top]}}
}
function displayName(v){
 let r=v.recipe
 return v.title.trim()||[flavor('base',r.base),flavor('fruit',r.fruit[0])||flavor('cream',r.cream),'戚风'].join('')
}
function cubeStrip(lit){
 return Array.from({length:5},(_,j)=>{
 const colors=j<lit?['#759afa','#3968da','#1c449e','#2856bc']:['#fafbfe','#ecf0f7','#e2e8f2','#c9d1de']
 return `<g transform="translate(${j*30} 1)" stroke="${colors[3]}" stroke-width=".85" stroke-linejoin="round"><path fill="${colors[0]}" d="M1 6 12 1 23 6 12 11Z"/><path fill="${colors[1]}" d="M1 6 12 11V24L1 18Z"/><path fill="${colors[2]}" d="M12 11 23 6V18L12 24Z"/><path stroke="white" opacity=".8" fill="none" d="M2 6.5 12 11 22 6.5M12 11v11"/></g>`
 }).join('')
}
function cubes(r){const t=taste(r);return `<svg class="sugar" viewBox="0 0 144 27" role="img" aria-label="预估甜感 ${t.lit} / 5，${t.label}">${cubeStrip(t.lit)}</svg>`}


// CPU-light, deterministic SVG art for both the builder and its downloadable recipe.
function drawCake(v,action='') {
  const {base,cream,sauce,syrup,level,fruit=[],top=[]}=v.recipe||{}
  const id='elecake'+(drawCake.seq=(drawCake.seq||0)+1)+'-'
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const round=x=>Math.round(x*10)/10, mix=(i,k=1)=>Math.abs(Math.sin(i*271.1+k*75.2)*883.9)%1
  const ellipse=(x,y,rx,ry,c,o=1)=>'<ellipse cx="'+round(x)+'" cy="'+round(y)+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+o+'"/>'
  const path=(d,c,o=1)=>'<path d="'+d+'" fill="'+c+'" opacity="'+o+'"/>'
  const line=(d,c,w=1,o=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>'
  const group=(x,y,a,s,g)=>'<g transform="translate('+round(x)+' '+round(y)+') rotate('+round(a)+') scale('+round(s)+')">'+g+'</g>'
  const sponge={original:['#fff1be','#efbd6e','#ad5621'],thai:['#ffcc83','#ec8f37','#a3451a'],matcha:['#dbec92','#a3b355','#576728'],earl:['#ecd4a6','#bc9168','#75432b'],cocoa:['#bb7a56','#81442c','#462016'],pandan:['#caed99','#7abd65','#488446']}
  const frost={vanilla:['#fffcf0','#faeacd','#dcb885'],cheese:['#fff6ce','#ffdf95','#c89453'],coconut:['#ffffff','#f5efe5','#dcccb5'],yogurt:['#fffaff','#fce5e9','#e1bdc6'],choco:['#e4b187','#ac6846','#6b341f']}
  const sauces={chocolate:['#ad6044','#6a2d1b','#350f0c'],pandan:['#cfe778','#8bba45','#476e1a'],custard:['#fff4ab','#ffc749','#dd8410'],berry:['#fb6874','#d12148','#8a0b2b'],caramel:['#f9ac36','#bf5711','#812607'],passion:['#ffed78','#ffab0c','#e57705']}
  const b=sponge[base]||sponge.original,c=frost[cream]||b,h=sauces[sauce]
  let defs=''

  if (action&&typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches) action=''
  const moving=(when,mode,delay,duration,content)=>action!==when?content:
    '<g style="transform-box:fill-box;transform-origin:50% '+(mode==='pipe'?'100%':mode==='drip'?'0%':'50%')+';animation:'+id+mode+' '+duration+'ms '+delay+'ms linear both">'+content+'</g>'
  if(action)defs+='<style>'+
    Object.entries({
      stack:'0%{opacity:0;transform:translateY(-90px)}18%{opacity:1;transform:translateY(-81px)}75%{transform:translateY(-3px)}86%{transform:translateY(0) scale(1.014,.955)}100%{transform:translateY(0)}',
      pipe:'0%{opacity:0;transform:scale(0,.04)}15%{opacity:1;transform:scale(.72,.25)}48%{transform:scale(1.12,.67)}78%{transform:scale(.94,1.14)}100%{transform:scale(1)}',
      spread:'0%{opacity:0;transform:scale(.04)}9%{opacity:1;transform:scale(.19)}56%{transform:scale(.87)}100%{transform:scale(1)}',
      drip:'0%{opacity:0;transform:scaleY(.02)}12%{opacity:1;transform:scaleY(.11)}72%{transform:scaleY(.91)}91%{transform:scaleY(1.05)}100%{transform:scaleY(1)}',
      pour:'0%{opacity:0;transform:translateY(-93px)}16%{opacity:1;transform:translateY(-2px)}29%,74%{transform:translateY(0)}100%{opacity:0;transform:translateY(94px)}',
      fruit:'0%{opacity:0;transform:translate(-10px,-102px) rotate(-28deg)}18%{opacity:1;transform:translate(-6px,-80px) rotate(-20deg)}58%{transform:translateY(-10px) rotate(-4deg)}64%{transform:translateY(0) scale(1.08,.85)}79%{transform:translateY(-8px) rotate(6deg)}94%{transform:translateY(1px) scale(1.03,.97)}100%{transform:none}',
      crumb:'0%{opacity:0;transform:translate(18px,-116px) rotate(220deg)}12%{opacity:1;transform:translate(16px,-105px) rotate(190deg)}72%{transform:translateY(0) rotate(24deg)}84%{transform:translateY(-5px) rotate(10deg)}100%{transform:none}',
      trace:'0%{opacity:0;stroke-dashoffset:1}3%{opacity:1}100%{opacity:1;stroke-dashoffset:0}',
      fade:'0%{opacity:0}100%{opacity:1}'
    }).map(([name,frames])=>'@keyframes '+id+name+'{'+frames+'}').join('')+'</style>'

  function gradient(name,colors,radial=false) { name="paint-"+name
    const tag=radial?'radialGradient':'linearGradient'
    defs+='<'+tag+' id="'+id+name+'" '+(radial?'cx="33%" cy="24%" r="80%"':'x1="0" y1="0" x2="1" y2=".12"')+'>'+colors.map((color,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+color+'"/>').join('')+'</'+tag+'>'
    return 'url(#'+id+name+')'
  }
  const plate=gradient('plate',['#fffefa','#fbf8f0','#dbd5cc'],true),baseSide=gradient('crumb',[b[1],b[0],b[1],b[1],b[2]]),filling=gradient('frost',[c[1],c[0],c[0],c[1],c[2]]),cap=gradient('cap',h||c,true),swirl=gradient('swirl',c,true)
  let body=ellipse(186,191,152,45,'#78502e',.052)+ellipse(187,189,146,44,'#623415',.095)
  body+=ellipse(180,181,152,47,plate)+ellipse(180,178,153,46,'#fffcf6')+ellipse(180,179,146,43,plate)+ellipse(180,179,142,42,'#fffdf8')+ellipse(180,179,126,37,plate)+ellipse(184,178,116,36,'#53250f',.18)
  const width=v.s===2?119:107
  const arc=(x,y)=>'M'+(180-x)+' '+y+'a'+x+' 33 0 0 0 '+(2*x)+' 0'
  function band(y,thickness,color,x){
    return path(arc(x,y)+'v'+thickness+'a'+x+' 33 0 0 1 '+(-2*x)+' 0Z',color)
  }

  const spreadColor=gradient('creamcap',c,true)

  // The pores have a dark upper edge and a sunlit lower edge. Keep the motif
  // small enough to share between all three pieces and light enough for phones.
  const crumb=id+'pores'
  const pores=repeat(82,i=>{
    const x=2+mix(i,18)*55,y=2+mix(i,17)*36,r=.25+mix(i,14)**3*1.26
    const rx=round(r*(.74+mix(i,13)*.65)),ry=round(r*(.65+mix(i,19)*.55))
    return (r>.74?ellipse(x-.2,y+.59,rx,ry,b[0],.68):'')+
      ellipse(x,y,rx,ry,b[2],round(.16+.29*mix(i,21)))
  })+repeat(70,j=>ellipse(1+mix(j,4)*57,1+mix(j,7)*38,.52,.4,'#fff8d8',.51))
  defs+='<pattern id="'+crumb+'" width="59" height="40" patternUnits="userSpaceOnUse">'+pores+'</pattern>'
  const speckle='url(#'+crumb+')'
  const crust=gradient('baked',[b[1],b[2],'#632e12'],true)
  const bakedLid=ellipse(180,89,width,33,crust)+
    ellipse(179.3,88.2,width-2,31.8,gradient('dome',[b[0],b[1],b[2]],true))+
    ellipse(180,89,width-3,31,speckle,.85)+
    repeat(54,i=>ellipse(180+Math.cos(i)*width*mix(i)*.95,89+Math.sin(i)*30*mix(i),round(1+mix(i,3)*2),round(.3+mix(i,2)*1.2),b[2],.19))+
    line('M99 80q12-9 30-11l16 1 15-5m-20 5 13 5 11-1M204 68q16 7 25 5l16 7 6 8',b[2],1.3,.34)
  const thickness=23, gap=cream?9:0
  let lastLayer=''
  for(let i=0;i<3;i++){
    const y=176-thickness-i*(thickness+gap),w=width-(i===1?.6:0)
    let sheet=ellipse(180,y,w,33,b[1])+band(y,thickness+.5,baseSide,w)+band(y,thickness,speckle,w)
    // Browned edge on each sponge, with a fine irregular crumb just above it.
    sheet+=line(arc(w-.65,y+1.6),b[2],2.9,.37)+line(arc(w-.7,y+thickness-1.25),b[2],2.4,.54)
    sheet+=repeat(30,j=>{
      const z=Math.PI*(j+.5)/30,xx=180+Math.cos(z)*(w-.75)
      return ellipse(xx,y+thickness-1.6+Math.sin(z)*33,round(.9+Math.sin(z)*2.8),round(.7+mix(i*30+j,8)*1.7),b[2],.23)
    })
    if(cream&&i<2){
      const creamBand=band(y-gap-.65,gap+1,filling,w+.35)+
        line(arc(w,y-gap+1),c[2],2.7,.39)+line(arc(w,y-.4),c[0],1.4,.62)
      sheet+=moving('cream','fade',30+i*80,223,creamBand)
    }
    if(i===2)lastLayer=sheet
    else body+=moving('base','stack',i*240,360,sheet)
  }
  let lid=bakedLid
  if(cream) lid+=moving('cream','spread',70,410,band(89,6,filling,width)+ellipse(180,89,width,33,spreadColor))
  if(h) {
    const drips=gradient('drips',[h[1],h[0],h[1],h[2],h[1]])
    lid+=moving('sauce','spread',80,468,ellipse(180,89,width,33,cap))
    lid+=moving('sauce','fade',500,90,band(89,5,drips,width)+line(arc(width,93),h[2],1,.4))
    for(let i=0;i<10;i++){
      const a=.22+i*.299,x=180+(width-2)*Math.cos(a),y=91+33*Math.sin(a),d=round(8+mix(i)*24)
      lid+=moving('sauce','drip',504+Math.floor(mix(i,9)*106),Math.floor(260+d*5),group(x,y,0,1,path('M-9 0Q-4 0-4 8V'+d+'q4 9 8 0V8Q4 0 9 0Z',h[1])+line('M-2 6V'+(d-3),'#fff5c8',1.4,.49)))
    }
    if(sauce==='passion') lid+=moving('sauce','spread',100,439,repeat(30,i=>ellipse(180+Math.cos(i*5)*width*mix(i),89+Math.sin(i*5)*30*mix(i),1.6,1,'#4e2312',.85)))
    if(action==='sauce'){
      defs+='<clipPath id="'+id+'pourArea"><rect width="360" height="94" x="0" y="0"/></clipPath>'
      lid+='<g clip-path="url(#'+id+'pourArea)">'+moving('sauce','pour',0,596,line('M180 -7V87',h[1],12)+line('M177 -7V86',h[0],3,.7)+ellipse(180,88,9,4,h[1]))+'</g>'
    }
  }
  if(cream)lid+=line('M98 78Q132 56 208 62','#fff',2,.45)
  body+=moving('base','stack',480,390,lastLayer+group(0,cream?0:18,0,1,lid))
  const sugar={plain:'#fff5cf',maple:'#ad4f12',honey:'#ffb000'}[syrup]
  if(sugar&&level>0){
    const w=level>=100?6:level>=60?4.8:3.5
    const zig='M124 72Q143 67 221 71Q247 73 218 77L118 88Q91 93 126 93L242 84Q268 84 240 91L152 103Q125 108 157 109L231 105'
    const trace=(col,size,alpha)=>'<path d="'+zig+'" pathLength="1" fill="none" stroke="'+col+'" stroke-width="'+size+'" stroke-opacity="'+alpha+'"'+(action==='syrup'?' stroke-dasharray="1 1" style="animation:'+id+'trace 890ms ease-in-out both"':'')+'/>'
    body+=trace(syrup==='plain'?'#ac7942':'#733403',w+2,.55)+trace(sugar,w,.97)+trace('#fff9d8',1.2,.74)
  }
  const gems={
    strawberry:()=>{
      const red=gradient('strawberry',['#ff9b80','#f23933','#b0131b'],true)
      return path('M-15-9C-15-24 16-26 16-8Q16 4 4 16Q0 20-5 16Q-15 6-15-9Z',red)+
      repeat(12,i=>ellipse((i%3-1)*(9-Math.floor(i/3))+i%2,-10+Math.floor(i/3)*6,.94,1.55,'#ffe39c',.9))+
      path('M0-16Q-8-25-18-18L-9-16L-14-11L-3-14L0-9L3-15L13-12L9-17L17-18Q8-24 1-19L5-26H1Z','#569037')+path('M-15-18Q-8-23 1-17L-8-16Z','#99ba51')+ellipse(-9,-7,2,4,'white',.47)
    },
    mango:()=>path('M-15-7L-2-15L15-9L14 8L2 15L-15 8Z','#f39211')+path('M-15-7L2-1V15L-15 8Z','#ffb919')+path('M-15-7L-2-15L15-9L2-1Z','#ffde54')+line('M-13-7L2-2L12-8','#fff094',1.6),
    blueberry:()=>ellipse(0,0,13,13,gradient('blueberry',['#a5afd9','#535d99','#172341'],true))+path('M-4-8L1-6L6-9L5-4L8-2L3-1L0 2L-2-2L-7-3L-3-5Z','#2c365a')+ellipse(-7,-7,2.6,1.5,'#fcfdff',.63),
    kiwi:()=>ellipse(0,1,19,15,'#727c2b')+ellipse(0,0,18,14,gradient('kiwi',['#e8f5a4','#b8d755','#71a631'],true))+ellipse(0,0,6,5,'#f4f8c3')+repeat(15,i=>group(0,0,i*24,1,ellipse(0,-8,.95,1.6,'#413a1a'))),
    peach:()=>path('M-22-12Q-5 12 17-13Q20-18 23-11Q11 26-19 3Z',gradient('peach',['#ffafb5','#ffc885','#fff1cc','#ff9675']))+line('M-20 2Q9 23 22-11','#d75c5b',2)+line('M-12 0L-6 3','#fff',1.5,.8),
    banana:()=>ellipse(0,3,17,13,'#e9bb5c')+ellipse(0,0,17,13,'#ffeaa0')+ellipse(0,-1,15,11,'#fff6ce')+path('M0 0L-11-4L-3-3L3-9L2-2L11 2L2 2L-3 9Z','#f1dc9e')+repeat(5,i=>ellipse(Math.sin(i*1.25)*4,Math.cos(i*1.25)*3,.85,1.3,'#b38556')),
    raspberry:()=>{
      const red=gradient('rasp',['#ffb2ba','#e6274f','#9b092d'],true)
      return ellipse(0,0,14,15,'#ad1033')+repeat(18,i=>ellipse(Math.sin(i*2.4)*Math.sqrt(i)*3,Math.cos(i*2.4)*Math.sqrt(i)*3.2,4.6,5,red))+ellipse(0,-8,5,3.5,'#99112a')
    },
    grape:()=>ellipse(0,0,14,16,gradient('grape',['#faffbd','#c6de57','#638f29'],true))+ellipse(-6,-8,4,2.4,'#fff',.78)+ellipse(0,0,8,10,'#fffac4',.12)
  }
  function symbol(name,html){defs+='<g id="'+id+name+'">'+html+'</g>'}
  const use=(name,x,y,a,s)=>group(x,y,a,s,'<use xlink:href="#'+id+name+'"/>')
  symbol('cream',ellipse(1,1,15,5,'#6d3616',.14)+path('M-14-2C-15-9-7-12-4-15C2-20-1-22-2-25Q3-24 6-18C16-10 19-2 11 1Q-2 7-14-2Z',swirl)+path('M-11-1Q-15-5-4-13Q3-19 1-22Q6-15-3-7Q-9-3-7 1Z','#fff',.54)+path('M-1 3Q-3 0 3-6Q9-12 5-16Q13-11 9-5L4 3Z',c[2],.49))
  const fruitIDs=fruit.filter(f=>Object.prototype.hasOwnProperty.call(gems,f))
  for(const f of new Set(fruitIDs)) symbol(f,gems[f]())
  if(cream) for(let i=0;i<9;i++)body+=moving('cream','pipe',295+i*32,251,use('cream',180+(width-12)*Math.cos(i*.39),88-28*Math.sin(i*.39),0,.88))
  const fruitAt=(j,x,y,z)=>moving('fruit:'+fruitIDs[j%fruitIDs.length],'fruit',j*39,490,ellipse(x+1,y+10,15,6,'#672511',.13)+use(fruitIDs[j%fruitIDs.length],x,y,round(mix(j)*52-26),z))
  if(fruitIDs.length){
    for(let j=0;j<6;j++)body+=fruitAt(j,180+(j-2.5)*(width-18)*.33,72+Math.abs(j-2.5)*3,.98)
    for(let j=0;j<5;j++)body+=fruitAt(j+7,180+(j-2)*(width-18)*.39,91+Math.cos(j*3)*3,1.1)
  }
  if(cream) for(let i=0;i<10;i++)body+=moving('cream','pipe',590+(9-i)*32,251,use('cream',180+(width-11)*Math.cos(i*.349),91+29*Math.sin(i*.349),0,.86))
  const crumbs={choco:['#52271a','#904536'],pistachio:['#809531','#b9ce59'],almond:['#cc8d50','#fff1c2'],cookie:['#372220','#634239'],oat:['#c69246','#f3d69d'],coconut:['#e0d6c3','#fff'],caramel:['#b46115','#f3ad44'],crisp:['#ca2546','#fd8291']}
  top.forEach((key,k)=>{
    if(crumbs[key]){
      const [dark,light]=crumbs[key],long=['almond','oat','coconut'].includes(key)
      const chunk=long?ellipse(0,0,5,2,dark)+ellipse(-.35,-.45,4.6,1.7,light):path('M-4-2L0-4L4-1L3 3L-3 2Z',dark)+path('M-4-2L0-4L4-1L-1 0Z',light)
      symbol('crumb'+k,chunk)
      for(let j=0;j<Math.max(15,36-top.length*4);j++){
        const t=j*2.4+k*3.6,rr=.33+mix(j,k+7)*.62
        body+=moving('top:'+key,'crumb',Math.floor(mix(j,8)*506),332+Math.floor(mix(j,9)*152),use('crumb'+k,180+width*rr*Math.sin(t),87+30*rr*Math.cos(t),j*57+k*12,.54+mix(j,4)*.75))
      }
    }
  })
  if(sugar&&level>0&&fruitIDs.length)body+=moving('syrup','fade',510,268,line('M110 101q20 12 37 3t34 0t35 2t36-1',sugar,level>=100?4:level>=60?3:2,.85))
  if(top.includes('honeycomb'))body+=moving('top:honeycomb','fruit',0,556,group(229,62,13,.95,path('M-20-14H20V15H-20Z','#ffc348')+repeat(20,j=>group(-16.5+j%5*8.2,-11+Math.floor(j/5)*7.1,0,.8,path('M0-5L4-2V2L0 5L-4 2V-2Z','#dc8014')+line('M-3 1L0 4L3 1','#fff589')))))
  if(top.includes('candle'))body+=moving('top:candle','fruit',0,442,group(180,82,0,1,ellipse(0,0,7,2,'#512205',.19)+path('M-5-51H5V0H-5Z','#557dc4')+repeat(5,j=>line('M-5 '+(-43+j*10)+'l10-6','#e3f5ff',3))+line('M0-51v-7','#5d3423',1.7)+path('M0-56Q-13-58 1-76Q13-58 0-56Z','#ff9d16')+ellipse(0,-61,3,5,'#ffec82')))
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" class="art" role="img" aria-label="DIY 戚风蛋糕" viewBox="0 0 360 240" fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round"><defs>'+defs+'</defs>'+body+'</svg>'
}


function foodIcon(key,id){
 const uid='elfood'+(foodIcon.seq=(foodIcon.seq||0)+1)+'-'
 let defs='',art=''
 const e=(x,y,a,b,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" opacity="${o}"/>`
 const p=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`
 const l=(d,c,w=1,o=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`
 const g=(x,y,a,t,s=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${t}</g>`
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 let num=0
 function paint(colors,rad=false){
 const name=uid+num++,tag=rad?'radialGradient':'linearGradient'
 defs+=`<${tag} id="${name}" ${rad?'cx=".28" cy=".22" r=".8"':'x1="0" y1="0" x2="1" y2=".18"'}>${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</${tag}>`
 return `url(#${name})`
 }
 const ivory=paint(['#cbbdae','#fffdfa','#fff7e9','#ddd2c5','#b8aa9c'])
 const sh=e(37,47,26,5,'#8d6a42',.1)+e(37,46,21,4,'#704328',.12)
 const bowl=()=>p('M11 27Q14 49 36 49T61 27Z',ivory)+e(36,27,25,10,'#e3d8c8')+e(36,26,25,10,'#fffaf1')+e(36,26,22,8,'#ccb49d')
 const leaf=p('M0 0Q-1-13 18-12Q16 1 0 0','#438345')+p('M0 0Q2-12 18-12Z','#87b444')
 if(id==='none'){
 art=e(36,29,19,19,'#f1f4f9')+l('M36 10a19 19 0 1 0 .01 0M23 16l26 26','#a1adbf',3)
 }else if(key==='base'){
 const [hi,mid,lo]={original:['#ffdc88','#e9a243','#b3541b'],thai:['#ffb557','#eb7622','#9c3b16'],matcha:['#c9df79','#829333','#435e22'],earl:['#dab786','#9a6b43','#613824'],cocoa:['#ad6646','#773e2f','#391f18'],pandan:['#ccef87','#6db967','#377444']}[id]

 const side=paint([mid,hi,mid,lo])
 art=sh+p('M11 18a25 8 0 0 0 50 0v24a25 8 0 0 1-50 0Z',side)
 art+=l('M11.6 40.5a24.4 8 0 0 0 48.8 0',lo,2.5,.57)+l('M11.6 20a24.4 8 0 0 0 48.8 0',lo,2.2,.47)
 art+=rep(110,i=>{
   let z=Math.abs(Math.sin(i*481.23)*9391)%3.14159,x=36+Math.cos(z)*23.8,y=20.5+Math.sin(z)*8+(Math.abs(Math.cos(i*73.145)*2198)%19.5),r=.35+(i%6)*.115
   return (i%4===0?e(x,y+.44,r,r,hi,.63):'')+e(x,y,r,r*.89,lo,.48)
 })
 art+=e(36,18,25,8.9,lo)+e(35.5,17,23.7,8.5,paint([hi,mid,lo],true))+rep(30,i=>e(36+Math.cos(i*3.8)*Math.sqrt(i)*4,17+Math.sin(i*3.8)*Math.sqrt(i)*1.2,1.05,.51,lo,.42))
 art+=l('M18 15l8-2 4 1 4-2m-4 2 4 3 6 1',lo,1,.5)
 if(id==='matcha'||id==='pandan')art+=g(43,43,-5,leaf,.9)+g(43,43,46,leaf,.7)
 if(id==='earl')art+=rep(8,i=>g(20+i*4,14+i%3*1.3,i*32,e(0,0,1.7,.7,'#523326')))
 }else if(key==='cream'){
 const [hi,m,lo]={vanilla:['#fffef8','#faebd3','#cfaa7d'],cheese:['#fffad5','#ffe397','#d59b48'],coconut:['#fff','#fbf7ed','#cdbda9'],yogurt:['#fff','#fce7ec','#d8a7b1'],choco:['#df966a','#96523e','#5c2c1f']}[id]
 const roll=paint([lo,m,hi,m,lo])
 art=sh+p('M10 39C10 31 14 27 23 22C34 15 38 12 34 5Q47 9 47 21Q69 36 57 43Q35 53 14 44Z',roll)+p('M12 41Q7 33 27 23Q40 17 36 8Q46 19 29 28Q19 34 21 43Z',hi,.84)+p('M22 45C13 33 49 26 41 13Q54 24 35 34Q27 38 29 46Z',lo,.47)+p('M33 46Q30 41 41 33Q51 25 45 18Q59 30 47 37Q42 40 43 46Z',hi,.83)+p('M50 45Q49 40 54 35Q58 32 54 27Q66 36 57 43Z',lo,.6)+l('M14 44Q36 51 58 42',lo,1)
 }else if(key==='sauce'){
 const colors={chocolate:['#ab6142','#653120','#391610'],pandan:['#ccdf84','#90b341','#4a7426'],custard:['#ffefb1','#ffca55','#e98f20'],berry:['#ff6b78','#c5234c','#7f1437'],caramel:['#f3af5f','#bf5f23','#833317'],passion:['#ffe56a','#ffb009','#d67d09']}[id]
 art=sh+bowl()+e(36,27,22,7,paint(colors,true))+p('M19 26Q25 22 36 25C51 28 40 7 63 6L65 11C45 13 58 32 38 31Q28 29 19 26Z',paint(colors))+l('M23 26Q35 29 43 27C50 24 44 13 61 8','#fff',1.3,.68)+l('M17 28q4 4 15 4','#fff',1.5,.53)
 if(['passion','berry'].includes(id))art+=rep(9,i=>e(21+i*3.8,26+Math.sin(i*44.4)*3,1.3,.85,colors[2]))
 }else if(key==='syrup'){
 const colors={plain:['#f6df9a','#fffbde','#edd092','#b5874e'],maple:['#b34d0c','#ed9535','#9c3f09','#6d2308'],honey:['#f19f10','#ffdf60','#eb8f0c','#bf5a08']}[id]
 art=sh+l('M43 17q19-2 8 14','#a78a60',4)+p('M29 8H43V18Q54 24 54 37V46Q51 52 36 52T18 46V37Q18 24 29 18Z',ivory)+p('M24 24H48Q53 29 52 45Q52 50 36 50T20 45Q19 30 24 24Z',paint(colors))+e(36,24,12,2,colors[1])+p('M27 6h18v9H27Z',paint(['#af672d','#eda75b','#703d1a']))+e(36,6,9,2,'#efc481')+e(36,15,9,1,colors[2]) +l('M24 41Q20 25 32 20V17','#fff',2,.7)+e(36,36,10,10,'#fff6e3')
 art+=id==='maple'?p('M36 27l2 5 2-1-1 5 5-2-2 3 1 1-6 2v3h-2v-3l-6-2 1-1-2-3 5 2-1-5 2 1Z','#b23a12'):p('M36 29Q46 42 36 42T36 29Z',colors[2])
 }else if(key==='fruit'){
 art=sh
 if(id==='strawberry'){
 const f=p('M-15-8C-14-23 15-22 16-9Q17 5 5 17Q0 21-6 17Q-16 4-15-8Z',paint(['#ff9687','#f53837','#b01423'],true))+rep(12,i=>e((i%3-1)*(9-Math.floor(i/3))+i%2,-9+Math.floor(i/3)*6,.9,1.5,'#ffe490'))+p('M-16-15L-7-17-10-22-1-19 1-24 4-18 15-18 9-15 14-11 3-14 0-9-3-14-13-11Z','#4c8c3a')+e(-10,-6,1.8,3,'#fff',.48)
 art+=g(46,30,24,f,.89)+g(27,28,-25,f,1.1)
 }
 if(id==='mango'){
 const f=p('M-12-6L0-12 12-6V6L0 12-12 6Z','#ffb218')+p('M-12-6L0-12 12-6 0 0Z','#ffdb50')+p('M0 0L12-6V6L0 12Z','#f18a0b')+l('M-11-6L0 0 11-6','#fff395',1.6)
 art+=g(23,31,-14,f)+g(48,29,12,f,1.1)+g(36,19,7,f,1.15)+g(34,39,-15,f,1.1)
 }
 if(id==='grape'||id==='blueberry'){
 const f=e(0,0,12,12,paint(id==='grape'?['#fbffab','#c9df59','#63952b']:['#acb9e9','#57639d','#17264b'],true))+e(-6,-5,2.5,1.6,'#fff',.65)+(id==='blueberry'?p('M-5-6L0-4 4-8 4-3 8-2 3 0 0 4-2 0-7-1-3-3Z','#283051'):'')
 art+=g(39,16,0,leaf,.95)+g(34,21,10,f,1.1)+g(48,33,35,f,1.1)+g(22,34,-15,f,1.15)+g(36,40,5,f,.89)
 }
 if(id==='kiwi'||id==='banana'){
 let k=id==='kiwi',f=e(0,4,19,15,k?'#8c6b32':'#dfa845')+e(0,0,19,15,k?'#aac440':'#fadb7a')+e(0,0,17,13,paint(k?['#f5fbb6','#bedf5e','#78aa2d']:['#efd589','#fff8cf','#ffeba7'],true))+e(0,0,6,5,k?'#f6ffc9':'#f3d995')+rep(k?15:6,i=>e(Math.sin(i*6.28/(k?15:6))*(k?10:4),Math.cos(i*6.28/(k?15:6))*(k?8:3),.87,1.3,k?'#413a1a':'#b98a58'))
 art+=g(28,25,-24,f,1.14)+g(44,34,15,f,.96)
 }
 if(id==='raspberry'){
 const red=paint(['#ffadbd','#e62750','#a61839'],true)
 const f=e(0,0,14,15,'#af1738')+rep(20,i=>e(Math.sin(i*2.4)*Math.sqrt(i)*3,Math.cos(i*2.4)*Math.sqrt(i)*3.2,4.6,5,red))+e(0,-8,5,3.5,'#8b0e2c')
 art+=g(33,20,-10,leaf,1.2)+g(45,27,21,f,.96)+g(26,33,-30,f,1.1)
 }
 if(id==='peach')art+=g(35,17,-8,leaf,1.23)+p('M35 16Q11 5 11 29Q10 43 35 51Q61 45 60 27Q58 7 35 16Z',paint(['#fff7d7','#ffd3ae','#f06a72'],true))+l('M34 16Q49 29 35 49','#d84e64',2,.68)+e(22,23,5,3,'#fff',.55)
 }else if(key==='top'){
 art=sh
 if(id==='honeycomb'){
 art+=p('M11 17L49 9 62 19V42L23 50 11 39Z','#e38a12')+p('M11 17L49 9 62 19 23 27Z','#ffcf55')+p('M23 27L62 19V42L23 50Z','#fdbc39')+rep(15,i=>g(27+(i%5)*7.5,30+Math.floor(i/5)*7.1-i%5*1.6,0,p('M0-3.7L3.3-1.8V1.8L0 3.7-3.3 1.8V-1.8Z','#db7c17')+l('M-3 1.8L0 3.6 3 1.8','#fff594')))+l('M17 22L23 27 59 20','#fff3ab',2)
 }else if(id==='candle'){
 const stick=c=>p('M-5 0V-28H5V0Q0 3-5 0Z',c)+rep(3,i=>l('M-5 '+(-2-i*9)+'l10-6','#fff8dc',3))+l('M0-27V-32','#5a3721',2)+p('M0-29Q-12-30 0-44Q11-32 0-29','#ff871d')+e(0,-33,2,4,'#ffef86')
 art+=g(26,47,-7,stick('#eb6588'),.87)+g(46,47,8,stick('#437ee0')) 
 }else{
 const [dark,mid,hi]={choco:['#491e17','#793828','#a85838'],pistachio:['#576322','#9cac3a','#d2df65'],almond:['#ae592c','#e2a260','#ffeac0'],cookie:['#231617','#432827','#673e31'],oat:['#b37d3c','#d8a755','#f2dba6'],coconut:['#cbbfac','#fff8ec','#fff'],caramel:['#b64910','#e67b16','#ffc661'],crisp:['#b8274a','#ee425f','#ff92a2']}[id]
 const crumb=['oat','almond','coconut'].includes(id)?e(0,0,5,2.5,dark)+e(.2,-1,4.7,2.2,hi):p('M-4-2L1-4 5-1 4 3-2 4-4 2Z',dark)+p('M-4-2L1-4 5-1 2 2-4 1Z',mid)+p('M-4-2L1-4 5-1 1 0Z',hi)
 art+=bowl()+e(36,25,20,8,dark)+e(36,22,15,9,mid)+rep(30,i=>g(36+Math.cos(i*2.4)*Math.sqrt(i)*3.6,22+Math.sin(i*2.4)*Math.sqrt(i)*1.8,47*i,crumb,.67+(i%5)*.09))+g(56,42,24,crumb)+g(61,46,-26,crumb,.75)
 }
 }
 return `<g stroke="none" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs>${art}</g>`
}


function cardSVG(v){
 const r=v.recipe,t=taste(r),name=displayName(v),rows=recipeRows(r)
 const blue='#214da5',ink='#202e45',mid='#5d7087'
 const tint=({thai:'#ffead2',matcha:'#edf4d8',pandan:'#e3f3db',earl:'#fbe9ee',cocoa:'#f6e5d9',original:'#fceadb'})[r.base]
 const id=JSON.stringify([v.s,...keysDIY.map(k=>r[k]),r.level]).split('').reduce((a,c)=>(a*37+c.charCodeAt(0))%10000,11).toString().padStart(4,'0')
 const txt=(x,y,sz,str,weight=500,color=ink,anchor='start',more='')=>`<text x="${x}" y="${y}" font-size="${sz}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}" ${more}>${esc(str)}</text>`
 const art=drawCake(v).replace(/^<svg[^>]+>/,'<g transform="translate(45 56)" stroke="none" fill="none" stroke-linecap="round" stroke-linejoin="round">').replace('</svg>','</g>')
 const star=(x,y,s)=>`<path d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10Z" fill="${blue}" transform="translate(${x} ${y}) scale(${s})"/>`
 const mark=ele.replace(/^<svg[^>]*>/,`<g transform="translate(24 21) scale(.55)" stroke="${blue}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none" color="${blue}">`).replace('</svg>','</g>')
 return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="450" height="622" viewBox="0 0 450 622" class="recipePrint" role="img" aria-label="${esc(name)}，预计甜感 ${t.lit} / 5" font-family="PingFang SC,Microsoft YaHei,Arial,sans-serif" stroke="none">
 <defs><linearGradient id="paper${id}" x1="0" y1="0" x2="0.2" y2="1"><stop stop-color="${tint}"/><stop offset="1" stop-color="#fffdf8"/></linearGradient></defs>
 <rect width="450" height="622" fill="#fffdf8"/><rect width="450" height="325" fill="url(#paper${id})"/>
 ${mark}${txt(66,48,31,'ElE',700,blue,'start','font-family="Georgia,serif" letter-spacing="-1"')}
 ${txt(423,34,11,'MY CHIFFON CAKE',700,blue,'end','letter-spacing="1.6"')}${txt(423,51,12,'N° '+id,500,blue,'end','letter-spacing="2"')}
 ${star(70,135,.84)}${star(86,118,.45)}${star(380,183,1.12)}${star(365,166,.47)}
 ${art}
 ${txt(225,329,Math.min(30,Math.floor(390/Array.from(name).length)),name,700,ink,'middle')}
 <rect x="27" y="347" width="396" height="50" rx="14" fill="#edf3ff"/>
 ${txt(43,378,15,'预计甜感',600,blue)}<g transform="translate(133 357) scale(1.08)">${cubeStrip(t.lit)}</g>${txt(406,378,16,t.label+'  '+t.lit+' / 5',600,blue,'end')}
 ${rows.map(([label,str],i)=>txt(31,426+i*26,15,label,500,mid)+txt(419,426+i*26,str.length>17?14:16,str,550,ink,'end')).join('')}
 <path d="M30 574H420" stroke="#dce2e7" stroke-dasharray="4 4"/>
 ${txt(30,601,14,sizes[v.s]+'   ·   手作戚风',600,blue)}${txt(420,601,12,'方糖表示预估甜感，不代表含糖量',400,mid,'end')}</svg>`
}
function downloadCard(a){
 const svg=cardSVG(a),link=document.createElement('a'),picture=new Image()
 const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}))
 function clickDownload(href,ext){
  link.href=href;link.download='ElE-'+displayName(a).replace(/[\\/:*?"<>|]/g,'')+'.'+ext
  document.body.appendChild(link);link.click();link.remove()
  setTimeout(()=>URL.revokeObjectURL(href),60000)
 }
 function vectorFallback(){clickDownload(url,'svg')}
 picture.onload=()=>{
  try{
   const canvas=document.createElement('canvas');canvas.width=1350;canvas.height=1866
   canvas.getContext('2d').drawImage(picture,0,0,canvas.width,canvas.height)
   canvas.toBlob(blob=>{
    if(!blob)return vectorFallback()
    URL.revokeObjectURL(url)
    const href=URL.createObjectURL(blob);clickDownload(href,'png')
    pop('<div class="pad saved"><h2>保存作品卡</h2><img src="'+href+'" alt="可长按保存的作品卡"><p>如未自动下载，可长按作品卡保存图片。</p></div>')
   },'image/png')
  }catch(e){vectorFallback()}
 }
 picture.onerror=vectorFallback;picture.src=url
}



// A single measured width controls the menu, builder and order flow. The SVG
// uses this width to reflow its panels instead of shrinking to fit a height.
function boardFrame(st){
 const size=document.querySelector('#screenMeasure>div')
 if(!size?.clientWidth)return {wide:false,W:390,H:780,top:0}
 const wide=matchMedia('(min-width:640px), (min-width:540px) and (orientation:landscape)').matches
 const W=wide?800:390, available=Math.floor(size.clientHeight*W/size.clientWidth)
 const minimum=wide?470:st<6?598:570
 const H=Math.max(minimum,available)
 return {wide,W,H,top:wide?66+Math.min(80,(H-470)*.42):0}
}
function remountBoard(){
 const slot=d.open&&d.querySelector('.gameWrap')
 if(slot){
  // Preserve the recipe, overlay, active field and scroll position.
  const old=slot.querySelector('.gameUI')
  if(old){
   dragState=null
   old.outerHTML=gameView(a,stage,'',viewOnly)
   bindBoard(slot.querySelector('.gameUI'))
  }
 }
 if(page===3&&cart[pick]&&purchaseMode>=6)
   placePage(gameView(asCake(cart[pick]),purchaseMode,'',detailsForCheckout()))
 else if(page===4&&current)receipt()
}
if(typeof window!=='undefined'){
 let frame,previous=''
 const rescale=()=>{
  const size=document.querySelector('#screenMeasure>div')
  if(!size)return
  const key=size.clientWidth+'x'+size.clientHeight
  if(previous===key)return
  previous=key
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(remountBoard)
 }
 const measure=document.querySelector('#screenMeasure>div')
 if(measure&&typeof ResizeObserver!=='undefined')new ResizeObserver(rescale).observe(measure)
 window.addEventListener('resize',rescale,{passive:true})
 d.addEventListener('close',()=>{
  if(!d.open){document.body.classList.remove('studioOpen');d.classList.remove('cakeStage')}
 })
}

const stepTitles=['选一款戚风蛋糕胚','挤上奶油','淋上风味酱','调一调甜度','铺上新鲜水果','撒上最后的装饰','确认订单','模拟支付','制作进度']
const gameParts=['蛋糕胚','奶油','酱料','糖浆','水果','装饰']
function gameView(v,st,action='',isHistory=false,manualArt=''){
 const {wide,W,H,top}=boardFrame(st)
 const r=v.recipe,k=keysDIY[st],t=taste(r),done=st===6
 const ink='#192e4b',blue='#2154bb',dim='#677585',muted='#87909a',paper='#fff9ef',lt='#eaf1ff',white='#ffffff'
 const tx=(x,y,f,s,c=ink,w=550,anchor='middle',attr='')=>`<text x="${x}" y="${y}" font-size="${f}" fill="${c}" font-weight="${w}" text-anchor="${anchor}" ${attr}>${esc(s)}</text>`
 const box=(x,y,w,h,rad,fill,line='none',sz=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${fill}" stroke="${line}" stroke-width="${sz}"/>`
 const dot=(x,y,size,f,line='none',sw=1)=>`<circle cx="${x}" cy="${y}" r="${size}" fill="${f}" stroke="${line}" stroke-width="${sw}"/>`
 const stroke=(path,c=ink,sw=1.8)=>`<path d="${path}" stroke="${c}" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke-width="${sw}"/>`
 const group=(x,y,content,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${content}</g>`
 const hit=(label,code,x,y,w,h,content,extra='')=>`<g class="tap" tabindex="0" role="button" aria-label="${esc(label)}" onclick="${code}" ${extra}>${content}${box(x,y,w,h,8,'transparent')}</g>`
 const tick=(x,y,sz=1,color=white)=>group(x,y,stroke('M-5 0l3 3 7-7',color,2.1),sz)
 const star=(x,y,s=1,c='#e8a034')=>group(x,y,`<path d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10" fill="${c}"/>`,s)
 const logo=group(148,11,ele.replace(/^<svg[^>]*>/,`<g stroke="${blue}" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none" color="${blue}" transform="scale(.59)">`).replace('</svg>','</g>')+tx(44,27,30,'ElE',blue,700,'start','font-family="Georgia,serif" letter-spacing="-.7"'))
 const dice=group(314,27,`<g transform="rotate(15)">${box(-9,-9,18,18,4,'none',ink,1.7)}${[[0,0],[-4,-4],[4,4],[-4,4],[4,-4]].map(p=>dot(...p,1.25,ink)).join('')}</g>`)
 const header=hit('返回',st&&!isHistory?`jumpTo(${st-1})`:'d.close()',4,4,44,44,stroke('M30 19l-8 8 8 8',ink,2.2))+group((W-390)/2,0,logo)+group(W-390,0,
 (isHistory?'':hit('随机搭配与店长配方','designIdeas()',291,4,45,44,dice))+hit('关闭工坊','d.close()',341,4,44,44,stroke('M355 20l14 14m0-14-14 14')))
 const tabs=gameParts.map((name,j)=>{
  const x=40+62*j,now=st===j,past=st>j
  return (j===5?'':stroke(`M${x+14} 76h34`,past?blue:'#dedad1',2))+
    hit(name,`jumpTo(${j})`,x-27,54,54,60,(now?dot(x,76,17,'#dbe7ff'):'')+dot(x,76,12,now||past?blue:white,past||now?blue:'#dad9d3',1.3)+(past?tick(x,76):tx(x,80.5,13,j+1,now?white:dim,650))+tx(x,109,13,name,now||past?blue:dim,now?700:500))
 }).join('')
 const heading=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin meet" class="gameUI" fill="none" stroke="none" stroke-width="1" font-family="PingFang SC,Microsoft YaHei,Arial,sans-serif" aria-label="ElE ${stepTitles[st]}">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#fffcf6"/><stop offset="1" stop-color="#f9eddc"/></linearGradient>
 <pattern id="cloth" width="33" height="24" patternUnits="userSpaceOnUse"><path d="M8 0V24M0 6H33" stroke="#d9b883" stroke-width="13" opacity=".12"/></pattern></defs>`

 if(st>=6){
  const info=typeof isHistory==='object'?isHistory:{}
  const cost=info.amount??unit(v)*v.q,when=info.when||'明天 15:30',code=info.code||'',who=info.who||'小象',tail=info.tail||'0000'
  const orderNumber=info.orderNumber||'0826',amt=info.count||1,idx=info.idx||0
  const first=st===6,paid=st>=8
  const topNav=hit('返回',first?'backToCake()':paid?'go(2)':'go(3)',4,4,46,46,stroke('M30 19l-8 8 8 8',ink,2.2))+group((W-390)/2,0,logo)+
   group(W-390,0,hit('返回菜单','resetMenu()',298,4,86,46,tx(341,32,14,'回菜单',blue,550)))
  const modeButton=hit('管理端','openAdmin()',51,4,86,45,box(52,12,80,30,15,'#e2ebff')+tx(92,32,14,'管理端',blue,600))
  const pageTop=heading+box(0,0,W,H,0,'#f3f6fc')+topNav+(paid?modeButton:'')+(wide?stroke('M0 55H800','#dee6f1',1):'')
  const caret=(x,y)=>group(x,y,stroke('M-3-5l5 5-5 5',dim,1.6))
  const cta=(label,fn,y=706)=>hit(label,fn,18,y,354,51,box(18,y,354,51,25.5,blue)+tx(195,y+32,17,label,white,650))
  const mini=(x,y,w,str,fn)=>hit(str,fn,x,y-5,w,42,box(x,y,w,32,16,lt)+tx(x+w/2,y+21,13,str,blue,600))
  const cut=(z,n)=>Array.from(String(z)).length>n?Array.from(String(z)).slice(0,n-1).join('')+'…':z
  const separator=y=>stroke('M34 '+y+'H356','#e6ebf1',1)
  if(first){
   const cake=drawCake(v).replace(/^<svg[^>]+>/,'<g stroke="none" stroke-linecap="round" stroke-linejoin="round">').replace('</svg>','</g>')
   const row=(y,title,str,fn)=>hit(title,fn,18,y-29,354,50,tx(35,y,15,title,ink,550,'start')+tx(330,y,14,str,dim,500,'end')+caret(347,y-5))
   const mainTitle=tx(20,94,25,'确认订单',ink,750,'start')+tx(370,93,13,'到店自取',blue,600,'end')
   const menuBox=box(18,115,354,228,20,white)+tx(35,144,16,'ElE 体验店',ink,650,'start')+mini(270,122,85,'修改订单','bag()')+separator(164)+
    group(23,177,cake,.32)+tx(146,195,16,cut(displayName(v),12),ink,700,'start')+tx(146,218,13,sizes[v.s]+' · '+flavor('base',r.base)+'戚风胚 × '+v.q,dim,500,'start')+
    tx(146,242,13,cut([flavor('cream',r.cream),flavor('sauce',r.sauce)].join(' · '),17),dim,500,'start')+
    tx(35,275,13,cut(recipeRows(r).slice(3).map(x=>x[1]).join(' · '),25),dim,500,'start')+separator(290)+
    hit('价格明细','showBreakdown()',25,293,337,46,tx(35,321,14,`共 ${amt} 件 · 价格明细`,blue,550,'start')+tx(330,323,19,'¥'+cost,ink,700,'end')+caret(347,316))
   const choose=box(18,358,354,206,20,white)+row(390,'取餐时间',when,'pickupForm()')+separator(409)+row(441,'取餐人',cut(who,7)+' · 尾号 '+tail,'pickupForm()')+separator(460)+
    row(492,'蛋糕取名与祝福',cut(info.custom||'选填',12),'orderName()')+separator(511)+row(543,'订单备注',cut(info.note||'选填',14),'pickupForm()')
   const notices=tx(22,592,13,'云朵路 18 号一层 · 示例门店',dim,500,'start')+tx(22,616,13,'含乳、蛋、小麦，部分配料含坚果。',dim,500,'start')+
    tx(22,640,13,'仅供体验，订单将同步至门店，不扣款。',dim,500,'start')
   const bill=box(wide?18:0,666,wide?354:390,114,wide?18:0,white)+tx(wide?35:23,695,15,'合计',ink,600,'start')+tx(wide?355:365,696,23,'¥'+cost,ink,700,'end')+cta('提交订单','submitOrder()',711)
   if(wide)return pageTop+group(0,top-62,mainTitle+menuBox)+group(0,top-270,notices)+
    group(410,top-305,choose)+group(410,top-392,bill)+'</svg>'
   if(H<780){
    // Compact order summary: retain full-width rows, reduce vertical spacing.
    const f=(H-570)/210, y=88+16*f, extra=38*f, ch=42+9*f, topRows=y+145+extra+10+10*f
    const compactRow=(n,label,value,fn)=>{
     const cy=topRows+(n+.5)*ch
     return hit(label,fn,18,cy-ch/2,354,ch,tx(34,cy+5,15,label,ink,550,'start')+tx(330,cy+5,14,value,dim,500,'end')+caret(347,cy))+(n<3?separator(cy+ch/2):'')
    }
    const myOrder=tx(19,y-12,21,'确认订单',ink,700,'start')+tx(370,y-13,13,'ElE 体验店 · 到店自取',blue,600,'end')+
     box(18,y,354,145+extra,17,white)+group(21,y+4+extra*.22,cake,.27)+
     tx(132,y+24+extra*.15,16,cut(displayName(v),12),ink,700,'start')+
     tx(132,y+45+extra*.35,13,sizes[v.s]+' · '+flavor('base',r.base)+'戚风胚 × '+v.q,dim,500,'start')+
     tx(132,y+66+extra*.55,13,cut([flavor('cream',r.cream),flavor('sauce',r.sauce)].join(' · '),17),dim,500,'start')+
     tx(33,y+91+extra*.8,13,cut(recipeRows(r).slice(3).map(x=>x[1]).join(' · '),24),dim,500,'start')+
     separator(y+101+extra)+hit('价格明细','showBreakdown()',21,y+102+extra,210,42,tx(33,y+128+extra,14,`共 ${amt} 件 · 价格明细`,blue,550,'start')+caret(177,y+123+extra))+
     mini(270,y+107+extra,85,'修改订单','bag()')
    const fields=box(18,topRows,354,4*ch,17,white)+compactRow(0,'取餐时间',when,'pickupForm()')+
     compactRow(1,'取餐人',cut(who,7)+' · 尾号 '+tail,'pickupForm()')+
     compactRow(2,'蛋糕取名与祝福',cut(info.custom||'选填',12),'orderName()')+compactRow(3,'订单备注',cut(info.note||'选填',14),'pickupForm()')
    const hintY=topRows+ch*4+20+19*f
    const hints=tx(21,hintY,13,'云朵路 18 号一层 · 示例门店',dim,500,'start')+
     tx(21,hintY+19+5*f,13,'含乳、蛋、小麦，部分配料含坚果。',dim,500,'start')+
     tx(21,hintY+38+10*f,13,'仅供体验，订单将同步至门店，不扣款。',dim,500,'start')
    const totalBar=box(0,H-91-14*f,390,91+14*f,0,white)+tx(22,H-69-8*f,15,'合计',ink,600,'start')+
     tx(366,H-68-8*f,21,'¥'+cost,ink,700,'end')+cta('提交订单','submitOrder()',H-61-6*f)
    return pageTop+myOrder+fields+hints+totalBar+'</svg>'
   }
   const space=H-780
   return pageTop+group(0,space*.15,mainTitle+menuBox)+group(0,space*.38,choose)+group(0,space*.55,notices)+group(0,space,bill)+'</svg>'
  }
  if(!paid){
   const amountPanel=dot(195,176,31,lt)+group(195,176,stroke('M-14-7h28v18h-28zM-14-1h28M-8 5h7',blue,2))+
    tx(195,248,21,'微信支付 · 模拟',ink,650)+tx(195,315,45,'¥'+cost,ink,700)
   const paymentInfo=
    tx(36,390,15,'收款门店',dim,500,'start')+tx(354,390,15,'ElE 体验店',ink,600,'end')+
    tx(36,432,15,'到店自取',dim,500,'start')+tx(354,432,15,when,ink,600,'end')+
    tx(36,474,15,'取餐人',dim,500,'start')+tx(354,474,15,cut(who,7)+' · 尾号 '+tail,ink,600,'end')+
    separator(502)+tx(195,539,14,'支付后即可保存作品卡，查看制作进度。',blue,550)+tx(195,568,13,'仅供体验，不产生真实订单或扣款。',dim,500)
   const payActions=cta('确认模拟支付','pay()',639)+hit('返回修改','go(3)',100,698,190,55,tx(195,731,15,'返回修改',blue,550))
   if(wide)return pageTop+box(18,top+18,354,355,22,white)+group(0,top-39,amountPanel)+
    box(428,top+18,354,230,22,white)+group(410,top-342,paymentInfo)+group(410,top-370,payActions)+'</svg>'
   if(H<780){
    const f=(H-570)/210, s=.77+.23*f, amountY=-35*(1-f), shift=-136*(1-f)
    return pageTop+box(18,61+50*f,354,391+102*f,23,white)+
     group(195*(1-s),amountY,amountPanel,s)+separator(225+123*f)+group(0,shift,paymentInfo)+
     group(0,-179*(1-f),payActions)+'</svg>'
   }
   return pageTop+group(0,(H-780)*.46,box(18,111,354,493,26,white)+amountPanel+separator(348)+paymentInfo)+group(0,H-780,payActions)+'</svg>'
  }
  const progress=info.progress??0
  const card=cardSVG(v).replace(/^<svg[^>]+>/,'<g stroke="none">').replace('</svg>','</g>')
  const slot=group(45,65,`<g clip-path="url(#printClip)">${card}</g>`,300/450)
  const navCards=amt>1?hit('上一张作品卡','cycleCard(-1)',0,193,44,134,dot(22,260,15,white)+group(22,260,stroke('M3-6l-6 6 6 6',blue)))+hit('下一张作品卡','cycleCard(1)',346,193,44,134,dot(368,260,15,white)+caret(368,260)):''
  const printed=`<defs><clipPath id="printClip"><rect width="450" height="622" rx="26"/></clipPath></defs>`+box(45,70,300,415,19,'#dfe6f4')+slot+navCards
  const saveBtn=hit('保存作品卡','saveOrderedCard()',187,483,167,43,box(207,487,138,35,17.5,blue)+stroke('M232 496v12m-5-5 5 5 5-5m-12 6v4h14v-4',white,1.6)+tx(288,510,14,'保存作品卡',white,600))
  const bottom=tx(45,510,14,amt>1?'我的作品卡 '+(idx+1)+' / '+amt:'我的作品卡',ink,650,'start')+saveBtn+
    box(18,536,354,166,22,white)+`<g id="kitchen">${trackArt(progress,code,info.phase||0,info.state)}</g>`+
    hit('订单明细','orderDetails()',18,704,354,46,tx(24,730,13,'订单 '+orderNumber+'  ·  '+when+' 自取',ink,500,'start')+tx(345,730,13,'订单详情',blue,600,'end')+caret(361,725))+
    tx(195,762,12,'模拟订单 · 与门店同步制作进度',dim,500)
  if(wide)return pageTop+group(24,top-53,printed,.88)+group(410,top-430,bottom)+'</svg>'
  if(H<780){
   const cardTop=55+10*(H-570)/210
   const s=(H-295-cardTop)/420
   // The downloadable image keeps its full resolution. Controls stay full size.
   return pageTop+group(195*(1-s),cardTop-65*s,printed,s)+group(0,H-780,bottom)+'</svg>'
  }
  return pageTop+group(0,(H-780)*.32,printed+bottom)+'</svg>'
 }
 const can=st!==1||r.cream
 const checkoutText=st===5?'去点单':'下一步'
 const primary=hit(checkoutText,st===5?'orderCake()':can?`jumpTo(${st+1})`:"gameNote('请先选择一种奶油')",18,713,354,51,box(18,713,354,51,25.5,can?blue:'#aab6c9')+tx(195,745,17,checkoutText,white,650)+stroke('M330 739h17m-7-7 7 7-7 7',white,2))
 const foot=box(0,697,390,83,0,white)+stroke('M20 697H370','#ebe9e4',1)+primary

 const art=(manualArt||drawCake(v,action)).replace(/^<svg[^>]*>/,'<g stroke="none" stroke-linecap="round" stroke-linejoin="round">').replace('</svg>','</g>')
 const shrink=wide?0:Math.max(0,Math.min(1,(780-H)/150))
 const deskH=wide?390:H-390+44*shrink
 const tableY=deskH-115+shrink*20
 const desk=box(0,0,390,deskH,wide?22:0,'url(#sky)')+box(0,tableY,390,deskH-tableY-10,0,'url(#cloth)')+stroke('M0 '+tableY+'H390','#ecdbbd',.8)
 const sizeButton=hit('更换尺寸','changeCakeSize()',10,121,85,44,box(18,128,67,30,15,'#fffdf9','#efe2d0')+tx(44,148,13,sizes[v.s],ink,600)+stroke('M64 141l4 4 4-4',ink,1.5))
 const undo=hit('撤回上一次选料','undoCake()',322,120,55,46,dot(353,143,16,white,'#eee0cd')+stroke('M345 141h10q6 0 6 5t-6 5h-3m-2-15-5 5 5 5',ink,1.65))
 const plate=star(69,215,.84)+star(81,199,.41)+star(323,238,.55)+star(331,217,1)+
 `<defs><clipPath id="spill"><rect x="0" y="113" width="390" height="235"/></clipPath></defs><g class="onPlate" clip-path="url(#spill)">${group(29.4,120,art,.92)}</g><ellipse id="catchZone" cx="195" cy="248" rx="153" ry="90" fill="none" stroke-dasharray="5 6" stroke-width="2.5"/>`
 const zoom=Math.min(1.12,(deskH-155)/235)
 const cy=(deskH+71)/2
 const hero='<g class="plateSpace" transform="translate(195 '+cy+') scale('+zoom+') translate(-195 -230.5)">'+plate+'</g>'+sizeButton+undo
 const meter=hit('预计甜感和说明','senseNote()',30,339,330,46,box(48,344,294,36,18,'#ffffff','#ede3d6')+tx(93,367,13,'预计甜感',dim,500)+group(139,351,cubeStrip(t.lit),.75)+tx(287,367,13,t.label+' '+t.lit+'/5',blue,650))
 const options=optionsByType[k],cols=options.length<=6&&st!==3?3:options.length<=8?4:5
 const gap=cols===5?6:8,w=(354-(cols-1)*gap)/cols
 const bodyTitle=tx(19,428,21,stepTitles[st],ink,700,'start')+tx(370,426,13,st>3?`已选 ${r[k].length} / ${st===4?2:3}`:st===3?'按标准用量':'单选',dim,500,'end')
 const helper=tx(20,451,13,st===3?'糖浆用量单独调，方糖显示整颗蛋糕的甜感。':st>3?'点选或拖到蛋糕上，再点一次可移除。':'点选或拖到蛋糕上，试试不同的味道。',dim,450,'start')
 const cells=options.map(([id,label,cost,score,color,hint],i)=>{
  const h=103-20*shrink
  let x=18+(i%cols)*(w+gap),y=465-4*shrink+Math.floor(i/cols)*(h+9),sel=valuesOf(r,k).includes(id)
  const iconScale=(cols===5?.79:cols===4?.88:.97)*(1-.23*shrink)
  let pic=group(x+w/2-36*iconScale,y+28-7*shrink-29*iconScale,foodIcon(k,id),iconScale)
  const cell=box(x,y,w,h,15,sel?'#eef5ff':'#fbfaf7',sel?blue:'#eeece7',sel?1.9:1)+pic+
    tx(x+w/2,y+h-32,Math.min(14,Math.floor((w-5)/label.length)),label,sel?blue:ink,600)+tx(x+w/2,y+h-13,cols===5?11:12,hint,sel?blue:dim,500)+
    (sel?dot(x+w-10,y+10,9,blue)+tick(x+w-10,y+10,.75):'')
  return hit(label,`selectFood('${k}','${id}')`,x,y,w,h,cell,`aria-pressed="${sel}" data-ingredient="${id}"`)
 }).join('')
 let extra=''
 if(st===3){
  extra=tx(20,596,14,'糖浆用量',ink,600,'start')+tx(370,596,12,r.level?'标准份量 × '+r.level+'%':'不额外加糖浆',dim,500,'end')
  extra+='<g id="syrupSlide" style="touch-action:none">'+box(16,602,358,82,0,'transparent')+stroke('M57 626H333','#dfe5ee',5)+stroke(`M57 626H${57+[0,30,60,100].indexOf(r.level)*92}`,blue,5)
  extra+=[0,30,60,100].map((n,i)=>{
   let x=57+92*i
   return hit(levelText(n),`tapDose(${n})`,x-38,603,76,76,dot(x,626,n===r.level?11:6,n<=r.level?blue:'#dfe5ee')+(n===r.level?dot(x,626,5,white):'')+tx(x,663,15,levelText(n),n===r.level?blue:dim,n===r.level?700:500))
  }).join('')+'</g>'
 }
 if(st===1)extra=group(0,-34*shrink,hit('看看推荐搭配','designIdeas()',18+2*(w+gap),577,w,103,box(18+2*(w+gap),577,w,103,15,'#f7f5ef')+group(313,613,star(-8,2,1.25,blue)+star(7,-8,.68,blue)+star(9,9,.45,blue))+tx(313,651,14,'推荐搭配',blue,600)))
 const scene=desk+tabs+hero+group(0,deskH-390,meter)
 const choicesPanel=box(0,390,390,390-44*shrink,wide?20:0,white)+bodyTitle+helper+cells+(st===1?extra:'')
 const actions='<g class="actionSpace">'+(st===3?extra:'')+foot+'</g>'
 if(wide)return heading+header+stroke('M0 55H800','#e6eaf0',1)+
   group(0,top,scene)+group(410,top-390,choicesPanel+actions)+box(410,top,389,390,21,'none','#e6eaf0')+'</svg>'
 return heading+desk+header+tabs+hero+group(0,deskH-390,meter)+group(0,deskH-390,choicesPanel)+group(0,H-780,actions)+'</svg>'
}



let stage=0,lastDose=30,lastSyrup='plain',lastMix=-1,cardRefs=[],viewOnly=false
function diy(index=-1){
 undoLog=[];edit=index;viewOnly=false;stage=index<0?0:5
 a=index<0?{s:1,q:1,i:-1,c:0,msg:'',title:'',recipe:{base:'original',cream:null,sauce:'none',syrup:'none',level:0,fruit:[],top:[]}}:JSON.parse(JSON.stringify(cart[index]))
 lastDose=a.recipe.level||30;lastSyrup=a.recipe.syrup==='none'?'plain':a.recipe.syrup
 studio(index<0?'base':'')
}
function shuffleCake(){
 let next=Math.floor(Math.random()*combos.length)
 if(next===lastMix)next=(next+1)%combos.length
 lastMix=next;tasteCombo(next)
}
function tasteCombo(index){
 let v=demoRecipe(index)
 v.s=a.s;v.msg=a.msg;v.q=a.q;a=v;lastDose=v.recipe.level||30;lastSyrup=v.recipe.syrup==='none'?'plain':v.recipe.syrup
 stage=5;studio()
}
function jumpTo(index){
 if(index>1&&!a.recipe.cream)index=1
 stage=Math.min(5,index);studio()
}
function chooseIngredient(key,id){
 const prev=JSON.stringify(a);rememberCake()
 let r=a.recipe
 if(key==='fruit'||key==='top'){
  const arr=r[key],limit=key==='fruit'?2:3
  if(arr.includes(id))arr.splice(arr.indexOf(id),1)
  else if(arr.length>=limit){
   undoLog.pop();gameNote('已选满 '+limit+' 种，再点一次已选食材即可移除。')
   return
  }else arr.push(id)
 }else{
  r[key]=id
  if(key==='syrup'){
   if(id==='none')r.level=0
   else {lastSyrup=id;r.level=lastDose}
  }
 }
 if(combos.some(x=>a.title===x[0]))a.title=""
 if(prev===JSON.stringify(a))undoLog.pop()
 const anim=valuesOf(r,key).includes(id)&&id!=='none'?key+(key==='fruit'||key==='top'?':'+id:''):''
 studio(anim)
}
function setDose(level){
 if(level!==a.recipe.level)rememberCake()
 const r=a.recipe
 if(r.level!==level&&combos.some(x=>a.title===x[0]))a.title=""
 if(!level){r.syrup='none';r.level=0}
 else {r.level=lastDose=level;if(r.syrup==='none')r.syrup=lastSyrup}
 studio(level?'syrup':'')
}


let undoLog=[],dragState=null,mutedClick=0,noteTimer
function rememberCake(){undoLog.push({v:JSON.stringify(a),stage,lastDose,lastSyrup});if(undoLog.length>45)undoLog.shift()}
function undoCake(){
 let prev=undoLog.pop()
 if(!prev){gameNote('还没有可以撤回的操作');return}
 a=JSON.parse(prev.v);stage=prev.stage;lastDose=prev.lastDose;lastSyrup=prev.lastSyrup;studio();gameNote('已撤回上一次选择')
}
function tapDose(level){if(Date.now()>=mutedClick)setDose(level)}
function selectFood(key,id){
 if(Date.now()<mutedClick)return
 chooseIngredient(key,id)
}
function gameNote(message){
 const info=$('#infoMsg')
 if(!info)return
 info.textContent=message
 clearTimeout(noteTimer);noteTimer=setTimeout(()=>{info.textContent=''},2000)
}
function tray(title,html){
 const pane=$('#boardTools')
 pane.innerHTML='<section class="tray"><div class="row"><h3>'+title+'</h3><button class="circle" aria-label="关闭面板" onclick="hideTray()">'+ico('close')+'</button></div>'+html+'</section>'
 pane.hidden=false
 pane.onclick=e=>{if(e.target===pane)hideTray()}
}
function hideTray(){const pane=$('#boardTools');if(pane){pane.hidden=true;pane.innerHTML=''}}
function changeCakeSize(){
 tray('选择蛋糕尺寸',choices(['6 寸 · 4–6 人','8 寸 · 6–8 人'],a.s-1,j=>'rememberCake();a.s='+(j+1)+';studio()')+'<p>点单时可核对所有配料和总价。</p>')
}
function designIdeas(){
 tray('试试一款新搭配',btn('随机搭配','rememberCake();shuffleCake()','btn full')+`<div class="ideasGrid">${combos.map(([name],j)=>btn(drawCake(demoRecipe(j))+'<strong>'+name+'</strong>'+cubes(demoRecipe(j).recipe),'rememberCake();tasteCombo('+j+')','idea')).join('')}</div>`)
}
function senseNote(){
 const r=a.recipe,t=taste(r)
 const sources=t.parts.map((value,k)=>({value,k})).filter(x=>x.value>0).sort((x,y)=>y.value-x.value).slice(0,3).map(x=>valuesOf(r,keysDIY[x.k]).filter(id=>item(keysDIY[x.k],id)[3]>0).map(id=>flavor(keysDIY[x.k],id)).join('、')).join('、')
 tray('预计甜感 · '+t.label+' '+t.lit+'/5',cubes(r)+'<p>主要甜味来自'+sources+'。糖浆比例按标准份量计算，方糖还会计入各层食材的甜感。</p><p>方糖只反映预估口感，不代表含糖克数。</p>')
}
function bindBoard(board){
 board.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.closest('[role=button]')?.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 })
 board.addEventListener('pointerdown',e=>{
  const seed=e.target.closest('[data-ingredient],#syrupSlide')
  if(!seed||!e.isPrimary||e.button!==0)return
  dragState={x:e.clientX,y:e.clientY,id:seed.dataset.ingredient,pointer:e.pointerId,seed}
  seed.setPointerCapture(e.pointerId)
 })
 const plate=board.querySelector('.plateSpace'), controls=board.querySelector('.actionSpace')
 const coords=(e,space=board)=>{
  const point=board.createSVGPoint();point.x=e.clientX;point.y=e.clientY
  return point.matrixTransform(space.getScreenCTM().inverse())
 }
 const onCake=({x,y})=>y>125&&y<345&&x>=32&&x<=358
 board.addEventListener('pointermove',e=>{
  const z=dragState
  if(!z||z.pointer!==e.pointerId)return
  if(!z.node&&Math.hypot(e.clientX-z.x,e.clientY-z.y)<9)return
  if(z.seed.id==='syrupSlide'){
   if(!z.node){
    z.node=document.createElementNS('http://www.w3.org/2000/svg','g')
    z.node.setAttribute('pointer-events','none');controls.appendChild(z.node)
   }
   const px=Math.max(57,Math.min(333,coords(e,controls).x)),n=Math.round((px-57)/92)
   z.dose=[0,30,60,100][n]
   z.node.innerHTML='<rect x="47" y="602" width="296" height="77" fill="white"/><path stroke="#dfe5ee" stroke-width="5" d="M57 626H333"/><path stroke="#2154bb" stroke-width="5" d="M57 626H'+px+'"/><circle cx="'+px+'" cy="626" r="11" fill="#2154bb"/><circle cx="'+px+'" cy="626" r="5" fill="white"/><text x="'+px+'" y="663" fill="#2154bb" font-size="15" font-weight="700" text-anchor="middle">'+levelText(z.dose)+'</text>'
   return
  }
  if(!z.node){
   z.node=document.createElementNS('http://www.w3.org/2000/svg','g')
   z.node.setAttribute('pointer-events','none')
   z.node.innerHTML='<circle cx="36" cy="29" r="37" fill="white" opacity=".94" stroke="#85a8e4"/>'+foodIcon(keysDIY[stage],z.id)
   board.appendChild(z.node)
  }
  const p=coords(e)
  z.node.setAttribute('transform','translate('+(p.x-36)+' '+(p.y-44)+')')
  board.querySelector('#catchZone').setAttribute('stroke',onCake(p)?'#245bbc':'#a7bbdc')
 })
 function release(e){
  const z=dragState
  if(!z||z.pointer!==e.pointerId)return
  dragState=null
  if(!z.node){
   if(z.seed.id==='syrupSlide'&&e.type==='pointerup'){
     mutedClick=Date.now()+140
     setDose([0,30,60,100][Math.min(3,Math.max(0,Math.round((coords(e,controls).x-57)/92)))])
   }
   return
  }
  mutedClick=Date.now()+180
  z.node.remove();board.querySelector('#catchZone').setAttribute('stroke','none')
  if(e.type!=='pointerup')return
  if(z.seed.id==='syrupSlide'){setDose(z.dose);return}
  if(onCake(coords(e,plate))){
   const key=keysDIY[stage]
   if((stage===4||stage===5)&&a.recipe[key].includes(z.id))studio(key+':'+z.id)
   else chooseIngredient(key,z.id)
  }else gameNote('拖到蛋糕上方松手，或直接点一下食材')
 }
 board.addEventListener('pointerup',release)
 board.addEventListener('pointercancel',release)
 board.addEventListener('lostpointercapture',release)
}
function studio(action=''){
 dragState=null
 const starting=!d.open||!d.querySelector?.('.gameWrap')
 d.classList?.add('cakeStage');document.body?.classList.add('studioOpen')
 const screen=gameView(a,stage,typeof action==='string'?action:'',viewOnly)
 d.innerHTML=`<section class="gameWrap">${screen}<div id="infoMsg" aria-live="polite"></div><div id="boardTools" hidden></div></section>`
 if(!d.open)d.showModal()
 if(starting)d.scrollTop=0
 const board=d.querySelector?.('.gameUI')
 if(board)bindBoard(board)
 d.oncancel=e=>{let pane=$('#boardTools');if(pane&&!pane.hidden){e.preventDefault();hideTray()}}
}


function lines(list,can=false){
 return list.map((v,k)=>{
 let title=v.recipe?displayName(v):(v.title||products[v.i][0])
 let editButton=can?btn(v.recipe?'修改配方':'修改','openItem(0,0,'+k+')','editRecipe'):''
 return '<div class="line diyLine">'+(v.recipe?drawCake(v):photo(v.i,v.s))+'<div class="grow"><strong>'+esc(title)+'</strong><small>'+sizes[v.s]+(v.recipe?' · '+recipe(v):v.c?' · 生日蜡烛':'')+'</small>'+(v.msg?'<small>祝福卡 · '+esc(v.msg)+'</small>':'')+'<div class="row miniTaste">'+(v.recipe?cubes(v.recipe):'')+editButton+'</div><div class="row"><b>¥'+unit(v)*v.q+'</b>'+(can?qty(v.q,'change('+k+','):'× '+v.q)+'</div></div></div>'
 }).join('')
}

const stepsKitchen=['正在准备','开始制作','装饰打包','可取']
const kitchenProgress=order=>[.11,.43,.76,1,1,1][stateOf(order)]
const kitchenStage=p=>Math.min(3,Math.floor(3*p))
function trackArt(p,code,phase,state){
 const n=kitchenStage(p),done=n===3,accent=done?'#19775e':'#2154bb',text='#1c324b'
 const label=(x,y,size,title,c=text,b=600,align='start')=>`<text x="${x}" y="${y}" text-anchor="${align}" font-size="${size}" font-weight="${b}" fill="${c}">${title}</text>`
 const x=46,span=298,end=x+span*p
 if(state===5)return label(36,566,14,'订单状态',text)+label(354,567,18,'已取消','#ae3843',700,'end')+label(195,634,15,'本单已取消，无需到店取餐。',text,500,'middle')
 let ui=label(36,566,14,'制作进度',text,600)+label(354,567,18,state===4?'已取餐':stepsKitchen[n],accent,700,'end')
 ui+=`<defs><clipPath id="movingFill"><rect x="${x}" y="596" width="${span*p+.01}" height="10" rx="5"/></clipPath></defs>
 <rect x="${x}" y="596" width="${span}" height="10" fill="#e6edf7" rx="5"/>
 <g clip-path="url(#movingFill)"><rect x="${x}" y="596" width="${span}" height="10" fill="${accent}"/>`
 if(!done)ui+=Array.from({length:20},(_,j)=>`<path transform="translate(${22+j*18+phase%18} 0)" d="M0 608l8-14h7l-8 14Z" fill="#fff" opacity=".38"/>`).join('')
 ui+='</g>'
 stepsKitchen.forEach((state,i)=>{
  const cx=x+span*i/3
  ui+=`<circle cx="${cx}" cy="601" r="11" fill="${i<=n?accent:'#dae4f3'}" stroke="white" stroke-width="2"/>`
  if(i<n||done)ui+=`<path transform="translate(${cx} 601)" stroke="white" stroke-width="2" d="M-4 0l3 3 5-6" fill="none"/>`
  else if(i===n)ui+=`<circle cx="${cx}" cy="601" r="4" fill="white"/>`
  ui+=label(cx,633,12.5,state,i<=n?accent:'#77869a',i===n?700:500,'middle')
 })
 if(state===4)ui+=label(195,672,15,'取餐已核销，谢谢光临！',accent,600,'middle')
 else if(done)ui+=`<rect x="34" y="646" width="322" height="42" rx="12" fill="#e6f7ee"/>`+label(50,672,14,'取餐码',accent)+label(120,675,22,code,accent,750)+label(341,672,13,'请到取餐台出示',accent,550,'end')
 else ui+=label(195,670,14,['正在备齐戚风胚和配料','正在夹入奶油，组装蛋糕','正在装饰蛋糕，准备装盒'][n],text,500,'middle')
 return ui
}



let clockId=null,purchaseMode=0,pick=0,cardIndex=0
function asCake(v){
 if(v.recipe)return v
 const mapped=[['original','vanilla','none','strawberry'],['original','vanilla','none','mango'],['cocoa','choco','chocolate',null],['original','vanilla','berry','blueberry']]
 const [base,cream,sauce,berry]=mapped[v.i]||mapped[0]
 return {...v,title:v.title||products[v.i]?.[0]||'手作戚风',recipe:{base,cream,sauce,syrup:'none',level:0,fruit:berry?[berry]:[],top:[...(v.i===2?['choco']:[]),...(v.c?['candle']:[])]}}
}
function orderCake(){
 if(!a.recipe?.cream)return jumpTo(1)
 if(edit>=0)cart[edit]=a
 else cart.push(a)
 pick=edit>=0?edit:cart.length-1
 edit=pick;save();go(3)
}
function backToCake(){
 if(cart[pick]?.recipe)diy(pick)
 else bag()
}
function stopClock(){
 if(clockId!==null)clearInterval(clockId)
 clockId=null
}
function runClock(){
 stopClock()
 if(page!==4&&page!==2)return
 const tick=()=>{
  if(page===4){
   const panel=$('#kitchen')
   const fraction=kitchenProgress(current)
   if(panel)panel.innerHTML=trackArt(fraction,current.code,Date.now()/28,stateOf(current))
   if(fraction>=1)stopClock()
  }else stopClock()
 }
 clockId=setInterval(tick,page===4?80:1000);tick()
}
function placePage(markup){
 main.innerHTML='<section class="orderPhone">'+markup+'</section>'
 const board=main.querySelector?.('.gameUI')
 board?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.closest('[role=button]')?.dispatchEvent(new MouseEvent('click',{bubbles:true}))}})
}
function detailsForCheckout(){
 return {amount:total(),when:draft.day+' '+draft.time,who:draft.who,tail:draft.tel.slice(-4),custom:cart[pick]?.title||cart[pick]?.msg,note:draft.note,count:count()}
}
function checkout(){
 if(!cart.length)return go(1)
 purchaseMode=6;pick=Math.min(pick,cart.length-1)
 const times=slots()
 if(!times[draft.day])draft.day=Object.keys(times)[0]
 if(!times[draft.day].includes(draft.time))draft.time=times[draft.day][0]
 draft.who=draft.who||'小象';draft.tel=draft.tel||'13800000000'
 placePage(gameView(asCake(cart[pick]),6,'',detailsForCheckout()))
}
function pickupForm(){
 const times=slots()
 pop(`<div class="pad checkout"><h2>取餐信息</h2><p>ElE 体验店 · 北京时间 10:00–20:00<br>仅供体验，请用虚拟资料。订单会同步至门店，手机号只上传尾号四位。</p>
 <label>取餐日期<select id="day" onchange="setDay()">${options(Object.keys(times),draft.day)}</select></label>
 <label>取餐时间<select id="time">${options(times[draft.day]||Object.values(times)[0],draft.time)}</select></label>
 <div class="row"><label>称呼<input maxlength="16" id="who" value="${esc(draft.who)}"></label><label>手机号码<input id="tel" type="tel" maxlength="16" value="${esc(draft.tel)}"></label></div>
 <label>订单备注<input id="orderNote" maxlength="80" placeholder="如需餐具，请注明数量" value="${esc(draft.note||'')}"></label>
 <div class="error" id="err"></div>${btn('保存取餐信息','keepPickup()','btn full')}</div>`)
}
function setDay(){$('#time').innerHTML=options(slots()[$('#day').value]||[])}
function keepPickup(){
 let who=$('#who').value.trim(),tel=$('#tel').value.trim()
 if(!who||!/^\+?\d{8,15}$/.test(tel)){$('#err').textContent='请填写称呼和有效号码，可使用 13800000000。';return}
 draft={day:$('#day').value,time:$('#time').value,who,tel,note:$('#orderNote').value.trim()}
 d.close();checkout()
}
function orderName(i=pick){
 const v=cart[i]
 pop(`<div class="pad checkout"><h2>蛋糕取名与祝福</h2><p>作品名会印在作品卡上。祝福语只用于随单小卡。</p>
 <label>作品名<input maxlength="12" id="myTitle" value="${esc(v.title||'')}" placeholder="${esc(displayName(asCake({...v,title:''})))}"></label>
 <label>祝福卡<input maxlength="20" id="myMessage" value="${esc(v.msg||'')}" placeholder="选填，最多 20 字"></label>
 ${btn('保存','confirmName('+i+')','btn full')}</div>`)
}
function confirmName(i){cart[i].title=$('#myTitle').value.trim();cart[i].msg=$('#myMessage').value.trim();pick=i;save();d.close();checkout()}
function showBreakdown(){
 pop('<div class="pad"><h2>价格明细</h2>'+cart.map((v,i)=>{
  let cake=asCake(v)
  const fees=v.recipe?['基础价 ¥'+(v.s===1?148:228),...keysDIY.flatMap(k=>valuesOf(v.recipe,k).map(id=>item(k,id)).filter(o=>o[2]>0).map(o=>o[1]+' ¥'+o[2]))].join(' · '):'单价 ¥'+unit(v)
  return `<div class="fee"><strong>${esc(displayName(cake))} · ${sizes[v.s]} × ${v.q}</strong><p>${fees}</p><div class="row">${btn('取名与祝福','orderName('+i+')','soft')}<b>¥${unit(v)*v.q}</b></div></div>`
 }).join('')+'<div class="row">合计<b class="price">¥'+total()+'</b></div></div>')
}
function submitOrder(){
 if(page!==3||!cart.length)return
 if(!slots()[draft.day]?.includes(draft.time)){checkout();pickupForm();$('#err').textContent='原时间已过，请重新选择。';return}
 purchaseMode=7;scrollTo(0,0);placePage(gameView(asCake(cart[pick]),7,'',detailsForCheckout()))
}
function receipt(){
 if(!current)return go(2)
 const v=current
 cardIndex=Math.min(cardIndex,v.items.length-1)
 const info={amount:v.total,when:v.time,code:v.code,progress:kitchenProgress(v),count:v.items.length,idx:cardIndex,orderNumber:orderNo(v),state:stateOf(v)}
 placePage(gameView(asCake(v.items[cardIndex]),8,'',info))
 runClock()
}
function cycleCard(dir){cardIndex=(cardIndex+dir+current.items.length)%current.items.length;receipt()}
function saveOrderedCard(){if(page===4&&current&&orders.includes(current))downloadCard(asCake(current.items[cardIndex]))}
function orderDetails(){
 pop(`<div class="pad"><h2>订单详情</h2><p>ElE 体验店 · ${esc(current.time)} 自取<br>云朵路 18 号一层（示例门店）</p>${lines(current.items)}<p>${current.note?'备注 · '+esc(current.note):''}</p><div class="row"><small>订单号 ${orderNo(current)}</small><b>合计 ¥${current.total}</b></div><p>模拟订单 · ${clientPhases[stateOf(current)]}</p>${btn('我的订单','go(2)','btn full')}</div>`)
}
const phases=['待制作','制作中','装饰打包','待取餐','已完成','已取消']
const clientPhases=['正在准备','开始制作','装饰打包','可取','已取餐','已取消']
const stepAction=['开始制作','装饰打包','通知取餐','核销取餐']
let toastId, lastClientPage=0, staffTab=0, sectionId=0, sortId=0, term='',samples=null,showSamples=false
const orderNo=o=>o.no||'T'+String(o.id).slice(-5)
const units=o=>o.items.reduce((s,x)=>s+x.q,0)
const stateOf=o=>Number.isInteger(o.state)?o.state:3
const z2=n=>String(n).padStart(2,'0')
function whenPickup(o){
 const t=pickupAt(o)
 return (isDay(t)?'今天':isDay(t,1)?'明天':dayText(t))+' '+clockText(t)
}
function say(text){
 if(!document.body)return
 let t=document.querySelector('#eleNotice')
 if(!t){t=document.createElement('div');t.id='eleNotice';t.setAttribute('role','status');document.body.appendChild(t)}
 t.textContent=text;t.hidden=false;clearTimeout(toastId)
 toastId=setTimeout(()=>t.hidden=true,2700)
}
const tickets=()=>showSamples?samples:staffOrders
const findTicket=id=>tickets().find(o=>o.id===id)
function returnToOrder(i){current=orders[i];cardIndex=0;go(4)}
function clientAlert(){
 const o=orders.find(o=>stateOf(o)===3)||orders.find(o=>stateOf(o)<3)
 const n=orders.filter(v=>stateOf(v)===3).length
 return o?'<button class="clientAlert" onclick="returnToOrder('+orders.indexOf(o)+')">'+ico('order')+'<b>'+orderNo(o)+'</b> '+(stateOf(o)===3?(n>1?n+' 单可取':'可取')+' · 查看取餐码':clientPhases[stateOf(o)]+' · 查看进度')+ico('right')+'</button>':''
}
// ElE demo store, China Standard Time. All persisted order data lives behind
// ele_order. Local and sample orders are never sent through this bridge.
const storeOffset=8*3600000, storeDate=(t=Date.now())=>new Date(+t+storeOffset)
const clockText=t=>{const d=storeDate(t);return z2(d.getUTCHours())+':'+z2(d.getUTCMinutes())}
const dayText=t=>{const d=storeDate(t);return (d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日'}
const pickupAt=o=>o.pickup
const isDay=(t,offset=0)=>storeDate(t).toISOString().slice(0,10)===storeDate(Date.now()+offset*86400000).toISOString().slice(0,10)
function storeSlots(){
 const now=Date.now(), earliest=now+(cart.some(v=>v.s)?240:30)*60000, result={}
 for(let j=0;j<8;j++){
  const d=storeDate(now+j*86400000)
  const name=(j<2?['今天 ','明天 '][j]:'')+dayText(+d-storeOffset)
  for(let i=20;i<=40;i++){
   d.setUTCHours(i>>1,i%2*30,0,0)
   const pickup=+d-storeOffset
   if(pickup>=earliest)(result[name]??={})[clockText(pickup)]=pickup
  }
 }
 return result
}
function slots(){return Object.fromEntries(Object.entries(storeSlots()).map(([name,times])=>[name,Object.keys(times)]))}

let appPromise, cloudPaying=false,pendingSale, customerRev=0,customerBusy=false,mineFailed=false
let staffOrders=[],staffRev=0,staffMode='loading',staffBusy=false,staffReading=false
const cloudMessages={
 DENIED:'需要先配对门店设备。',CODE:'取餐码不匹配，或该订单尚不可取。',STALE:'订单状态已变化，请核对最新进度。',
 PICKUP:'此取餐时间已不可用，请重新选择。',RATE_LIMIT:'操作过于频繁，请稍后再试。',INVALID_ITEMS:'请返回购物袋，核对商品、配料与数量。',
 PRICE:'价格已变化，请刷新页面后重新下单。',CONFIG:'尚未连接门店，请稍后再试。'
}
function cloudMessage(e){
 if(e?.message?.startsWith('AUTH_'))return '访客登录未完成，请检查网络并重试。'
 if(e?.message?.startsWith('RPC_'))return '门店未响应，请稍后再试。'
 return cloudMessages[e?.message]||'暂时无法连接门店，请检查网络后重试。'}
// CloudBase anonymous sessions are scoped to a random installation ID. Only
// that identifier persists between visits, never the returned bearer token.
let cloudIdentity
async function cloudPost(stage,path,headers,body){
 const host='https://'+window.ELE_CLOUD.env+'.api.tcloudbasegateway.com'
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),22000)
 try{
  const res=await fetch(host+path,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
   referrerPolicy:'strict-origin-when-cross-origin',signal:controller.signal,
   headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)})
  const json=await res.json().catch(()=>null)
  if(!res.ok||!json){
   const type=String(json?.code||json?.error||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,40)
   throw Error(stage+'_'+res.status+'_'+type)
  }
  return json
 }catch(e){
  const id=e.message?.startsWith(stage+'_')?e.message:stage+'_NETWORK'
  console.warn('ElE',id)
  throw Error(id)
 }finally{clearTimeout(timeout)}
}
async function openCloud(){
 const cfg=window.ELE_CLOUD
 if(!cfg?.env)throw Error('CONFIG')
 const deviceKey='eleGuestV1:'+cfg.env
 if(!cloudIdentity){
  try{cloudIdentity=localStorage.getItem(deviceKey)}catch{}
  if(!cloudIdentity){
   cloudIdentity=uuid()+uuid()
   try{localStorage.setItem(deviceKey,cloudIdentity)}catch{}
  }
 }
 let authPromise,validUntil=0
 function authorize(){
  if(!authPromise||Date.now()>validUntil){
   validUntil=Infinity
   authPromise=cloudPost('AUTH','/auth/v1/signin/anonymously',{'x-device-id':cloudIdentity},{}).then(info=>{
    if(!info.access_token)throw Error('AUTH_RESPONSE')
    validUntil=Date.now()+Math.max(10,Number(info.expires_in||3600)-120)*1000
    return info.access_token
   }).catch(e=>{authPromise=null;throw e})
  }
  return authPromise
 }
 return {async rpc(name,args){
  const invoke=async()=>cloudPost('RPC','/v1/rdb/rest/rpc/ele_order',{Authorization:'Bearer '+await authorize()},args)
  try{return {data:await invoke()}}catch(e){
   if(!e.message.startsWith('RPC_401_'))throw e
   authPromise=null
   return {data:await invoke()}
  }
 }}
}
async function cloudRPC(op,payload={}){
 const send=async()=>{
  if(!appPromise)appPromise=openCloud().catch(e=>{appPromise=null;throw e})
  const db=await appPromise
  const {data,error}=await db.rpc('ele_order',{p_op:op,p_data:payload})
  if(error)throw error
  if(!data||typeof data!=='object')throw Error('SERVICE')
  if(data.error)throw Error(data.error)
  return data
 }
 let timer
 try{
  return await Promise.race([send(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('TIMEOUT')),35000)})])
 }finally{clearTimeout(timer)}
}
function uuid(){
 if(crypto.randomUUID)return crypto.randomUUID()
 const b=crypto.getRandomValues(new Uint8Array(16))
 b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128
 return Array.from(b,(x,i)=>([4,6,8,10].includes(i)?'-':'')+x.toString(16).padStart(2,'0')).join('')
}
async function saleAttempt(payload){
 // Keep the retry key, never names, phone numbers or recipes, in this tab.
 const contents=JSON.stringify(payload)
 if(pendingSale?.contents===contents)return pendingSale
 let key,request
 try{
  const bytes=Uint16Array.from({length:contents.length},(_,i)=>contents.charCodeAt(i))
  const digest=await crypto.subtle.digest('SHA-256',bytes)
  key='eleAttempt:'+window.ELE_CLOUD.env+':'+Array.from(new Uint8Array(digest)).join('-')
  request=sessionStorage.getItem(key)
 }catch{}
 request=request||uuid()
 try{if(key)sessionStorage.setItem(key,request)}catch{}
 pendingSale={contents,request,key}
 return pendingSale
}
async function pay(){
 if(page!==3||purchaseMode!==7||!cart.length||cloudPaying)return
 const pickup=storeSlots()[draft.day]?.[draft.time]
 if(!pickup){checkout();pickupForm();$('#err').textContent=cloudMessages.PICKUP;return}
 cloudPaying=true;customerRev++;customerBusy=false
 document.body.dataset.paying='true'
 say('正在向门店提交订单…')
 try{
  const payload={items:cart,who:draft.who,tail:draft.tel.slice(-4),note:draft.note||'',pickup,total:total()}
  const {request,key}=await saleAttempt(payload)
  const {order}=await cloudRPC('create',{...payload,request})
  if(!order?.id||!order.items?.length)throw Error('SERVICE')
  current=order;orders=[order,...orders.filter(o=>o.id!==order.id)]
  try{if(key)sessionStorage.removeItem(key)}catch{}
  pendingSale=null
  cardIndex=pick;pick=0;cart=[];draft={};save()
  cloudPaying=false
  go(4);say(orderNo(order)+' · 门店已收到模拟订单')
 }catch(e){
  if(e.message==='PICKUP'){checkout();pickupForm();$('#err').textContent=cloudMessages.PICKUP}
  else{say(cloudMessages[e.message]||'暂未收到确认。请先查看我的订单，重试同一单不会重复下单。')}
 }finally{cloudPaying=false;delete document.body.dataset.paying}
}
const orderVersion=list=>list.map(o=>o.id+':'+o.state+':'+(o.code||'')).join(',')
async function refreshMine(force=false){
 if(page===5||cloudPaying||(!force&&customerBusy))return
 const rev=++customerRev
 customerBusy=true
 try{
  const result=await cloudRPC('mine')
  if(!Array.isArray(result.orders))throw Error('SERVICE')
  if(rev!==customerRev||page===5)return
  const changed=mineFailed||orderVersion(orders)!==orderVersion(result.orders)
  mineFailed=false
  if(!changed)return
  orders=result.orders
  if(current)current=orders.find(o=>o.id===current.id)
  if(page===4)receipt()
  if(page===2)historyPage()
  if(page<2&&$('#clientStatus')){$('#clientStatus').innerHTML=clientAlert();fitMenu()}
 }catch(e){
  if(rev===customerRev&&page!==5){
   if(force||!mineFailed)say(cloudMessage(e))
   mineFailed=true
   if(page===2)historyPage()
  }
 }finally{if(rev===customerRev)customerBusy=false}
}
function staffHeader(){
 const mode=showSamples?'示例模式':({ready:'设备已配对',denied:'待配对',loading:'连接中',offline:'连接中断'})[staffMode]
 const live=showSamples||staffMode!=='ready'?'<div class="kLive offline"><i></i>'+mode+'</div>':
  '<button class="kLive" onclick="deviceSettings()" aria-label="设备已配对，管理或解除配对"><i></i>'+mode+'</button>'
 return '<div class="kBrand">'+ele+'ElE</div><div class="kStore">'+ki('store')+'ElE 体验店</div>'+live+btn(ki('switch')+'客户端','leaveAdmin()','toCustomer')
}
function purgeStaff(){
 staffRev++;staffReading=false;staffOrders=[];staffMode='loading';term=''
 d.close();d.innerHTML=''
}
function staffGate(){
 const denied=staffMode==='denied',loading=staffMode==='loading'
 $('header').innerHTML=staffHeader()
 const title=denied?'配对门店设备':loading?'正在连接门店':'暂时无法连接门店'
 const tip=denied?'店员配对后可查看并处理门店订单。':loading?'正在核对本设备的权限。':'请检查网络，也可以先试用示例看板。'
 main.innerHTML='<div class="cloudGate"><div class="kEmpty">'+ki('store')+'<strong>'+title+'</strong><p>'+tip+'</p><div>'+
 (loading?'':denied?btn('输入配对口令','pairDialog()','kMainButton'):btn('重新连接','refreshStaff(true)','kMainButton'))+
 btn('查看示例','previewOrders()','kLink')+'</div></div></div>'
}
function pairDialog(){
 pop('<div class="pad kSheet"><h2>配对门店设备</h2><p>请输入店主生成的一次性口令。口令 10 分钟内有效，配对后本浏览器可管理订单 12 小时。</p>'+
 '<form onsubmit="event.preventDefault();pairDevice()"><input id="pairToken" type="password" maxlength="40" autocomplete="off" placeholder="一次性配对口令" aria-label="配对口令" required>'+
 '<p role="alert" id="pairError"></p><button class="kMainButton" type="submit">确认配对</button></form>'+btn('先试用示例看板','previewOrders()','kVoid')+'</div>')
}
async function pairDevice(){
 if(staffBusy||page!==5||showSamples)return
 const token=$('#pairToken').value.trim()
 if(!/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(token)){$('#pairError').textContent='请粘贴完整的配对口令。';return}
 staffBusy=true
 try{
  const result=await cloudRPC('pair',{token})
  if(!result.ok)throw Error('DENIED')
  d.close();d.innerHTML='';staffMode='loading';renderAdmin()
  await refreshStaff(true)
 }catch(e){
  const message=e.message==='DENIED'?'配对口令无效或已过期。':cloudMessage(e)
  if(d.open&&$('#pairError'))$('#pairError').textContent=message
  else say(message)
 }finally{staffBusy=false}
}
function deviceSettings(){
 pop('<div class="pad kSheet"><h2>门店设备</h2><p>配对 12 小时后自动失效。解除后，本浏览器需重新配对才能管理订单。</p>'+
 btn('保留配对','d.close()','btn full')+btn('解除本设备配对','unpairDevice()','kVoid')+'</div>')
}
async function unpairDevice(){
 if(staffBusy||page!==5||showSamples)return
 staffBusy=true;staffRev++;staffReading=false
 try{
  const result=await cloudRPC('unpair')
  if(!result.ok)throw Error('SERVICE')
  purgeStaff();staffMode='denied';renderAdmin();say('本设备已解除配对')
 }catch(e){staffError(e)}finally{staffBusy=false}
}
function staffError(e){
 if(e.message==='DENIED'){
  purgeStaff();staffMode='denied';renderAdmin();pairDialog();return
 }
 if(e.message==='STALE'){d.close();say(cloudMessages.STALE);return refreshStaff(true)}
 if(d.open&&$('#kProblem'))$('#kProblem').textContent=cloudMessage(e)
 else{if(d.open)d.close();say(cloudMessage(e))}
}
async function refreshStaff(force=false){
 if(page!==5||showSamples||(!force&&(staffBusy||staffReading)))return
 const rev=++staffRev
 staffReading=true
 try{
  const {orders:list}=await cloudRPC('queue')
  if(!Array.isArray(list))throw Error('SERVICE')
  if(rev!==staffRev||page!==5||showSamples)return
  const redraw=force||staffMode!=='ready'||orderVersion(staffOrders)!==orderVersion(list)
  staffMode='ready';staffOrders=list
  if(redraw)renderAdmin()
 }catch(e){
  if(rev!==staffRev||page!==5||showSamples)return
  if(e.message==='DENIED')staffError(e)
  else{
   purgeStaff();staffMode='offline';renderAdmin();say(cloudMessage(e))
  }
 }finally{if(rev===staffRev)staffReading=false}
}
function previewOrders(){
 if(staffBusy)return
 purgeStaff()
 showSamples=!showSamples
 if(showSamples&&!samples)samples=sampleTickets()
 staffNavigate(0)
 if(!showSamples)return refreshStaff(true)
}
function refreshBoard(){
 if(staffBusy)return
 if(showSamples)return renderAdmin()
 return refreshStaff(true)
}
async function finishChange(id,prev,next,code=''){
 if(page!==5||staffBusy)return
 const old=findTicket(id)
 if(!old||stateOf(old)!==prev)return staffError(Error('STALE'))
 staffBusy=true;staffRev++;staffReading=false
 try{
  if(showSamples){
   if(!((prev>=0&&prev<4&&next===prev+1)||(prev===0&&next===5)))throw Error('STALE')
   if(next===4&&String(code)!==old.code)throw Error('CODE')
   old.state=next;old.events.push([next,Date.now()])
  }else{
   const {order}=await cloudRPC('change',{id,prev,next,code})
   if(order?.id!==id||order.state!==next)throw Error('STALE')
   staffOrders=staffOrders.map(o=>o.id===id?order:o)
  }
  d.close();renderAdmin()
  const msg=['','已开始制作','已进入装饰打包','已通知取餐，客户端可查看取餐码','核销成功，订单已完成','已取消订单']
  say(orderNo(old)+' · '+msg[next])
 }catch(e){await staffError(e)}finally{staffBusy=false}
}
async function verifyOrder(id){
 if(staffBusy||page!==5)return
 const code=$('#kPin').value.trim()
 if(!/^\d{4}$/.test(code)){$('#kProblem').textContent='请填写四位取餐码。';return}
 if(id)return finishChange(id,3,4,code)
 staffBusy=true
 try{
  const match=showSamples?samples.find(o=>o.state===3&&o.code===code):await cloudRPC('lookup',{code})
  if(!match?.id)throw Error('CODE')
  if(!findTicket(match.id)&&!showSamples)await refreshStaff(true)
  if(!findTicket(match.id))return
  verifyDialog(match.id);$('#kPin').value=code
 }catch(e){await staffError(e)}finally{staffBusy=false}
}
function syncVisible(){
 if(document.visibilityState==='hidden'||cloudPaying||staffBusy)return
 if(page===5){
  if(!showSamples&&['ready','offline'].includes(staffMode)&&!d.open&&!['kSearch','kPin'].includes(document.activeElement?.id))return refreshStaff()
 }else if(page!==3&&(mineFailed||page===2||orders.some(o=>o.state<4)))return refreshMine()
}
window.addEventListener('online',syncVisible)
window.addEventListener('focus',syncVisible)
document.addEventListener('visibilitychange',syncVisible)
setInterval(syncVisible,6000)

function sampleTickets(){
 const now=Date.now()
 return [0,1,2,3,0,1,3,4].map((state,i)=>{
  const id=now-(i*3+1)*60000,stamp=storeDate(now)
  stamp.setUTCDate(stamp.getUTCDate()+(i===2||i===5?1:0));stamp.setUTCHours(11+i, i%2?30:0,0,0)
  const v=i%3===1?{i:i%4,s:0,c:0,q:i===1?2:1,msg:''}:demoRecipe([2,0,1,3,0,4,5,0][i])
  const items=[v]
  if(i===1||i===6)items.push({i:2,s:0,c:0,q:1,msg:''})
  if(i===2)v.msg='生日快乐'
  return {id,no:'T0'+(278-i),who:['小象','阿梨','晨晨','小禾','安安','可可','西西','小林'][i],tail:'0000',time:dayText(+stamp-storeOffset)+' '+clockText(+stamp-storeOffset),pickup:+stamp-storeOffset,items,total:items.reduce((a,b)=>a+b.q*unit(b),0),state,code:String(8200+i),note:['蛋糕分切 6 份','另配 3 把叉子','','','蜡烛单独放','','',''][i],events:Array.from({length:state+1},(_,j)=>[j,id+j*60000])}
 })
}

const storeIcons={
 switch:'M3 7h17l-4-4m5 14H4l4 4',
 queue:'M5 4h4m6 0h4v17H5zM9 2h6v4H9zM9 11h6M9 15h4',
 prep:'M3 12a9 9 0 0 0 18 0zM8 21h8m-5-9 6-9a1.7 1.7 0 0 1 3 2l-5 7',
 verify:'M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M7 12l3 3 7-7',
 report:'M3 3v18h18M8 16v-4m5 4V6m5 10V9',
 refresh:'M20 9a8 8 0 1 0-.4 7M20 4v5h-5',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3.5 2',
 calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18M7 14h2m4 0h2m-8 3h2',
 store:'M4 10v11h16V10M2 10l2-7h16l2 7a3.34 3.34 0 0 1-6.67 0 3.34 3.34 0 0 1-6.66 0A3.34 3.34 0 0 1 2 10ZM9 21v-6h6v6',
 demo:'M3 4h18v16H3zM10 9l5 3-5 3z',
 sort:'M8 3v18m-4-4 4 4 4-4m4 4V3m-4 4 4-4 4 4'
}
const ki=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+storeIcons[k]+'"/></svg>'
const staffSections=[['queue','订单'],['prep','备料'],['verify','核销'],['report','报表']]
const queueTabs=['全部','待制作','制作中','待取餐','预约今日','预约明日','已完成','已取消']
function matchesTicket(o,j){
 const s=stateOf(o)
 return [true,s===0,s===1||s===2,s===3,s<4&&isDay(pickupAt(o)),s<4&&isDay(pickupAt(o),1),s===4,s===5][j]
}
function roleHash(admin){
 if(typeof history==='undefined'||!location.protocol.startsWith('http'))return
 try{history.replaceState(null,'',location.pathname+location.search+(admin?'#manage':''))}catch{}
}
async function openAdmin(){
 if(page===5||cloudPaying)return
 lastClientPage=page;kPage=0;auxPage=0;document.body?.classList.remove('isMenu','pastPage');stopClock();d.close();page=5;term='';staffTab=0;sectionId=0;sortId=0;showSamples=false
 document.body?.classList.remove('viewOrder');document.body?.classList.add('isStaff')
 roleHash(true);staffMode='loading';staffOrders=[];renderAdmin();scrollTo(0,0)
 return refreshStaff(true)
}
function leaveAdmin(){
 if(staffBusy)return
 purgeStaff()
 showSamples=false;roleHash(false);document.body?.classList.remove('isStaff')
 go(lastClientPage===4&&!orders.some(o=>o.id===current?.id)?2:lastClientPage)
 return refreshMine(true)
}
function staffNavigate(i,tab=0){
 term='';kPage=0;auxPage=0;staffTab=tab;sectionId=i;renderAdmin();scrollTo(0,0)
}
const allQty=list=>list.reduce((t,o)=>t+units(o),0)
function renderAdmin(){
 if(page!==5)return
 if(!showSamples&&staffMode!=='ready')return staffGate()
 const list=tickets(),onQueue=sectionId===0
 const navigation=staffSections.map(([k,v],i)=>'<button onclick="staffNavigate('+i+')" aria-pressed="'+(i===sectionId)+'">'+ki(k)+v+'</button>').join('')
 let tabs=queueTabs.map((label,j)=>'<button aria-pressed="'+(j===staffTab)+'" onclick="staffNavigate(0,'+j+')">'+label+'<span>'+list.filter(o=>matchesTicket(o,j)).length+'</span></button>').join('')
 tabs+='<div class="kSelect"><select aria-label="更多订单状态" onchange="staffNavigate(0,Number(this.value))"><option value="0">更多</option>'+queueTabs.slice(4).map((v,i)=>'<option value="'+(i+4)+'" '+(staffTab===i+4?'selected':'')+'>'+v+' '+list.filter(o=>matchesTicket(o,i+4)).length+'</option>').join('')+'</select></div>'
 $('header').innerHTML=staffHeader()
 const demo='<button class="kDemo" onclick="previewOrders()" aria-pressed="'+showSamples+'">'+ki('demo')+(showSamples?'退出示例':'示例')+'</button>'
 const hint=showSamples?'<div class="kSample">示例订单仅供练习，不影响你的订单。<button onclick="previewOrders()">回到门店订单</button></div>':''
 const toolbar='<div class="kToolbar"><div id="kCount"></div><div class="kTools"><label>'+ico('search')+'<input type="search" id="kSearch" placeholder="单号 / 取餐人 / 尾号" aria-label="搜索订单" value="'+esc(term)+'" oninput="term=this.value;kPage=0;showQueue()"></label><label class="kSort">'+ki('sort')+'<select aria-label="订单排序" onchange="sortId=Number(this.value);kPage=0;showQueue()">'+['最新下单','最早取餐','等待最久'].map((name,i)=>'<option value="'+i+'" '+(i===sortId?'selected':'')+'>'+name+'</option>').join('')+'</select></label><button class="kRefresh" aria-label="刷新订单" onclick="refreshBoard()">'+ki('refresh')+'</button></div></div>'
 main.innerHTML='<div class="kRail">'+navigation+demo+'</div><div class="kMain">'+hint+(onQueue?'<div class="kTabs">'+tabs+'</div>'+toolbar+'<div id="kBoard"></div>':panelView(list))+'</div>'
 if(onQueue){
  showQueue()
  const strip=$('.kTabs'),mark=$('.kTabs button[aria-pressed="true"]')
  if(mark&&strip)strip.scrollLeft=Math.max(0,mark.offsetLeft+mark.offsetWidth/2-strip.clientWidth/2)
 }else layoutPanel()
}
function showQueue(){
 if(!$('#kBoard'))return
 const s=term.trim().toLowerCase()
 const list=tickets().filter(o=>matchesTicket(o,staffTab)&&(!s||[orderNo(o),o.who,o.tail,...o.items.map(v=>displayName(asCake(v)))].join(' ').toLowerCase().includes(s)))
 list.sort((a,b)=>sortId===1?pickupAt(a)-pickupAt(b):sortId===2?a.id-b.id:b.id-a.id)
 $('#kCount').innerHTML='<b>'+list.length+'</b> 单 <i></i> <b>'+allQty(list)+'</b> 件'
 pagedOrders(list)
}
function emptyBoard(filtered){
 return '<div class="kEmpty">'+ki(filtered?'queue':'store')+'<strong>'+(filtered?'没有符合条件的订单':'还没有收到订单')+'</strong><p>'+(filtered?'切换状态或清除搜索条件后再看。':'顾客完成模拟支付后，订单就会出现在这里。')+'</p><div>'+(filtered?btn('查看全部','staffNavigate(0)','kMainButton'):btn('去客户端点单','leaveAdmin()','kMainButton')+btn('查看示例看板','previewOrders()','kLink'))+'</div></div>'
}
function stateChip(o){return '<span class="kPill kState'+stateOf(o)+'">'+phases[stateOf(o)]+'</span>'}
function ticketAction(o){
 const s=stateOf(o)
 if(s>3)return btn('查看详情','ticketDetail('+o.id+')','kAction kInactive')
 return btn((s===3?ki('verify'):'')+stepAction[s]+(s<3?ico('arrow'):''),'advanceTicket('+o.id+','+s+')','kAction')
}
function foodSlip(v,detail=false){
 const name=v.recipe?displayName(v):products[v.i][0]
 const spec=v.recipe?recipeRows(v.recipe):[]
 const lines=spec.map(([k,t])=>'<span><i>'+esc(k)+'</i>'+esc(t)+'</span>').join('')
 return '<div class="slipItem"><div class="slipTitle"><strong>'+esc(name)+'</strong><span>× '+v.q+'</span></div><div class="slipMeta">'+sizes[v.s]+(v.recipe?' · DIY · 甜感 '+taste(v.recipe).lit+'/5':v.c?' · 生日蜡烛':' · 门店配方')+(detail?' · ¥'+unit(v)*v.q:'')+'</div>'+
 (v.recipe?'<div class="kRecipe">'+lines+'</div>':'')+(v.msg?'<div class="kMsg">祝福卡 · '+esc(v.msg)+'</div>':'')+'</div>'
}
function ticketHTML(o){
 const state=stateOf(o), stamp=o.events?.at(-1)?.[1]||o.id
 const elapsed=state>=4?'':Math.max(0,Math.floor((Date.now()-o.id)/60000))
 return '<div class="kTicket kState'+state+'">'+
 '<button class="kContent" aria-label="订单详情 '+orderNo(o)+'" onclick="ticketDetail('+o.id+')">'+
 '<div class="kId"><strong>'+orderNo(o)+'</strong>'+stateChip(o)+'<span>共 '+units(o)+' 件</span>'+ico('right')+'</div>'+
 '<div class="kWhen">'+ki('calendar')+'<b>'+whenPickup(o)+' 自取</b><span>'+ki('time')+(state>=4?clockText(stamp):'<span data-wait="'+o.id+'">'+(elapsed===0?'刚刚':elapsed<60?elapsed+' 分钟':Math.floor(elapsed/60)+' 小时')+'</span>')+'</span></div>'+
 '<div class="kItems">'+o.items.map(v=>foodSlip(v)).join('')+(o.note?'<div class="kMsg">备注 · '+esc(o.note)+'</div>':'')+'</div></button>'+
 '<div class="kFoot"><span>'+esc(o.who||'体验顾客')+(o.tail?' · '+esc(o.tail):'')+'</span><span>¥'+o.total+'</span></div>'+ticketAction(o)+'</div>'
}
function ticketDetail(id){
 const o=findTicket(id)
 if(!o)return
 const trail=(o.events||[]).map(([s,t])=>'<div class="kPair"><span>'+phases[s]+'</span><span>'+dayText(t)+' '+clockText(t)+'</span></div>').join('')
 const s=stateOf(o)
 pop('<div class="pad kSheet kState'+s+'"><div class="kId"><strong>'+orderNo(o)+'</strong>'+stateChip(o)+'</div><p>'+esc(o.time)+' 到店自取 · '+esc(o.who||'体验顾客')+(o.tail?' · 尾号 '+esc(o.tail):'')+'</p>'+
 o.items.map(x=>foodSlip(x,true)).join('')+(o.note?'<div class="kMsg">备注 · '+esc(o.note)+'</div>':'')+
 '<div class="kPair"><b>共 '+units(o)+' 件</b><b>合计 ¥'+o.total+'</b></div><div class="kTrail">'+trail+'</div>'+
 (s<4?ticketAction(o):'')+(s===0?btn('取消订单','confirmVoid('+o.id+')','kVoid'):'')+'</div>')
}
function confirmVoid(id){
 const o=findTicket(id);if(!o)return
 pop('<div class="pad kSheet"><h2>取消 '+orderNo(o)+'？</h2><p>取消后会同步显示在客户端，订单仍可在「已取消」中查看。</p>'+btn('保留订单','d.close()','btn full')+btn('确认取消订单','finishChange('+id+',0,5)','kVoid')+'</div>')
}
function advanceTicket(id,state){
 const o=findTicket(id);if(!o)return
 if(state===3)return verifyDialog(id)
 return finishChange(id,state,state+1)
}
function verifyForm(id){
 return '<form class="kVerify" onsubmit="event.preventDefault();verifyOrder('+id+')"><label for="kPin">四位取餐码</label><input id="kPin" inputmode="numeric" type="text" maxlength="4" autocomplete="off" pattern="[0-9]{4}" required placeholder="····" aria-label="四位取餐码"><div id="kProblem" role="alert"></div><button class="kMainButton" type="submit">'+ki('verify')+'确认核销</button></form>'
}
function verifyDialog(id){
 const o=findTicket(id);if(!o)return
 pop('<div class="kSheet pad"><h2>核销取餐</h2><p>'+orderNo(o)+' · '+units(o)+' 件 · '+esc(o.who||'体验顾客')+'</p>'+verifyForm(id)+'<p>'+(showSamples?'示例取餐码 '+o.code:'请核对客户作品卡下方的取餐码。')+'</p></div>')
 $('#kPin').focus()
}
function panelView(list){
 if(sectionId===2){
  const ready=list.filter(o=>stateOf(o)===3)
  return '<div class="kPage kRedeem"><h2>取餐核销</h2><div class="kVerifyPanel">'+verifyForm(0)+'</div><h3>待取餐 · '+ready.length+' 单</h3><div class="kGrid">'+ready.map(ticketHTML).join('')+'</div></div>'
 }
 if(sectionId===1){
  const working=list.filter(o=>stateOf(o)<3),grouped=new Map()
  for(const o of working)for(const v of o.items){
   const parts=v.recipe?[['戚风胚',sizes[v.s]+' · '+flavor('base',v.recipe.base)],...['cream','sauce','fruit','top'].flatMap(k=>valuesOf(v.recipe,k).filter(id=>id!=='none').map(id=>[fields[keysDIY.indexOf(k)],flavor(k,id)])),...(v.recipe.level?[['糖浆',flavor('syrup',v.recipe.syrup)+' '+levelText(v.recipe.level)]]:[])]:[['门店成品',products[v.i][0]+' · '+sizes[v.s]],...(v.c?[['装饰','生日蜡烛']]:[])]
   for(const [key,name] of parts){
    if(!grouped.has(key))grouped.set(key,new Map())
    const bucket=grouped.get(key);bucket.set(name,(bucket.get(name)||0)+v.q)
   }
  }
  return '<div class="kPage"><h2>备料清单</h2><p>待制作和制作中的 '+working.length+' 单，共 '+allQty(working)+' 件。数量按使用该材料的蛋糕份数统计。</p><div class="kGrid">'+[...grouped].map(([title,items])=>'<div class="kBox"><h3>'+title+'</h3>'+[...items].map(([n,q])=>'<div class="kPair"><span>'+esc(n)+'</span><b>× '+q+'</b></div>').join('')+'</div>').join('')+'</div>'+(!working.length?'<div class="kBox">暂无需要准备的材料</div>':'')+'</div>'
 }
 const today=list.filter(o=>isDay(o.id)),valid=today.filter(o=>stateOf(o)!==5),amount=valid.reduce((sum,o)=>sum+o.total,0)
 const summary=[['今日下单',today.length+' 单'],['有效商品',allQty(valid)+' 件'],['模拟订单金额','¥'+amount],['已取消',today.length-valid.length+' 单']]
 return '<div class="kPage kReport"><h2>今日报表</h2><p>'+dayText(Date.now())+' · 按门店时间统计，金额不含已取消订单。</p><div class="kGrid">'+summary.map(x=>'<div class="kBox"><span>'+x[0]+'</span><strong>'+x[1]+'</strong></div>').join('')+'</div><div class="kBox"><h3>今日订单状态</h3>'+phases.map((name,i)=>'<div class="kPair"><span>'+name+'</span><b>'+today.filter(o=>stateOf(o)===i).length+' 单</b></div>').join('')+'</div></div>'
}
if(typeof window!=='undefined')setInterval(()=>{
 if(page===5)document.querySelectorAll('[data-wait]').forEach(el=>{
 const m=Math.max(0,Math.floor((Date.now()-Number(el.dataset.wait))/60000))
 el.textContent=m===0?'刚刚':m<60?m+' 分钟':Math.floor(m/60)+' 时 '+m%60+' 分'
 })
},15000)

let menuPage=0,kPage=0,historyIndex=0,auxPage=0
function pager(index,pages,action){
 if(pages<2)return ''
 return '<div class="flip"><button aria-label="上一页" '+(index?'':'disabled')+' onclick="'+action+'(-1)">'+ico('right')+'</button><span>'+(index+1)+' / '+pages+'</span><button aria-label="下一页" '+(index+1<pages?'':'disabled')+' onclick="'+action+'(1)">'+ico('right')+'</button></div>'
}
function shiftMenu(n){menuPage+=n;fitMenu()}
function shiftK(n){kPage+=n;showQueue()}
function shiftHistory(n){historyIndex+=n;historyPage()}
function fitMenu(){
 const box=$('.items')
 if(page>1||!box?.clientHeight)return
 const cards=[...box.querySelectorAll('article')],foods=$('.foods')
 if(!cards.length)return
 const h=box.clientHeight-$('.items .title').offsetHeight, cols=innerWidth>970?2:1
 const need=Math.ceil(cards.length/cols), min=innerWidth>650?95:77
 const rows=need*min<=h?need:Math.max(1,Math.floor((h-38)/min))
 const size=rows*cols,pages=Math.ceil(cards.length/size)
 menuPage=Math.max(0,Math.min(menuPage,pages-1))
 cards.forEach((c,i)=>{c.hidden=Math.floor(i/size)!==menuPage})
 $('#menuFlip').innerHTML=pager(menuPage,pages,'shiftMenu')
 const rowH=Math.min(165,Math.floor((h-(pages>1?38:0))/rows))
 foods.style.setProperty('--itemH',rowH+'px')
 foods.style.setProperty('--pic',Math.max(37,Math.min(rowH-12,innerWidth<650?innerWidth*.205:126))+'px')
 foods.classList.toggle('tight',rowH<95)
}
function pagedOrders(list){
 const area=$('#kBoard')
 if(!area)return
 if(!list.length){area.innerHTML=emptyBoard(!!tickets().length);return}
 const width=area.clientWidth||1200,height=(area.clientHeight||670)-15
 const cols=Math.max(1,Math.min(5,Math.floor((width-10)/287)))
 let rows=height>=666?2:height>=565&&list.length>cols?2:1
 if(list.length<=cols)rows=1
 const size=cols*rows,pages=Math.ceil(list.length/size)
 kPage=Math.min(Math.max(0,kPage),pages-1)
 const h=Math.floor((height-(pages>1?40:0)-(rows-1)*13)/rows)
 area.innerHTML='<div class="kGrid '+(h<385?'kSmall':'')+'" style="--kCols:'+cols+';--kRows:'+rows+';--kLimit:'+(rows===1?Math.min(485,h):height)+'px">'+list.slice(kPage*size,(kPage+1)*size).map(ticketHTML).join('')+'</div>'+pager(kPage,pages,'shiftK')
 area.querySelectorAll?.('.kItems').forEach(el=>el.classList.toggle('kCut',el.scrollHeight>el.clientHeight+2))
}
function historyPage(){
 const per=Math.max(1,Math.floor(((typeof innerHeight==='number'?innerHeight:700)-220)/148))
 const totalPages=Math.ceil(orders.length/per)
 historyIndex=Math.min(Math.max(0,totalPages-1),Math.max(0,historyIndex))
 const offset=per*historyIndex
 const cards=orders.slice(offset,offset+per).map((v,n)=>{
  const i=offset+n
  const names=v.items.map(t=>displayName(asCake(t))+' × '+t.q).join('、')
  return '<div class="hCard"><div class="kId"><b>'+orderNo(v)+'</b>'+stateChip(v)+'<span>'+esc(whenPickup(v))+' 自取</span></div><div class="hNames">'+esc(names)+'</div><div class="kFoot"><b>¥'+v.total+'</b><div>'+btn('再来一单','again('+i+')','kLink')+btn('作品卡与进度','returnToOrder('+i+')','hLink')+'</div></div></div>'
 }).join('')
 main.innerHTML='<div class="historyList"><div class="row"><h2>我的订单</h2>'+btn('返回菜单','resetMenu()','kLink')+'</div>'+(cards||'<div class="kEmpty">'+ki('queue')+'<strong>'+(mineFailed?'暂时无法获取订单':'还没有订单')+'</strong>'+btn('去点单','go(1)','kLink')+'</div>')+pager(historyIndex,totalPages,'shiftHistory')+'</div>'
}
function resizeAvailable(){
 if(typeof window==='undefined'||!window.innerHeight)return
 const root=document.documentElement, vv=window.visualViewport
 const h=Math.floor(Math.min(innerHeight,(vv&&Math.abs(vv.scale-1)<.03?vv.height:innerHeight)))
 root.style.setProperty('--viewH',h+'px')
 root.classList.toggle('lowRoom',h<630);root.classList.toggle('veryLow',h<490)
 if(page===5){if(!sectionId)showQueue();else layoutPanel()}
 else if(page===2)historyPage()
 else if(page<2)fitMenu()
}
if(typeof window!=='undefined'){
 window.addEventListener('resize',resizeAvailable)
 window.visualViewport?.addEventListener('resize',resizeAvailable)
}
function shiftAux(n){auxPage+=n;layoutPanel()}
function layoutPanel(){
 const panel=$('.kPage'),grid=$('.kPage .kGrid')
 if(!panel?.clientHeight||!grid||sectionId===3)return
 const items=[...grid.children]
 if(!items.length)return
 const columns=Math.max(1,Math.min(4,Math.floor((grid.clientWidth+10)/276)))
 const free=panel.getBoundingClientRect().bottom-grid.getBoundingClientRect().top-12
 const height=sectionId===3?84:sectionId===2?320:235
 const rows=Math.max(1,Math.floor((free-(items.length>columns?46:0))/(height+10)))
 const size=columns*rows, pages=Math.ceil(items.length/size)
 auxPage=Math.max(0,Math.min(auxPage,pages-1))
 grid.style.gridTemplateColumns='repeat('+columns+',minmax(0,1fr))'
 items.forEach((el,i)=>el.hidden=Math.floor(i/size)!==auxPage)
 panel.querySelector('.flip')?.remove()
 if(pages>1)grid.insertAdjacentHTML('afterend',pager(auxPage,pages,'shiftAux'))
}

go(0)
resizeAvailable()
if(typeof location!=='undefined'&&location.hash==='#manage')openAdmin()
else refreshMine(true)

async function shareWorkshop(b){
const url=location.origin+location.pathname+location.search,title='ElE · DIY 戚风蛋糕工坊';
if(navigator.share)try{await navigator.share({title,url});return}catch(e){if(e.name==='AbortError')return}
try{await navigator.clipboard.writeText(url);const original=b.innerHTML;b.textContent='已复制';setTimeout(()=>b.innerHTML=original,2000)}
catch(e){pop('<div class="pad"><h2>分享蛋糕工坊</h2><p>长按复制下方链接，或点微信右上角的「…」发送给朋友。</p><input aria-label="试用链接" readonly onclick="this.select()" value="'+esc(url)+'">'+btn('完成','d.close()','btn full')+'</div>')}
}

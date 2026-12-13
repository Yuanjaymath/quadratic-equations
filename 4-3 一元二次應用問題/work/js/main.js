const play='<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4 3Q4 1.4 5.5 2.1L17 9Q18.4 10 17 11L5.5 17.9Q4 18.6 4 17Z"/></svg>';
const detail='<svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none" aria-hidden="true"><rect x="3" y="2" width="14" height="16" rx="2"/><path d="M7 6H13M7 10H13M7 14H10"/></svg>';
const $=s=>document.querySelector(s),dialog=$("dialog"),content=$("#content");
function buttons(i){return '<div class="controls"><button class="play" data-video="'+i+'" aria-label="'+data[i].name+' 教學影片">'+play+'教學影片</button><button data-details="'+i+'" aria-label="'+data[i].name+' 詳解">'+detail+'詳解</button>'+ (practice43.supports(activePage,i)?'<button class="practice43" data-practice="'+i+'" aria-label="'+data[i].name+' 類題練習"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4"/></svg>類題練習</button>':'')+'</div>'}

const lessons = {};
const pages=Array.from(document.querySelectorAll('.pages a'),a=>Number(a.hash.slice(5)));
const bookTitle=document.title;
function escapeMarkup(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function safeFields(v){
 if(Array.isArray(v))return v.map(safeFields);
 if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,safeFields(x)]));
 return typeof v==='string'?escapeMarkup(v):v;
}
let activePage=0, data=[];
function original(u,detailMode){
 const caption=detailMode?u.instruction+u.problem:u.problem;
 const img=(src,width)=>'<img width="'+width+'" src="'+src+'" alt="'+caption+'">';
 if(!u.narrow)return detailMode?img(u.orig,u.ow):img(u.q,u.w);
 return '<picture class="reading"><source media="(max-width: 720px)" srcset="'+u.q+'">'+img(u.orig,u.ow)+'</picture>';
}
function group(g,wide){
  const label=g.label, desc=g.sub;
  const first=data[g.items[0]];
  const layout=(wide?' wide':'')+(g.items.length===1?' single':'')+(g.items.some(i=>data[i].w>225)?' longline':'');
  const heading=g.head?'<img width="'+g.hw+'" src="'+g.head+'" alt="'+first.instruction+'">':'';
  const list=g.items.map(i=>{
    const u=data[i];
    return '<div class="row">'+original(u,false)+''+buttons(i)+'</div>';
  }).join('');
  return '<article class="'+layout+'"><div class="top"><h3>'+label+'</h3><span>'+desc+'</span></div>'+heading+list+'</article>';
}
const link=n=>'#page'+n;
function render(page){
  if(activePage!==page)return;
  const book=lessons[page];
  data=safeFields(book.units);
  document.title=book.title+'｜'+bookTitle+'・第 '+page+' 頁';
  $('.page').textContent='講義第 '+page+' 頁';
  $('h1').textContent=book.title;
  $('.hero p').textContent=book.tip;
  $('#lessons').innerHTML=safeFields(book.sections).map(s=>{
    const label=s.pp?'配合課本 P.'+s.pp:'';
    const cards=s.groups.map(g=>group(g,s.groups.length===1)).join('');
    return '<section><div class="section"><b>'+s.no+'</b><h2>'+s.title+'</h2><small>'+label+'</small></div><div class="grid">'+cards+'</div></section>';
  }).join('');
  $('#lessons').setAttribute('aria-busy','false');
  const turn=(n,title)=> !pages.includes(n) ? '<a aria-disabled="true">'+title+'</a>' : '<a href="'+link(n)+'">'+title+'</a>';
  $('#pager').innerHTML=turn(pages[pages.indexOf(page)-1],'‹ 上一頁')+'<strong>第 '+page+' 頁 · '+data.length+' 題</strong>'+turn(pages[pages.indexOf(page)+1],'下一頁 ›');
  $('footer').textContent=bookTitle+'　／　'+page;
  window.scrollTo(0,0);
}
function navigate(){
  if(dialog.open)dialog.close();
  const page=pages.find(n=>link(n)===location.hash)??pages[0];
  activePage=page;
  document.querySelectorAll('.pages a').forEach(a=>{
    if(a.hash===link(page))a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if(lessons[page])return render(page);
  $('#lessons').setAttribute('aria-busy','true');
  $('#lessons').textContent='正在開啟第 '+page+' 頁…';
  const script=document.createElement('script');
  script.src='work/solutions/page'+page+'.js';
  script.onload=()=>render(page);
  script.onerror=()=>{if(activePage===page)$('#lessons').textContent='找不到本頁的題目，請確認 work 資料夾與首頁放在一起。'};
  document.head.appendChild(script);
}
function move(s){
 if(!s.cue)return '';
 const right=s.cue.includes('→'),parts=s.cue.split(right?'→':'←');
 const color=(v,green)=>green?'<b>'+v+'</b>':v;
 return '<div class="move">'+color(parts[0],!right)+(right?' → ':' ← ')+color(parts[1],right)+'</div>';
}
function formula(s){if(s.parts)return s.parts.map((x,n)=>'<img width="225" src="'+x+'" alt="'+s.alt+'（'+(n+1)+'）">').join('');return '<img src="'+s.img+'" width="'+s.width+'" alt="'+s.alt+'">'}
function show(i,movie){
 const u=data[i];dialog.classList.toggle('movie',movie);
 $("#dialogtitle").textContent=lessons[activePage].units[i].name+'｜'+(movie?'教學影片':'詳解');
 if(movie){
 content.innerHTML='<video playsinline aria-label="'+u.name+' 教學影片"></video><div class="transport"><button id="pause">播放</button><input id="seek" aria-label="播放進度" type="range" min="0" max="100" step="0.1" value="0"><span id="elapsed"></span><button id="full">全螢幕</button></div><div class="jump"><button id="prev">上一步</button><span></span><button id="next">下一步</button></div><div id="caption" aria-live="polite"></div>';
 const v=$('video');
 v.onerror=()=>{if(v.hasAttribute('src')) $('#caption').classList.add('failure'); if(v.hasAttribute('src')) $('#caption').textContent='無法播放影片，請確認網頁與 work 資料夾放在一起。'};
 v.src=u.video;
 let j=-1,lastReveal=false;
 let lastState=false;const pause=$('#pause'),seekbar=$('#seek'),elapsed=$('#elapsed'),full=$('#full');
 const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 function togglePlay(){if(v.paused){v.play().catch(()=>{})}else v.pause()}
 pause.onclick=togglePlay;v.onclick=togglePlay;
 v.onplay=()=>pause.textContent='暫停';v.onpause=()=>pause.textContent=v.ended?'重播':'播放';
 v.onended=()=>pause.textContent='重播';
 seekbar.max=u.duration;seekbar.oninput=()=>{v.currentTime=+seekbar.value;update()};
 if(!document.fullscreenEnabled&&!v.webkitEnterFullscreen)full.hidden=true;
 full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.fullscreenEnabled)await content.requestFullscreen();else v.webkitEnterFullscreen()}catch(e){if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()}};
 content.onfullscreenchange=()=>{full.textContent=document.fullscreenElement?'退出':'全螢幕'};
 
 function update(){seekbar.value=v.currentTime;elapsed.textContent=fmt(v.currentTime)+' / '+fmt(u.duration);const n=Math.max(0,u.steps.filter(s=>v.currentTime+0.025>=s.start).length-1);
 const base=u.steps[n],shown=v.currentTime+.025>=base.reveal;
 const partial=(base.extra||[]).filter(step=>step.start<=v.currentTime+.025).pop();
 const s=shown?base:(partial||base),revealed=shown||!!partial;
 if(n===j&&lastReveal===s && lastState===revealed)return;
 j=n;lastReveal=s;lastState=revealed;$('#prev').disabled=j===0;$('#next').disabled=j===u.steps.length-1;
 $('.jump span').textContent=(j+1)+' / '+u.steps.length+'　'+(revealed?s.title:'想一想');
 $('#caption').innerHTML=revealed?formula(s)+move(s)+'<p>'+s.desc+'</p>':'<p class="focus">'+s.prompt+'</p>'}
 function seek(d){if(!u.steps[j+d])return;v.currentTime=u.steps[j+d].start+0.02;update();v.play().catch(()=>{})}
 $('#prev').onclick=()=>seek(-1);$('#next').onclick=()=>seek(1);
 v.ontimeupdate=update;v.onseeked=update;update();v.play().catch(()=>{});
 }else{
 content.innerHTML='<div class="origin">'+original(u,true)+'</div>'+u.steps.map((s,j)=>'<div class="step"><span class="num">'+(j+1)+'</span><div><h3>'+s.title+'</h3>'+formula(s)+move(s)+'<p>'+s.desc+'</p></div></div>').join('')
 }
 dialog.showModal();dialog.scrollTop=0
}

$('#lessons').addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-practice'))return practice43.open(+b.dataset.practice);
 if(b.hasAttribute('data-video'))show(+b.dataset.video,true);
 if(b.hasAttribute('data-details'))show(+b.dataset.details,false);
});

// 4-3 類題練習。每個選項和它的錯因一起產生，再一起洗牌。
const practice43 = (() => {
 const int=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 const pick=a=>a[int(0,a.length-1)];
 const mix=a=>{for(let i=a.length-1;i>0;i--){const j=int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
 const fmt=x=>String(x).replaceAll('-','−');
 const sig=n=>n<0?'－'+(-n):'＋'+n;
 const wrong=(text,hint,example)=>({text:fmt(text),hint,example});
 function quiz(prompt,answer,steps,errors,unit='',math=''){
   const options=[{text:fmt(answer),correct:true},...errors];
   for(const o of options)o.text+=unit?' '+unit:'';
   if(new Set(options.map(o=>o.text)).size!==4)return null;
   return {prompt,answer:options[0].text,steps,options:mix(options),math};
 }
 const pair=(a,b)=>a+'、'+b;
 const both=(a,b)=>Math.min(a,b)+' 人或 '+Math.max(a,b)+' 人';
 function flowers(){
   const x=int(3,9),a=int(2,5),b=2*a,price=a*x+b,t=x*price,pay=50*Math.ceil((t+10)/50)+pick([0,50,100]);
   return quiz(`小晴買了一束花，每朵的價格是購買朵數的 ${a} 倍多 ${b} 元。她付了 ${pay} 元，找回 ${pay-t} 元。這束花共有幾朵？`,x,[
   `實付 ${pay}－${pay-t}＝${t} 元。設買 x 朵，每朵 ${a}x＋${b} 元。`,
   `x(${a}x＋${b})＝${t}。乘開並除以 ${a}，得到 x²＋2x＝${t/a}。`,
   `等號兩邊都加 1，得到 (x＋1)²＝${(x+1)**2}。`,
   `x＋1＝±${x+1}，所以 x＝${x} 或 x＝−${x+2}。朵數必須是正整數。`,
   `${x} 朵，每朵 ${price} 元，${x}×${price}＝${t} 元。`],[
   wrong(price,'單價和朵數不同',`${price} 是每朵的價格。把實付金額除以單價，才會得到朵數。`),
   wrong(x+1,'配方後忘記移項',`將方程式除以 ${a}，配方後得到 (x＋1)²＝${(x+1)**2}。取正根時 ${x+1} 是 x＋1，還要減 1。`),
   wrong(x+2,'把負根直接改成正數',`取負平方根後移項，解是負 ${x+2}。負數不符合朵數限制，要捨去，不能直接去掉負號。`)],'朵')
 }
 function donations(){
   const x=int(5,13),k=int(2,3),d=int(2,x-1),y=k*x-d,t=x*y;
   const f=(a,b)=>`甲 ${a} 元、乙 ${b} 元`;
   return quiz(`甲捐的金額比乙的 ${k} 倍少 ${d} 元，兩人捐款金額的乘積是 ${t}。甲、乙各捐多少元？`,f(y,x),[
   `設乙捐 x 元，甲就捐 ${k}x－${d} 元。`,
   `x(${k}x－${d})＝${t}，移項得 ${k}x²－${d}x－${t}＝0。`,
   `(x－${x})(${k}x＋${y})＝0，乙的捐款要大於 0，取 x＝${x}。`,
   `甲捐 ${k}×${x}－${d}＝${y} 元，乙捐 ${x} 元。兩數相乘是 ${t}。`],[
   wrong(f(x,y),'甲乙順序顛倒了','乘積相同，但要以乙的金額為基準。甲的金額應該比較大。'),
   wrong(f(y+2*d,x),'少了要用減法',`${k}×${x}＋${d}＝${y+2*d}，這算成了多 ${d} 元。`),
   wrong(f(y+d,x),'漏減固定金額',`${y+d} 只是乙的 ${k} 倍，還要扣掉 ${d} 元。`)])
 }
 function sequence(odd){
   const m=odd?2*int(2,9)+1:-int(3,14),d=odd?2:1,t=3*m*m+2*d*d;
   const triple=(x,r)=>[x-r,x,x+r].join('、'),type=odd?'正奇數':'負整數';
   return quiz(`三個連續${type}的平方和是 ${t}。由小到大排列，這三個數是什麼？`,triple(m,d),[
   `設中間數為 x。相鄰兩數差 ${d}，所以三數是 x－${d}、x、x＋${d}。`,
   `(x－${d})²＋x²＋(x＋${d})²＝${t}。一次項互相抵消，得到 3x²＋${2*d*d}＝${t}。`,
   `3x²＝${t-2*d*d}，x²＝${m*m}，x＝±${Math.abs(m)}。`,
   `題目指定${type}，取 x＝${fmt(m)}，三數為 ${fmt(triple(m,d))}。`],[
   wrong(triple(-m,d),'平方會消掉負號',`平方和沒錯，但題目要求三個都是${type}。開平方根後還要選符號。`),
   wrong(triple(m,3-d),'相鄰的差不對',odd?'相鄰正奇數中間隔著一個偶數，所以要差 2。':'連續整數的差是 1。差 2 會跳過中間的整數。'),
   wrong(triple(m+d,d),'把中間數當成第一個數',`設 x－${d}、x、x＋${d} 時，解出的 x 位在正中間。這一組的平方和是 ${3*(m+d)**2+2*d*d}。`)])
 }
 function product(){
   const x=int(3,15),d=int(2,5),y=x+d,t=x*y;
   return quiz(`兩個正整數相差 ${d}，乘積為 ${t}。這兩數由小到大排列是哪一組？`,pair(x,y),[
   `設較小的數為 x，較大的數為 x＋${d}，所以 x(x＋${d})＝${t}。`,
   `x²＋${d}x－${t}＝0，分解成 (x－${x})(x＋${y})＝0。`,
   `取正解 x＝${x}。${y}－${x}＝${d}，${x}×${y}＝${t}。`],[
   wrong(pair(-y,-x),'忘了正整數條件','兩個負數也能乘出正數，但本題的兩個數都必須大於 0。'),
   wrong(pair(y,y+d),'把較大的數當成 x',`x 代表較小的數。這組相差正確，但乘積變成 ${y*(y+d)}。`),
   wrong(pair(x,x+1),'把相差看成連續',`這組只差 1。從較小的數往上加 ${d}，才得到較大的數。`)])
 }
 function sketch(kind,L,W){
   const r=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#dcf0e9" stroke="#187363" stroke-width="1.5"/>`;
   const shapes=kind===0?r(23,40,91,78)+r(128,40,91,78):kind===1?r(9,26,75,46)+r(98,26,135,46)+r(9,86,75,46)+r(98,86,135,46):r(9,26,224,106)+'<rect x="23" y="40" width="196" height="78" fill="white" stroke="#187363"/>';
   return `<svg viewBox="0 0 302 150" width="302" style="display:block;max-width:100%;margin:auto;font:15px sans-serif" role="img" aria-label="${kind===2?'四邊等寬的紙框':kind?'十字道路分隔四塊草地':'外圈及中間是道路，內有兩塊花圃'}"><rect x="9" y="26" width="224" height="106" fill="white" stroke="#173448"/>${shapes}<text x="121" y="18" text-anchor="middle">${L}</text><text x="239" y="84">${W}</text></svg>`;
 }
 function road(cross){
   const x=int(1,4),a=int(x+2,x+5),b=int(x+2,a),h=cross?1:3,v=cross?1:2;
   const l=cross?a+7:3*a,w=cross?b+4:2*b,A=l-h*x,B=w-v*x,t=A*B,z=(l*v+w*h)/(h*v)-x;
   if(l<=w||z===h*x||z===2*x)return null;
   const gcd=(a,b)=>b?gcd(b,a%b):a,g=gcd(t,l*w);
   const desc=cross?`草地上開了互相垂直、分別平行於長和寬的等寬十字道路。剩餘草地面積為 ${t} 平方公尺。`:`四周和中間都有等寬道路，兩塊相同的花圃合占土地面積的 ${t/g}/${l*w/g}。`;
   if(!cross&&l*w/g>48)return null;
   const len=cross?'x':'3x',wid=cross?'x':'2x';
   return quiz(`長方形土地長 ${l} 公尺、寬 ${w} 公尺。${desc}示意圖中白色是道路，路寬多少公尺？`,x,[
   `設路寬為 x 公尺。橫向扣 ${h} 段，直向扣 ${v} 段。`,
   `綠色面積${cross?'':'＝'+l+'×'+w+'×('+t/g+'/'+l*w/g+')'}＝${t}，所以 (${l}－${len})(${w}－${wid})＝${t}。`,
   `展開、移項${cross?'':'，各項除以 6'}，得 x²－${z+x}x＋${x*z}＝0，即 (x－${x})(x－${z})＝0。`,
   `${z} 會使剩下的邊長不為正。路寬 ${x} 公尺時，${A}×${B}＝${t}，符合題意。`],[
   wrong(z,'只解方程式，漏看長度限制',`若路寬是 ${z}，剩下的寬是 ${w}－${v*z}＝${fmt(w-v*z)}，無法形成草地或花圃。`),
   wrong(cross?2*x:h*x,'把幾段路寬加在一起',cross?'橫路和直路各有相同的寬。題目只問一條的寬，不能把兩個方向相加。':'這是橫向三段道路的總寬，還要除以 3 才是單條路寬。'),
   cross?wrong(A,'把剩下的長當路寬',`${A} 是拼起來的草地長度，還要從原長 ${l} 扣掉它。`):wrong(2*x,'把上下兩段合計當成一段','直向扣除上、下兩條道路，合計是 2x，要再除以 2。')],'公尺',sketch(+cross,l+' 公尺',w+' 公尺'))
 }

 function fees(mode){
   const bus=mode===1,two=mode!==0,N=int(10,17),a=int(1,3),b=two?int(4,6):-int(2,5),k=pick([2,5,10]);
   const dir=bus?1:-1,P=k*(N+dir*(a+b)),T=(N+dir*a)*(P-dir*k*a);
   const A=N+dir*a,B=N+dir*b;
   const who=bus?'乘客':'學生',verb=bus?'增加':'減少',rate=bus?'減收':'加收',sign=bus?'＋':'－',op=bus?'－':'＋';
   const ask=bus?`某班車超過 ${N} 人。原票價 ${P} 元，超過 ${N} 人後，每增加 1 人，每位乘客都減收 ${k} 元。`:`${two?'舞蹈班':'夏令營'}原訂 ${N} 人，每人 ${P} 元。實際不到 ${N} 人，每少 1 人，每人加收 ${k} 元。`;
   const check=x=>`${N+dir*x}×${P-dir*k*x}＝${T}`;
   return quiz(ask+`實收 ${T} 元。哪個選項列出所有可能的${who}人數？`,two?both(A,B):A+' 人',[
   `設${verb} x 人。實際有 ${N}${sign}x 人，每人付 ${P}${op}${k}x 元。`,
   `(${N}${sign}x)(${P}${op}${k}x)＝${T}。展開、移項後，各項除以負 ${k}。`,
   `x²${a+b===0?'':(a+b===1?'－':a+b===-1?'＋':sig(-a-b))+'x'}${sig(a*b)}＝0，即 (x－${a})(x${sig(-b)})＝0，x＝${a} 或 ${fmt(b)}。`,
   two?`兩個解都合理。${N}${sign}${a}＝${A}，${N}${sign}${b}＝${B}。驗算有 ${check(a)}，${check(b)}。`:`${fmt(b)} 不符合人數減少的條件。實際有 ${N}－${a}＝${A} 人，${check(a)}。`],two?[
   wrong(A+' 人','漏掉另一個正解',`${check(a)} 確實成立。但若${verb} ${b} 人，每人付 ${P-dir*k*b} 元，也能湊出同一筆收入。`),
   Math.random()<.5?wrong(both(N-dir*a,N-dir*b),'把人數變化方向看反了',`題目說人數${verb}，實際人數應為 ${N}${sign}x。票價和人數的變化方向相反。`):wrong(B+' 人','只保留一種人數',`${check(b)} 符合題意，還要檢查${verb} ${a} 人時的收入，兩個正解都可能成立。`),
   wrong(both(a,b),'把變化量當成總人數',`${a} 和 ${b} 是${verb}的人數，實際人數要用 ${N}${sign}${a} 和 ${N}${sign}${b} 計算。`)]:[
   wrong(a+' 人','算到少掉的人數就停了',`設少 x 人時，實際參加人數是 ${N}－x。`),
   wrong((N+a)+' 人','人數變化的方向反了',`這是用 ${N}＋${a} 算的。每人加收費用，是因為參加人數減少。`),
   wrong(B+' 人','用了不合題意的負根',`減少 ${fmt(b)} 人其實是增加 ${Math.abs(b)} 人，與不到 ${N} 人矛盾。`)])
 }
 function frame(){
   const w=2*int(3,14),a=w/2,ans=Math.round(w*1.62);
   if(ans!==Math.round(w*(1+Math.sqrt(5))/2))return null;
   return quiz(`長方形畫框的長比寬，等於長與寬的和比長。寬是 ${w} 公分，長約幾公分？取 √5 ≈ 2.24，四捨五入到整數。`,ans,[
   `設長為 x，x：${w}＝(x＋${w})：x，外項積等於內項積。`,
   `x²＝${w}(x＋${w})，所以 x²－${w}x＝${w*w}。`,
   `兩邊補 ${a}²，得到 (x－${a})²＝${5*a*a}。開平方根得 x＝${a}±${a}√5。`,
   `捨去負值。${a}×(1＋2.24)＝${+(a*3.24).toFixed(2)}，長約 ${ans} 公分。`],[
   wrong(Math.round(w*0.62),'把長寬比取倒數','這樣算出的長比寬還短。長除以寬應大於 1，請檢查比例的前後順序。'),
   wrong(Math.round(a*2.24),'開根號後漏了移項',`${a}√5 是 x－${a} 的正值，還要把減 ${a} 移到右邊。`),
   wrong(Math.round(w*3.24),'漏除以 2','公式解的整個分子都要除以 2，分母不能省略。')],'公分')
 }
 function shoes(){
   const u=2*int(27,38),h=int(3,10),b=Math.round(1.62*u)-h,H=u+b,v=+(1.62*u).toFixed(2);
   if(Math.round(u*(1+Math.sqrt(5))/2)!==Math.round(v))return null;
   return quiz(`小晴身高 ${H} 公分，下半身長 ${b} 公分。穿鞋後，全身長：下半身長＝下半身長：上半身長。鞋子增高約幾公分？取 √5 ≈ 2.24，四捨五入到整數。`,h,[
   `上半身長 ${H}－${b}＝${u} 公分。設穿鞋後下半身長 y，全身長就是 y＋${u}。`,
   `(y＋${u})：y＝y：${u}。用 z 表示 y 除以上半身長的比值，得到 (z＋1)：z＝z：1。`,
   `外項積等於內項積，所以 z＋1＝z²。移項得 z²－z－1＝0。`,`公式解得 z＝(1±√5)÷2。長度比要大於 0，取 (1＋2.24)÷2＝1.62。`,
   `穿鞋後下半身長約 ${u}×1.62＝${v}，再減去原長 ${b}，鞋高約 ${h} 公分。`],[
   wrong(Math.round(v),'算到穿鞋後的下半身長度',`${u}×1.62 約為 ${Math.round(v)}。鞋子只增加其中一段，請扣掉原來的 ${b} 公分。`),
   wrong(u,'把上半身長當鞋高',`${H}－${b}＝${u} 是上半身長。穿鞋只改變全身和下半身的長度。`),
   wrong(2*h,'重複計算鞋高','全身與下半身同時增加相同高度，兩者都包含同一雙鞋，不能把兩個增量相加。')],'公分')
 }
 function approx(){
   const a=int(4,8),d=int(2,5),r=pick([2,3,5,7]),k=int(2,4),v=k*k*r,D=v-a*a+2*a*d,L=2*a;
   const root=+Math.sqrt(r).toFixed(2),x=Math.round(a+k*root);
   if(D<=0||D>65||x>=L||a-k*Math.sqrt(r)>d||Math.round(a+k*Math.sqrt(r))!==x)return null;
   return quiz(`正方形的邊長比長方形的寬多 ${d} 公分，長方形的長為 ${L} 公分。正方形的面積多 ${D} 平方公分。正方形邊長約幾公分？取 √${r} ≈ ${root}，四捨五入到整數。`,x,[
   `設正方形邊長為 x，長方形寬為 x－${d}。所以 x²＝${L}(x－${d})＋${D}。`,
   `移項得 x²－${L}x＝${fmt(D-L*d)}。兩邊加 ${a*a}，得到 (x－${a})²＝${v}。`,
   `x＝${a}±${k}√${r}。較小的解無法讓長方形的寬大於 0。`,
   `${a}＋${k}×${root}＝${+(a+k*root).toFixed(2)}，所以邊長約 ${x} 公分。`],[
   wrong(x-d,'求成長方形的寬',`題目要正方形邊長，比長方形的寬多 ${d} 公分。`),
   wrong(x-a,'開根號後忘了移項',`根號 ${v} 是 x－${a} 的正值，還要加回 ${a}。`),
   wrong(Math.round(a+root),'化簡根號漏了係數',`√${v}＝√(${k*k}×${r})，把完全平方數提出時，根號前要留下 ${k}。`)],'公分')
 }

 function age(){
   const y=int(5,7),t=int(2,7),gap=y*y-y,m=y*y+t;
   return quiz(`媽媽比女兒大 ${gap} 歲。${t} 年前，女兒當時年齡的平方等於媽媽當時的年齡。媽媽現在幾歲？`,m,[
   `設 ${t} 年前女兒 x 歲，當時媽媽就有 x＋${gap} 歲，因為年齡差不變。`,
   `x²＝x＋${gap}，所以 x²－x－${gap}＝(x－${y})(x＋${y-1})＝0。`,
   `捨去負根，當時女兒 ${y} 歲，媽媽 ${y}²＝${y*y} 歲。`,
   `回到今年，媽媽有 ${y*y}＋${t}＝${m} 歲。`],[
   wrong(y*y,'時間還停在過去',`這是 ${t} 年前媽媽的年齡。回到現在要加上經過的年數。`),
   wrong(y+t,'算成了女兒現在的年齡',`還需要加上母女的年齡差 ${gap} 歲。`),
   wrong(y*y-t,'時間方向反了',`從 ${t} 年前回到今年，年齡會增加，不能再減 ${t}。`)],'歲')
 }
 function border(){
   const w=int(6,10),d=int(2,6),l=w+d,t=2*(w-2)*(l-2)-w*l,r=8-d-w;
   if(t<=0)return null;
   const ans=(L,W)=>`長 ${L}、寬 ${W} 公分`;
   return quiz(`一張長方形卡紙，長比寬多 ${d} 公分。從中央剪下一個長方形，四周各留 1 公分。剪下的白色部分比剩下的綠色邊框多 ${t} 平方公分。原卡紙的長、寬各是多少？`,ans(l,w),[
   `設原寬為 x，長為 x＋${d}。上下、左右各扣兩個 1，內框面積 S＝(x－2)${d===2?'x':'(x＋'+(d-2)+')'}。`,
   `邊框面積是 x(x＋${d})－S。由 S＝x(x＋${d})－S＋${t}，得到 2S＝x(x＋${d})＋${t}。`,
   `展開移項得到 x²－${8-d}x${r===0?'':sig(r*w)}＝0，因式分解為 (x－${w})${r===0?'x':'(x＋'+(-r)+')'}＝0。`,
   `寬必須大於 2，取 ${w} 公分，長 ${l} 公分。白色面積 ${(w-2)*(l-2)} 減去綠色面積 ${w*l-(w-2)*(l-2)}，正好是 ${t}。`],[
   wrong(ans(l-2,w-2),'算到剪下的部分','原紙的長和寬都要把兩端的邊框加回去，每個方向各補 2 公分。'),
   wrong(ans(l-1,w-1),'只補了一側的邊框','上下各有 1 公分，左右也各有 1 公分。從白色部分還原時，每個方向都要補兩側。'),
   wrong(ans(l+2,w+2),'把邊框重複加回去了',`如果選這個尺寸，白色面積會是 ${l*w}，綠色面積是 ${(l+2)*(w+2)-l*w}，差值不符。留意 x 已代表原紙的寬。`)],'',sketch(2,'四周各留 1 公分',''))
 }
 function reshape(){
   const k=int(2,4),d=int(1,4),x=int(4,10),a=k-1,t=x*(a*x-k*d),y=x-d,z=k*x;
   if(t<1||t>80||k*d%a!==0)return null;
   const b=k*d/a;
   return quiz(`正方形的一邊縮短 ${d} 公分，另一邊變成原來的 ${k} 倍。新長方形的面積比原正方形多 ${t} 平方公分。原邊長是多少公分？`,x,[
   `設原邊長 x 公分。新長方形兩邊是 x－${d} 和 ${k}x。`,
   `${k}x(x－${d})＝x²＋${t}。展開、移項後得到 ${a===1?'':a}x²－${k*d}x－${t}＝0。`,
   `${a>1?'各項除以 '+a+'，':''}因式分解得 (x－${x})(x＋${x-b})＝0，取正解。`,
   `原邊長 ${x} 公分。${y}×${z}－${x}²＝${t}，面積差符合題意。`],[
   wrong(y,'求成縮短後的邊',`縮短後的邊是 x－${d}，要還原邊長應加回 ${d} 公分。`),
   wrong(z,'求成放大後的邊',`這條邊已變成原來的 ${k} 倍，要除以 ${k} 才能還原。`),
   wrong(x+d,'多加了一次縮短量',`若原邊長為 ${x+d}，面積差會是 ${x*k*(x+d)-(x+d)**2}。設 x 為原邊長時，解出來就不必加回 ${d}。`)],'公分')
 }
 const types={57:[flowers,donations,()=>sequence(false),product],58:[()=>road(false),()=>road(true),()=>fees(0),()=>fees(1)],59:[frame,shoes,approx],60:[age,()=>sequence(true),border,()=>fees(2),reshape]};
 const recent=new Map();
 function fresh(i){
   const key=activePage+'-'+i, last=recent.get(key)||[];
   const make=types[activePage][i];
   let q;
   for(let tries=0;tries<120||!q;tries++){
     const candidate=make();
     if(!candidate||candidate.prompt===last[0])continue;
     q=candidate;
     if(!last.includes(q.prompt))break;
   }

   recent.set(key,[q.prompt,...last.slice(0,4)]);
   return q;
 }
 let total=0,hits=0;


  function typeset(text){
    return escapeMarkup(text).replace(/(\d+)\/(\d+)/g,
      '<span class="ratio" role="math" aria-label="$2 分之 $1"><span>$1</span><span>$2</span></span>');
  }
  function open(i){
    dialog.classList.remove('movie');
    $('#dialogtitle').textContent=data[i].name+'｜類題練習';
    let q, counted, finished;
    function score(){
      $('#score43').textContent='已作答 '+total+' 題　首次答對 '+hits+' 題　正確率 '+(total?Math.round(100*hits/total)+'%':'—');
    }
    function next(){
      q=fresh(i);counted=false;finished=false;
      content.innerHTML='<div class="quiz43"><div class="qbar"><b>四選一</b><span id="score43"></span></div>'+
        '<div class="qstem"><h3>'+typeset(q.prompt)+'</h3>'+(q.math?'<div class="qmath">'+q.math+'</div>':'')+'</div>'+
        '<div class="choices43">'+q.options.map((o,j)=>'<button data-choice="'+j+'"><b>'+'ABCD'[j]+'</b><span>'+typeset(o.text)+'</span></button>').join('')+'</div>'+
        '<div class="report43" role="status" aria-live="polite"></div>'+
        '<div class="actions43"><button class="retry43" hidden>再試一次</button><button class="solve43">查看詳解</button><button class="next43">下一題 →</button></div>'+
        '<div class="steps43" hidden></div></div>';
      score();
      const choices=[...content.querySelectorAll('[data-choice]')];
      const report=$('.report43'),retry=$('.retry43'),solve=$('.solve43'),steps=$('.steps43');
      const reveal=()=>{
        choices.forEach((el,j)=>{el.disabled=true;if(q.options[j].correct)el.classList.add('right')});
        retry.hidden=true;finished=true;
      };
      choices.forEach((btn,j)=>btn.onclick=()=>{
        if(finished||btn.disabled)return;
        const o=q.options[j];
        if(!counted){total++;if(o.correct)hits++;counted=true;score()}
        choices.forEach(el=>el.disabled=true);
        btn.classList.add(o.correct?'right':'miss');
        report.classList.toggle('success',!!o.correct);
        if(o.correct){
          reveal();
          report.innerHTML='<strong>答對了！</strong><p>'+typeset(q.steps[q.steps.length-1])+'</p>';
        }else{
          retry.hidden=false;
          report.innerHTML='<strong>選項 '+ 'ABCD'[j]+' 不正確</strong><p class="notice">選錯答案有可能是以下的原因，請詳閱說明。</p><strong class="reason">'+o.hint+'</strong><p>'+typeset(o.example)+'</p>';
        }
        $('.actions43').scrollIntoView({block:'nearest'});
      });
      retry.onclick=()=>{
        choices.forEach(el=>{el.disabled=false;el.classList.remove('miss')});
        report.textContent='';retry.hidden=true;choices[0].focus();
        dialog.scrollTop=0;
      };
      solve.onclick=()=>{
        if(steps.hidden){
          reveal();
          steps.innerHTML='<strong>正解 '+ 'ABCD'[q.options.findIndex(o=>o.correct)]+'　'+typeset(q.answer)+'</strong><ol>'+q.steps.map(s=>'<li>'+typeset(s)+'</li>').join('')+'</ol>';
          steps.hidden=false;solve.textContent='收起詳解';
          solve.scrollIntoView({block:'start'});
        }else{
          steps.hidden=true;solve.textContent='查看詳解';dialog.scrollTop=0;
        }
      };
      $('.next43').onclick=()=>{next();$('.choices43 button').focus({preventScroll:true})};
      dialog.scrollTop=0;
    }
    next();dialog.showModal();dialog.scrollTop=0;
  }
  return {open,supports:(p,i)=>!!types[p]?.[i]};
})();


window.addEventListener('hashchange',navigate);
navigate();
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{if(dialog.open)return;content.onfullscreenchange=null;const v=$('video');if(v){v.ontimeupdate=v.onseeked=v.onerror=null;v.pause();v.removeAttribute('src');v.load()}content.replaceChildren()};

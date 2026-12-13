const play='<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4 3Q4 1.4 5.5 2.1L17 9Q18.4 10 17 11L5.5 17.9Q4 18.6 4 17Z"/></svg>';
const detail='<svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none" aria-hidden="true"><rect x="3" y="2" width="14" height="16" rx="2"/><path d="M7 6H13M7 10H13M7 14H10"/></svg>';
const $=s=>document.querySelector(s),dialog=$("dialog"),content=$("#content");
function buttons(i){return '<div class="controls"><button class="play" data-video="'+i+'" aria-label="'+data[i].name+' 教學影片">'+play+'教學影片</button><button data-details="'+i+'" aria-label="'+data[i].name+' 詳解">'+detail+'詳解</button><button data-practice="'+i+'" aria-label="'+data[i].name+' 類題練習"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l1-5L14 2l4 4L8 16zM12 4l4 4M11 17h7"/></svg>類題練習</button></div>'}

const lessons = {};
let activePage=0, data=[];
function group(g,wide){
  const label=g.label, desc=g.sub;
  const first=data[g.items[0]];
  const layout=(wide?' wide':'')+(g.items.length===1?' single':'')+(g.items.some(i=>data[i].w>225)?' longline':'');
  const heading=g.head?'<img width="'+g.hw+'" src="'+g.head+'" alt="'+first.instruction+'">':'';
  const list=g.items.map(i=>{
    const u=data[i];
    return '<div class="row"><img width="'+u.w+'" src="'+u.q+'" alt="'+u.problem+'">'+buttons(i)+'</div>';
  }).join('');
  return '<article class="'+layout+'"><div class="top"><h3>'+label+'</h3><span>'+desc+'</span></div>'+heading+list+'</article>';
}
const link=n=>'#page'+n;
function render(page){
  if(activePage!==page)return;
  const book=lessons[page];
  data=book.units;
  document.title=book.title+'｜數學 2 上・第 '+page+' 頁';
  $('.page').textContent='講義第 '+page+' 頁';
  $('h1').textContent=book.title;
  $('.hero p').textContent=book.tip;
  $('#lessons').innerHTML=book.sections.map(s=>{
    const label=s.pp?'配合課本 P.'+s.pp:'';
    const cards=s.groups.map(g=>group(g,s.groups.length===1)).join('');
    return '<section><div class="section"><b>'+s.no+'</b><h2>'+s.title+'</h2><small>'+label+'</small></div><div class="grid">'+cards+'</div></section>';
  }).join('');
  $('#lessons').setAttribute('aria-busy','false');
  const turn=(n,title)=> n<49||n>56 ? '<a aria-disabled="true">'+title+'</a>' : '<a href="'+link(n)+'">'+title+'</a>';
  $('#pager').innerHTML=turn(page-1,'‹ 上一頁')+'<strong>第 '+page+' 頁 · '+data.length+' 題</strong>'+turn(page+1,'下一頁 ›');
  $('footer').textContent='數學 2 上　／　4-2 配方法與公式解　／　'+page;
  window.scrollTo(0,0);
}
function navigate(){
  if(dialog.open)dialog.close();
  const page=/^#page(49|5[0-6])$/.test(location.hash)? Number(location.hash.slice(5)):49;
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
function formula(s){if(s.parts)return s.parts.map((x,n)=>'<img width="225" src="'+x+'" alt="'+(n?'負根號項除以負二後為正':'正根號項除以負二後為負')+'">').join('');return '<img src="'+s.img+'" width="'+s.width+'" alt="'+s.alt+'">'}
function show(i,movie){
 const u=data[i];dialog.classList.toggle('movie',movie);
 $("#dialogtitle").textContent=u.name+'｜'+(movie?'教學影片':'詳解');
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
 content.innerHTML='<div class="origin"><img width="'+u.ow+'" src="'+u.orig+'" alt="'+u.instruction+u.problem+'"></div>'+u.steps.map((s,j)=>'<div class="step"><span class="num">'+(j+1)+'</span><div><h3>'+s.title+'</h3>'+formula(s)+move(s)+'<p>'+s.desc+'</p></div></div>').join('')
 }
 dialog.showModal();dialog.scrollTop=0
}

$('#lessons').addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-video'))show(+b.dataset.video,true);
 if(b.hasAttribute('data-details'))show(+b.dataset.details,false);
});
window.addEventListener('hashchange',navigate);
navigate();
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{content.onfullscreenchange=null;const v=$('video');if(v){v.ontimeupdate=v.onseeked=v.onerror=null;v.pause();v.removeAttribute('src');v.load()}content.replaceChildren()};

// 4-2 類題。每頁依照 units 的原始小題順序指定變式。
const Practice=(()=>{
const types={
49:'scaled root square shift negLinear shift linear',
50:'even- odd- frac+ even- odd+ frac- even+ odd- frac+ even+ odd- frac+',
51:'comp- comp+ compIn+ comp- whole- whole+',
52:'findP findPK oddA scaledB scaledB- rhsA',
53:'double- noneA doubleA noneOdd oddB whole- negative noneOdd-',
54:'int+ formulaR int- formulaIn',
55:'repeat no1 no2 repeat- fraction negativeF',
56:'scaled linear direct oddNeg sum formula1 no2neg repeatR negOne'
}
const rand=n=>Math.floor(Math.random()*n),pick=a=>a[rand(a.length)]
const abs=Math.abs,gcd=(a,b)=>b?gcd(b,a%b):abs(a)
function frac(n,d=1){
 if(d<0)return frac(-n,-d)
 const g=gcd(n,d)
 return (n<0?'−':'')+(d===g?abs(n)/g:'<span class="rat"><span>'+abs(n)/g+'</span><span>'+d/g+'</span></span>')
}
const sign=n=>n<0?' − ':' + ', add=(n,d=1)=>sign(n)+frac(abs(n),d)
const coef=(a,d=1)=>abs(a)===d?'':frac(abs(a),d)
const poly=(a,b,c,d=1)=>(a<0?'−':'')+coef(a,d)+'x²'+sign(b)+coef(b,d)+'x'+(c?add(c,d):'')
const bracket=(a,b)=>'('+(a<0?'−':'')+coef(a)+'x'+add(b)+')²'
function roots(h,D,m=1,one=false){
 if(m<0)return roots(-h,D,-m,one)
 if(D<0)return '無實數解'
 let r=Math.sqrt(D)
 if(!r)return 'x = '+frac(h,m)
 if(Number.isInteger(r))return 'x = '+frac(h+r,m)+(one?'':' 或 '+frac(h-r,m))
 let k=1
 for(let i=2;i*i<=D;i++)if(D%(i*i)===0)k=i
 const g=gcd(k,m),num=(k===g?'':k/g)+'√'+D/(k*k)
 const part=m===g?num:'<span class="rat"><span>'+num+'</span><span>'+m/g+'</span></span>'
 return 'x = '+(h?frac(h,m):'')+(one?(h?' + ':''):' ± ')+part
}
function pack(task,eq,answer,steps,...wrong){
 const opts=[{value:answer,ok:true}]
 for(const [value,why] of wrong)if(!opts.some(x=>x.value===value))opts.push({value,why})
 if(opts.length<4)throw Error(eq)
 opts.length=4
 for(let i=3;i;i--){let j=rand(i+1);[opts[i],opts[j]]=[opts[j],opts[i]]}
 return {task,eq,answer,steps,opts}
}
function fill(t){
 let d=t.startsWith('frac')?pick([2,3,4,5]):1
 let b=(t.startsWith('even')?pick([4,6,8,10,12,14]):d===1?pick([1,3,5,7,9,11]):pick([1,2,3,4,5].filter(n=>gcd(n,d)===1)))*(t.endsWith('-')?-1:1)
 let half=frac(b,2*d),v=frac(b*b,4*d*d),lhs=poly(d,b,0,d)
 return pack('□ 中應填入哪個數，才能配成完全平方式？',lhs+' + □',v,
 ['一次項係數取一半，'+frac(b,d)+' ÷ 2 = '+half,'把這個數平方，('+half+')² = '+v,lhs+' + '+v+' = (x'+add(b,2*d)+')²'],
 [half,'這是括號裡的數。空格要填它的平方，還要再乘一次自己。'],
 [frac(b*b,d*d),'你可能直接把一次項係數平方了。展開時中間項有兩份，係數要先除以 2。'],
 [frac(b*b,2*d*d),'先平方再除以 2，只除了一次 2。取半後平方時，分母的 2 也要平方。'],
 ['−'+v,'負數乘以自己會變成正數，別把負號留在平方的結果。'])
}
function sqrtQ(t){
 let a=t==='negLinear'?-pick([2,3]):t==='linear'?pick([2,3,4]):t==='scaled'||t==='square'?pick([2,3,4,5]):1
 let b=t==='negLinear'?pick([1,3,4,5]):t==='linear'?-pick([1,2,3,4,5]):t==='shift'?pick([-4,-3,-2,-1,1,2,3,4]):0
 let D=t==='square'?pick([2,3,4,5,6].filter(n=>n!==a))**2:pick([2,3,5,6,7,10])
 let left=b?bracket(a,b):coef(a*a)+'x²',ans=roots(-b,D,a)
 let steps=b?['把括號當成一個數，取正、負平方根。',left.slice(1,-2)+' = ±√'+D,'移項時變號，'+add(b)+' → '+add(-b)+(abs(a)>1?'。再將整個右式除以 '+frac(a)+'。':'。')]:
 ['先整理成 x² = '+frac(D,a*a),'正、負兩數平方都會得到同一個正數，所以要寫 ±。','代回檢查，'+a*a+' × '+frac(D,a*a)+' = '+D+'，兩個解都成立。']
 return pack('用平方根解法，選出所有實數解。',left+' = '+D,ans,steps,
 [roots(-b,D,a,true),'只列出其中一個解。平方前的數也可能是負的，開平方要保留正、負兩種可能。'],
 b?[roots(b,D,a),'常數移到等號另一邊要變號，'+add(b)+' 應變成 '+add(-b)+'。']:[roots(0,D*D,a),'你可能把右邊的 '+D+' 直接當成平方根。開根號時，右邊也要開根號。'],
 b?[roots(-b,D*D,a),'去掉括號外的平方時，右邊也要取平方根，應是 ±√'+D+'。']:a===1?['無實數解','右邊是正數，即使不是完全平方數，也可以用根號表示兩個實數解。']:[roots(0,D,a*a),'分母也要開根號。√'+a*a+' = '+a+'，不能保留原分母。'])
}
function param(t){
 let h=t==='sum'?pick([-2,-1,1,2]):(t==='findP'?-1:1)*pick([1,2,3,4]),k=pick([2,3,5,6,7,8,10].filter(x=>x!==h*h&&x!==2*h*h)),c=h*h-k
 if(t==='findP')return pack('配方後為 '+bracket(1,h)+' = '+k+'，求 p。',poly(1,2*h,0)+' + p = 0',frac(c),
 ['把平方展開，'+poly(1,2*h,h*h)+' = '+k,'把 '+k+' 移到左邊，p = '+h*h+' − '+k+' = '+frac(c)],
 [frac(h*h),'這是展開括號的常數，還要把右邊的 '+k+' 移回左邊。'],[frac(k-h*h),'減法順序顛倒了。要從左邊的常數減掉右邊的數。'],[frac(h*h+k),'右邊的正數移到左邊時要變成減法。'])
 let sum=t==='sum',a=sum?pick([2,3]):1
 
 c=h*h-k
 let f=(p,q)=>sum?frac(p+q):'p = '+frac(p)+'，k = '+frac(q)
 return pack('化成 (x + p)² = '+(sum?'q，求 p + q。':'k，求 p 和 k。'),poly(a,2*a*h,a*c)+' = 0',f(h,k),
 [(a>1?'各項除以 '+a+'，再':'')+'移項，'+poly(1,2*h,0)+' = '+frac(-c),'p = '+frac(2*h)+' ÷ 2 = '+frac(h)+'，('+frac(h)+')² = '+h*h,poly(1,2*h,0)+' + '+h*h+' = '+frac(-c)+' + '+h*h,bracket(1,h)+' = '+k+(sum?'，所以 p + q = '+frac(h)+' + '+k+' = '+frac(h+k):'')],
 [f(-h,k),'比較括號裡的符號。這一步還沒有把 p 移到右邊，應保留一次項係數的正負號。'],
 [f(h,-c),'左邊補了 '+h*h+'，右邊也要補上同一個數，等式才成立。'],
 [f(h,h*h+c),'常數移到右邊時要變號，再加上配方補的數。'],
 [f(2*h,k),'展開 (x + p)² 的一次項係數是 2p，還要除以 2 才得到 p。'],[f(0,k),'你可能只算出 q，最後還要把 p 加回來。'],[f(h,0),'你可能只算出 p，還要加上等號右邊的 q。'])
}

const pools={}
function pool(t){
 if(pools[t])return pools[t]
 let list=[]
 for(let a=-4;a<=9;a++)for(let b=-12;b<=12;b++)for(let c=-15;c<=25;c++){
 if(!a||!b||!c)continue
 const D=b*b-4*a*c,r=Math.sqrt(D),integer=Number.isInteger(r),pos=D>0,irr=pos&&!integer,small=abs(c)<=8
 if(D!==0&&(a>5||c>15||abs(b)>10))continue
 if(abs(D)>100||(!integer&&abs(D)>48))continue
 const match={
 'comp-':a===1&&b<0&&b%2===0&&irr&&c<0,'comp+':a===1&&b>0&&b%2===0&&irr&&c<0,
 'compIn+':a===1&&b>0&&b%2===0&&irr&&c>0,
 'whole-':a===1&&b<0&&b%2===0&&integer&&pos&&c<0,'whole+':a===1&&b>0&&b%2===0&&integer&&pos&&c<0,
 oddA:a===2&&b>0&&b%2&&pos&&c>0,scaledB:a>1&&b===2*a&&c<0&&small&&irr,
 'scaledB-':a>1&&b<0&&b%(2*a)===0&&c>0&&irr,
 rhsA:a>1&&b>0&&b<=6&&integer&&c<0&&small,
 'double-':a===1&&b<0&&!D,doubleA:a>1&&b>0&&!D,
 noneA:a>1&&b>0&&b%2===0&&D<0,noneOdd:a===1&&b>0&&b%2&&D<0,
 'noneOdd-':a===1&&b<0&&b%2&&D<0,oddB:a===1&&b>0&&b%2&&irr&&c<0,
 negative:a<-1&&b>0&&c<0&&pos&&integer,
 'int+':a===1&&b>0&&c<0&&integer,'int-':a===1&&b<0&&c<0&&integer,
 formulaR:a>1&&b>0&&b%2===0&&irr&&c<0,formulaIn:a>1&&b>0&&c>0&&irr&&b%2===0,
 repeat:a>1&&b>0&&!D,'repeat-':a>1&&b<0&&!D,
 no1:a===1&&b<0&&D<0,no2:a>1&&b>0&&D<0,
 fraction:a===1&&b>0&&c>1&&c<=4&&irr&&gcd(b,c)===1,
 negativeF:a<-1&&b<0&&c>0&&irr,
 direct:a===1&&b>0&&b%2===0&&c<0&&irr,oddNeg:a>1&&b>0&&c<0&&irr&&small,
 formula1:a===1&&b>0&&irr&&c<0,no2neg:a>1&&b<0&&D<0,
 repeatR:a>1&&b<0&&!D,negOne:a===-1&&b>0&&irr&&c>0
 }[t]
 if(match)list.push([a,b,c])
 }
 if(!list.length)throw Error(t)
 return pools[t]=list
}
const none='無實數解'
function solve(t,formula,abc){
 const [a,b,c]=abc,D=b*b-4*a*c,m=2*a,h=frac(b,m),center=frac(-b,m),den=4*a*a
 let eq=poly(a,b,c)+' = 0',steps=[]
 if(['direct','rhsA','formulaR'].includes(t))eq=poly(a,b,0)+' = '+frac(-c)
 if(t==='repeatR')eq=coef(a)+'x² + '+c+' = '+coef(b)+'x'
 if(t==='fraction')eq=poly(a,b,c,c)+' = 0'
 const std=poly(a,b,c)+' = 0'
 if(eq!==std)steps.push((t==='fraction'?'每一項乘以 '+c+' 去分母':'移項變號')+'，得到 '+std)
 const ans=roots(-b,D,m)
 if(formula){
 steps.push('a = '+frac(a)+'，b = '+frac(b)+'，c = '+frac(c),
 'D = b² − 4ac = ('+frac(b)+')² − 4 × ('+frac(a)+') × ('+frac(c)+') = '+frac(D))
 if(D>=0)steps.push('x = (−b ± √D) ÷ (2a) = ('+frac(-b)+' ± √'+D+') ÷ ('+frac(m)+')')
 }else{
 const lhs=poly(abs(a),a<0?-b:b,0,abs(a)),K=frac(b*b,den),rhs=frac(-c,a)
 const sq='(x'+add(b*Math.sign(a),abs(m))+')²'
 steps.push((a===1?'':'各項除以 '+frac(a)+'，')+'常數移項，'+lhs+' = '+rhs,
 '一次項係數取半，'+frac(b,a)+' ÷ 2 = '+h,'取半後平方，('+h+')² = '+K,
 '兩邊都補 '+K+'，等式才成立。',
 lhs+' <em>+ '+K+'</em> = '+rhs+' <em>+ '+K+'</em>',sq+' = '+frac(D,den))
 if(D>0)steps.push('取正、負平方根，x'+add(b*Math.sign(a),abs(m))+' = '+roots(0,D,m).replace('x = ','').replace(/^([^或]+) 或 .+$/,'± $1'),'再移項，'+add(b*Math.sign(a),abs(m))+' → '+add(-b*Math.sign(a),abs(m))+'。')
 }
 const task=(formula?'利用公式解':'用配方法')+'，選出所有實數解。'
 if(D<0){
 steps.push(formula?'判別式小於 0，根號內是負數，沒有實數解。':'實數的平方至少是 0，不可能等於負數。')
 return pack(task,eq,ans,steps,
 [roots(-b,-D,m),formula?'根號內是負數，不能直接刪掉負號再開根號。':'右邊小於 0，不能把負號去掉再取平方根。'],
 [roots(-b,0,m),formula?'只有 D = 0 才會得到這個重根。這題的 D 小於 0。':'你可能直接把括號設為 0。先看右邊，它是負數。'],
 ['x = 0','無實數解和解為 0 不同。代入 x = 0，原式仍有非零常數項。'])
 }
 if(!D){
 steps.push(formula?'D = 0，兩個符號得到相同的值，只有一個重根。':'只有 0 的平方是 0，括號內等於 0，再移項。')
 return pack(task,eq,ans,steps,
 [roots(b,0,m),formula?'分子是 −b，代入 b 時要記得變號。':'括號內的常數移到右邊時，正負號要改變。'],
 [none,formula?'D 等於 0 時有重根。只有 D 小於 0 才無實數解。':'0 也有平方根。括號內等於 0 時，等式就成立。'],
 ['x = ±'+frac(abs(b),abs(m)),'取平方根的是 0，正零與負零相同。移項後不需再加 ±。'])
 }
 return pack(task,eq,ans,steps,
 [roots(b,D,m),formula?'公式分子用的是 −b。這題 b = '+frac(b)+'，所以 −b = '+frac(-b)+'。':'括號裡的 '+h+' 移到右邊要變號，兩個解的中間值應是 '+center+'。'],
 [roots(-b,D,m,true),formula?'公式的 ± 要各算一次。判別式大於 0 時有兩個不同的實數解。':'開平方有正、負兩種可能，還要算另一個解。'],
 formula?[roots(-b,D,a),'分母漏乘了 2。整個分子要除以 2a = '+frac(m)+'。']:[roots(-b,-4*a*c,m),'你可能只在左邊補了平方數。右邊的 '+frac(-c,a)+' 也要加上 '+frac(b*b,den)+'。'])
}
const history=new Map()
function next(page,i){
 const t=types[page].split(' ')[i],key=page+'-'+i,old=history.get(key)||[]
 let q
 if(page===50||page===49||(page===56&&i<2)||['findP','findPK','sum'].includes(t)){
 for(let j=0;;j++){
 q=page===50?fill(t):page===49||page===56&&i<2?sqrtQ(t):param(t)
 if(!old.slice(j<10?-3:-1).includes(q.task+q.eq))break
 }
 }else{
 // 先練原題的判別結果，再混入相同解法、不同根數的對照題。
 const contrast={ 'double-':'noneOdd-',doubleA:'noneA',noneA:'doubleA',noneOdd:'doubleA','noneOdd-':'double-',repeat:'no2','repeat-':'no2neg',no1:'repeat-',no2:'repeat',no2neg:'repeat-',repeatR:'no2neg'}
 const all=old.length&&contrast[t]&&rand(3)===0?pool(contrast[t]):pool(t),last=old.slice(-Math.min(all.length-1,7))
 const choices=all.filter(x=>!last.includes(x.join()))
 const abc=pick(choices.length?choices:all)
 q=solve(t,page===54||page===55||page===56&&i>=5,abc)
 q.id=abc.join()
 }
 history.set(key,[...old,q.id||q.task+q.eq].slice(-7))
 return q
}

function open(i){
 const page=activePage
 let count=0
 dialog.classList.remove('movie')
 $('#dialogtitle').textContent=data[i].name+'｜類題練習'
 function renderQ(){
 const q=next(page,i)
 content.innerHTML='<section class="quiz"><div class="qtop"><b>第 '+(++count)+' 題</b>四選一 · 單選</div><p>'+q.task+'</p><div class="qeq">'+q.eq+'</div><div class="opts">'+q.opts.map((o,j)=>'<button type="button"><b>'+'ABCD'[j]+'</b><span>'+o.value+'</span></button>').join('')+'</div><div class="reply" role="status"></div><div class="qfoot"><button class="explain">看解題步驟</button><button class="another">再出一題 ↻</button></div></section>'
 const quiz=$('.quiz'),reply=$('.reply'),buttons=[...quiz.querySelectorAll('.opts button')],help=$('.explain')
 function explain(correct){
 buttons.forEach((btn,j)=>{btn.disabled=true;if(q.opts[j].ok)btn.classList.add('right')})
 help.hidden=true
 reply.className='reply solution'
 reply.innerHTML='<strong>'+(correct?'答對了！':'正確答案為 '+ 'ABCD'[q.opts.findIndex(o=>o.ok)]+'　')+q.answer+'</strong><ol>'+q.steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>'
 reply.scrollIntoView({block:'nearest'})
 }
 buttons.forEach((btn,j)=>btn.onclick=()=>{
 const o=q.opts[j]
 if(o.ok)return explain(true)
 btn.classList.add('wrong')
 reply.className='reply retry'
 reply.innerHTML='<strong>再想一想 · 選項 '+'ABCD'[j]+'</strong><p>'+o.why+'</p><small>可以直接改選其他答案。</small>'
 reply.scrollIntoView({block:'nearest'})
 })
 help.onclick=()=>explain(false)
 $('.another').onclick=renderQ
 dialog.scrollTop=0
 if(dialog.open)buttons[0].focus({preventScroll:true})
 }
 renderQ()
 dialog.showModal()
}
return {open,next}
})()
$('#lessons').addEventListener('click',e=>{
 const b=e.target.closest('[data-practice]')
 if(b)Practice.open(+b.dataset.practice)
})



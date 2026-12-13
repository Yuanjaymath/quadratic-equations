const play='<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4 3Q4 1.4 5.5 2.1L17 9Q18.4 10 17 11L5.5 17.9Q4 18.6 4 17Z"/></svg>';
const detail='<svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none" aria-hidden="true"><rect x="3" y="2" width="14" height="16" rx="2"/><path d="M7 6H13M7 10H13M7 14H10"/></svg>';
const $=s=>document.querySelector(s),dialog=$("dialog"),content=$("#content");
function buttons(i){return '<div class="controls"><button class="play" data-video="'+i+'" aria-label="'+data[i].name+' 教學影片">'+play+'教學影片</button><button data-details="'+i+'" aria-label="'+data[i].name+' 詳解">'+detail+'詳解</button>'+ (activePage>=43 && activePage<=48?'<button class="practice43" data-practice="'+i+'" aria-label="'+data[i].name+' 類題練習"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4"/></svg>類題練習</button>':'')+'</div>'}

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
 content.innerHTML='<div class="origin"><img width="'+u.ow+'" src="'+u.orig+'" alt="'+u.instruction+u.problem+'"></div>'+u.steps.map((s,j)=>'<div class="step"><span class="num">'+(j+1)+'</span><div><h3>'+s.title+'</h3>'+formula(s)+move(s)+'<p>'+s.desc+'</p></div></div>').join('')
 }
 dialog.showModal();dialog.scrollTop=0
}

$('#lessons').addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-practice') && activePage>=43 && activePage<=48)practice43.open(+b.dataset.practice);
 if(b.hasAttribute('data-video'))show(+b.dataset.video,true);
 if(b.hasAttribute('data-details'))show(+b.dataset.details,false);
});
window.addEventListener('hashchange',navigate);
navigate();
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{if(dialog.open)return;content.onfullscreenchange=null;const v=$('video');if(v){v.ontimeupdate=v.onseeked=v.onerror=null;v.pause();v.removeAttribute('src');v.load()}content.replaceChildren()};

// 第 43～48 頁：每個選項都帶有自己的診斷和示範算式。
const practice43 = (() => {
  const int = (lo,hi) => lo + Math.floor(Math.random()*(hi-lo+1));
  const num = n => String(n).replace('-', '−');
  const signed = n => n < 0 ? num(n) : '+'+n;
  const coef = n => n === 1 ? '' : n === -1 ? '−' : num(n);
  const sup = n => '⁰¹²³⁴⁵⁶⁷⁸⁹'[n];
  const wrong = (text,hint,example) => ({text,hint,example});
  function question(prompt,math,answer,steps,...errors) {
    const options = [{text:answer,correct:true}, ...errors];
    for(let j=3;j>0;j--){
      const k=int(0,j);
      [options[j],options[k]]=[options[k],options[j]];
    }
    return {prompt,math,answer,steps,options};
  }
  function firstPage(i){
    const a=int(2,6), b=int(2,7), c=int(1,8);
    const poly=coef(a)+'x²−'+b+'x+'+c;
    switch(i){
      case 0:{
        const base='−'+b+'x+'+a+'x²+'+c;
        return question('哪一個是一元二次方程式？','',base+'＝0',[
          '找等號。只有多項式、沒有等號的選項先排除。',
          '找未知數。含有 x 和 y 的式子有兩種未知數。',
          '依次數重排，得到 '+poly+'＝0。最高次數是 2，且只有 x。'],
          wrong(base,'檢查等號','這個式子雖然有 '+a+'x²，卻沒有等號。把各項重新排列，仍然只是多項式。'),
          wrong(a+'x−'+b+'＝'+c,'係數和次數不同',a+'x 表示 '+a+' 乘以 x。這裡的 x 是一次，沒有平方項。'),
          wrong(a+'x²−'+b+'y+'+c+'＝0','數一數未知數','這裡同時出現 x 和 y。即使 x 的次數是 2，也不符合「一元」。'));
      }
      case 1:{
        const expr='('+a+'−x)(−x)＝'+b;
        return question('要判別是否為一元二次方程式，哪一個是正確的整理結果？',expr,'x²−'+a+'x−'+b+'＝0',[
          '把 −x 分別乘進兩項，得到 '+a+'(−x)＋(−x)(−x)＝'+b+'。',
          '兩個負號相消，整理成 x²−'+a+'x＝'+b+'。',
          '右邊的 '+b+' 移到左邊變成 −'+b+'。最高次數是 2，符合一元二次方程式。'],
          wrong('−x²−'+a+'x−'+b+'＝0','檢查平方項的正負號','(−x)(−x) 的兩個負號會相消，乘積是正的 x²。'),
          wrong('x²+'+a+'x−'+b+'＝0','第一項也要乘上負號',a+'×(−x)＝−'+a+'x。只有後面的 (−x)(−x) 會變成正數。'),
          wrong('x²−'+a+'x+'+b+'＝0','移項時記得變號','右邊是正的 '+b+'。移到等號左邊後，常數項要寫成 −'+b+'。'));
      }
      case 2:{
        const k=int(5,9),m=k-2,expr=a+'x'+sup(k)+'−'+a+'x'+sup(m)+'＝'+b;
        return question('整理後，這是一元幾次方程式？',expr,'一元'+k+'次方程式',[
          '把 '+b+' 移到左邊，得到 '+expr.split('＝')[0]+'−'+b+'＝0。',
          '次數分別是 '+k+' 和 '+m+'，兩項不能合併。',
          '最高次項是 '+a+'x'+sup(k)+'，所以最高次數是 '+k+'。'],
          wrong('一元二次方程式','相減時不能直接減指數','只有同底數的冪相除時才能把指數相減。這裡是兩項相減，不能用 '+k+'−'+m+'＝2。'),
          wrong('一元'+m+'次方程式','找最高次項','你選的是第二項的次數。第一項 x 右上角的 '+k+' 比 '+m+' 大，而且這一項沒有被消掉。'),
          wrong('一元'+(m+k)+'次方程式','先辨認運算符號','同底數的冪相乘才把指數相加。題目是減法，不能用 '+k+'＋'+m+' 求次數。'));
      }
      case 3:{
        const h=2*int(1,3), x=int(2,5), area=(x+c)*h*x/2;
        const base='(x+'+c+')', height=h+'x', product=base+'·'+height;
        return question('三角形的底為 '+base+'，高為 '+height+'，面積為 '+area+'。哪個方程式符合題意？','', '½·'+product+'＝'+area,[
          '三角形面積＝底 × 高 ÷ 2。',
          '把整個底和高相乘，得到 '+product+'。',
          '乘積的一半才是面積，因此 ½·'+product+'＝'+area+'。'],
          wrong(product+'＝'+area,'少了面積公式中的一半','底乘以高得到的是同底同高的平行四邊形面積。三角形只占一半，還要除以 2。'),
          wrong('½·(x+'+c+'·'+height+')＝'+area,'底要整個乘上高','這樣寫只有 '+c+' 乘到 '+height+'。用括號把 x+'+c+' 括起來，x 和 '+c+' 才都會乘到高。'),
          wrong('½·['+base+'+'+height+']＝'+area,'底和高的運算選錯了','相加再除以 2 算的是平均值。求面積要先算 '+base+' × '+height+'，再取一半。'));
      }
      case 4:{
        const q=a+'x²−'+b;
        return question('下列哪個方程式整理後仍是一元二次方程式？','',q+'＝0',[
          '先將各式的右邊整理成 0，再看有沒有二次項。',
          q+'＝0 可以寫成 '+a+'x²＋0x−'+b+'＝0。',
          '一次項係數可以是 0。只要二次項係數不為 0，且只有一種未知數，就符合條件。'],
          wrong(q+'＝'+a+'x²','兩邊的平方項會抵消','把右邊的 '+a+'x² 移到左邊，平方項正好抵消，只剩 −'+b+'＝0。'),
          wrong(a+'x³−'+b+'＝0','看 x 的右上角','這裡的最高次項是 '+a+'x³，指數是 3。缺少一次項不代表最高次數就是 2。'),
          wrong(a+'x−'+b+'＝0','檢查二次項是否存在','把 '+b+' 移到右邊後得到 '+a+'x＝'+b+'。x 的指數只有 1，並沒有平方項。'));
      }
      case 5:{
        const d=int(1,3), first=coef(d)+'x', second=a+'x²';
        return question('展開後，左邊的最高次項是哪一項？','('+first+'+'+second+')²＝'+b*b,a*a+'x⁴',[
          '括號平方表示兩個相同括號相乘。每個括號的最高次項都是 '+second+'。',
          '('+second+')('+second+')＝'+a+'×'+a+'×x²×x²＝'+a*a+'x⁴。',
          '其餘兩項是 '+coef(d*d)+'x² 和 '+(2*d*a)+'x³，不會消掉四次項。這是一元四次方程式。'],
          wrong(a+'x⁴','係數也要平方','平方作用在整個 '+second+' 上。除了 x² 乘 x²，還有 '+a+'×'+a+'＝'+a*a+'。'),
          wrong(a*a+'x²','別漏掉 x² 的平方','兩個括號各有一個 x²。相乘時指數相加，x²×x²＝x⁴。'),
          wrong((2*d*a)+'x³','交叉乘積還不是最高次項','2×'+first+'×'+second+' 的確是 '+(2*d*a)+'x³。再看看兩個 '+second+' 相乘，次數會更高。'));
      }
      case 6:{
        const t=a+'x²−'+b+'x';
        return question('先把右邊變成 0。哪個方程式與原式等價？',t+'+'+c+'＝'+c,t+'＝0',[
          '右邊的 '+c+' 移到左邊變成 −'+c+'。',
          t+'+'+c+'−'+c+'＝0。兩個常數相加是 0。',
          '平方項和一次項都保留，最高次數仍是 2。'],
          wrong(t+'+'+2*c+'＝0','移項後的符號錯了','右邊的 '+c+' 移到左邊要變成減法。常數應算 '+c+'−'+c+'，不能算 '+c+'＋'+c+'。'),
          wrong(t+'+'+c+'＝0','右邊的常數不能直接拿掉','要讓右邊變成 0，左邊也要寫出移過來的 −'+c+'。再和原來的 ＋'+c+' 合併。'),
          wrong(a+'x²+'+b+'x＝0','沒有移項的部分要保留原符號','這次只移動右邊的常數。原來的 −'+b+'x 一直都在左邊，所以仍然是負的。'));
      }
      case 7:{
        const p=a, m=b, x=m+int(2,5),v=(x+p)*(x-m),left='(x+'+p+')',right='(x−'+m+')';
        return question('兩數 '+left+' 與 '+right+' 的乘積為 '+v+'。哪個方程式符合題意？','',left+right+'＝'+v,[
          '第一個數是 x+'+p+'，第二個數是 x−'+m+'。各用一組括號表示。',
          '乘積表示兩數相乘，寫成 '+left+' × '+right+'。',
          '省略乘號，再把乘積設為 '+v+'，得到 '+left+right+'＝'+v+'。'],
          wrong(left+'+'+right+'＝'+v,'把乘積看成了和','加號表示求兩數的和。題目要求乘積，兩個括號之間要用乘號。'),
          wrong(left+'(x+'+m+')＝'+v,'第二個數的符號變了','原題的第二個數是 x 減 '+m+'。現在只是在列式，沒有移項，減號要保留。'),
          wrong('x+'+p+right+'＝'+v,'第一個數少了一組括號','依照先乘後加，只有 '+p+' 乘到 '+right+'。要讓整個 x+'+p+' 都參與乘法。'));
      }
      default:return verify(i===9);
    }
  }

  function verify(negative){
    const n=int(2,5);
    // 排除不同錯法得到同一數值的情況。
    const ks=[2,3,4,5,6].filter(v=>v!==n && v-1!==2*n);
    const k=ks[int(0,ks.length-1)];
    const x=negative?n:-n, sign=negative?-1:1;
    const square=sign*n*n, linear=-k*x, product=n*n+k*n;
    const delta=[0,0,-3,-2,-1,1,2,3][int(0,7)];
    const last=-sign*product+delta;
    const equation=(negative?'−':'')+'x²−'+k+'x'+signed(last)+'＝0';
    const value=z=>'左邊＝'+num(z)+'，'+(z===0?'是解':'不是解');
    const sub=negative?'−('+n+'²)−'+k+'×'+n:'(−'+n+')²−'+k+'×(−'+n+')';
    const explain=negative?'負號在平方外面。先算 '+n+'²＝'+n*n+'，再取相反數，得到 −'+n*n+'。':
      '代入負數要加括號。(−'+n+')²＝(−'+n+')×(−'+n+')＝'+n*n+'。';
    return question('將 x＝'+num(x)+' 代入，左邊的值是多少？這個數是方程式的解嗎？',equation,value(delta),[
      '代入每個 x，左邊變成 '+sub+signed(last)+'。',
      explain,
      '第二項是 −'+k+'×('+num(x)+')＝'+num(linear)+'。',
      num(square)+signed(linear)+signed(last)+'＝'+num(delta)+'。'+(delta===0?'左右相等，所以是解。':'和右邊的 0 不相等，所以不是解。')],
      wrong(value(delta-2*square),'檢查平方的範圍',explain),
      wrong(value(delta-2*linear),'檢查一次項的正負號',negative?'負數乘正數仍是負數。−'+k+'×'+n+'＝'+num(linear)+'。':'兩個負數相乘是正數。−'+k+'×(−'+n+')＝'+linear+'。'),
      wrong(value(delta-linear-x),'一次項漏乘了係數','−'+k+'x 表示 −'+k+' 乘以 x，不能只算 −x。代入後，這一項是 '+num(linear)+'，不是 '+num(-x)+'。'));
  }

  // 以整數因式反推題目，用約分後的字串比較根。
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
  function fraction(a,b=1){
    if(b<0)return fraction(-a,-b);
    const g=gcd(a,b);
    return num(a/g)+(b===g?'':'/'+b/g);
  }
  const term=(n,variable='x')=>!n?'':(n<0?'−':'+')+coef(Math.abs(n))+variable;
  const constant=n=>n?signed(n):'';
  const lin=(a,b)=>coef(a)+'x'+constant(b);
  const poly2=(a,b,c)=>coef(a)+'x²'+term(b)+constant(c);
  const par=x=>'('+x+')';
  const choose=arr=>arr[int(0,arr.length-1)];
  const coprime=(a,max=7)=>choose(Array.from({length:max},(_,j)=>j+1).filter(b=>gcd(a,b)===1));
  const pair=(r,s)=>'x＝'+r+' 或 '+s;
  function isolate(a,b){
    const eq=lin(a,b)+'＝0';
    if(!b)return eq+'，已得到一個解。';
    return eq+'。把 '+signed(b)+' 移到右邊，得 '+lin(a,0)+'＝'+num(-b)+'。'+
      (a===1?'':'兩邊同除以 '+num(a)+'，得 x＝'+fraction(-b,a)+'。');
  }
  function roots(math,steps,a,b,c,d){
    const first=lin(a,b),second=lin(c,d);
    const r=fraction(-b,a),s=fraction(-d,c);
    if(r===s||fraction(b,a)===s)return null;
    const answer=pair(r,s);
    steps.push('乘積等於 0，至少有一個因式為 0。因此 '+first+'＝0 或 '+second+'＝0。',
      isolate(a,b),isolate(c,d),'合併兩種情況，'+answer+'。');
    let errors;
    if(!b){
      errors=[
        wrong('只有 x＝'+s,'檢查是否直接除以 x','當 x＝0 時，整個乘積已經是 0。直接除以 x 會漏掉這種可能。'),
        wrong(pair('0',fraction(d,c)),'第二個因式移項要變號',isolate(c,d)),
        c===1?wrong('只有 x＝0','還有另一個因式','即使外面的 x 不為 0，只要 '+second+'＝0，乘積也會是 0。'):
        wrong(pair('0',num(-d)),'還要除以係數',lin(c,0)+'＝'+num(-d)+' 時，左邊是 '+num(c)+' 倍的 x。兩邊還要同除以 '+num(c)+'。')
      ];
    }else{
      errors=[
        wrong(pair(fraction(b,a),s),'檢查第一個因式的移項',isolate(a,b)),
        wrong(pair(r,fraction(d,c)),'檢查第二個因式的移項',isolate(c,d)),
        a!==1?wrong(pair(num(-b),s),'第一個因式漏除係數','移項後是 '+lin(a,0)+'＝'+num(-b)+'。要解出 x，還要除以 '+num(a)+'。'):
        c!==1?wrong(pair(r,num(-d)),'第二個因式漏除係數','移項後是 '+lin(c,0)+'＝'+num(-d)+'。兩邊都要除以 '+num(c)+' 才得到 x。'):
        wrong(pair(num(b),num(d)),'兩個括號的常數都要變號','括號裡的常數是 '+num(b)+' 和 '+num(d)+'。要讓每個括號等於 0，分別找出能和它們相加得到 0 的數。')
      ];
    }
    const keys=[answer,...errors.map(e=>e.text)].map(x=>x.replace('x＝','').split(' 或 ').sort().join('|'));
    if(new Set(keys).size!==4||keys.some(k=>k.includes('|')&&k.split('|')[0]===k.split('|')[1]))return null;
    return question('解下列方程式，選出完整的解。',math,answer,steps,...errors);
  }

  function substitute(i){
    const n=i===0?int(3,6):int(2,3),k=int(2,6);
    if(i===0){
      const v=n*n+k*n;
      return question('已知 x＝'+n+' 是下列方程式的一個解，求 m。','x²+'+k+'x−m＝0','m＝'+v,[
        '代入 x＝'+n+'，得 '+n+'²+'+k+'×'+n+'−m＝0。',
        n*n+'+'+k*n+'−m＝0，所以 '+v+'−m＝0。',
        '將 −m 移到右邊，得 '+v+'＝m，所以 m＝'+v+'。'],
        wrong('m＝−'+v,'移動的是負 m','把 −m 移到右邊會變成 ＋m。左邊的 '+v+' 沒有移動，符號不變。'),
        wrong('m＝'+(2*n+k*n),'平方和乘二不同',n+'² 表示 '+n+'×'+n+'，不是 2×'+n+'。'),
        wrong('m＝'+(n*n+k),'一次項還要代入 x',k+'x 應算成 '+k+'×'+n+'，不是只留下 '+k+'。'));
    }
    const a=int(2,3),v=int(2,3), b=Math.floor(a*n/v)+int(1,3),d=n*(b*v-a*n);
    const left=a*n*n+d;
    return question('已知 x＝−'+n+' 是下列方程式的一個解，求 n。',a+'x²+'+b+'nx+'+d+'＝0','n＝'+v,[
      '代入負數時加括號，得到 '+a+'(−'+n+')²+'+b+'n(−'+n+')+'+d+'＝0。',
      '先平方再乘係數，得到 '+a*n*n+'−'+b*n+'n+'+d+'＝0。',
      '合併常數，再將 −'+b*n+'n 移到右邊，得 '+left+'＝'+b*n+'n。',
      '同除以 '+b*n+'，得 n＝'+v+'。'],
      wrong('n＝−'+v,'檢查代入負數後的符號',b+'n×(−'+n+')＝−'+b*n+'n，移到右邊才變正。'),
      wrong('n＝'+left,'尚未除以 n 的係數',left+' 是 '+b*n+' 倍的 n。要求 n，請用 '+left+' 除以 '+b*n+'。'),
      wrong('n＝'+v*n,'一次項漏乘了代入值','除了平方項，'+b+'nx 裡的 x 也要換成 −'+n+'，所以 n 的係數是 −'+b*n+'。'));
  }

  function singleFactor(i){
    const a=(i===1||i===2)?int(2,5):1;
    const b=(i<2?-1:1)*coprime(a,9);
    const normal=poly2(a,b,0)+'＝0';
    const math=i%2?lin(a,0)+'²＝'+lin(-b,0):normal;
    const steps=i%2?['把右邊的 '+lin(-b,0)+' 移到左邊，變成 '+term(b)+'，得到 '+normal+'。']:[];
    steps.push('左邊兩項都有 x，提出公因式得到 x('+lin(a,b)+')＝0。');
    return roots(math,steps,1,0,a,b);
  }
  function commonFactor(i){
    const p=i===5?-int(2,7):int(2,7),a=int(2,5), d=-coprime(a);
    const k=i===4?0:i===5?int(1,5):d-int(1,5), h=k-d;
    const f=par(lin(1,p)),g=k?par(lin(a,k)):lin(a,0);
    const math=(i===4?g+f:f+g)+'＝'+coef(h)+f;
    const steps=['右邊整項移到左邊，得到 '+(i===4?g+f:f+g)+term(-h,f)+'＝0。',
      '提出共同因式 '+f+'，保留讓它等於 0 的解。'+f+'('+lin(a,k)+signed(-h)+')＝0。'];
    if(k)steps.push('括號內的常數 '+num(k)+signed(-h)+'＝'+num(d)+'，所以 '+f+par(lin(a,d))+'＝0。');
    return roots(math,steps,1,p,a,d);
  }
  function squareRoot(i){
    const b=(i===1?-1:1)*int(2,10),f=lin(1,b);
    return question('利用完全平方公式求解。',poly2(1,2*b,b*b)+'＝0','x＝'+num(-b)+'（重根）',[
      '常數 '+b*b+'＝'+Math.abs(b)+'²。中間項 '+lin(2*b,0)+'＝2×x×('+num(b)+')。',
      '合成完全平方，得到 ('+f+')²＝0。',
      '只有 0 的平方等於 0，所以 '+f+'＝0。',
      '將 '+signed(b)+' 移項，得 x＝'+num(-b)+'。兩個因式相同，所以這是重根。'],
      wrong('x＝'+num(b)+'（重根）','括號內的常數還要移項',isolate(1,b)),
      wrong(pair(num(-b),num(b)),'檢查平方的值','這裡是整個括號的平方等於 0。正零與負零是同一個數，不會產生兩個相異解。'),
      wrong('x＝'+num(-2*b)+'（重根）','先取一次項係數的一半','完全平方的中間項含有因數 2。括號內的常數是 '+num(2*b)+'÷2＝'+num(b)+'。'));
  }
  function difference(i){
    const a=i===0?2:1,b=i===0?-int(1,5):int(2,8);
    const k=i===0?-b+int(1,5):i===2?int(1,b-1):int(2,4);
    const f=par(lin(a,b)),g=i===6?lin(k,0):String(k);
    const math=f+'²'+(i===6?'＝'+k*k+'x²':'−'+k+'²＝0');
    const A=i===6?1+k:a,B=i===6?b:b+k,C=i===6?1-k:a,D=i===6?b:b-k;
    const steps=i===6?['將 '+k*k+'x² 移到左邊，再寫成平方，得 '+f+'²−('+g+')²＝0。']:[];
    steps.push('平方差公式為 A²−B²＝(A+B)(A−B)。這裡 A＝'+f+'，B＝'+g+'。',
      '先寫成 ['+f+'+'+g+']['+f+'−'+g+']＝0。',
      '各自合併同類項，得到 '+par(lin(A,B))+par(lin(C,D))+'＝0。');
    return roots(math,steps,A,B,C,D);
  }

  function crossSteps(a,b,c,d){
    const y=a*d,z=c*b;
    return [
      '試把首項拆成 '+lin(a,0)+' 與 '+lin(c,0)+'，常數拆成 '+num(b)+' 與 '+num(d)+'，因為 ('+num(b)+')×('+num(d)+')＝'+num(b*d)+'。',
      '十字交乘。'+lin(a,0)+'×('+num(d)+')＝'+lin(y,0)+'，'+lin(c,0)+'×('+num(b)+')＝'+lin(z,0)+'。',
      '核對一次項，'+lin(y,0)+term(z)+'＝'+lin(y+z,0)+'。所以 '+par(lin(a,b))+par(lin(c,d))+'＝0。'
    ];
  }
  function cross(a,b,c,d,scale=1){
    const A=a*c,B=a*d+b*c,C=b*d;
    if(!B)return null;
    const basic=poly2(A,B,C)+'＝0',steps=[];
    let math=basic;
    if(scale>1){
      math=poly2(A*scale,B*scale,C*scale)+'＝0';
      steps.push('所有係數都能被 '+scale+' 整除。等號兩邊同除以 '+scale+'，化簡為 '+basic+'。');
    }
    if(scale<0){
      const m=-scale;
      const part=(n,v)=>(Math.abs(n)===m&&v?'':fraction(Math.abs(n),m))+v;
      math=part(A,'x²')+(B>0?'+':'−')+part(B,'x')+(C>0?'+':'−')+part(C,'')+'＝0';
      steps.push('公分母是 '+m+'。等號兩邊同乘 '+m+'，包括常數項。',
        '依序算出 '+fraction(A,m)+'×'+m+'＝'+A+'，('+fraction(B,m)+')×'+m+'＝'+num(B)+'，('+fraction(C,m)+')×'+m+'＝'+num(C)+'。',
        '消去分母後，方程式為 '+basic+'。');
    }
    return roots(math,steps.concat(crossSteps(a,b,c,d)),a,b,c,d);
  }
  function expand(i){
    const positive=i===7, p=positive?-int(1,4):int(1,4);
    const q=positive?-p+int(1,4):-p-int(1,4);
    const t=int(1,3),b=p+Math.sign(p)*t,d=q-Math.sign(p)*t;
    const rhs=p*q-b*d;
    const math=par(lin(1,p))+par(lin(1,q))+'＝'+rhs;
    return roots(math,[
      '右邊還不是 0，先用分配律展開，得到 x²'+term(q)+term(p)+signed(p*q)+'＝'+rhs+'。',
      '合併一次項，將右邊的 '+rhs+' 移到左邊變成 −'+rhs+'，得 '+poly2(1,p+q,p*q)+'−'+rhs+'＝0。',
      '整理為 '+poly2(1,p+q,b*d)+'＝0。',...crossSteps(1,b,1,d)
    ],1,b,1,d);
  }


  function another(type){
    let math,steps,m,r,known,other,reason,letter='m';
    if(type===0){
      const a=int(2,4),d=coprime(a,5),k=int(3,6),b=a*k-d;
      if(b<=0)return null;
      m=-k*d;r=fraction(-d,a);known=k;other=fraction(d,a);
      math=poly2(a,-b,0)+'+m＝0';
      reason=isolate(a,d);
      steps=['代入 x＝'+k+'。'+a+'×'+k+'²−'+b+'×'+k+'+m＝0。',
        '先算乘法，'+a*k*k+'−'+b*k+'+m＝0，所以 '+(-m)+'+m＝0。',
        '把 '+(-m)+' 移到右邊，得到 m＝'+num(m)+'。代回原式得 '+poly2(a,-b,m)+'＝0。',
        ...crossSteps(1,-k,a,d),'兩個因式各自等於 0。'+isolate(1,-k)+isolate(a,d)];
    }else if(type===1){
      letter='n';m=int(2,12);known=-m;r='0';other=String(m);
      math='x²+nx−(n−'+m+')＝0';
      reason='x(x+'+m+')＝0 時，外面的 x 也可能等於 0。直接除以 x 就會漏掉這個解。';
      steps=['代入 x＝−'+m+'，得到 (−'+m+')²−'+m+'n−(n−'+m+')＝0。',
        '去括號時兩項都變號，得 '+m*m+'−'+m+'n−n+'+m+'＝0。',
        '合併同類項，得 '+(m*m+m)+'−'+(m+1)+'n＝0。移項得到 '+(m+1)+'n＝'+(m*m+m)+'。',
        '同除以 '+(m+1)+'，得到 n＝'+m+'。代回後常數項是 −('+m+'−'+m+')＝0。',
        '提出 x，得到 x(x+'+m+')＝0。所以 x＝0 或 x＝−'+m+'。'];
    }else{
      const k=int(3,6),a=int(2,4);
      m=int(1,3);
      const h=coprime(m,Math.min(5,m*k-1)),d=m*(a+k)-h;
      known=k;r=fraction(-h,m);other=fraction(h,m);
      math='mx²+('+a+'m−'+d+')x−'+k*h+'＝0';
      reason=isolate(m,h);
      steps=['把 x 換成 '+k+'，得到 '+k+'²m+'+k+'('+a+'m−'+d+')−'+k*h+'＝0。',
        '用分配律展開，'+k*k+'m+'+k*a+'m−'+k*d+'−'+k*h+'＝0。',
        '合併同類項再移項，得 '+(k*k+k*a)+'m＝'+(k*d+k*h)+'。同除以 '+(k*k+k*a)+'，得 m＝'+m+'。',
        '把兩個 m 換成 '+m+'，得 '+poly2(m,h-m*k,-k*h)+'＝0。',
        ...crossSteps(1,-k,m,h),'令兩個因式各為 0。'+isolate(1,-k)+isolate(m,h)];
    }
    const result=(v,x)=>letter+'＝'+num(v)+'，另一解為 '+x;
    steps.push('排除已知解 '+num(known)+'，因此 '+result(m,r)+'。');
    return question('已知 x＝'+num(known)+' 是下列方程式的一個解，求 '+letter+' 的值和另一解。',math,result(m,r),steps,
      wrong(result(-m,r),'檢查求係數時的正負號',steps[1]+' '+steps[2]),
      wrong(result(m,num(known)),'選到了題目已給的解','x＝'+num(known)+' 是已知條件。解出兩個根後，請選與它不同的那一個。'),
      wrong(result(m,other),type===1?'檢查外面的公因式':'檢查另一個因式的移項',reason));
  }

  function verifyPositive(){
    const n=int(3,7),k=int(1,n-1),c=n*(n-k)+choose([0,0,1,2,-1,-2]);
    const v=n*n-k*n-c;
    const label=z=>'左邊＝'+num(z)+'，'+(z===0?'是解':'不是解');
    return question('將 x＝'+n+' 代入，左邊的值是多少？這個數是解嗎？',poly2(1,-k,-c)+'＝0',label(v),[
      '每個 x 都換成 '+n+'，得到 '+n+'²−'+k+'×'+n+'−'+c+'。',
      '先算平方和乘法，得 '+n*n+'−'+k*n+'−'+c+'＝'+num(v)+'。',
      '右邊是 0，'+(v===0?'兩邊相等，所以是解。':'兩邊不相等，所以不是解。')],
      wrong(label(v+c),'最後還要減去常數','前兩項算出 '+n*(n-k)+'。式子末尾還有 −'+c+'，請把它也算進去。'),
      wrong(label(v+2*c),'常數的符號','這裡只要代入，沒有移項。原式中的 −'+c+' 仍然是減法。'),
      wrong(label(v-n*n+2*n),'平方的算法',n+'² 是 '+n+' 乘以 '+n+'，不是 '+n+' 乘以 2。'));
  }

  function verifyProduct(){
    const a=int(1,6),b=a+int(1,4),k=choose([a,b,b+1,b+2]);
    const val=(k-a)*(k-b),rhs=choose([1,2,3,val]);
    const expr=par(lin(1,-a))+par(lin(1,-b))+'＝'+rhs;
    
    const answer=v=>'左邊＝'+num(v)+'，'+(v===rhs?'是解':'不是解');
    const opts=[
      wrong(answer(2*k-a-b),'兩個括號之間是乘法','括號相鄰表示相乘，應計算 '+num(k-a)+'×('+num(k-b)+')，不是兩數相加。'),
      wrong(answer((k+a)*(k+b)),'代入時不要變號','只是把 x 換成 '+k+'，兩個減號都要保留。第一個括號應算 '+k+'−'+a+'。'),
      wrong(answer(k*k+a*b),'展開時漏掉中間兩項','展開後是 '+poly2(1,-a-b,a*b)+'，還有 −'+(a+b)+'x 這一項。')
    ];
    if(new Set([answer(val),...opts.map(o=>o.text)]).size<4)return null;
    return question('代入 x＝'+k+' 後，左邊的值是多少？這個數是解嗎？',expr,answer(val),[
      '兩個 x 都換成 '+k+'，得到 ('+k+'−'+a+')('+k+'−'+b+')。',
      '分別算出兩個括號，乘積是 '+num(k-a)+'×('+num(k-b)+')＝'+val+'。',
      '右邊是 '+rhs+'，'+(val===rhs?'兩邊相等，所以是解。':'兩邊不同，所以不是解。')],...opts);
  }
  function verifyFraction(){
    const d=int(2,5),a=coprime(d,4),k=int(1,4),v=fraction(a,d);
    const answer=n=>'左邊＝'+fraction(n,d)+'，不是解';
    return question('把 x＝'+v+' 代入，哪個判斷正確？','x('+d+'x+'+k+')＝0',answer(a*(a+k)),[
      '括號內外都要代入，得到 '+v+' × ('+d+' × '+v+' + '+k+')。',
      '先算 '+d+' × '+v+'＝'+a+'。括號內是 '+a+'+'+k+'＝'+(a+k)+'。',
      '再算 '+v+' × '+(a+k)+'＝'+fraction(a*(a+k),d)+'。乘積不等於 0，所以不是解。'],
      wrong('左邊＝0，是解','檢查括號裡的加號',d+' × '+v+' 等於正的 '+a+'，再加上正的 '+k+'，不能得到 0。'),
      wrong(answer(d*(a+k)),'只算了括號裡的數','括號內算出 '+(a+k)+' 後，外面還有一個 x，要再乘以 '+v+'。'),
      wrong(answer(a*a+d*k),'分配時漏乘常數','展開後應為 '+poly2(d,k,0)+'。常數 '+k+' 也要乘到括號外的 x。'));
  }

  function typeset(text){
    return escapeMarkup(text).replace(/(\d+)\/(\d+)/g,
      '<span class="ratio" role="math" aria-label="$2 分之 $1"><span>$1</span><span>$2</span></span>');
  }
  function make(i,page=activePage){
    if(page===43)return firstPage(i);
    let q;
    do{
      const k=int(2,5),b=int(1,7),d=int(1,7);
      switch(page*100+i){
        case 4400:case 4401:q=substitute(i);break;
        case 4402:case 4403:case 4404:case 4405:{
          const a=i===3||i===5?k:1,c=i===5?int(2,5):1;
          const p=(i<4?-1:1)*coprime(a),s=(i===2||i===4?-1:1)*coprime(c);
          q=roots(par(lin(a,p))+par(lin(c,s))+'＝0',['等號右邊是 0，左邊已經寫成兩個因式相乘。'],a,p,c,s);break;
        }
        case 4500:case 4501:case 4502:case 4503:q=singleFactor(i);break;
        case 4804:q=singleFactor(4);break;
        case 4504:case 4505:case 4805:q=commonFactor(page===48?6:i);break;
        case 4600:case 4602:case 4806:q=difference(i);break;
        case 4601:case 4603:case 4807:q=squareRoot(i);break;
        case 4604:q=cross(k,-coprime(k),1,-d);break;
        case 4605:case 4607:case 4809:q=expand(i);break;
        case 4606:q=cross(2,choose([3,5,7]),int(2,4),-1);break;
        case 4700:{
          const m=choose([2,3,4]),a=choose([5,7]);
          q=cross(1,-m,a,choose([1,2,3,4].filter(v=>gcd(v,m)===1)),-m);break;
        }
        case 4701:q=cross(1,-b,1,-d,k);break;
        case 4702:q=cross(1,choose([2,4,6,8]),choose([3,5,7]),-2,-4);break;
        case 4703:q=cross(1,-b,2,choose([3,5,7]),k);break;
        case 4704:case 4705:q=another(i-4);break;
        case 4800:q=verify(false);break;
        case 4801:q=verifyPositive();break;
        case 4802:q=verifyProduct();break;
        case 4803:q=verifyFraction();break;
        case 4808:q=cross(k,-coprime(k,3),1,d);break;
        case 4810:q=cross(3,choose([1,2,4]),2,-choose([3,5,7]),-12);break;
        case 4811:q=cross(1,b,3,-choose([1,2,4,5]),k);break;
        case 4812:q=another(2);break;
        default:throw Error('缺少題型 '+page+' / '+i);
      }
    }while(!q||new Set(q.options.map(o=>o.text)).size!==4);
    return q;
  }


  const history = new Map();
  let total=0, hits=0;
  function fresh(i){
    const slot=activePage*100+i;
    const recent=history.get(slot)||[];
    let q,key;
    do {
      q=make(i);
      key=q.prompt+q.math+q.answer;
    } while(recent.includes(key));
    history.set(slot,[key,...recent.slice(0,4)]);
    return q;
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
        '<div class="qstem"><h3>'+typeset(q.prompt)+'</h3>'+(q.math?'<div class="qmath">'+typeset(q.math)+'</div>':'')+'</div>'+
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
        if(finished)return;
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
  return {open,make};
})();


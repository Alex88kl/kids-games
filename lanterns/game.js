{
const GAMES=['clock','bake','shop','brick','cat','post'],ROUND=5,LANGS={ru:'Рус',en:'Eng',vi:'Việt'};
const LOOK={clock:{host:'owl',wall:'#f2b437',skirt:'#c98516',floor:'#a8662a'},bake:{host:'bear',wall:'#f49a8c',skirt:'#d1685f',floor:'#a14b45'},shop:{host:'rabbit',wall:'#7cc7b8',skirt:'#449385',floor:'#a8662a'},
 brick:{host:'beaver',wall:'#f7d9a0',skirt:'#d8a65a',floor:'#b98a52'},cat:{host:'cat',wall:'#8f8bd6',skirt:'#5f5aae',floor:'#4a3a78'},post:{host:'dog',wall:'#8cc3ea',skirt:'#4f8fbf',floor:'#a8662a'}};

/* ---------- память ---------- */
const load=()=>{try{return JSON.parse(localStorage.getItem('lanterns-v1'))||{}}catch{return {}}};
const old=load(),S={lang:WORDS[old.lang]?old.lang:'ru',sound:old.sound!==false,won:old.won&&typeof old.won==='object'?old.won:{}};
const save=()=>{try{localStorage.setItem('lanterns-v1',JSON.stringify(S))}catch{}};
const W=k=>WORDS[S.lang][k],total=()=>GAMES.reduce((s,g)=>s+[1,2,3].filter(l=>S.won[g+l]).length,0);
let st=null; // текущая игра; null, когда на экране город

/* ---------- звук: только записанный женский голос, фраза собирается из кусочков ---------- */
let ac,src=[],run=0;const buf={};
const ctx=()=>{ac??=new (window.AudioContext||window.webkitAudioContext)();try{navigator.audioSession.type='playback'}catch{}if(ac.state!=='running')ac.resume?.().catch?.(()=>{});return ac};
const tone=(fs,d=.12)=>{if(!S.sound)return;try{ctx();fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+i*d;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.15,a);g.gain.exponentialRampToValueAtTime(.001,a+d*1.9);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d*2)})}catch{}};
const file=f=>{const l=f.slice(0,2);for(const k in buf)if(k.slice(0,2)!==l)delete buf[k];
 return buf[f]??=fetch(`audio/${f}.mp3?v=1`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((a,z)=>ctx().decodeAudioData(b,a,z))).catch(()=>{delete buf[f]})};
const hush=()=>{run++;for(const s of src)try{s.stop()}catch{}src=[]};
const say=async(...keys)=>{hush();if(!S.sound)return;try{ctx();const id=run,l=S.lang;keys=keys.flat().filter(Boolean);
 const bs=await Promise.all(keys.map(k=>file(/^s\d/.test(k)?`${l}-${k}`:l)));if(id!==run)return;let at=ac.currentTime+.05;
 keys.forEach((k,i)=>{const c=/^s\d/.test(k)?[0,bs[i]?.duration]:CLIPS[l][k];if(!bs[i]||!c)return;const s=ac.createBufferSource();s.buffer=bs[i];s.connect(ac.destination);s.start(at,c[0],c[1]);src.push(s);at+=c[1]+(/\./.test(k)?.16:.04)})}catch{}};
const n=x=>'n'+x,tk=m=>{const h=Math.floor(m/60)||12,q=m%60;return q%15?[S.lang==='ru'&&h===1?'':n(h),S.lang==='vi'?'gio':'',n(q),S.lang==='vi'?'phut':'']:[`t${h}:${q}`]};

/* ---------- рисунки ---------- */
const svg=(b,vb='0 0 100 100',c='',a='')=>`<svg viewBox="${vb}" class="${c}" ${a} aria-hidden="true">${b}</svg>`,pic=(i,alt='')=>`<img src="img/${i}.svg" alt="${alt}" draggable="false">`;
const LC=[['#ff5a4f','#d63a3a'],['#ffc83d','#ef9f1f'],['#ff8fb1','#e2608b'],['#6fd3b8','#37a88b'],['#ff9142','#e06a1e'],['#b7a4ff','#8d75e6']];
const lampG=(i,on)=>{const[a,b]=on?LC[i%6]:['#7c5570','#664260'];return `${on?`<circle cx="50" cy="56" r="58" fill="${a}" opacity=".28"/>`:''}<path d="M50 0V16" stroke="#3a1230" stroke-width="4"/><rect x="34" y="14" width="32" height="9" rx="3" fill="#3a1230"/><path d="M34 23Q4 32 6 57 8 82 34 90H66Q92 82 94 57 96 32 66 23Z" fill="${a}"/><path d="M66 23Q96 32 94 57 92 82 66 90H56Q78 60 56 23Z" fill="${b}"/><path d="M42 23Q22 56 42 90M58 23Q78 56 58 90M50 23V90" stroke="${b}" stroke-width="3" fill="none"/>${on?'<ellipse cx="42" cy="56" rx="13" ry="22" fill="#fff" opacity=".5"/>':''}<rect x="34" y="89" width="32" height="8" rx="3" fill="#3a1230"/><path d="M42 97V118M50 97V124M58 97V118" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`};
const lamp=(i,on,st='',c='')=>`<span class="lamp ${c}" style="${st}">${svg(lampG(i,on),'0 0 100 126')}</span>`;
const TOP={
 clock:'<path d="M58 84V34L100 4 142 34V84Z" fill="#e0941d"/><path d="M46 38 100-4 154 38 146 46 100 12 54 46Z" fill="#8f3a2e"/><circle cx="100" cy="52" r="25" fill="#fff6e6" stroke="#8f3a2e" stroke-width="5"/><path d="M100 36V52L111 60" stroke="#3a1230" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 bake:'<path d="M138 78V22H162V78Z" fill="#b5483f"/><path d="M134 16H166V28H134Z" fill="#8c322c"/><path d="M150 8Q136-2 150-14 164-24 152-38" stroke="#ffe3cf" stroke-width="9" fill="none" stroke-linecap="round" opacity=".7"/>',
 shop:'<path d="M100 76V6" stroke="#3a1230" stroke-width="5"/><path d="M100 6 146 18 100 32Z" fill="#ff5a4f"/>',
 brick:'<path d="M52 80V-26M52-20H176M52 4 90-20M150-20V16" stroke="#f0a818" stroke-width="8" fill="none"/><path d="M132 16H168V36H132Z" fill="#c8452f"/><path d="M132 26H168M150 16V26" stroke="#ffd9b8" stroke-width="3"/>',
 cat:'<circle cx="104" cy="28" r="22" fill="#cfeaf5" stroke="#3a1230" stroke-width="8"/><path d="M120 46 142 74" stroke="#3a1230" stroke-width="11" stroke-linecap="round"/>',
 post:'<path d="M62 14H138V66H62Z" fill="#fff6e6" stroke="#d64545" stroke-width="6"/><path d="M64 17 100 45 136 17" stroke="#d64545" stroke-width="6" fill="none"/>'};
const WALL={clock:['#f6bd45','#dc9826'],bake:['#f08573','#cf5f52'],shop:['#54b39f','#37907e'],brick:['#e9b25f','#cb8d3a'],cat:['#7d78cc','#5d57ab'],post:['#5fa9dc','#3f86ba']};
const house=(g,i)=>{const[a,b]=WALL[g],aw={bake:['#fff6e6','#d1433f'],shop:['#ffc83d','#ff6d5a']}[g],w=[1,2,3].some(l=>S.won[g+l]);
 return svg(`${TOP[g]}<path d="M16 100H184V330H16Z" fill="${a}"/><path d="M150 100H184V330H150Z" fill="${b}"/>
 <path d="M4 112Q22 96 30 74H170Q178 96 196 112Z" fill="#a5402f"/><path d="M4 112Q22 96 30 74H44Q38 96 24 112ZM62 112Q68 92 72 74H88Q86 92 84 112ZM116 112Q114 92 112 74H128Q132 92 138 112Z" fill="#c4573f"/><path d="M2 110H198V120H2Z" fill="#7c2c22"/>
 <circle cx="100" cy="207" r="41" fill="${w?'#ffe08a':'#4b1a45'}"/><circle cx="100" cy="207" r="41" fill="none" stroke="#7c2c22" stroke-width="7"/><image href="img/${LOOK[g].host}.svg" x="68" y="${g==='clock'?172:177}" width="64" height="64"/>
 ${aw?`<path d="M26 256H174L184 280H16Z" fill="${aw[0]}"/>${[0,1,2,3].map(j=>`<path d="M${26+j*37} 256h18.5L${j*42+37} 280H${16+j*42}Z" fill="${aw[1]}"/>`).join('')}`:''}
 <path d="M72 330V${aw?284:276}Q72 262 100 262 128 262 128 ${aw?284:276}V330Z" fill="#7c2c22"/><path d="M80 330V282Q82 270 98 270V330ZM102 330V270Q118 270 120 282V330Z" fill="#a5402f"/>${aw?`<path d="M26 256H174L184 280H16Z" fill="${aw[0]}"/>${[0,1,2,3].map(j=>`<path d="M${26+j*37} 256h18.5L${j*42+37} 280H${16+j*42}Z" fill="${aw[1]}"/>`).join('')}`:`<path d="M28 272H56V306H28ZM144 272H172V306H144Z" fill="${w?'#ffe08a':'#4b1a45'}" stroke="#7c2c22" stroke-width="5"/>`}
 ${[1,2,3].map(l=>`<g transform="translate(${l*56-31},118) scale(.37)">${lampG(i+l,!!S.won[g+l])}</g>`).join('')}`,'0 -46 200 376')};
const spk=on=>svg(`<path d="M10 36H30L54 16V84L30 64H10Z" fill="currentColor"/>${on?'<path d="M67 34Q79 50 67 66M79 20Q101 50 79 80" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>':'<path d="M68 36 92 64M92 36 68 64" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>'}`);
const homeI=svg('<path d="M50 10 6 50H18V88H42V62H58V88H82V50H94Z" fill="currentColor"/>'),tick=svg('<path d="M18 54 42 78 84 24" stroke="currentColor" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),back=svg('<path d="M36 20H92V80H36L8 50Z" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/><path d="M52 38 74 62M74 38 52 62" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>');
const CC={1:['#c97b46','#a35c2c','#fff'],2:['#d99a5e','#b0713a','#3a1230'],5:['#c9d1da','#98a4b1','#3a1230'],10:['#ffd35c','#e0a21c','#3a1230'],20:['#ffb52e','#d6761a','#3a1230'],50:['#7fd6b4','#3f9f7d','#3a1230'],100:['#ff9d8f','#d1544a','#3a1230']};
const coin=v=>{const[a,b,c]=CC[v];return svg(`<circle cx="50" cy="53" r="46" fill="${b}"/><circle cx="50" cy="49" r="46" fill="${a}"/><circle cx="50" cy="49" r="36" fill="none" stroke="${b}" stroke-width="4"/><text x="50" y="61" fill="${c}">${v}</text>`)};
const clockFace=(m,drag)=>{const a=m%60*6,h=m/2,p=(r,g)=>[120+r*Math.sin(g*Math.PI/180),120-r*Math.cos(g*Math.PI/180)].map(x=>x.toFixed(1)).join(' ');
 return svg(`<circle cx="120" cy="124" r="114" fill="#0000002e"/><circle cx="120" cy="120" r="114" fill="#8f3a2e"/><circle cx="120" cy="120" r="102" fill="#fff6e6"/>${Array.from({length:60},(_,i)=>`<path d="M${p(i%5?96:92,i*6)}L${p(100,i*6)}" stroke="#3a1230" stroke-width="${i%5?1.5:4}"/>`).join('')}${Array.from({length:12},(_,i)=>`<text x="${p(77,(i+1)*30).split(' ')[0]}" y="${+p(77,(i+1)*30).split(' ')[1]+8}">${i+1}</text>`).join('')}
 <path d="M120 120L${p(50,h)}" stroke="#d63a3a" stroke-width="12" stroke-linecap="round"/><path d="M120 120L${p(88,a)}" stroke="#2b5fb8" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="120" r="9" fill="#3a1230"/>`,'0 0 240 240','clock'+(drag?' drag':''),drag?'id="clock"':'')};
const colon=()=>S.lang==='en'?'÷':':';
const rich=s=>s.replace(/\[(\w+)\]/g,(_,i)=>pic(i));

/* ---------- задания ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const some=(a,c)=>mix([a,...mix([...new Set(c)].filter(x=>x!==a)).slice(0,3)]);
const day=m=>((m%720)+720)%720,hm=m=>`${Math.floor(day(m)/60)||12}:${String(day(m)%60).padStart(2,'0')}`;
const COINS=[[1,2,5,10],[1,2,5,10,20],[1,2,5,10,20,50]],TOYS=['teddy','kite','ball','yoyo','drum','robot','guitar','rocket','crown','puzzle','scooter','umbrella'];
// Пирамида из s рядов: ряд 0 нижний. Тройка: верх, левый и правый под ним
const pyramid=(s,lo,hi,top,blanks)=>{for(;;){const rows=[Array.from({length:s},()=>R(lo,hi))];for(let r=1;r<s;r++)rows.push(rows[r-1].slice(1).map((x,i)=>x+rows[r-1][i]));
  if(rows[s-1][0]>top)continue;const v={},tri=[];rows.forEach((w,r)=>w.forEach((x,i)=>{v[r+'-'+i]=x;if(r)tri.push([`${r}-${i}`,`${r-1}-${i}`,`${r-1}-${i+1}`])}));
  const open=mix(Object.keys(v)).slice(0,blanks),need=new Set(open),order=[];
  for(let go=true;go&&need.size;){go=false;for(const t of tri){const u=t.filter(c=>need.has(c));if(u.length===1){order.push([u[0],t]);need.delete(u[0]);go=true}}}
  if(!need.size&&!(blanks>2&&open.every(c=>c[0]!=='0')))return{rows,v,tri,order}}};
const dig=x=>[Math.floor(x/10),x%10];
const CLUE={gt:(x,a)=>x>a,lt:(x,a)=>x<a,even:x=>x%2===0,odd:x=>x%2===1,same:x=>x>9&&dig(x)[0]===dig(x)[1],has:(x,a)=>String(x).includes(a),sum:(x,a)=>dig(x)[0]+dig(x)[1]===a,tens:x=>dig(x)[0]>dig(x)[1],ones:x=>dig(x)[0]<dig(x)[1]};
const detective=l=>{const[c,k,lo,hi]=[[6,2,5,30],[8,3,10,99],[10,3,10,99]][l-1];for(;;){
  const doors=new Set();while(doors.size<c)doors.add(R(lo,hi));const d=[...doors],a=pick(d);
  const kinds=mix(l===1?['gt','lt','has','even','odd']:l===2?['gt','lt','has','even','odd','tens','ones','same']:['sum','has','even','odd','tens','ones','gt','lt']).slice(0,k);
  if(kinds.includes('tens')&&kinds.includes('ones')||kinds.includes('even')&&kinds.includes('odd'))continue;if(l===3&&!kinds.includes('sum'))continue;
  const cl=kinds.map(t=>[t,t==='gt'?Math.max(1,a-R(1,l===1?6:20)):t==='lt'?Math.min(100,a+R(1,l===1?6:20)):t==='has'?+pick([...String(a)]):t==='sum'?dig(a)[0]+dig(a)[1]:null]);
  const fit=cs=>d.filter(x=>cs.every(([t,v])=>CLUE[t](x,v)));if(!cl.every(([t,v])=>CLUE[t](a,v)))continue;
  if(fit(cl).length===1&&cl.every((_,i)=>fit(cl.filter((_,j)=>j!==i)).length>1))return{k:'cat',a,d,cl,out:[]}}};
const make={
 clock(l){const r=Math.random();
  if(l===1&&r<.5||l===2&&r<.4){const m=l===1?day(R(1,12)*60+pick([0,15,30,45])):day(R(2,11)*60+pick([5,10,20,25,35,40,50,55].slice(1))),h=Math.floor(m/60)||12,q=m%60; // путаница стрелок, часа и минут
   return{k:'read',m,a:hm(m),o:some(hm(m),[hm(m+60),hm(m-60),hm(m+(q>30?-30:30)),hm((Math.round(q/5)||12)%12*60+h%12*5)])}}
  if(l<3)return{k:'set',a:hm(R(0,11)*60+(l===1?pick([0,30]):pick([15,30,45]))||360),m:0,s:l===1?30:15};
  const d=pick([60,120,180,30,15,-60]),m=R(0,47)*15;return{k:'later',m,d,s:15,m0:m,a:hm(m+d),o:some(hm(m+d),[hm(m-d),hm(m+d+60),hm(m+d-60),hm(m+d+30)])}},
 bake(l){const r=Math.random();
  if(l<3&&r<.6){const p=l===1?R(2,3):R(3,5),e=l===1?R(3,5):R(3,p===5?4:5);return{k:'share',x:p*e,p,a:e,put:Array(p).fill(0)}}
  if(l<3){const x=l===1?R(2,4):R(3,6),y=l===1?R(3,5):R(4,6),a=x*y;return{k:'count',x,y,a,o:some(a,[a+x,a-x,a+y,a-y,x+y,a+1].filter(v=>v>0))}}
  if(r<.6){const x=R(3,5),y=R(4,7);return{k:'hide',x,y,a:x*y}}
  const y=pick([3,4,5,6]),a=R(3,y===6?4:6);return{k:'box',x:y*a,y,a}},
 shop(l){const t=mix(TOYS);
  if(l===1){const a=R(11,29);return{k:'pay',t:[t[0]],p:[a],a,put:[]}}
  if(l===2){const p=[R(12,35),R(6,29)];return{k:'two',t:[t[0],t[1]],p,a:p[0]+p[1],put:[]}}
  const g=pick([20,50,50,100]),p=R(g===20?6:g===50?21:41,g-3);return{k:'change',t:[t[0]],p:[p],g,a:g-p,put:[]}},
 brick(l){const p=l===1?pyramid(3,2,9,30,3):l===2?pyramid(3,5,19,60,3):pyramid(4,2,12,99,4);return{k:'brick',...p,done:[],now:p.order[0][0]}},
 cat:detective,
 post(l){let i;do i=(l-1)*12+R(0,11);while(st.seen.has('post'+i));st.seen.add('post'+i);return{k:'post',i,a:STORIES[i].a}}};
const sig=q=>JSON.stringify([q.k,q.a,q.x,q.y,q.d,q.p,q.i,q.v]);
const nextQ=()=>{let q,i=0;do q=make[st.g](st.l);while(st.seen.has(sig(q))&&++i<40);st.seen.add(sig(q));Object.assign(st,{q,no:[],typed:'',done:false,msg:'',ok:false,miss:false,shake:''})};

/* ---------- что говорит и показывает ---------- */
const key={read:'clock.read',set:'clock.set',share:'bake.share',count:'bake.count',hide:'bake.hide',box:'bake.box',pay:'shop.pay',two:'shop.two',change:'shop.change',brick:'brick.ask',cat:'cat.ask'};
const mins=s=>{const[h,m]=s.split(':');return h%12*60+ +m};
const clueSay=([t,v])=>['c.'+t,v===null?'':n(v)],clueText=([t,v])=>W('c.'+t)+(v===null?'':' '+v);
const askKeys=q=>q.k==='post'?['s'+q.i]:q.k==='later'?['clock.now',...tk(q.m0),'clock.'+q.d]:[key[q.k],...(q.k==='set'?tk(mins(q.a)):q.k==='cat'?q.cl.flatMap(clueSay):[])];
const askText=q=>q.k==='later'?`${W('clock.now')} ${hm(q.m0)}. ${W('clock.'+q.d)}`:q.k==='post'?W('story'):W(key[q.k]);
const tell=q=>({read:()=>tk(q.m),set:()=>tk(mins(q.a)),later:()=>tk(mins(q.a)),share:()=>[n(q.x),'div',n(q.p),'eq',n(q.a)],count:()=>[n(q.x),'times',n(q.y),'eq',n(q.a)],hide:()=>[n(q.x),'times',n(q.y),'eq',n(q.a)],box:()=>[n(q.x),'div',n(q.y),'eq',n(q.a)],
 pay:()=>[n(q.a)],two:()=>[n(q.p[0]),'plus',n(q.p[1]),'eq',n(q.a)],change:()=>[n(q.g),'minus',n(q.p[0]),'eq',n(q.a)],brick:()=>[],cat:()=>[n(q.a)],post:()=>[n(q.a)]})[q.k]();
const shown=q=>({read:()=>q.a,set:()=>q.a,later:()=>q.a,share:()=>`${q.x} ${colon()} ${q.p} = ${q.a}`,count:()=>`${q.x} × ${q.y} = ${q.a}`,hide:()=>`${q.x} × ${q.y} = ${q.a}`,box:()=>`${q.x} ${colon()} ${q.y} = ${q.a}`,pay:()=>String(q.a),two:()=>`${q.p[0]} + ${q.p[1]} = ${q.a}`,change:()=>`${q.g} − ${q.p[0]} = ${q.a}`,brick:()=>'',cat:()=>String(q.a),post:()=>{const h=STORIES[q.i].h;return /^[\d +−()]+$/.test(h)?`${h} = ${q.a}`:String(q.a)}})[q.k]();
const hop=(a,b)=>{const out=[a];while(a<b){a=a%10?Math.min(b,a+10-a%10):Math.min(b,a+Math.max(10,Math.floor((b-a)/10)*10));out.push(a)}return out.join(' → ')}; // 37 → 40 → 50
const hint=q=>({read:()=>W('clock.hint'),set:()=>W('clock.hint'),later:()=>'',share:()=>W('bake.uneven'),count:()=>Array(q.x).fill(q.y).join(' + '),hide:()=>Array(q.x).fill(q.y).join(' + '),box:()=>[1,2,3].map(i=>i*q.y).join(', ')+' … '+q.x,
 pay:()=>'',two:()=>`${q.p[0]} + ${q.p[1]}`,change:()=>hop(q.p[0],q.g),post:()=>STORIES[q.i].h})[q.k]?.()||'';

/* ---------- экраны ---------- */
const app=document.getElementById('app');
const soundBtn=()=>`<button class="ico" id="sound" data-do="sound" aria-pressed="${S.sound}" aria-label="${W('sound')}">${spk(S.sound)}</button>`;
const homeView=()=>{const c=total(),y=x=>14+44*4*(x*3%1)*(1-x*3%1);
 return `<div class="town"><div class="moon"></div><div class="bar"><div class="pill">${Object.entries(LANGS).map(([k,v])=>`<button id="lang-${k}" data-lang="${k}" lang="${k}" aria-pressed="${S.lang===k}">${v}</button>`).join('')}</div>${soundBtn()}</div>
 <div class="head"><h1>${W('title')}</h1><p>${W('lit')}: ${c} / 18</p></div>
 <div class="garland">${svg('<path d="M0 14Q16.7 102 33.3 14 50 102 66.7 14 83.3 102 100 14" stroke="#3a1230" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/>','0 0 100 84','','preserveAspectRatio="none"')}${Array.from({length:18},(_,i)=>{const x=(i+.5)/18;return lamp(i,i<c,`left:${x*100}%;top:${y(x)}px`)}).join('')}</div>
 <div class="street">${GAMES.map((g,i)=>`<button class="house" id="house-${g}" data-game="${g}">${house(g,i)}<span class="sign" style="display:block"><b>${W('g')[g]}</b><small>${W('s')[g]}</small></span></button>`).join('')}</div>
 <div class="river">${Array.from({length:14},(_,i)=>`<i style="left:${i*37%96}%;top:${12+i*29%80}%;width:${40+i*23%90}px"></i>`).join('')}${Array.from({length:c},(_,i)=>lamp(i,true,`left:${3+i*5.2}%;top:${10+i*31%42}%;animation-delay:-${i*.7}s`,'bob')).join('')}</div></div>`};
const pad=()=>`<div class="pad">${[1,2,3,4,5,6,7,8,9].map(d=>`<button id="pad-${d}" data-key="${d}">${d}</button>`).join('')}<button id="pad-x" data-key="x" aria-label="${W('clear')}">${back}</button><button id="pad-0" data-key="0">0</button><button class="ok" id="pad-ok" data-key="ok" aria-label="${W('done')}">${tick}</button></div>`;
const slot=()=>`<span class="slot ${st.shake?'no':''} ${st.done?'yes':''}">${st.done?st.q.a:st.typed||'?'}</span>`;
const opts=q=>`<div class="opts">${q.o.map((v,i)=>`<button class="opt ${st.no.includes(v)?'no':''} ${st.done&&String(v)===String(q.a)?'yes':''}" id="opt-${i}" data-opt="${v}">${v}</button>`).join('')}</div>`;
const doneBtn=(on=true)=>st.done?'':`<button class="go" id="check" data-do="check" ${on?'':'disabled'}>${W('done')}</button>`;
const buns=(x,y,it='bun')=>`<div class="grid" style="grid-template-columns:repeat(${y},minmax(0,1fr))">${Array(x*y).fill(pic(it)).join('')}</div>`;
const put=q=>q.put.reduce((a,b)=>a+b,0);
const view={
 read:q=>`<div class="two">${clockFace(q.m)}<div class="side">${opts(q)}</div></div>`,
 set:q=>`<div class="two">${clockFace(q.m,true)}<div class="side"><div class="time">${q.a}</div>${st.done?'':`<div class="opts" style="display:flex"><button class="go alt" id="h" data-turn="60">${W('hour')}</button>${`<button class="go alt" id="m" data-turn="${q.s}">${q.s===30?W('quarter').replace('15','30'):W('quarter')}</button>`}</div>`}${doneBtn()}</div></div>`,
 later:q=>`<div class="two">${clockFace(q.m,true)}<div class="side">${opts(q)}</div></div>`,
 share:q=>`<div class="jar">${Array(q.x-put(q)).fill(pic('cookie')).join('')}</div><div class="plates" style="--p:${q.p}">${q.put.map((c,i)=>`<button class="plate ${st.shake?'no':''}" id="plate-${i}" data-plate="${i}" aria-label="${c}">${Array(c).fill(pic('cookie')).join('')}${st.miss||st.done?`<u>${c}</u>`:''}</button>`).join('')}</div>${doneBtn(put(q)===q.x)}`,
 count:q=>`<div class="tray" style="max-width:max(230px,calc((100dvh - 575px)*${(q.y/q.x).toFixed(2)}))">${buns(q.x,q.y)}</div>${opts(q)}`,
 hide:q=>`<div class="two"><div class="tray">${buns(q.x,q.y)}${st.done?'':`<div class="towel" style="left:${100/q.y+3}%;top:${100/q.x+3}%;right:-3%;bottom:-4%"></div>`}</div><div class="side"><div class="eq">${q.x} × ${q.y} = ${slot()}</div>${pad()}</div></div>`,
 box:q=>`<div class="two"><div class="side"><div class="jar" style="background:#7b8590">${Array(q.x).fill(pic('bun')).join('')}</div><div class="boxy" style="grid-template-columns:repeat(${q.y>4?3:q.y===4?2:3},1fr)">${'<s></s>'.repeat(q.y)}</div><b>${W('box')}: ${q.y}</b></div><div class="side"><div class="eq">${q.x} ${colon()} ${q.y} = ${slot()}</div>${pad()}</div></div>`,
 pay:q=>`<div class="goods">${q.t.map((t,i)=>`<div class="good">${pic(t)}<b>${q.p[i]}</b></div>`).join('+')}${q.k==='change'?`<div class="good" style="font-size:22px">${W('paid')}<br><span class="coin" style="display:block;margin:4px auto 0;width:92px">${coin(q.g)}</span></div>`:''}</div>
  <div class="till">${q.put.map((c,i)=>`<button class="coin" id="in-${i}" data-take="${i}" aria-label="${c}">${coin(c)}</button>`).join('')}${(q.k==='pay'||st.miss||st.done)&&q.put.length?`<span class="tag">${W('sum')}: ${put(q)}</span>`:''}</div>
  ${st.done?'':`<div class="coins">${COINS[st.l-1].map(c=>`<button class="coin" id="coin-${c}" data-coin="${c}" aria-label="${c}">${coin(c)}</button>`).join('')}</div>`}${doneBtn(q.put.length>0)}`,
 brick:q=>{const h=st.miss&&!st.done?q.tri.filter(t=>t.includes(q.now)&&t.every(c=>c===q.now||known(q,c)))[0]||[]:[];
  return `<div class="two"><div class="wallb" style="--w:${Math.floor(100/q.rows.length)-2}%">${[...q.rows].map((w,r)=>`<div>${w.map((v,i)=>{const c=r+'-'+i,b=q.order.some(o=>o[0]===c),ok=known(q,c),now=c===q.now&&!st.done;return `<button class="brick ${b?ok?'won':'q':''} ${now?'now':''} ${h.includes(c)&&!now?'hint':''} ${now&&st.shake?'no':''}" id="b-${c}" data-brick="${c}" ${b&&!ok?'':'tabindex="-1"'}>${ok?v:now&&st.typed?st.typed:'?'}</button>`}).join('')}</div>`).reverse().join('')}</div>${pad()}</div>`},
 cat:q=>`<div class="clues">${q.cl.map((c,i)=>`<button class="clue ${st.shake==='c'+i?'no':''}" id="clue-${i}" data-clue="${i}">${spk(true)}${clueText(c)}</button>`).join('')}</div><div class="doors" style="--c:${q.d.length===6?6:q.d.length/2}">${q.d.map((v,i)=>`<button class="door ${q.out.includes(v)?'no':''} ${st.done&&v===q.a?'yes':''}" id="door-${i}" data-door="${v}" style="--d:${['#c8452f','#1f7a4d','#2b5fb8','#b0467c','#a8662a'][i%5]}">${st.done&&v===q.a?pic('kitten'):''}<span>${v}</span></button>`).join('')}</div>`,
 post:q=>{const s=STORIES[q.i];return `<div class="two"><div class="letter"><div class="pics">${s.e.map(e=>pic(e)).join('')}</div><p>${s[S.lang]}</p></div><div class="side">${slot()}${pad()}</div></div>`}};
view.two=view.change=view.pay;
const known=(q,c)=>q.done.includes(c)||!q.order.some(o=>o[0]===c);
const playView=()=>{const{q,g,l}=st,L=LOOK[g];return `<div class="room" style="--wall:${L.wall};--skirt:${L.skirt};--floor:${L.floor}"><div class="bar"><button class="ico" id="home" data-do="home" aria-label="${W('home')}">${homeI}</button><div class="pill" role="group" aria-label="${W('level')}">${[1,2,3].map(x=>`<button id="lvl-${x}" data-level="${x}" aria-label="${W('level')} ${x}" aria-pressed="${x===l}">${x}</button>`).join('')}</div><div class="lamps">${Array.from({length:ROUND},(_,i)=>`<span>${svg(lampG(i,i<st.i||i===st.i&&(st.done||st.end)),'0 0 100 126')}</span>`).join('')}</div>${soundBtn()}</div>
 ${st.end?`<div class="end"><div class="prize pop">${svg(lampG(GAMES.indexOf(g)+l,true),'-10 0 120 126')}</div><h2>${W(total()===18?'all':'won')}</h2><p>${W('first')(st.good,ROUND)}</p><div class="opts">${l<3?`<button class="go" id="harder" data-level="${l+1}">${W('harder')}</button>`:''}<button class="go alt" id="again" data-level="${l}">${W('again')}</button><button class="go alt" id="town" data-do="home">${W('home')}</button></div></div>`
 :`<div class="stage"><div class="ask">${pic(L.host)}<div class="bubble"><h2 id="ask" tabindex="-1">${askText(q)}</h2><button class="say" id="say" data-do="listen" aria-label="${W('listen')}">${spk(true)}</button></div></div><div class="scene">${view[q.k](q)}</div><div class="foot"><div class="msg ${st.ok?'ok':''}" aria-live="polite">${rich(st.msg)}</div>${st.done?`<button class="go pop" id="next" data-do="next">${W('next')}</button>`:''}</div></div>`}</div>`};
const draw=()=>{document.documentElement.lang=S.lang;document.title=W('title');const f=document.activeElement?.id;app.innerHTML=st?playView():homeView();if(f)document.getElementById(f)?.focus({preventScroll:true})};

/* ---------- ход игры ---------- */
const start=(g,l)=>{st={g,l,i:0,good:0,seen:new Set(),end:false};nextQ();draw();scrollTo(0,0);say(askKeys(st.q))};
const right=()=>{const q=st.q;st.done=st.ok=true;st.typed='';if(!st.miss)st.good++;const y='yes'+R(1,4);st.msg=`${W(y)} ${shown(q)}`;tone([523,659,784,1047]);draw();document.getElementById('next')?.scrollIntoView({block:'nearest'});say(y,tell(q))};
const wrong=(k='no',text=W(k),more=[])=>{st.miss=true;const h=hint(st.q);st.msg=text+(h&&h!==text?` &nbsp; ${h}`:'');st.shake=st.shake||'x';tone([300,240]);draw();st.shake='';say(k,more)};
const guess=v=>{const q=st.q;if(st.done)return;if(String(v)===String(q.a))return right();if(q.o)st.no.push(v);st.typed='';wrong('no',W('no'),q.k==='read'?['clock.hint']:[])};
const enter=()=>{const q=st.q;if(st.done||!st.typed)return;if(q.k!=='brick')return guess(+st.typed);
 if(+st.typed===q.v[q.now]){q.done.push(q.now);st.typed='';st.msg='';if(q.done.length===q.order.length)return right();q.now=q.order.find(o=>!known(q,o[0])&&o[1].every(c=>c===o[0]||known(q,c)))[0];tone([659,880]);draw();say(n(q.v[q.done.at(-1)]))}
 else{st.typed='';const t=q.tri.find(t=>t.includes(q.now)&&t.every(c=>c===q.now||known(q,c)));wrong('no',W('no')+(t?` &nbsp; ${t.slice(1).map(c=>c===q.now?'?':q.v[c]).join(' + ')} = ${t[0]===q.now?'?':q.v[t[0]]}`:''))}};
const check=()=>{const q=st.q;if(st.done)return;
 if(q.k==='set')return hm(q.m)===q.a?right():wrong('no',W('no'),['clock.hint']);
 if(q.k==='share')return q.put.every(c=>c===q.a)?right():wrong('bake.uneven');
 const s=put(q);return s===q.a?right():wrong(s<q.a?'shop.more':'shop.less')};
const type=k=>{if(!st||st.end||st.done||!document.querySelector('.pad'))return;if(k==='ok')return enter();st.typed=k==='x'?st.typed.slice(0,-1):(st.typed+k).replace(/^0(?=\d)/,'').slice(0,3);tone([520],.05);draw()};
const act={home(){hush();st=null;draw();scrollTo(0,0)},sound(){S.sound=!S.sound;save();hush();draw();if(S.sound)say(st&&!st.end?askKeys(st.q):'title')},listen(){say(askKeys(st.q))},check,
 next(){if(++st.i<ROUND){nextQ();draw();scrollTo(0,0);say(askKeys(st.q));return}st.i=ROUND;st.end=true;S.won[st.g+st.l]=1;save();draw();scrollTo(0,0);tone([523,659,784,1047,1319],.15);say(total()===18?'all':'won')}};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,q=st?.q;
 if(d.do)act[d.do]();
 else if(d.lang){S.lang=d.lang;save();draw();say('title')}
 else if(d.game)start(d.game,[1,2,3].find(l=>!S.won[d.game+l])||3);
 else if(d.level)start(st.g,+d.level);
 else if(d.key)type(d.key);
 else if(d.clue)say(clueSay(q.cl[d.clue]));
 else if(!q||st.done)return;
 else if(d.opt)guess(d.opt);
 else if(d.turn){q.m=day(q.m+ +d.turn);tone([600],.05);draw()}
 else if(d.plate){const i=+d.plate;if(e.target.closest('img')&&put(q)===q.x&&q.put[i]){q.put[i]--;tone([330],.07)}else if(put(q)<q.x&&q.put[i]<9){q.put[i]++;tone([440+q.put[i]*40],.07)}else if(q.put[i]){q.put[i]--;tone([330],.07)}st.msg='';draw()}
 else if(d.coin){if(q.put.length<14)q.put.push(+d.coin);tone([880,1320],.05);st.msg='';draw()}
 else if(d.take){q.put.splice(+d.take,1);tone([500],.06);st.msg='';draw()}
 else if(d.brick){if(!known(q,d.brick)){q.now=d.brick;st.typed='';draw()}}
 else if(d.door){const v=+d.door;if(v===q.a)return right();if(q.out.includes(v))return;q.out.push(v);const i=q.cl.findIndex(([t,a])=>!CLUE[t](v,a));st.shake='c'+i;wrong('cat.no',W('cat.no'),clueSay(q.cl[i]))}});
addEventListener('keydown',e=>{if(/^\d$/.test(e.key))type(e.key);else if(e.key==='Backspace')type('x');else if(e.key==='Enter'&&st?.typed){e.preventDefault();type('ok')}});
/* стрелки часов можно тянуть пальцем: ближняя к пальцу стрелка едет за ним */
let hand=null;
const angle=e=>{const r=document.getElementById('clock').getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;return{a:(Math.atan2(x,-y)*180/Math.PI+360)%360,r:Math.hypot(x,y)/(r.width/2)}};
const gap=(a,b)=>Math.abs((a-b+540)%360-180);
app.addEventListener('pointerdown',e=>{if(!e.target.closest('#clock')||st.done)return;e.preventDefault();const p=angle(e),m=st.q.m;hand=p.r<.62&&gap(p.a,m/2)<=gap(p.a,m%60*6)?'h':'m'});
addEventListener('pointermove',e=>{if(!hand||!document.getElementById('clock'))return;const p=angle(e),q=st.q,was=q.m,s=q.s;
 if(hand==='h')q.m=day(Math.round((p.a-was%60/2)/30)*60+was%60);
 else{const t=Math.round(p.a/6/s)*s%60;let d=t-was%60;if(d>30)d-=60;if(d<-30)d+=60;if(Math.abs(d)<30||s===30)q.m=day(was+d)}
 if(q.m!==was){tone([700],.03);const o=document.getElementById('clock');o.innerHTML=clockFace(q.m,true).replace(/^<svg[^>]*>|<\/svg>$/g,'')}});
for(const x of['pointerup','pointercancel'])addEventListener(x,()=>hand=null);
draw();
}

{
const GAMES=['line','mir','bee','pnt','sec','cub'],LANGS={ru:'Рус',en:'Eng',vi:'Việt'};
const ROUNDS={line:[3,3,3],mir:[3,3,2],bee:[4,4,3],pnt:[3,3,2],sec:[3,3,2],cub:[5,5,5]};
const STICK=['cat','butterfly','rocket','strawberry','unicorn','fox','ladybug','panda','rainbow','cupcake','parrot','dinosaur','dog','koala','star','lion','dragon','crown'];
const C={r:'#e8443a',o:'#ff8a1f',y:'#ffc61a',g:'#35a853',b:'#2f7fe6',v:'#8a4fd0',p:'#ff7fb0',n:'#9a5b34',k:'#3a3f55'},HUE='robvgp';

/* ---------- память ---------- */
const KEY='notebook-v1',load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}},obj=o=>o&&typeof o==='object'?o:{};
const old=load(),S={lang:WORDS[old.lang]?old.lang:'ru',sound:old.sound!==false,won:obj(old.won),seen:obj(old.seen)};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const W=k=>WORDS[S.lang][k],has=(g,l)=>!!S.won[g+l],total=()=>GAMES.reduce((s,g)=>s+[1,2,3].filter(l=>has(g,l)).length,0),stick=(g,l)=>STICK[GAMES.indexOf(g)*3+l-1];
let st=null; // текущая игра; null, когда открыта главная страница

/* ---------- звук: только записанный женский голос ---------- */
let ac,src=[],run=0;const buf={};
const ctx=()=>{ac??=new (window.AudioContext||window.webkitAudioContext)();try{navigator.audioSession.type='playback'}catch{}if(ac.state!=='running')ac.resume?.().catch?.(()=>{});return ac};
const tone=(fs,d=.12,v=.12)=>{if(!S.sound)return;try{ctx();fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+i*d;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d*1.9);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d*2)})}catch{}};
const file=l=>{for(const k in buf)if(k!==l)delete buf[k];return buf[l]??=fetch(`audio/${l}.mp3?v=1`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((a,z)=>ctx().decodeAudioData(b,a,z))).catch(()=>{delete buf[l]})};
const hush=()=>{run++;for(const s of src)try{s.stop()}catch{}src=[]};
const say=async(...keys)=>{hush();if(!S.sound)return;try{ctx();const id=run,l=S.lang,b=await file(l);if(id!==run||!b)return;let at=ac.currentTime+.05;
 for(const k of keys){const c=k&&CLIPS[l][k];if(!c)continue;const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start(at,c[0],c[1]);src.push(s);at+=c[1]+.18}}catch{}};

/* ---------- рисуем «от руки»: одинаковое зерно даёт одинаковую дрожь линии ---------- */
const rnd=s=>()=>(s=(s*16807+11)%2147483647)/2147483647;
const f1=x=>+x.toFixed(1);
const stroke=(a,b,s,k=1)=>{const r=rnd(s*7919+13),L=Math.hypot(b[0]-a[0],b[1]-a[1]),j=n=>(r()-.5)*n*k,m=Math.min(3.4,L*.06);let o='';for(let i=0;i<2;i++)o+=`M${f1(a[0]+j(1.6))} ${f1(a[1]+j(1.6))}Q${f1((a[0]+b[0])/2+j(m*2))} ${f1((a[1]+b[1])/2+j(m*2))} ${f1(b[0]+j(1.6))} ${f1(b[1]+j(1.6))}`;return o};
const poly=(p,s,k)=>p.map((a,i)=>stroke(a,p[(i+1)%p.length],s+i,k)).join('');
const scrib=(x,y,w,h,c,s)=>{const r=rnd(s*131+7),n=Math.max(3,Math.round(h/7));let d='';for(let i=0;i<=n;i++)d+=`${i?'L':'M'}${f1(i%2?x+w-3-r()*3:x+3+r()*3)} ${f1(y+3+(h-6)*i/n)}`;return `<path d="M${x} ${y}h${w}v${h}h${-w}Z" fill="${c}" opacity=".42"/><path d="${d}" fill="none" stroke="${c}" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>`};
const svg=(b,vb='0 0 100 100',a='')=>`<svg viewBox="${vb}" ${a} aria-hidden="true">${b}</svg>`,pic=(i,alt='')=>`<img src="img/${i}.svg" alt="${alt}" draggable="false">`;
const im=(i,x,y,s)=>`<image href="img/${i}.svg" x="${x-s/2}" y="${y-s/2}" width="${s}" height="${s}"/>`;
const ink=(d,w=5,c='currentColor',a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const I={home:svg(ink('M12 52 50 16 88 52M24 44V86H76V44M42 86V62H58V86',8)),
 snd:on=>svg(ink('M12 38H30L52 18V82L30 62H12Z',8)+ink(on?'M68 36Q78 50 68 64M80 24Q98 50 80 76':'M68 38 92 62M92 38 68 62',8)),
 lamp:svg('<path d="M50 8C28 8 16 24 16 41 16 56 30 62 33 74H67C70 62 84 56 84 41 84 24 72 8 50 8Z" fill="#ffd23f"/>'+ink('M50 8C28 8 16 24 16 41 16 56 30 62 33 74H67C70 62 84 56 84 41 84 24 72 8 50 8ZM38 88H62',7)),
 back:svg(ink('M34 20 12 42 34 64M14 42H62Q88 42 88 64 88 84 62 84H40',9)),wipe:svg('<path d="M36 22 86 52 66 84H40L12 66Z" fill="#ffb3cc"/>'+ink('M36 22 86 52 66 84H40L12 66ZM24 43 72 74M66 84H92',7)),
 play:svg('<path d="M24 12 86 50 24 88Z" fill="currentColor" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/>'),
 arrow:d=>svg(`<g transform="rotate(${d*90} 50 50)">${ink('M50 88V16M22 42 50 14 78 42',13)}</g>`)};
const tick=(on,i)=>svg(on?ink('M14 52 38 78 88 18',15,C.g):ink(`M50 ${16+i%3}C${20-i%4} 14 14 40 18 58 24 88 74 90 84 58 90 30 70 14 44 18`,6,'#27348b66'));
const crayon=c=>svg(`<path d="M30 40 50 8 70 40Z" fill="${c}"/><path d="M28 40H72V96H28Z" fill="${c}"/><path d="M28 56H72V82H28Z" fill="#fff" opacity=".45"/>${ink('M30 40 50 8 70 40M28 40H72V96H28ZM28 56H72M28 82H72',5,'#27348b')}`,'22 2 56 98');

/* ---------- общее ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
// рисунки не повторяются, пока ребёнок не увидит все
const fresh=(pool,n)=>{let s=Array.isArray(S.seen[pool])?S.seen[pool]:[];let free=[...Array(n).keys()].filter(i=>!s.includes(i));if(!free.length){s=s.slice(-2);free=[...Array(n).keys()].filter(i=>!s.includes(i))}const i=pick(free);S.seen[pool]=[...s,i];save();return i};
const DIR=[[0,-1],[1,0],[0,1],[-1,0]],DN=['up','right','down','left'];

/* ---------- одной линией ---------- */
const line=l=>{const L=LINES[l-1],[name,p,s]=L[fresh('line'+l,L.length)],a=s.split(' ').map(Number);return{k:'line',name,p,e:a.slice(1).map((n,i)=>[a[i],n]),path:[],at:null}};
const eid=(q,a,b)=>q.e.findIndex(([x,y])=>x===a&&y===b||x===b&&y===a);
const used=q=>q.path.slice(1).map((n,i)=>eid(q,q.path[i],n));
// можно ли закончить фигуру из точки c, если линии u уже проведены
const canEnd=(q,c,u)=>{const e=q.e.filter((_,i)=>!u.includes(i));if(!e.length)return true;const d={};e.flat().forEach(n=>d[n]=(d[n]||0)+1);const odd=Object.keys(d).filter(n=>d[n]%2);if(!d[c]||odd.length&&(odd.length>2||!odd.includes(String(c))))return false;
 const see=new Set([c]);for(const n of see)for(const[x,y]of e){if(x===n)see.add(y);if(y===n)see.add(x)}return Object.keys(d).every(n=>see.has(+n))};
const stepLine=n=>{const q=st.q,P=q.path,c=P.at(-1);if(n===c)return false;if(!P.length||P.length===1&&eid(q,c,n)<0){q.path=[n];tone([440],.05);return true}
 if(P.length>1&&n===P.at(-2)){P.pop();tone([330],.05);return true}const e=eid(q,c,n);if(e<0||used(q).includes(e))return false;P.push(n);tone([400+P.length*28],.06);return true};
const lineIn=q=>{const u=used(q),done=st?.done;let s='';q.e.forEach(([a,b],i)=>{s+=ink(stroke(q.p[a],q.p[b],i+3,.6),2.2,'#27348b77','stroke-dasharray="1 5"')});
 u.forEach((e,i)=>{const[a,b]=q.e[e],c=C[HUE[i%6]];s+=ink(stroke(q.p[a],q.p[b],e+40,.7),3.6,c)});
 const c=q.path.at(-1);if(!done&&c!==undefined&&q.at)s+=ink(`M${q.p[c].join(' ')}L${q.at.map(f1).join(' ')}`,2.6,'#e8443a88');
 q.p.forEach((p,i)=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${i===c?4.6:3.2}" fill="${i===c?'#e8443a':q.tip===i?'#ffd23f':'#fff'}" stroke="#27348b" stroke-width="1.4"/>`;if(q.tip===i)s+=`<circle class="bad" cx="${p[0]}" cy="${p[1]}" r="7" fill="none" stroke="#e8443a" stroke-width="1.6"/>`});return s};

/* ---------- зеркало ---------- */
const mirror=l=>{let name='pattern',G;if(l<3){const L=HALF[l-1],[n,...r]=L[fresh('mir'+l,L.length)];name=n;G=r.map(x=>x+[...x].reverse().join(''))}
 else{const cs=mix([...'robvgp']).slice(0,3),q=[...Array(4)].map(()=>Array(4).fill('.'));let n=0;do{n=0;for(let y=0;y<4;y++)for(let x=y;x<4;x++){const c=Math.random()<.58?cs[(x+y+R(0,1))%3]:'.';q[y][x]=q[x][y]=c}n=q.flat().filter(c=>c!=='.').length}while(n<7||n>11||new Set(q.flat()).size<4);const h=q.map(r=>r.join('')+[...r].reverse().join(''));G=[...h,...[...h].reverse()]}
 const w=G[0].length,h=G.length,full=[...G.join('')],given=full.map((_,i)=>i%w<w/2&&(l<3||i<w*h/2));
 return{k:'mir',l,name,w,h,full,given,g:full.map((c,i)=>given[i]?c:'.'),pens:[...new Set(full)].filter(c=>c!=='.'),pen:null,bad:[],need:full.filter((c,i)=>c!=='.'&&!given[i]).length}};
const mirIn=q=>{const z=40;let s=`<path d="M0 0H${q.w*z}V${q.h*z}H0Z" fill="#fff"/>`;q.g.forEach((c,i)=>{const x=i%q.w*z,y=Math.floor(i/q.w)*z;if(q.given[i])s+=`<path d="M${x} ${y}h40v40h-40Z" fill="#fff3cf"/>`;if(c!=='.')s+=scrib(x+1,y+1,38,38,C[c],i+1)});
 let d='';for(let x=0;x<=q.w;x++)d+=`M${x*z} 0V${q.h*z}`;for(let y=0;y<=q.h;y++)d+=`M0 ${y*z}H${q.w*z}`;s+=`<path d="${d}" stroke="#7fb0de" stroke-width="1.6"/>`;
 q.bad.forEach(i=>{const x=i%q.w*z,y=Math.floor(i/q.w)*z;s+=`<path class="bad" d="M${x+3} ${y+3}h34v34h-34Z" fill="none" stroke="#d93a34" stroke-width="6"/>`});
 if(!st?.done){s+=ink(`M${q.w*20}-8V${q.h*z+8}`,7,'#d93a34','stroke-dasharray="16 13"');if(q.l===3)s+=ink(`M-8 ${q.h*20}H${q.w*z+8}`,7,'#d93a34','stroke-dasharray="16 13"')}return s};

/* ---------- пчёлка ---------- */
const MAXN=5;
const beeStep=(q,pos,d)=>{const x=pos%q.w+DIR[d][0],y=Math.floor(pos/q.w)+DIR[d][1];return x<0||y<0||x>=q.w||y>=q.h||q.rocks.includes(y*q.w+x)?-1:y*q.w+x};
const FULL=q=>(1<<q.blooms.length)-1,take=(q,pos,m)=>{const i=q.blooms.indexOf(pos);return i<0?m:m|1<<i};
const beeWay=(q,pos,mask)=>{const s0=pos+','+mask,from={[s0]:null},Q=[[pos,mask]];for(const[p,m]of Q){if(p===q.goal&&m===FULL(q)){const o=[];for(let k=p+','+m;from[k];k=from[k][0])o.unshift({d:from[k][1],n:from[k][2]});return o}
  for(let d=0;d<4;d++){let a=p,b=m;for(let n=1;n<=(q.few?MAXN:1);n++){a=beeStep(q,a,d);if(a<0)break;b=take(q,a,b);const k=a+','+b;if(!(k in from)){from[k]=[p+','+m,d,n];Q.push([a,b])}}}}return null};
const beeGo=(q,prog)=>{let p=q.from,m=0;for(let i=0;i<prog.length;i++)for(let n=0;n<prog[i].n;n++){p=beeStep(q,p,prog[i].d);if(p<0)return{hit:i};m=take(q,p,m);if(p===q.goal&&m===FULL(q))return{win:true,p,m}}return{p,m}};
const bee=l=>{const[w,h,nr,nb,lo,hi]=[[5,4,4,0,4,6],[6,5,6,2,7,11],[7,5,9,1,4,6]][l-1];for(;;){const c=mix([...Array(w*h).keys()]),q={k:'bee',l,w,h,from:c[0],goal:c[1],blooms:c.slice(2,2+nb),rocks:c.slice(2+nb,2+nb+nr),few:l===3,prog:[],bad:-1,now:-1},s=beeWay(q,q.from,0);
  if(!s||s.length<lo||s.length>hi||new Set(s.map(x=>x.d)).size<2||l===3&&s.reduce((a,x)=>a+x.n,0)<8)continue;q.slots=l===3?s.length:l===1?9:14;return q}};
const beeAt=(q,p)=>`translate(${p%q.w*60+30}px,${Math.floor(p/q.w)*60+30}px)`;
const beeIn=q=>{let s=`<path d="M0 0H${q.w*60}V${q.h*60}H0Z" fill="#e9f7d4"/>`,d='';for(let i=0;i<q.w*q.h;i++)if((i%q.w+Math.floor(i/q.w))%2)d+=`M${i%q.w*60} ${Math.floor(i/q.w)*60}h60v60h-60Z`;s+=`<path d="${d}" fill="#d3edb1"/>`+ink(poly([[1,1],[q.w*60-1,1],[q.w*60-1,q.h*60-1],[1,q.h*60-1]],5,1.2),3.4,'#27348b');
 const at=(n,c,z,id='')=>`<g ${id}>${im(n,c%q.w*60+30,Math.floor(c/q.w)*60+30,z)}</g>`;q.rocks.forEach(c=>s+=at('rock',c,48));q.blooms.forEach((c,i)=>s+=at('bloom',c,44,`id="bl-${i}"`));s+=at(q.l===1?'bloom':'honey',q.goal,50);
 return s+`<g id="bee" style="transform:${beeAt(q,st?.done?q.goal:q.from)}">${im('bee',0,0,46)}</g>`};
let flight=0;
const fly=async()=>{const q=st.q;if(st.done||st.busy||!q.prog.length)return;const me=++flight,wait=ms=>new Promise(r=>setTimeout(r,ms));hush();st.busy=true;q.bad=-1;st.msg='';draw();let p=q.from,m=0,win=false;
 const show=i=>app.querySelectorAll('.strip .card').forEach((c,j)=>c.classList.toggle('now',i===j));await wait(60);
 for(let i=0;i<q.prog.length&&!win;i++){show(i);for(let n=0;n<q.prog[i].n&&!win;n++){if(me!==flight)return;const t=beeStep(q,p,q.prog[i].d);
   if(t<0){const[x,y]=DIR[q.prog[i].d];$('bee').style.transform=`translate(${p%q.w*60+30+x*22}px,${Math.floor(p/q.w)*60+30+y*22}px)`;tone([220,180]);await wait(450);if(me!==flight)return;q.bad=i;st.busy=false;return note('bee.hit')}
   p=t;const b=take(q,p,m);$('bee').style.transform=beeAt(q,p);tone([520+i*20],.06);await wait(370);if(me!==flight)return;if(b!==m){m=b;$('bl-'+q.blooms.indexOf(p)).style.opacity=.2;tone([784,1047],.08)}win=p===q.goal&&m===FULL(q)}}
 st.busy=false;if(win)return right();note(p===q.goal?'bee.miss':'bee.far')};

/* ---------- краски ---------- */
const top=j=>{let n=0;while(n<j.length&&j[j.length-1-n]===j.at(-1))n++;return n};
const can=(J,cap,a,b)=>a!==b&&J[a].length&&J[b].length<cap&&(!J[b].length||J[b].at(-1)===J[a].at(-1));
const pour=(J,cap,a,b)=>{const o=J.map(j=>[...j]);let n=Math.min(top(o[a]),cap-o[b].length);while(n--)o[b].push(o[a].pop());return o};
const allPure=(J,cap)=>J.every(j=>!j.length||j.length===cap&&top(j)===cap);
const pntWay=(J,cap)=>{const see=new Set();let n=0;const go=(J,d)=>{if(allPure(J,cap))return[];const k=J.map(j=>j.join('')).sort().join('|');if(see.has(k)||++n>30000||d>90)return null;see.add(k);const mv=[];let hole=false;
  J.forEach((a,i)=>{if(!a.length||top(a)===a.length&&a.length===cap)return;hole=false;J.forEach((b,j)=>{if(!can(J,cap,i,j))return;if(!b.length){if(hole||top(a)===a.length)return;hole=true}mv.push([i,j,(b.length?10:0)+(b.length&&top(a)<=cap-b.length?5:0)+top(a)])})});
  for(const[i,j]of mv.sort((x,y)=>y[2]-x[2])){const r=go(pour(J,cap,i,j),d+1);if(r)return[[i,j],...r]}return null};return go(J,0)};
const paint=l=>{const n=[3,4,6][l-1],cap=l===1?3:4,cs=mix([...'royygbvpn'.replace('yy','y')]).filter((c,_,a)=>!(c==='o'&&a.indexOf('r')<n&&a.indexOf('r')>=0&&a.indexOf('y')<n)).slice(0,n);for(;;){const m=mix(cs.flatMap(c=>Array(cap).fill(c))),J=[...cs.map((_,i)=>m.slice(i*cap,i*cap+cap)),[],[]];if(J.some(j=>j.length&&top(j)>=cap-(l>1?1:0)))continue;const w=pntWay(J,cap);if(!w||w.length<(l===1?4:7))continue;return{k:'pnt',cap,J,hist:[],up:-1,plan:null}}};
const jarArt=(j,cap,s)=>{const H=cap*30+26,pure=j.length===cap&&top(j)===cap;return svg(j.map((c,i)=>scrib(9,H-8-(i+1)*30,62,30,C[c],i+c.charCodeAt(0))).join('')+ink(`M4 6H16M64 6H76M8 8V${H-14}Q8 ${H-4} 20 ${H-4}H60Q72 ${H-4} 72 ${H-14}V8`,4.4,'#27348b')+(pure?`<g fill="#fff"><circle cx="29" cy="${H/2}" r="8"/><circle cx="51" cy="${H/2}" r="8"/></g><circle cx="30" cy="${H/2+1}" r="4" fill="#27348b"/><circle cx="50" cy="${H/2+1}" r="4" fill="#27348b"/>${ink(`M29 ${H/2+15}Q40 ${H/2+27} 51 ${H/2+15}`,4.5,'#fff')}`:''),`0 0 80 ${H}`)};
const tapJar=i=>{const q=st.q;if(st.done)return;if(q.up<0){if(q.J[i].length)q.up=i;tone([440],.05);return draw()}const a=q.up;q.up=-1;if(a===i)return draw();
 if(!can(q.J,q.cap,a,i)){if(q.J[i].length){st.shakeJar=i;st.msg=W('pnt.no');tone([262,220]);draw();st.shakeJar=-1;if(!q.told){q.told=true;say('pnt.no')}return}return draw()}move(a,i)};
const move=(a,b)=>{const q=st.q;q.hist.push(q.J);q.J=pour(q.J,q.cap,a,b);if(q.plan?.[0]?.[0]===a&&q.plan[0][1]===b)q.plan.shift();else q.plan=null;st.msg='';tone([600,520,440],.05);if(allPure(q.J,q.cap))return right();draw()};

/* ---------- тайная картинка ---------- */
const runs=a=>{const o=[];let n=0;for(const v of[...a,0])if(v)n++;else if(n){o.push(n);n=0}return o.length?o:[0]};
const secret=l=>{const L=SECRET[l-1],[name,...r]=L[fresh('sec'+l,L.length)],w=r[0].length,h=r.length,full=[...r.join('')],on=full.map(c=>c==='.'?0:1),rowOf=(g,y)=>g.slice(y*w,y*w+w),colOf=(g,x)=>g.filter((_,i)=>i%w===x);
 const rc=[...Array(h).keys()].map(y=>runs(rowOf(on,y))),cc=[...Array(w).keys()].map(x=>runs(colOf(on,x)));return{k:'sec',name,w,h,full,on,rc,cc,g:Array(w*h).fill(0),rowOf,colOf,gx:Math.max(...rc.map(a=>a.length))*25+14,gy:Math.max(...cc.map(a=>a.length))*28+8}};
const secIn=q=>{const z=40,{gx,gy}=q,f=q.g.map(v=>v===1?1:0),done=st?.done;let s=`<path d="M${gx} ${gy}h${q.w*z}v${q.h*z}h${-q.w*z}Z" fill="#fff"/>`;
 q.g.forEach((v,i)=>{const x=gx+i%q.w*z,y=gy+Math.floor(i/q.w)*z;if(v===1)s+=scrib(x+1,y+1,38,38,done?C[q.full[i]]:'#4a63c9',i+1);else if(v===2&&!done)s+=ink(stroke([x+12,y+12],[x+28,y+28],i)+stroke([x+28,y+12],[x+12,y+28],i+9),2.6,'#8792b8')});
 let d='';for(let x=0;x<=q.w;x++)d+=`M${gx+x*z} ${gy}v${q.h*z}`;for(let y=0;y<=q.h;y++)d+=`M${gx} ${gy+y*z}h${q.w*z}`;s+=`<path d="${d}" stroke="#7fb0de" stroke-width="1.8"/>`+ink(poly([[gx,gy],[gx+q.w*z,gy],[gx+q.w*z,gy+q.h*z],[gx,gy+q.h*z]],3),3.4,'#27348b');
 q.rc.forEach((a,y)=>{const ok=runs(q.rowOf(f,y)).join()===a.join();s+=`<g class="clue ${ok?'off':''}">${a.map((n,i)=>`<text x="${gx-18-(a.length-1-i)*25}" y="${gy+y*z+29}">${n}</text>`).join('')}</g>`});
 q.cc.forEach((a,x)=>{const ok=runs(q.colOf(f,x)).join()===a.join();s+=`<g class="clue ${ok?'off':''}">${a.map((n,i)=>`<text x="${gx+x*z+20}" y="${gy-10-(a.length-1-i)*28}">${n}</text>`).join('')}</g>`});return s};

/* ---------- кубики ---------- */
const cube=(x,y,z,c,s,ox,oy)=>{const P=(a,b,h)=>[ox+(a-b)*.866*s,oy+(a+b)*.5*s-h*s],t=[P(x,y,z+1),P(x+1,y,z+1),P(x+1,y+1,z+1),P(x,y+1,z+1)],r=[P(x+1,y,z+1),P(x+1,y+1,z+1),P(x+1,y+1,z),P(x+1,y,z)],l=[P(x,y+1,z+1),P(x+1,y+1,z+1),P(x+1,y+1,z),P(x,y+1,z)],D=p=>'M'+p.map(a=>a.map(f1).join(' ')).join('L')+'Z',e=x*9+y*5+z*3+1;
 return `<path d="${D(t)}${D(r)}${D(l)}" fill="${c}"/><path d="${D(t)}" fill="#fff" opacity=".38"/><path d="${D(r)}" fill="#1b2050" opacity=".26"/>${ink(poly(t,e,.5)+poly(r,e+4,.5)+poly(l,e+8,.5),2,'#27348b')}`};
const build=(q,nums)=>{const s=40,n=q.H.length,m=q.H[0].length,mx=q.H[0][0],ox=m*.866*s+6,oy=mx*s+6,W=(n+m)*.866*s+12,H=(n+m)*.5*s+mx*s+12;let o='';for(let x=0;x<n;x++)for(let y=0;y<m;y++){if(!q.H[x][y])o+=ink(poly([[x,y],[x+1,y],[x+1,y+1],[x,y+1]].map(([a,b])=>[ox+(a-b)*.866*s,oy+(a+b)*.5*s]),x+y,.4),1.4,'#7fb0de');for(let z=0;z<q.H[x][y];z++)o+=cube(x,y,z,q.col(x,y,z),s,ox,oy);
  if(nums&&q.H[x][y])o+=`<text x="${f1(ox+(x-y)*.866*s)}" y="${f1(oy+(x+y+1)*.5*s-q.H[x][y]*s+9)}" style="font-size:25px;stroke:#fff;stroke-width:5;paint-order:stroke">${q.H[x][y]}</text>`}return[o,W,H]};
const plan=g=>{const n=g.length,m=g[0].length,s=20,P=(x,y)=>[60+(x-y)*s*.707*1.25,4+(x+y)*s*.707*1.25];let o='';g.forEach((r,x)=>r.forEach((c,y)=>{const p=[P(x,y),P(x+1,y),P(x+1,y+1),P(x,y+1)];o+=`<path d="M${p.map(a=>a.map(f1).join(' ')).join('L')}Z" fill="${c?C[c]:'#fff'}" stroke="${c?'#27348b':'#a9b8d8'}" stroke-width="${c?2.4:1.4}"/>`}));return svg(o,`0 0 120 ${f1((n+m)*s*.884+8)}`)};
const blocks=l=>{const[n,m,mx,lo,hi]=[[3,2,2,5,9],[3,3,3,10,18],[3,3,3,9,20]][l-1];for(;;){const H=[...Array(n)].map(()=>Array(m).fill(0));for(let x=0;x<n;x++)for(let y=0;y<m;y++){const c=Math.min(x?H[x-1][y]:mx,y?H[x][y-1]:mx);H[x][y]=x+y?Math.max(0,c-R(0,l===1?1:2)):mx}const sum=H.flat().reduce((a,b)=>a+b);if(sum<lo||sum>hi)continue;
  if(l<3){const cs=mix([...'roygbvp']).slice(0,mx),o=[sum],near=mix([-3,-2,-1,1,2,3]);for(const d of near)if(o.length<4&&sum+d>1)o.push(sum+d);o.sort((a,b)=>a-b);const key='H'+H;if(st.keys.has(key))continue;st.keys.add(key);return{k:'cub',l,H,sum,col:(x,y,z)=>C[cs[z]],o,a:o.indexOf(sum)}}
  const cs=mix([...'rygbv']).slice(0,4),K=H.map(r=>r.map(h=>h?pick(cs):'')),T=g=>g[0].map((_,y)=>g.map(r=>r[y])),F=g=>[...g].reverse(),sw=()=>{const g=K.map(r=>[...r]),f=[];g.forEach((r,x)=>r.forEach((c,y)=>c&&f.push([x,y])));const[a,b]=mix(f);[g[a[0]][a[1]],g[b[0]][b[1]]]=[g[b[0]][b[1]],g[a[0]][a[1]]];return g};
  const o=[K];for(const g of[...mix([T(K),F(T(K)),T(F(K))]).slice(0,2),sw(),sw(),sw(),sw(),sw()])if(o.length<4&&!o.some(x=>JSON.stringify(x)===JSON.stringify(g)))o.push(g);if(o.length<4||K.flat().filter(Boolean).length<6||new Set(K.flat().filter(Boolean)).size<3)continue;const O=mix(o);return{k:'cub',l,H,col:(x,y)=>C[K[x][y]],o:O,a:O.indexOf(K)}}};

/* ---------- экраны ---------- */
const make={line,mir:mirror,bee,pnt:paint,sec:secret,cub:blocks},DRAG={line:lineIn,mir:mirIn,sec:secIn};
const nextQ=()=>{Object.assign(st,{q:make[st.g](st.l),out:[],done:false,ok:false,miss:false,busy:false,msg:'',shake:'',shakeJar:-1});if(st.q.pens)st.q.pen=st.q.pens[0]};
const app=document.getElementById('app'),$=i=>document.getElementById(i),N=()=>ROUNDS[st.g][st.l-1];
const askKey=()=>({line:'line.1',mir:st.l===3?'mir.2':'mir.1',bee:'bee.'+st.l,pnt:'pnt.1',sec:st.l===1?'sec.1':'sec.2',cub:'cub.'+st.l})[st.g];
const btn=(cls,id,act,label,html,more='')=>`<button class="${cls}" id="${id}" data-do="${act}" aria-label="${label}" ${more}>${html}</button>`;
const soundBtn=()=>btn('ico','sound','sound',W('sound'),I.snd(S.sound),`aria-pressed="${S.sound}"`);
const book=(l,r)=>`<div class="book"><section class="page l">${l}</section><div class="coil"></div><section class="page r">${r}</section></div>`;
const demo={line:()=>{const[,p,s]=LINES[1][0],a=s.split(' ').map(Number);const q={p,e:a.slice(1).map((n,i)=>[a[i],n]),path:a.slice(0,6)};return svg(lineIn(q),'-6 0 112 98')},
 mir:()=>{const q={k:'mir',l:1,w:8,h:6,full:[],given:Array.from({length:48},(_,i)=>i%8<4),g:[...'.rr.....rrrr...rrrrrrr..rrrr....rr.......r....'.padEnd(48,'.')],bad:[]};q.g=[...'.rr.....'+'rrrr....'+'rrrr..r.'+'.rrrrrr.'+'..rrrr..'+'...rr...'];return svg(mirIn(q),'-4 -30 328 300')},
 bee:()=>svg(ink('M14 82C30 40 58 96 66 62 72 34 44 40 58 22',3,'#27348b','stroke-dasharray="2 7"')+im('bloom',22,76,32)+im('bee',70,24,40)),
 pnt:()=>svg(`<svg x="0" y="4" width="48" height="92">${jarArt([...'bbb'],3).replace('<svg','<svg width="48" height="92"')}</svg><svg x="52" y="4" width="48" height="92">${jarArt([...'pyp'],3).replace('<svg','<svg width="48" height="92"')}</svg>`),
 sec:()=>{const[,...r]=SECRET[0][0],full=[...r.join('')],w=5,q={w,h:5,full,g:full.map((c,i)=>c==='.'?0:i<15?1:0),rowOf:(g,y)=>g.slice(y*w,y*w+w),colOf:(g,x)=>g.filter((_,i)=>i%w===x),rc:[[1,1],[5],[5],[3],[1]],cc:[[2],[4],[4],[4],[2]],gx:58,gy:36};return svg(secIn(q),'0 0 262 240')},
 cub:()=>{const cs='vyr',[b,w,h]=build({H:[[3,2,1],[2,1,0],[1,0,0]],col:(x,y,z)=>C[cs[z]]});return svg(b,`0 0 ${f1(w)} ${f1(h)}`)}};
const homeView=()=>book(`<div class="row"><div class="lang">${Object.entries(LANGS).map(([k,v])=>`<button id="lang-${k}" data-lang="${k}" lang="${k}" aria-pressed="${S.lang===k}">${v}</button>`).join('')}</div><span class="sp"></span>${soundBtn()}</div>
 <h1>${W('title')}</h1><p class="count">${W('stickers')}: ${total()} / 18</p>
 <div class="album"><div class="spots">${GAMES.flatMap(g=>[1,2,3].map(l=>{const n=stick(g,l);return has(g,l)?`<button class="stk" id="stk-${n}" data-stk="${n}" aria-label="${W('n.'+n)}">${pic(n)}</button>`:`<span>${svg(ink('M50 10C24 8 8 30 11 52 14 78 34 92 54 89 78 86 92 66 88 44 84 22 68 10 46 12',3.5,'#27348b66','stroke-dasharray="7 9"')+'<text x="50" y="62" style="font-size:36px;opacity:.4">?</text>')}</span>`})).join('')}</div></div>`,
 `<div class="tiles">${GAMES.map(g=>`<button class="tile" id="spot-${g}" data-game="${g}">${demo[g]()}<b>${W('g')[g]}</b><small>${W('s')[g]}</small><span class="ticks">${[1,2,3].map(l=>tick(has(g,l),l)).join('')}</span></button>`).join('')}</div>`);
const fit=(w,h,body,cls='',id='',x=0,x0=0,y0=0)=>svg(body,`${x0} ${y0} ${f1(w)} ${f1(h)}`,`class="fit ${cls}" ${id?`id="${id}"`:''} style="--r:${(w/h).toFixed(3)};--x:${x}px"`);
const VB={line:q=>[112,112,-6,-6],mir:q=>[q.w*40+16,q.h*40+16,-8,-8],sec:q=>[q.gx+q.w*40+6,q.gy+q.h*40+6,0,0]};
const opts=(q,f)=>`<div class="opts">${q.o.map((o,i)=>`<button class="opt ${st.out.includes(i)?'out':''} ${st.shake===i?'no':''} ${st.done&&i===q.a?'yes':''}" id="opt-${i}" data-opt="${i}" aria-label="${q.l===3?i+1:o}">${f(o)}</button>`).join('')}</div>`;
const board=q=>{const[w,h,x,y]=VB[q.k](q);return fit(w,h,DRAG[q.k](q),'drag','board',0,x,y)};
const view={line:board,mir:board,sec:board,
 bee:q=>{const rows=q.l===2?2:1;return fit(q.w*60+4,q.h*60+4,beeIn(q),'','',rows*66+(st.done?26:100),-2,-2)+`<div class="strip">${Array.from({length:q.few?q.slots:q.prog.length},(_,i)=>{const c=q.prog[i];return c?`<button class="card ${q.bad===i?'wrong':''}" id="card-${i}" data-card="${i}" aria-label="${W(DN[c.d])} ${c.n}">${I.arrow(c.d)}${q.few&&c.n>1?`<i>${c.n}</i>`:''}</button>`:'<span class="card hole"></span>'}).join('')}</div>${st.done?'':`<div class="pad">${[3,0,2,1].map(d=>`<button class="tool" id="dir-${d}" data-dir="${d}" aria-label="${W(DN[d])}">${I.arrow(d)}</button>`).join('')}${btn('tool','back','back',W('back'),I.back)}${btn('tool fly','fly','fly',W('go'),I.play)}</div>`}`},
 pnt:q=>{const n=q.J.length,H=q.cap*30+26,per=n>6?4:n>5?3:n;return `<div class="jars" style="--n:${per};--m:${Math.ceil(n/per)};--q:${(80/H).toFixed(3)}">${q.J.map((j,i)=>`<button class="jar ${q.up===i?'up':''} ${st.shakeJar===i?'no':''}" id="jar-${i}" data-jar="${i}" aria-label="${i+1}: ${j.map(c=>W('col')[c]).reverse().join(', ')||'0'}">${jarArt(j,q.cap)}</button>`).join('')}</div>`},
 cub:q=>{const[b,w,h]=build(q,q.l<3&&(st.done||q.nums));return fit(w,h,b,'','',q.l===3?170:120)+opts(q,q.l===3?plan:String)}};
const tools=q=>st.done?'':q.k==='mir'?`<div class="tools">${q.pens.map(c=>`<button class="pen" id="pen-${c}" data-pen="${c}" aria-label="${W('col')[c]}" aria-pressed="${q.pen===c}">${crayon(C[c])}</button>`).join('')}</div>`:q.k==='line'||q.k==='pnt'?`<div class="tools">${btn('tool','back','back',W('back'),I.back)}${btn('tool','clear','clear',W('clear'),I.wipe)}</div>`:'';
const playView=()=>{const{q,g,l}=st,n=N();return book(`<div class="row">${btn('ico','home','home',W('home'),I.home)}${st.end?'':btn('ico','help','help',W('help'),I.lamp)}<span class="sp"></span>${soundBtn()}</div>
 <div class="row"><div class="row" role="group" aria-label="${W('level')}">${[1,2,3].map(x=>`<button class="lv" id="lvl-${x}" data-level="${x}" aria-label="${W('level')} ${x}" aria-pressed="${x===l}">${x}</button>`).join('')}</div><div class="ticks sp">${Array.from({length:n},(_,i)=>tick(i<st.i||i===st.i&&st.done||st.end,i)).join('')}</div></div>
 <div class="name">${W('g')[g]}</div>
 ${st.end?`<div class="foot fin"><div class="msg ok">${W(total()===18?'all':'won')}</div><p>${W('first')(st.good,n)}</p>${l<3?`<button class="go" id="harder" data-level="${l+1}">${W('harder')}</button>`:''}<button class="go alt" id="again" data-level="${l}">${W('again')}</button><button class="go alt" id="town" data-do="home">${W('home')}</button></div>`
 :`<div class="ask"><h2 id="ask" tabindex="-1">${W(askKey())}</h2>${btn('ico say','say','listen',W('listen'),I.snd(true))}</div>${tools(q)}<div class="foot"><div class="msg ${st.ok?'ok':''}" id="msg" aria-live="polite">${st.msg}</div>${st.done?`<button class="go pop" id="next" data-do="next">${W('next')}</button>`:''}</div>`}`,
 `<div class="work">${st.end?`<div class="prize stk">${pic(stick(g,l),W('n.'+stick(g,l)))}</div><h2 class="name">${W('n.'+stick(g,l))}</h2>`:view[q.k](q)}</div>`)};
const draw=()=>{document.documentElement.lang=S.lang;document.title=W('title');const f=document.activeElement?.id;app.innerHTML=st?playView():homeView();if(f)$(f)?.focus({preventScroll:true})};
const redraw=()=>{$('board').innerHTML=DRAG[st.q.k](st.q)};

/* ---------- ход игры ---------- */
const start=(g,l)=>{flight++;st={g,l,i:0,good:0,keys:new Set(),end:false};nextQ();draw();scrollTo(0,0);say(askKey())};
const right=()=>{hold=null;const q=st.q;st.done=st.ok=true;q.tip=q.at=null;if(q.bad?.length)q.bad=[];if(!st.miss)st.good++;const y='yes'+R(1,4),n=q.name&&'n.'+q.name;st.msg=W(y)+(n?' '+W(n):'');tone([523,659,784,1047]);draw();$('next')?.scrollIntoView({block:'nearest'});say(y,n)};
const note=(k,miss=true,talk=true)=>{if(miss)st.miss=true;st.ok=false;st.msg=W(k);tone([330,262]);draw();st.shake='';if(talk)say(k)};
const guess=i=>{const q=st.q;if(st.done||st.out.includes(i))return;if(i===q.a)return right();st.out.push(i);st.shake=i;note(q.l===3?'cub.no3':'cub.no')};

/* рисование пальцем: доска в разметке остаётся той же, меняется только её содержимое */
let hold=null;
const spot=e=>{const r=$('board').getBoundingClientRect(),[w,h,x,y]=VB[st.q.k](st.q);return[(e.clientX-r.left)/r.width*w+x,(e.clientY-r.top)/r.height*h+y]};
const cellAt=(q,[x,y])=>{const a=Math.floor((x-(q.gx||0))/40),b=Math.floor((y-(q.gy||0))/40);return a<0||b<0||a>=q.w||b>=q.h?-1:b*q.w+a};
const touch=(p,first)=>{const q=st.q;if(q.k==='line'){let n=-1,best=first?13:8;q.p.forEach((a,i)=>{const d=Math.hypot(a[0]-p[0],a[1]-p[1]);if(d<best){best=d;n=i}});if(n<0)return false;const ok=stepLine(n);if(ok){q.tip=null;if(st.msg)st.msg=$('msg').textContent=''}return ok}
 const c=cellAt(q,p);if(c<0)return false;
 if(q.k==='mir'){if(q.given[c])return false;if(first)hold.v=q.g[c]===q.pen?'.':q.pen;if(q.g[c]===hold.v)return false;q.g[c]=hold.v;q.bad=[]}
 else{if(first){hold.was=q.g[c];hold.v=(q.g[c]+1)%3}if(q.g[c]!==hold.was)return false;q.g[c]=hold.v}
 tone([380+c%7*24],.04,.05);return true};
const lineDone=q=>q.path.length===q.e.length+1;
const settle=()=>{const q=st.q;if(q.k==='line')return lineDone(q)&&(right(),true);if(q.k==='sec')return q.g.every((v,i)=>(v===1)===!!q.on[i])&&(right(),true);return q.g.every((c,i)=>c===q.full[i])&&(right(),true)};
app.addEventListener('pointerdown',e=>{if(e.target.id!=='board'||st?.done||!DRAG[st?.q?.k]||hold)return;e.preventDefault();hold={id:e.pointerId,p:spot(e)};try{e.target.setPointerCapture(e.pointerId)}catch{}touch(hold.p,true);if(!settle())redraw()});
app.addEventListener('pointermove',e=>{if(!hold||e.pointerId!==hold.id||!st||st.done)return;const p=spot(e),a=hold.p,q=st.q,n=Math.max(1,Math.ceil(Math.hypot(p[0]-a[0],p[1]-a[1])/(q.k==='line'?4:14)));
 for(let i=1;i<=n&&hold;i++){touch([a[0]+(p[0]-a[0])*i/n,a[1]+(p[1]-a[1])*i/n],false);if(settle())return}hold.p=p;if(q.k==='line')q.at=p;redraw()});
const lift=e=>{if(!hold||e.pointerId!==hold.id)return;hold=null;if(!st||st.done)return;const q=st.q;q.at=null;
 if(q.k==='line'){const c=q.path.at(-1),u=used(q);if(q.path.length>1&&!q.e.some((x,i)=>x.includes(c)&&!u.includes(i))){const t=!q.told;q.told=true;return note('line.stuck',true,t)}}
 else{const n=q.k==='mir'?q.g.filter((c,i)=>c!=='.'&&!q.given[i]).length:q.g.filter(v=>v===1).length,need=q.k==='mir'?q.need:q.on.filter(Boolean).length;
  if(n>=need){if(q.k==='mir')q.bad=q.g.map((c,i)=>c!==q.full[i]?i:-1).filter(i=>i>=0);const t=!q.told;q.told=true;return note(q.k==='mir'?'mir.no':'sec.no',true,t)}q.told=false;if(st.msg)st.msg=$('msg').textContent=''}redraw()};
app.addEventListener('pointerup',lift);app.addEventListener('pointercancel',lift);

const help=()=>{const q=st.q;if(st.done||st.busy)return;st.miss=true;tone([660,880]);
 if(q.k==='line'){while(q.path.length>1&&!canEnd(q,q.path.at(-1),used(q)))q.path.pop();const u=used(q);if(q.path.length<2){const s=q.p.map((_,i)=>i).find(i=>canEnd(q,i,[]));if(q.path[0]!==s){q.path=[];q.tip=s;return draw()}}
  const c=q.path.at(-1);q.tip=q.e.map((x,i)=>u.includes(i)||!x.includes(c)?-1:x[0]===c?x[1]:x[0]).find(n=>n>=0&&canEnd(q,n,[...u,eid(q,c,n)]));return draw()}
 if(q.k==='mir'||q.k==='sec'){const w=q.k==='mir'?q.full:q.on,bad=q.g.map((v,i)=>q.k==='sec'?(v===1&&!w[i]?i:-1):v!=='.'&&v!==w[i]?i:-1).filter(i=>i>=0),none=q.g.map((v,i)=>q.k==='sec'?(w[i]&&v!==1?i:-1):v!==w[i]?i:-1).filter(i=>i>=0),c=bad.length?bad[0]:pick(none);if(c===undefined)return;q.g[c]=q.k==='sec'&&!w[c]?2:w[c];q.bad=q.k==='mir'?[]:q.bad;if(!settle())draw();return}
 if(q.k==='bee'){q.bad=-1;st.msg='';const p=q.prog.map(c=>({...c}));for(;;){const s=beeGo(q,p);if(s.win)break;const w=s.hit===undefined&&beeWay(q,s.p,s.m);if(w&&p.length+w.length<=q.slots){p.push(w[0]);break}p.pop()}q.prog=p;return draw()}
 if(q.k==='pnt'){q.up=-1;if(!q.plan){q.plan=pntWay(q.J,q.cap);if(!q.plan){while(q.hist.length&&!q.plan){q.J=q.hist.pop();q.plan=pntWay(q.J,q.cap)}st.msg='';return draw()}}return move(...q.plan[0])}
 if(q.k==='cub'){if(q.l<3&&!q.nums){q.nums=true;return draw()}const w=q.o.map((_,i)=>i).filter(i=>i!==q.a&&!st.out.includes(i));if(w.length>1){st.out.push(pick(w));draw()}}};
const act={home(){hush();flight++;hold=null;st=null;draw();scrollTo(0,0)},sound(){S.sound=!S.sound;save();hush();if(st?.busy)$('sound').outerHTML=soundBtn();else draw();if(S.sound&&!st?.busy)say(st?st.end?'won':askKey():'title')},listen(){say(askKey())},help,fly,
 back(){const q=st.q;if(st.done||st.busy)return;st.msg='';if(q.k==='line'){q.path.pop();q.tip=null}else if(q.k==='bee'){q.prog.pop();q.bad=-1}else if(q.hist.length){q.J=q.hist.pop();q.up=-1;q.plan=null}tone([330],.06);draw()},
 clear(){const q=st.q;if(st.done)return;st.msg='';if(q.k==='line'){q.path=[];q.tip=null}else if(q.hist.length){q.J=q.hist[0];q.hist=[];q.up=-1;q.plan=null}tone([330,262],.06);draw()},
 next(){if(st.i+1<N()){st.i++;nextQ();draw();scrollTo(0,0);if(st.i===1&&st.g==='cub')say(askKey());else hush();return}st.end=true;S.won[st.g+st.l]=1;save();tone([523,659,784,1047,1319]);draw();scrollTo(0,0);say(total()===18?'all':'won','n.'+stick(st.g,st.l))}};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.do)return act[d.do]();if(d.lang){S.lang=d.lang;save();draw();return say('title')}if(d.stk)return say('n.'+d.stk);if(d.game){const l=[1,2,3].find(l=>!has(d.game,l))||1;return start(d.game,l)}if(d.level)return start(st.g,+d.level);
 const q=st?.q;if(!q||st.done||st.busy)return;
 if(d.opt)return guess(+d.opt);if(d.jar)return tapJar(+d.jar);if(d.pen){q.pen=d.pen;tone([520],.05);return draw()}
 if(d.dir){if(q.prog.length>=q.slots)return tone([262,220]);q.prog.push({d:+d.dir,n:1});q.bad=-1;st.msg='';tone([480],.05);return draw()}
 if(d.card){const i=+d.card;q.bad=-1;st.msg='';if(q.few)q.prog[i].n=q.prog[i].n%MAXN+1;else q.prog.splice(i,1);tone([560],.05);return draw()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
draw();
}

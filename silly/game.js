{
const GAMES=['fact','who','cats','dif','pig','noo','eq','mac'],LANGS={ru:'Рус',en:'Eng',vi:'Việt'};
const ROUNDS={fact:[5,5,5],who:[3,3,3],cats:[3,3,2],dif:[3,3,2],pig:[3,3,2],noo:[4,4,4],eq:[4,4,4],mac:[5,5,5]};
const STICK=['owl','octopus','dino','dog','penguin','raccoon','cat','lion','tiger','frog','koala','panda','pig','cow','unicorn','monkey','bear','chick','banana','avocado','cactus','robot','broccoli','dragon'],ALL=STICK.length;

/* ---------- память ---------- */
const KEY='silly-v1',load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}},obj=o=>o&&typeof o==='object'?o:{};
const old=load(),S={lang:WORDS[old.lang]?old.lang:'ru',sound:old.sound!==false,won:obj(old.won),seen:obj(old.seen)};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const W=k=>WORDS[S.lang][k],has=(g,l)=>!!S.won[g+l],total=()=>GAMES.reduce((s,g)=>s+[1,2,3].filter(l=>has(g,l)).length,0),stick=(g,l)=>STICK[GAMES.indexOf(g)*3+l-1];
let st=null; // текущая игра; null, когда открыта главная страница

/* ---------- звук: только записанный женский голос ---------- */
let ac,src=[],run=0;const buf={};
const ctx=()=>{ac??=new (window.AudioContext||window.webkitAudioContext)();try{navigator.audioSession.type='playback'}catch{}if(ac.state!=='running')ac.resume?.().catch?.(()=>{});return ac};
const tone=(fs,d=.12,v=.12)=>{if(!S.sound)return;try{ctx();fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+i*d;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d*1.9);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d*2)})}catch{}};
const file=n=>{for(const k in buf)if(k.slice(0,2)!==n.slice(0,2)||k!==n&&k.length>2&&n.length>2)delete buf[k];return buf[n]??=fetch(`audio/${n}.mp3?v=1`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((a,z)=>ctx().decodeAudioData(b,a,z))).catch(()=>{delete buf[n]})};
const hush=()=>{run++;for(const s of src)try{s.stop()}catch{}src=[]};
const say=async(...keys)=>{hush();if(!S.sound)return;try{ctx();const id=run,L=S.lang,cs=keys.map(k=>k&&CLIPS[L][k]).filter(Boolean),bs=await Promise.all(cs.map(c=>file(L+(c[2]||''))));if(id!==run)return;let at=ac.currentTime+.05;
 cs.forEach((c,i)=>{if(!bs[i])return;const s=ac.createBufferSource();s.buffer=bs[i];s.connect(ac.destination);s.start(at,c[0],c[1]);src.push(s);at+=c[1]+.18})}catch{}};
// смешные звуки: высота едет от одной ноты к другой, wob добавляет дрожь
const slide=(fs,d,type='triangle',v=.14,wob=0)=>{if(!S.sound)return;try{ctx();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(fs[0],t);fs.slice(1).forEach((f,i)=>o.frequency.linearRampToValueAtTime(f,t+d*(i+1)/(fs.length-1)));
 if(wob){const w=ac.createOscillator(),k=ac.createGain();w.frequency.value=wob;k.gain.value=fs[0]*.25;w.connect(k).connect(o.frequency);w.start(t);w.stop(t+d)}g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.setValueAtTime(v,t+d*.7);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch{}};
const meow=()=>slide([520,820,760,430],.42),burp=()=>slide([130,95,70],.5,'sawtooth',.1,22),slurp=()=>slide([260,420,900],.55,'triangle',.12,30),boing=()=>slide([170,420,230,330],.35),oink=()=>slide([210,330,180],.2,'sawtooth',.06,38);

/* ---------- значки ---------- */
const I={home:svg(ink('M12 52 50 16 88 52M24 44V86H76V44M42 86V62H58V86',8)),
 snd:on=>svg(ink('M12 38H30L52 18V82L30 62H12Z',8)+ink(on?'M68 36Q78 50 68 64M80 24Q98 50 80 76':'M68 38 92 62M92 38 68 62',8)),
 lamp:svg('<path d="M50 8C28 8 16 24 16 41 16 56 30 62 33 74H67C70 62 84 56 84 41 84 24 72 8 50 8Z" fill="#ffd23f"/>'+ink('M50 8C28 8 16 24 16 41 16 56 30 62 33 74H67C70 62 84 56 84 41 84 24 72 8 50 8ZM38 88H62',7)),
 back:svg(ink('M34 20 12 42 34 64M14 42H62Q88 42 88 64 88 84 62 84H40',9)),wipe:svg('<path d="M36 22 86 52 66 84H40L12 66Z" fill="#ffb3cc"/>'+ink('M36 22 86 52 66 84H40L12 66ZM24 43 72 74M66 84H92',7)),
 play:svg('<path d="M24 12 86 50 24 88Z" fill="currentColor" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/>'),
 arrow:d=>svg(`<g transform="rotate(${d*90} 50 50)">${ink('M50 88V16M22 42 50 14 78 42',13)}</g>`)};
const tick=(on,i)=>svg(on?ink('M14 52 38 78 88 18',15,C.g):ink(`M50 ${16+i%3}C${20-i%4} 14 14 40 18 58 24 88 74 90 84 58 90 30 70 14 44 18`,6,'#27348b66'));
const art=(k,T=ART,a='')=>svg(T[k](),'0 0 100 100',a);

/* ---------- общее ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
// задания не повторяются, пока ребёнок не увидит все
const fresh=(pool,n)=>{let s=Array.isArray(S.seen[pool])?S.seen[pool]:[];let free=[...Array(n).keys()].filter(i=>!s.includes(i));if(!free.length){s=s.slice(-2);free=[...Array(n).keys()].filter(i=>!s.includes(i))}const i=pick(free);S.seen[pool]=[...s,i];save();return i};
const near=(a,ds)=>{const o=[a];for(const d of[...ds,1,2,3,4,5])if(o.length<4&&a+d>=0&&!o.includes(a+d))o.push(a+d);return o.sort((x,y)=>x-y)};

/* ---------- правда или выдумка ---------- */
const fact=l=>{const L=FACTS.filter(f=>f[0]===l),[,key,yes]=L[fresh('fact'+l,L.length)];return{k:'fact',key,o:[1,0],a:yes?0:1}};

/* ---------- кто это сделал ---------- */
const TRAIT=['hat','must','horn','tong','dots','tie'],COLS='rygbv';
const freak=()=>({col:pick([...COLS]),eyes:R(1,3),body:R(0,3),s:R(1,900),...Object.fromEntries(TRAIT.map(t=>[t,Math.random()<.45?1:0]))});
const fits=(m,c)=>{const t=c.match(/^[a-z]+?(?=-?[0-9]|-?.$)/)[0],v=c.slice(t.length);return v[0]==='-'?String(m[t])!==v.slice(1):String(m[t])===v};
const clues=m=>[...[1,2,3].filter(n=>n===m.eyes).map(n=>'eyes'+n),...[1,3].filter(n=>n!==m.eyes).map(n=>'eyes-'+n),'col'+m.col,...[...COLS].filter(c=>c!==m.col).map(c=>'col-'+c),...TRAIT.map(t=>t+m[t])];
const soft=c=>/-|0$/.test(c);
const who=l=>{const[n,k,neg]=[[6,2,0],[9,3,1],[12,4,2]][l-1];for(;;){const M=[];while(M.length<n){const m=freak(),id=['col','eyes',...TRAIT].map(t=>m[t]).join();if(!M.some(x=>x.id===id))M.push({...m,id})}
  const a=R(0,n-1);for(let t=0;t<40;t++){const all=clues(M[a]),c=[...mix(all.filter(soft)).slice(0,neg),...mix(all.filter(x=>!soft(x)))].slice(0,k);if(c.length<k||new Set(c.map(x=>x.match(/^[a-z]+?(?=-?[0-9]|-?.$)/)[0])).size<k)continue;
   const left=L=>M.filter(m=>L.every(x=>fits(m,x))).length;if(left(c)!==1||c.some((_,i)=>left(c.filter((_,j)=>j!==i))<2))continue;return{k:'who',l,M,a,c:mix(c),x:[],case:fresh('case',4)+1,bad:-1}}}};
const cross=i=>{const q=st.q;if(st.done)return;q.bad=-1;st.msg='';if(q.x.includes(i)){q.x=q.x.filter(x=>x!==i);tone([440],.05);return draw()}if(i===q.a){st.shake=i;boing();return note('who.no')}
 q.x.push(i);slide([330,160],.16);if(q.x.length===q.M.length-1)return right('who.yes');draw()};

/* ---------- котики в коробке ---------- */
const pack=l=>{const[w,lo,hi]=[[5,3,5],[6,5,6],[6,4,5]][l-1];for(let t=0;;t++){const g=Array(w*w).fill(-1),P=[],nb=c=>[[1,0],[-1,0],[0,1],[0,-1]].map(([x,y])=>[c%w+x,Math.floor(c/w)+y]).filter(([x,y])=>x>=0&&y>=0&&x<w&&y<w&&g[y*w+x]<0).map(([x,y])=>y*w+x);let ok=true;
  while(ok&&g.includes(-1)){const free=g.map((v,i)=>v<0?i:-1).filter(i=>i>=0).sort((a,b)=>nb(a).length-nb(b).length||Math.random()-.5),want=R(lo,hi),p=[free[0]];g[free[0]]=P.length;while(p.length<want){const n=nb(p.at(-1)).filter(c=>{const X=[...p,c].map(i=>i%w),Y=[...p,c].map(i=>Math.floor(i/w));return Math.max(...X)-Math.min(...X)<4&&Math.max(...Y)-Math.min(...Y)<4});if(!n.length)break;n.sort((a,b)=>nb(a).length-nb(b).length||Math.random()-.5);const c=Math.random()<.7?n[0]:pick(n);g[c]=P.length;p.push(c)}if(p.length<lo)ok=false;P.push(p)}
  if(!ok||P.length>8||P.filter(p=>p.every(c=>c%w===p[0]%w)||p.every(c=>Math.floor(c/w)===Math.floor(p[0]/w))).length>2)continue;
  const col=mix([...Array(8).keys()]);return{k:'cats',l,w,z:264/w,P:mix(P).map((p,i)=>{if(Math.random()<.5)p=[...p].reverse();const X=Math.min(...p.map(c=>c%w)),Y=Math.min(...p.map(c=>Math.floor(c/w)));return{cells:p.map(c=>[c%w-X,Math.floor(c/w)-Y]),sol:[X,Y],at:null,col:col[i]}})}}};
const CX=68,CY=8,SL=i=>[i%4*100+2,290+Math.floor(i/4)*98]; // коробка и места под ней
const size=p=>[Math.max(...p.cells.map(c=>c[0]))+1,Math.max(...p.cells.map(c=>c[1]))+1];
const taken=(q,skip)=>new Set(q.P.flatMap((p,i)=>i===skip||!p.at?[]:p.cells.map(([x,y])=>(y+p.at[1])*q.w+x+p.at[0])));
const roomy=(q,i,at)=>{const T=taken(q,i);return q.P[i].cells.every(([x,y])=>{x+=at[0];y+=at[1];return x>=0&&y>=0&&x<q.w&&y<q.w&&!T.has(y*q.w+x)})};
const trayPos=(q,i)=>{const[x,y]=SL(i),[a,b]=size(q.P[i]),k=.5*44/q.z;return[x+(96-a*q.z*k)/2,y+(94-b*q.z*k)/2,k]};
const catsIn=q=>{const z=q.z,done=st?.done;let s=`<path d="M${CX-12} ${CY-4}h288v280h-288Z" fill="#d9a066" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${CX} ${CY}h264v264h-264Z" fill="#fbe6c8"/>`,d='';for(let i=0;i<=q.w;i++)d+=`M${CX+i*z} ${CY}v264M${CX} ${CY+i*z}h264`;s+=`<path d="${d}" stroke="#c99d6a" stroke-width="1.4"/>`;
 const H=q.hold,g=(p,i)=>at(CX+p.at[0]*z,CY+p.at[1]*z,1,cat(p.cells,p.col,z,done));
 if(H?.to)s+=q.P[H.i].cells.map(([x,y])=>`<path d="M${CX+(x+H.to[0])*z} ${CY+(y+H.to[1])*z}h${z}v${z}h${-z}Z" fill="#35a85355"/>`).join('');
 q.P.forEach((p,i)=>{if(H?.i===i)return;if(p.at)s+=g(p,i);else{const[x,y,k]=trayPos(q,i);s+=at(f1(x),f1(y),f1(k*100)/100,cat(p.cells,p.col,z))}});
 if(H)s+=at(f1(H.x),f1(H.y),1,cat(q.P[H.i].cells,q.P[H.i].col,z));return s};
const catAt=(q,[x,y])=>{const a=Math.floor((x-CX)/q.z),b=Math.floor((y-CY)/q.z);if(a>=0&&b>=0&&a<q.w&&b<q.w)return q.P.findIndex(p=>p.at&&p.cells.some(c=>c[0]+p.at[0]===a&&c[1]+p.at[1]===b));return q.P.findIndex((p,i)=>{const s=SL(i);return!p.at&&x>=s[0]&&x<s[0]+98&&y>=s[1]&&y<s[1]+96})};

/* ---------- найди отличия: сцена 300 × 420 ---------- */
const SKY=[[52,46],[150,42],[248,48]],LOW=[[40,300],[262,300],[40,382],[262,382]],SET=[['sun','cloud','balloon','rainbow','kite','star','moon'],['mushroom','tulip','cactus','snail','sock','banana','cheese','apple','poo','fish','crown','frog']],SPOT=[[30,98],[270-96,98],[92,262]];
const DY={top:22,eyes:64,low:106,col:84};
const differ=l=>{const need=[4,6,7][l-1],sky=mix(SET[0]),low=mix(SET[1]),E=[...SKY.map((p,i)=>({t:0,p,i:sky[i],z:58})),...LOW.map((p,i)=>({t:1,p,i:low[i],z:54}))],M=SPOT.map(p=>({p,m:freak()})),E2=E.map(e=>({...e})),M2=M.map(o=>({p:o.p,m:{...o.m}})),D=[];
 const jobs=mix([...E.map((_,i)=>['e',i]),...M.flatMap((_,i)=>[['m',i],['m',i]])]),used={};let k=0;
 for(const[t,i]of jobs){if(D.length===need)break;if(t==='e'){const e=E2[i],kind=pick(l===1?['swap','gone']:['swap','gone','small','turn']);if(kind==='swap')e.i=(e.t?low:sky)[(e.t?4:3)+k++%3];else if(kind==='gone')(Math.random()<.5?e:E[i]).off=true;else if(kind==='small')e.z=32;else e.r=pick([-50,50]);D.push({x:e.p[0],y:e.p[1],r:42})}
  else{const u=used[i]??=[],m=M2[i].m,o=u.includes('col')?[]:['top','eyes','low',...(u.length?[]:['col'])].filter(z=>!u.includes(z));if(!o.length)continue;const z=pick(o);u.push(z);
   if(z==='top'){const a=pick(['hat','horn']);m[a]=1-m[a]}else if(z==='eyes')m.eyes=m.eyes%3+1;else if(z==='col')m.col=pick([...COLS].filter(c=>c!==m.col));else{const a=pick(['must','tong','tie','dots']);m[a]=1-m[a]}D.push({x:M[i].p[0]+60,y:M[i].p[1]+DY[z],r:z==='col'?66:40})}}
 return D.length<need?differ(l):{k:'dif',E:[E,E2],M:[M,M2],D,f:[],slips:0}};
const scene=(q,n)=>{let s=`<path d="M0 0H300V420H0Z" fill="#dff1ff"/><path d="M0 236Q70 214 150 232 230 250 300 226V420H0Z" fill="#cdeaa8"/>`;q.E[n].forEach(e=>{if(!e.off)s+=im(e.i,e.p[0],e.p[1],e.z,e.r||0)});q.M[n].forEach(o=>s+=at(o.p[0],o.p[1],1,monster(o.m)));
 q.f.forEach(i=>{const d=q.D[i];s+=`<circle class="ring" cx="${d.x}" cy="${d.y}" r="${Math.min(d.r,58)}" fill="none" stroke="${C.r}" stroke-width="5" stroke-dasharray="200 9"/>`});if(q.tip!=null){const d=q.D[q.tip];s+=`<circle class="bad" cx="${d.x}" cy="${d.y}" r="52" fill="#ffd23f66" stroke="#ffd23f" stroke-width="5"/>`}return s+ink(poly([[2,2],[298,2],[298,418],[2,418]],9,1.2),4,INK)};
const tapScene=(el,e)=>{const q=st.q,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*300,y=(e.clientY-r.top)/r.height*420;let b=-1,bd=1e9;q.D.forEach((d,i)=>{const h=Math.hypot(d.x-x,d.y-y);if(!q.f.includes(i)&&h<d.r&&h<bd){bd=h;b=i}});
 if(b<0){if(q.D.some((d,i)=>q.f.includes(i)&&Math.hypot(d.x-x,d.y-y)<d.r))return;if(++q.slips>3)st.miss=true;return slide([230,170],.14)}q.f.push(b);q.tip=null;tone([600,800],.07);if(q.f.length===q.D.length)return right();draw()};

/* ---------- свинка и лужа ---------- */
const CROWD=[['cow','#f3e6dc'],['dog','#d9a066'],['cat','#ffc04d'],['tiger','#ffae3b'],['frog','#8ccf5c'],['panda','#f4f4f4'],['koala','#a9b4c4'],['monkey','#a9744f'],['rabbit','#e3dff0'],['mouse','#b9c0d0'],['hamster','#f0b96a'],['bear','#b07a52'],['wolf','#9aa9ba'],['fox','#ff9447'],['lion','#f7bd45'],['horse','#c08a5c']];
const farm=(l,g)=>{g??=FARM[l-1][fresh('pig'+l,FARM[l-1].length)];const w=Math.sqrt(g.length),face=mix(CROWD),P=[...new Set(g.replace(/\./g,''))].sort().map((c,i)=>{const a=g.indexOf(c),n=g.split(c).length-1,h=g[a+1]===c&&a%w<w-1;return{h,n,f:h?Math.floor(a/w):a%w,v:h?a%w:Math.floor(a/w),skin:i?face[i-1]:['pig','#ffb0c4']}});return{k:'pig',w,P,from:P.map(p=>p.v),plan:null}};
const grid=(q,pos)=>{const g=Array(q.w*q.w).fill(-1);q.P.forEach((p,i)=>{for(let k=0;k<p.n;k++)g[p.h?p.f*q.w+pos[i]+k:(pos[i]+k)*q.w+p.f]=i});return g};
const range=(q,i,g,v)=>{const p=q.P[i],c=x=>g[p.h?p.f*q.w+x:x*q.w+p.f];let a=v,b=v;while(a>0&&c(a-1)<0)a--;while(b+p.n<q.w&&c(b+p.n)<0)b++;return[a,b]};
const farmWay=q=>{const s0=q.P.map(p=>p.v),K=s=>String.fromCharCode(...s),from=new Map([[K(s0),null]]),Q=[s0];for(const s of Q){if(s[0]===q.w-2){const o=[];for(let k=K(s);from.get(k);k=from.get(k)[0])o.unshift(from.get(k).slice(1));return o}const g=grid(q,s);for(let i=0;i<s.length;i++){const[a,b]=range(q,i,g,s[i]);for(let v=a;v<=b;v++)if(v!==s[i]){const t=s.slice();t[i]=v;const k=K(t);if(!from.has(k)){from.set(k,[K(s),i,v]);Q.push(t)}}}}return null};
const beast=(p,z,i)=>{const L=p.n*z-8,T=z-12,[f,c]=p.skin;let s='';const leg=x=>`M${x} ${p.h?z-9:0}v5`;
 if(p.h){const fx=i?24:L-20;s+=ink(i?`M${L+2} ${z/2-4}q9-4 5-14`:`M5 ${z/2-2}q-9-2-4-9 5-5 7 0`,4.5,INK)+ink([14,30,L-22,L-6].map(leg).join(''),6,INK)+`<rect x="4" y="7" width="${L}" height="${T-3}" rx="${T/2-3}" fill="${c}" stroke="${INK}" stroke-width="3.2"/>`;for(let x=58;x<L-16;x+=15)s+=i?ink(`M${x} 13v11`,4,'#27348b38'):'';s+=im(f,fx+4,z/2-1,z-8)}
 else{s+=ink(`M${z/2} ${L+2}q-2 6 8 5`,4.5,INK)+ink(`M8 ${L-16}h-5M${z-8} ${L-16}h5M8 58h-5M${z-8} 58h5`,6,INK)+`<rect x="7" y="4" width="${z-14}" height="${L}" rx="${T/2-3}" fill="${c}" stroke="${INK}" stroke-width="3.2"/>`;for(let y=62;y<L-10;y+=15)s+=ink(`M14 ${y}h11`,4,'#27348b38');s+=im(f,z/2,26,z-8)}return s};
const pigIn=q=>{const z=60,w=q.w*z;let s='',d='';for(let i=0;i<q.w*q.w;i++)if((i%q.w+Math.floor(i/q.w))%2)d+=`M${i%q.w*z} ${Math.floor(i/q.w)*z}h60v60h-60Z`;s+=`<path d="M0 0H${w}V${w}H0Z" fill="#e9f7d4"/><path d="${d}" fill="#dbf0bd"/><path d="M${w+4} 126q34-22 66-8 34-4 38 30 4 34-34 34-30 14-52-4-24-2-18-52Z" fill="#9a6a42" stroke="${INK}" stroke-width="3.4"/>${ink(`M${w+34} 140q14-8 28 0M${w+52} 164q14 8 30-2`,4,'#c79a6d')}`;
 s+=ink(stroke([0,0],[w,0],1)+stroke([0,0],[0,w],2)+stroke([0,w],[w,w],3)+stroke([w,0],[w,120],4)+stroke([w,180],[w,w],5),5,INK);
 q.P.forEach((p,i)=>{const v=(q.drag?.i===i?q.drag.v:st?.done&&!i?q.w-.04:p.v)*z;s+=`<g ${q.tip===i?'class="bad"':''} transform="translate(${f1(p.h?v:p.f*z)} ${f1(p.h?p.f*z:v)})">${beast(p,z,i)}</g>`});
 if(st?.done)s+=[[20,104],[96,98],[120,124],[6,196],[104,196]].map(([x,y],i)=>dot(w+x,y,4+i%3*2,'#9a6a42')).join('');return s};

/* ---------- макароны ---------- */
const FOOD=['cheese','broccoli','mushroom','apple','banana','sock'],EATERS=['cat','dog','frog','pig','bear','monkey','panda','lion','koala','hamster','rabbit','fox'];
const curve=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<14;k++){const t=k/14,q=t*t,w=q*t,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*q+(3*b[j]-a[j]-3*c[j]+d[j])*w);o.push([f(0),f(1)])}}o.push(P.at(-1));return o};
// линии должны пересекаться под заметным углом, иначе глазами их не проследить
const clear=(A,B)=>{for(let i=1;i<A.length;i++)for(let j=1;j<B.length;j++){const dx=A[i][0]-B[j][0],dy=A[i][1]-B[j][1];if(dx*dx+dy*dy>256)continue;const u=[A[i][0]-A[i-1][0],A[i][1]-A[i-1][1]],v=[B[j][0]-B[j-1][0],B[j][1]-B[j-1][1]],s=Math.abs(u[0]*v[1]-u[1]*v[0])/(Math.hypot(...u)*Math.hypot(...v)||1);if(s<.5)return false}return true};
const noodle=l=>{const n=[4,5,6][l-1],m=[2,3,4][l-1],X=i=>700*(i+.5)/n;for(;;){const to=mix([...Array(n).keys()]);if(to.filter((t,i)=>t===i).length>1)continue;const L=[];
  for(let i=0;i<n;i++){let ok=null;for(let t=0;t<160&&!ok;t++){const P=[[X(i),92],[X(i)+R(-10,10),122]];for(let k=1;k<=m;k++)P.push([R(40,660),122+(k*330)/(m+1)+R(-16,16)]);P.push([X(to[i])+R(-10,10),450],[X(to[i]),482]);const c=curve(P);if(c.every(p=>p[0]>18&&p[0]<682)&&L.every(x=>clear(x,c)))ok=c}if(!ok)break;L.push(ok)}
  if(L.length<n)continue;const a=R(0,n-1);return{k:'noo',n,to,L,a,o:[...Array(n).keys()],who:mix(EATERS).slice(0,n),food:mix(FOOD),X,show:0}}};
const line=p=>'M'+p.map(a=>f1(a[0])+' '+f1(a[1])).join('L');
const nooIn=q=>{const plate=x=>`<ellipse cx="${x}" cy="530" rx="46" ry="15" fill="#fff" stroke="${INK}" stroke-width="3.4"/>`;let s=q.X?q.L.map((_,i)=>plate(q.X(i))).join(''):'';const done=st?.done;q.L.forEach((c,i)=>{s+=ink(line(c),14,INK)+ink(line(c),9,done&&i===q.a?'#ff8a5c':'#ffdf7a',done&&i===q.a?'class="slurp"':'')});
 if(q.show&&!done){const c=[...q.L[q.a]].reverse();s+=ink(line(c.slice(0,Math.ceil(c.length*Math.min(1,q.show*.35)))),6,C.r)}
 const ball=x=>dot(x,508,24,'#8a4b2a',`stroke="${INK}" stroke-width="3.4"`)+ink(`M${x-10} 500q4-6 10-5M${x+6} 514l6-3M${x-8} 517l5 2`,3.4,'#c9814f');
 let f=0;q.to.forEach((t,i)=>{const x=q.X(t);s+=i===q.a?ball(x):im(q.food[f++],x,508,48)});
 return s};
const nooFaces=q=>q.who.map((w,i)=>`<g data-opt="${i}" id="opt-${i}" role="button" tabindex="0" aria-label="${i+1}" class="${st.out.includes(i)?'out':''} ${st.shake===i?'no':''} ${st.done&&i===q.a?'joy':''}"><circle cx="${q.X(i)}" cy="50" r="49" fill="${st.done&&i===q.a?'#ffd23f':'#ffffffb0'}" stroke="${INK}" stroke-width="3"/>${im(w,q.X(i),50,76)}</g>`).join('');

/* ---------- смешные числа ---------- */
const FUN=['cat','pig','monkey','banana','robot','cactus','avocado','broccoli','bear','cow','dog','frog'];
const sums=l=>{for(;;){const[x,y,z]=mix(FUN),hi=[9,10,12][l-1],a=R(2,hi),b=R(1,hi),c=R(1,hi);if(new Set([a,b,c]).size<3)continue;let rows,ask,ans;
  if(l===1){rows=[[x,'+',x,2*a],pick([[x,'+',y,a+b],[y,'+',x,a+b]])];ask=[y];ans=b}
  else if(l===2){if(R(0,1)){rows=[[x,'+',x,'+',x,3*a],[x,'+',y,a+b],[y,'+',z,b+c]];ask=[z];ans=c}else{if(a<=b)continue;rows=[[x,'+',x,2*a],[x,'-',y,a-b],[y,'+',y,'+',z,2*b+c]];ask=[z];ans=c}}
  else if(R(0,1)){if(b<=a)continue;rows=[[x,'+',x,'+',x,3*a],[y,'-',x,b-a],[y,'+',z,'+',z,b+2*c]];ask=[x,'+',y,'+',z];ans=a+b+c}
  else{if(b<=c)continue;rows=[[x,'+',x,2*a],[x,'+',y,'+',y,a+2*b],[y,'-',z,b-c]];ask=[y,'+',z,'-',x];ans=b+c-a;if(ans<1)continue}
  const key=ans+'.'+a+b+c;if(st.keys.has(key))continue;st.keys.add(key);const o=near(ans,mix([-3,-2,-1,1,2,3]).concat(4,5));return{k:'eq',l,rows,ask,o,a:o.indexOf(ans),val:{[x]:a,[y]:b,[z]:c},order:ask.length===1&&l===1?[x]:[x,y],open:[]}}};
const eqRow=(q,r,end)=>`<div class="sum">${r.map(t=>typeof t==='number'?`<i>=</i><b>${t}</b>`:t in q.val?`<span class="sym">${art(t)}${q.open.includes(t)||st.done?`<em>${q.val[t]}</em>`:''}</span>`:`<i>${t==='-'?'−':t}</i>`).join('')}${end||''}</div>`;

/* ---------- машина-обжора ---------- */
const OPS={'+':(x,n)=>x+n,'−':(x,n)=>x-n,'×':(x,n)=>x*n,'from':(x,n)=>n-x};
const mach=l=>{for(;;){let ops,xs=mix([...Array(10).keys()].map(i=>i+1)),rev=false;
  if(l===1)ops=[pick([['+',R(3,9)],['−',R(3,9)],['+',10]])];else if(l===2)ops=[pick([['×',2],['×',3],['×',10],['from',10],['from',20],['×',2]])];else ops=[pick([['×',2],['×',2],['×',3]]),pick([['+',R(1,5)],['−',R(1,3)]])];
  if(l===1&&ops[0][0]==='−')xs=mix([...Array(11).keys()].map(i=>i+ops[0][1]));if(l===1&&ops[0][0]==='+')xs=mix([...Array(14).keys()].map(i=>i+2));if(ops[0][1]===10&&ops[0][0]==='from')xs=xs.filter(x=>x<10);if(l>1)xs=xs.filter(x=>x>1||ops[0][0]==='from');
  const f=x=>ops.reduce((a,[o,n])=>OPS[o](a,n),x);xs=xs.slice(0,4);if(xs.length<4||xs.some(x=>f(x)<0))continue;const key=JSON.stringify(ops);if(st.keys.has(key)&&Math.random()<.97)continue;st.keys.add(key);
  // на втором и третьем уровне иногда спрашиваем наоборот: что положили в машину
  rev=l>1&&st.i%3===2;const T=xs.map(x=>[x,f(x)]),ex=T.slice(0,3).sort((a,b)=>a[0]-b[0]),t=T[3],ans=rev?t[0]:t[1],step=ops[0][0]==='×'&&!rev?[ops[0][1],-ops[0][1]]:[10,-10];if(ex.some(e=>e[1]===t[1]))continue;
  const o=near(ans,mix([...mix([-2,-1,1,2]).slice(0,2),pick(step)]).concat(3,-3,4));return{k:'mac',l,ops,ex,t,rev,o,a:o.indexOf(ans),open:0}}};
const rule=(q,n)=>{const s=q.ops.map(([o,v],i)=>i<n?(o==='from'?v+' − ?':`${o} ${v}`):'?');return s.join('   ')};

/* ---------- экраны ---------- */
const make={fact,who,cats:pack,dif:differ,pig:farm,noo:noodle,eq:sums,mac:mach},DRAG={cats:catsIn,pig:pigIn};
const nextQ=()=>{Object.assign(st,{out:[],done:false,ok:false,miss:false,msg:'',shake:''});st.q=make[st.g](st.l)};
const app=document.getElementById('app'),$=i=>document.getElementById(i),N=()=>ROUNDS[st.g][st.l-1];
const askKey=()=>{const{g,q}=st;return g==='who'?'who.'+q.case:g==='mac'?q.rev?'mac.2':q.l===3?'mac.3':'mac.1':g+'.1'};
const ask=()=>say(askKey(),...(st.g==='fact'?['f.'+st.q.key]:st.g==='who'?st.q.c.map(c=>'c.'+c):[]));
const btn=(cls,id,act,label,html,more='')=>`<button class="${cls}" id="${id}" data-do="${act}" aria-label="${label}" ${more}>${html}</button>`;
const soundBtn=()=>btn('ico','sound','sound',W('sound'),I.snd(S.sound),`aria-pressed="${S.sound}"`);
const book=(l,r,c='')=>`<div class="book ${c}"><section class="page l">${l}</section><div class="coil"></div><section class="page r">${r}</section></div>`;
const M1={col:'g',eyes:3,body:0,s:7,must:1,hat:1},M2={col:'v',eyes:1,body:2,s:5,horn:1,tong:1};
const demo={fact:()=>art('poo',PIC),who:()=>svg(at(4,3,.62,monster(M1))+at(30,8,.6,''),'-2 0 82 100'),cats:()=>{const z=50;return svg(`<path d="M2 2h146v146h-146Z" fill="#fbe6c8" stroke="${INK}" stroke-width="4"/>`+cat([[2,0],[1,0],[0,0],[0,1]],0,z)+cat([[1,1],[2,1],[2,2],[1,2],[0,2]],1,z),'-4 -4 160 160')},
 dif:()=>svg(at(0,8,.42,monster({...M2,tong:0}))+at(50,8,.42,monster(M2))+dot(75,53,13,'none',`stroke="${C.r}" stroke-width="3"`),'-2 -6 106 84'),pig:()=>svg(`<path d="M150 20q34-22 56-4 24 30-10 44-40 10-52-6-10-22 6-34Z" fill="#9a6a42" stroke="${INK}" stroke-width="3.4"/>`+beast({h:true,n:2,skin:['pig','#ffb0c4']},60,0)+at(60,66,1,beast({h:true,n:3,skin:CROWD[2]},60,1)),'-4 0 250 128'),
 noo:()=>{const w=p=>ink(p,11,INK)+ink(p,7,'#ffdf7a');return svg(w('M25 38C26 60 80 62 76 86')+w('M76 38C74 62 20 58 26 86')+im('dog',25,22,36)+im('cat',76,22,36)+dot(27,88,9,'#8a4b2a',`stroke="${INK}" stroke-width="2"`)+im('cheese',77,88,20))},
 eq:()=>svg(at(-2,0,.46,ART.banana())+ink('M52 16v14M45 23h14',4,INK)+at(60,0,.46,ART.banana())+`<text x="53" y="84" style="font-size:34px;font-weight:800">= 8</text>`,'-4 -4 114 98'),mac:()=>svg(machine('?'),'0 0 300 295')};
const homeView=()=>book(`<div class="row"><div class="lang">${Object.entries(LANGS).map(([k,v])=>`<button id="lang-${k}" data-lang="${k}" lang="${k}" aria-pressed="${S.lang===k}">${v}</button>`).join('')}</div><span class="sp"></span>${soundBtn()}</div>
 <h1>${W('title')}</h1><p class="count">${W('stickers')}: ${total()} / ${ALL}</p>
 <div class="album"><div class="spots">${GAMES.flatMap(g=>[1,2,3].map(l=>{const n=stick(g,l);return has(g,l)?`<button class="stk" id="stk-${n}" data-stk="${n}" aria-label="${W('n.'+n)}">${art(n)}</button>`:`<span>${svg(ink('M50 10C24 8 8 30 11 52 14 78 34 92 54 89 78 86 92 66 88 44 84 22 68 10 46 12',3.5,'#27348b66','stroke-dasharray="7 9"')+'<text x="50" y="62" style="font-size:36px;opacity:.4">?</text>')}</span>`})).join('')}</div></div><p class="quip" id="quip" aria-live="polite"></p>`,
 `<div class="tiles">${GAMES.map(g=>`<button class="tile" id="spot-${g}" data-game="${g}">${demo[g]()}<b>${W('g')[g]}</b><small>${W('s')[g]}</small><span class="ticks">${[1,2,3].map(l=>tick(has(g,l),l)).join('')}</span></button>`).join('')}</div>`);
const fit=(w,h,body,cls='',id='',x=0,x0=0,y0=0)=>svg(body,`${x0} ${y0} ${f1(w)} ${f1(h)}`,`class="fit ${cls}" ${id?`id="${id}"`:''} style="--r:${(w/h).toFixed(3)};--x:${x}px"`);
const VB={cats:q=>[404,290+Math.ceil(q.P.length/4)*98+4,-2,0],pig:q=>[q.w*60+128,q.w*60+10,-5,-5]};
const opts=q=>`<div class="opts">${q.o.map((o,i)=>`<button class="opt ${st.out.includes(i)?'out':''} ${st.shake===i?'no':''} ${st.done&&i===q.a?'yes':''}" id="opt-${i}" data-opt="${i}">${o}</button>`).join('')}</div>`;
const board=q=>{const[w,h,x,y]=VB[q.k](q);return fit(w,h,DRAG[q.k](q),'drag','board',0,x,y)};
const view={cats:board,pig:board,
 fact:q=>`<div class="fact">${art(q.key,PIC,`class="pic ${st.done?'joy':''}"`)}<p class="say2">${W('f.'+q.key)}</p>${st.done?`<p class="why ${q.a?'f':'t'}"><b>${W(q.a?'itsfalse':'itstrue')}</b> ${W('a.'+q.key)}</p>`:`<div class="opts two">${[0,1].map(i=>`<button class="opt ${i?'f':'t'}" id="opt-${i}" data-opt="${i}">${W(i?'no':'yes')}</button>`).join('')}</div>`}</div>`,
 who:q=>st.done?`<div class="caught"><div class="bars">${svg(monster(q.M[q.a]),'-4 0 128 150','class="joy"')}</div></div>`:`<div class="crew" style="--n:${q.M.length>6?q.M.length/3:3};--m:${q.M.length>6?3:2}">${q.M.map((m,i)=>`<button class="mon ${q.x.includes(i)?'gone':''} ${st.shake===i?'no':''}" id="mon-${i}" data-mon="${i}" aria-label="${W('monster')} ${i+1}" aria-pressed="${q.x.includes(i)}">${svg(monster(m)+(q.x.includes(i)?ink('M14 30 106 130M106 30 14 130',8,C.r):''),'-6 0 132 150')}</button>`).join('')}</div>`,
 dif:q=>`<div class="pair">${[0,1].map(n=>svg(scene(q,n),'0 0 300 420',`class="scene" id="scene-${n}" data-scene="${n}"`)).join('')}</div><div class="ticks big">${q.D.map((_,i)=>tick(i<q.f.length,i)).join('')}</div>`,
 noo:q=>fit(700,552,nooIn(q)+nooFaces(q)),
 eq:q=>`<div class="sums" style="--k:${q.rows.length+1}">${q.rows.map(r=>eqRow(q,r)).join('')}${eqRow(q,q.ask,`<i>=</i><b class="q">${st.done?q.o[q.a]:'?'}</b>`)}</div>${opts(q)}`,
 mac:q=>{const row=(a,b,c='')=>`<div class="io ${c}"><b class="in">${a}</b>${svg(ink('M8 50H84M62 26 88 50 62 74',11,INK))}<b class="out1">${b}</b></div>`,[a,b]=q.t,d=st.done;return `<div class="mach"><div class="table">${q.ex.map(e=>row(...e)).join('')}${row(q.rev&&!d?'?':a,!q.rev&&!d?'?':b,'ask1')}</div><div class="eater ${d?'joy':''}">${svg(machine(rule(q,d?9:q.open),d?{ru:'Ик!',en:'Burp!',vi:'Ợ!'}[S.lang]:''),'0 0 300 295')}</div></div>${opts(q)}`}};
const extra=q=>q.k==='who'?`<div class="clues">${q.c.map((c,i)=>`<button class="clue ${q.bad===i?'hot':''}" id="clue-${i}" data-clue="${c}">${W('c.'+c)}</button>`).join('')}</div>`:!st.done&&DRAG[q.k]?`<div class="tools">${btn('tool','clear','clear',W('clear'),I.wipe)}</div>`:'';
const playView=()=>{const{q,g,l}=st,n=N();return book(`<div class="row">${btn('ico','home','home',W('home'),I.home)}${st.end?'':btn('ico','help','help',W('help'),I.lamp)}<span class="sp"></span>${soundBtn()}</div>
 <div class="row"><div class="row" role="group" aria-label="${W('level')}">${[1,2,3].map(x=>`<button class="lv" id="lvl-${x}" data-level="${x}" aria-label="${W('level')} ${x}" aria-pressed="${x===l}">${x}</button>`).join('')}</div><div class="ticks sp">${Array.from({length:n},(_,i)=>tick(i<st.i||i===st.i&&st.done||st.end,i)).join('')}</div></div>
 <div class="name">${W('g')[g]}</div>
 ${st.end?`<div class="foot fin"><div class="msg ok">${W(total()===ALL?'all':'won')}</div><p>${W('first')(st.good,n)}</p>${l<3?`<button class="go" id="harder" data-level="${l+1}">${W('harder')}</button>`:''}<button class="go alt" id="again" data-level="${l}">${W('again')}</button><button class="go alt" id="town" data-do="home">${W('home')}</button></div>`
 :`<div class="ask"><h2 id="ask" tabindex="-1">${W(askKey())}</h2>${btn('ico say','say','listen',W('listen'),I.snd(true))}</div>${extra(q)}<div class="foot"><div class="msg ${st.ok?'ok':''}" id="msg" aria-live="polite">${st.msg}</div>${st.done?`<button class="go pop" id="next" data-do="next">${W('next')}</button>`:''}</div>`}`,
 `<div class="work">${st.end?`<div class="prize stk">${art(stick(g,l))}</div><p class="joke">${W('n.'+stick(g,l))}</p>`:view[q.k](q)}</div>`,'g-'+g)};
const draw=()=>{document.documentElement.lang=S.lang;document.title=W('title');const f=document.activeElement?.id;app.innerHTML=st?playView():homeView();if(f)$(f)?.focus({preventScroll:true})};
const redraw=()=>{$('board').innerHTML=DRAG[st.q.k](st.q)};

/* ---------- ход игры ---------- */
const start=(g,l)=>{st={g,l,i:0,good:0,keys:new Set(),end:false};hold=null;nextQ();draw();scrollTo(0,0);ask()};
const right=(...keys)=>{hold=null;const q=st.q;st.done=st.ok=true;q.tip=q.hold=q.drag=null;if(!st.miss)st.good++;const y=keys[0]||'yes'+R(1,4);st.msg=W(y);tone([523,659,784,1047]);const f={noo:slurp,mac:burp,cats:meow,pig:oink}[q.k];if(f)setTimeout(f,350);draw();$('next')?.scrollIntoView({block:'nearest'});say(y)};
const note=k=>{st.miss=true;st.ok=false;st.msg=W(k);tone([330,262]);draw();st.shake='';say(k)};
const guess=i=>{const q=st.q;if(st.done||st.out.includes(i))return;
 if(q.k==='fact'){hold=null;const ok=i===q.a;st.done=true;st.ok=ok;if(ok&&!st.miss)st.good++;st.msg=ok?W('yes'+(q.y=R(1,4))):'';if(ok)tone([523,659,784,1047]);else boing();draw();$('next')?.scrollIntoView({block:'nearest'});return say(q.a?'itsfalse':'itstrue','a.'+q.key)}
 if(i===q.a)return right();st.out.push(i);st.shake=i;note(q.k+'.no')};

/* перетаскивание: доска в разметке остаётся той же, меняется только её содержимое */
let hold=null;
const spot=e=>{const r=$('board').getBoundingClientRect(),[w,h,x,y]=VB[st.q.k](st.q);return[(e.clientX-r.left)/r.width*w+x,(e.clientY-r.top)/r.height*h+y]};
app.addEventListener('pointerdown',e=>{if(e.target.id!=='board'||!st||st.done||hold)return;const q=st.q,p=spot(e);e.preventDefault();q.tip=null;
 if(q.k==='cats'){const i=catAt(q,p);if(i<0)return;const c=q.P[i],[a,b]=size(c);let gx,gy;if(c.at){gx=p[0]-CX-c.at[0]*q.z;gy=p[1]-CY-c.at[1]*q.z}else{gx=a*q.z/2;gy=b*q.z/2}hold={id:e.pointerId,gx,gy,was:c.at};c.at=null;q.hold={i,x:p[0]-gx,y:p[1]-gy,to:null};aim(q);meow()}
 else{const x=Math.floor(p[0]/60),y=Math.floor(p[1]/60);if(x<0||y<0||x>=q.w||y>=q.w)return;const g=grid(q,q.P.map(c=>c.v)),i=g[y*q.w+x];if(i<0)return;const c=q.P[i];hold={id:e.pointerId,p,v:c.v,lim:range(q,i,g,c.v)};q.drag={i,v:c.v};oink()}
 try{e.target.setPointerCapture(e.pointerId)}catch{}redraw()});
const aim=q=>{const H=q.hold,t=[Math.round((H.x-CX)/q.z),Math.round((H.y-CY)/q.z)];H.to=roomy(q,H.i,t)?t:null};
app.addEventListener('pointermove',e=>{if(!hold||e.pointerId!==hold.id||!st||st.done)return;const q=st.q,p=spot(e);if(q.k==='cats'){q.hold.x=p[0]-hold.gx;q.hold.y=p[1]-hold.gy;aim(q)}
 else{const c=q.P[q.drag.i],d=(c.h?p[0]-hold.p[0]:p[1]-hold.p[1])/60;q.drag.v=Math.max(hold.lim[0],Math.min(hold.lim[1],hold.v+d))}redraw()});
const catsFull=q=>q.P.every(p=>p.at);
const lift=e=>{if(!hold||e.pointerId!==hold.id)return;const h=hold;hold=null;if(!st||st.done)return;const q=st.q;
 if(q.k==='cats'){const H=q.hold,p=q.P[H.i];p.at=H.to;q.hold=null;if(p.at)tone([300,420],.06);if(catsFull(q))return right('cats.yes')}
 else{const c=q.P[q.drag.i],v=Math.round(q.drag.v);if(v!==c.v){c.v=v;const s=q.plan?.[0];if(s&&s[0]===q.drag.i&&s[1]===v)q.plan.shift();else q.plan=null;tone([360],.05)}q.drag=null;if(q.P[0].v===q.w-2)return right('pig.yes')}redraw()};
app.addEventListener('pointerup',lift);app.addEventListener('pointercancel',lift);

const help=()=>{const q=st.q;if(st.done||hold)return;st.miss=true;tone([660,880]);
 if(q.k==='fact'){return guess(q.a)}
 if(q.k==='who'){const i=pick(q.M.map((_,i)=>i).filter(i=>i!==q.a&&!q.x.includes(i)));q.bad=q.c.findIndex(c=>!fits(q.M[i],c));q.x.push(i);st.msg='';if(q.x.length===q.M.length-1)return right('who.yes');return draw()}
 if(q.k==='cats'){const i=q.P.map((_,i)=>i).filter(i=>String(q.P[i].at)!==String(q.P[i].sol)).sort((a,b)=>q.P[b].cells.length-q.P[a].cells.length)[0],p=q.P[i],need=new Set(p.cells.map(([x,y])=>(y+p.sol[1])*q.w+x+p.sol[0]));q.P.forEach(o=>{if(o.at&&o.cells.some(([x,y])=>need.has((y+o.at[1])*q.w+x+o.at[0])))o.at=null});p.at=p.sol;if(catsFull(q))return right('cats.yes');return draw()}
 if(q.k==='dif'){q.tip=q.D.findIndex((_,i)=>!q.f.includes(i));return draw()}
 if(q.k==='pig'){q.plan??=farmWay(q);const[i,v]=q.plan.shift();q.P[i].v=v;q.tip=i;if(q.P[0].v===q.w-2)return right('pig.yes');return draw()}
 if(q.k==='noo'){q.show=Math.min(3,q.show+1);return draw()}
 if(q.k==='eq'){const n=q.order.find(x=>!q.open.includes(x));if(n){q.open.push(n);return draw()}}
 if(q.k==='mac'&&q.open<q.ops.length){q.open++;return draw()}
 const w=q.o.map((_,i)=>i).filter(i=>i!==q.a&&!st.out.includes(i));if(w.length>1){st.out.push(pick(w));draw()}};
const act={home(){hush();hold=null;st=null;draw();scrollTo(0,0)},sound(){S.sound=!S.sound;save();hush();draw();if(S.sound)st?st.end?say('won'):ask():say('title')},listen(){st.done&&st.g==='fact'?say(st.q.a?'itsfalse':'itstrue','a.'+st.q.key):ask()},help,
 clear(){const q=st.q;if(st.done)return;if(q.k==='cats')q.P.forEach(p=>p.at=null);else q.P.forEach((p,i)=>p.v=q.from[i]);q.plan=q.tip=null;tone([330,262],.06);draw()},
 next(){if(st.i+1<N()){st.i++;const k=askKey();nextQ();draw();scrollTo(0,0);if(['fact','who'].includes(st.g)||askKey()!==k)ask();else hush();return}st.end=true;S.won[st.g+st.l]=1;save();tone([523,659,784,1047,1319]);draw();scrollTo(0,0);say(total()===ALL?'all':'won','n.'+stick(st.g,st.l))}};
app.addEventListener('click',e=>{const b=e.target.closest('button,[data-opt],[data-scene]');if(!b)return;const d=b.dataset;
 if(d.do)return act[d.do]();if(d.lang){S.lang=d.lang;save();draw();return say('title')}if(d.stk){$('quip').textContent=W('n.'+d.stk);boing();return say('n.'+d.stk)}if(d.game){const l=[1,2,3].find(l=>!has(d.game,l))||1;return start(d.game,l)}if(d.level)return start(st.g,+d.level);if(d.clue)return say('c.'+d.clue);
 const q=st?.q;if(!q||st.done)return;if(d.opt)return guess(+d.opt);if(d.mon)return cross(+d.mon);if(d.scene)return tapScene(b,e)});
app.addEventListener('keydown',e=>{const g=e.target.closest?.('g[data-opt]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!st.done)guess(+g.dataset.opt)}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
draw();
}

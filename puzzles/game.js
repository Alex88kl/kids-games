{
const GAMES=['maze','sud','odd','mat','rid','pipe'],LANGS={ru:'Рус',en:'Eng',vi:'Việt'};
const ROUNDS={maze:[3,3,3],sud:[3,3,2],odd:[5,5,5],mat:[5,5,5],rid:[5,5,5],pipe:[4,4,3]};
const HOST={maze:'fish',sud:'octopus',odd:'crab',mat:'turtle',rid:'dolphin',pipe:'puffer'};
const TONE={maze:['#6fdcd6','#1597b4'],sud:['#ffb1a0','#e8705f'],odd:['#9fd8ff','#3d8fd1'],mat:['#ffd98a','#f2a33c'],rid:['#b9c6ff','#6d78d6'],pipe:['#8fe0c0','#2a9d8f']};
const PETS=['fish','crab','octopus','turtle','whale','shell'];

/* ---------- память ---------- */
const load=()=>{try{return JSON.parse(localStorage.getItem('puzzles-v1'))||{}}catch{return {}}};
const old=load(),S={lang:WORDS[old.lang]?old.lang:'ru',sound:old.sound!==false,won:old.won&&typeof old.won==='object'?old.won:{}};
const save=()=>{try{localStorage.setItem('puzzles-v1',JSON.stringify(S))}catch{}};
const W=k=>WORDS[S.lang][k],has=(g,l)=>!!S.won[g+l],total=()=>GAMES.reduce((s,g)=>s+[1,2,3].filter(l=>has(g,l)).length,0);
let st=null; // текущая игра; null, когда на экране сундук

/* ---------- звук: только записанный женский голос ---------- */
let ac,src=[],run=0;const buf={};
const ctx=()=>{ac??=new (window.AudioContext||window.webkitAudioContext)();try{navigator.audioSession.type='playback'}catch{}if(ac.state!=='running')ac.resume?.().catch?.(()=>{});return ac};
const tone=(fs,d=.12,v=.13)=>{if(!S.sound)return;try{ctx();fs.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),a=ac.currentTime+i*d;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.001,a+d*1.9);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+d*2)})}catch{}};
const file=f=>{const l=f.slice(0,2);for(const k in buf)if(k.slice(0,2)!==l)delete buf[k];
 return buf[f]??=fetch(`audio/${f}.mp3?v=1`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((a,z)=>ctx().decodeAudioData(b,a,z))).catch(()=>{delete buf[f]})};
const hush=()=>{run++;for(const s of src)try{s.stop()}catch{}src=[]};
const say=async(...keys)=>{hush();if(!S.sound)return;try{ctx();const id=run,l=S.lang;keys=keys.flat().filter(Boolean);
 const own=k=>/^q\d/.test(k),bs=await Promise.all(keys.map(k=>file(own(k)?`${l}-${k}`:l)));if(id!==run)return;let at=ac.currentTime+.05;
 keys.forEach((k,i)=>{const c=own(k)?[0,bs[i]?.duration]:CLIPS[l][k];if(!bs[i]||!c)return;const s=ac.createBufferSource();s.buffer=bs[i];s.connect(ac.destination);s.start(at,c[0],c[1]);src.push(s);at+=c[1]+.18})}catch{}};

/* ---------- рисунки ---------- */
const svg=(b,vb='0 0 100 100',a='')=>`<svg viewBox="${vb}" ${a} aria-hidden="true">${b}</svg>`,pic=(i,alt='')=>`<img src="img/${i}.svg" alt="${alt}" draggable="false">`;
const GC=[['#ff5d6c','#c92a45','#ffb3ba'],['#ffcb3d','#d98f0f','#fff0b8'],['#3fd08a','#12905a','#b9f5d6'],['#4aa8ff','#1c66c9','#c3e2ff'],['#c07bff','#8138cc','#ead1ff'],['#ff8a3d','#cf5312','#ffd2b0']];
const gemG=(i,on)=>{const[a,b,c]=on?GC[i%6]:['#0b466055','#0b466033','#0b466022'];return `<path d="M26 14H74L96 42 50 94 4 42Z" fill="${a}"/><path d="M74 14 96 42 50 94 68 42Z" fill="${b}"/><path d="M26 14H74L68 42H32Z" fill="${c}"/><path d="M4 42 26 14 32 42Z" fill="${a}"/>${on?'<path d="M32 42H68L50 94Z" fill="#fff" opacity=".22"/>':''}`};
const gem=(i,on)=>svg(gemG(i,on));
const chest=(won,label)=>{const spots=[...[0,1,2,3,4,5,6].map(i=>[62+i*52,146+(i%2)*8]),...[0,1,2,3,4,5].map(i=>[88+i*52,108+(i%2)*7]),...[0,1,2,3,4].map(i=>[114+i*52,70+(i%2)*6])];
 return svg(`<ellipse cx="260" cy="352" rx="250" ry="22" fill="#b98436" opacity=".55"/>
 <path d="M44 190V96Q44 14 126 14H394Q476 14 476 96V190Z" fill="#7a3d1a"/><path d="M66 190V102Q66 38 132 38H388Q454 38 454 102V190Z" fill="#3b1a0c"/><path d="M44 96Q44 14 126 14H394Q476 14 476 96" fill="none" stroke="#ffcb3d" stroke-width="12"/><path d="M128 14H162V40H128ZM358 14H392V40H358Z" fill="#ffcb3d"/>
 ${won===18?'<path d="M66 190V102Q66 38 132 38H388Q454 38 454 102V190Z" fill="#c9781f"/><path d="M110 190Q120 62 260 56 400 62 410 190Z" fill="#ffd977"/>':''}
 ${spots.map((_,i)=>17-i).map(i=>{const[x,y]=spots[i];return `<g transform="translate(${x} ${y}) rotate(${i*37%40-20} 30 30) scale(.62)">${i<won?gemG(i,true):'<path d="M26 14H74L96 42 50 94 4 42Z" fill="#5a2c14"/>'}</g>`}).join('')}
 <path d="M34 206H486L470 350H50Z" fill="#a9592a"/><path d="M486 206 470 350H396L404 206Z" fill="#8c4520"/><path d="M42 252H478M47 300H473" stroke="#8c4520" stroke-width="5"/><path d="M26 192H494V222H26Z" fill="#ffcb3d"/><path d="M26 212H494V222H26Z" fill="#dd9a1c"/>
 <path d="M104 222H142L146 350H110ZM378 222H416L410 350H374Z" fill="#ffcb3d"/><path d="M132 222H142L146 350H136ZM406 222H416L410 350H400Z" fill="#dd9a1c"/>
 <rect x="186" y="236" width="148" height="76" rx="22" fill="#ffcb3d"/><rect x="194" y="244" width="132" height="60" rx="16" fill="#fff1c4"/><text x="260" y="287">${won} / 18</text>`,'0 0 520 376',`class="chest" role="img"`).replace('aria-hidden="true"',`aria-label="${label}: ${won} / 18"`)};
const weed=svg('<path d="M60 300Q20 230 58 170 90 110 50 40 112 96 92 176 76 236 92 300Z" fill="#1c8f7a"/><path d="M104 300Q150 230 116 170 100 130 138 84 160 150 150 190 146 250 134 300Z" fill="#3fbf94"/><path d="M0 300V214Q8 196 18 214V240Q24 226 34 236V190Q42 172 52 190V262Q64 248 72 262V300Z" fill="#ff7f6e"/><path d="M0 300V250Q8 240 14 252V300Z" fill="#e2594a"/><path d="M160 300Q150 262 176 250 204 240 206 272 224 264 226 300Z" fill="#ffb0c4"/>','0 0 230 300');
const seaBack='<svg class="back" viewBox="0 0 1000 700" preserveAspectRatio="none" aria-hidden="true"><path d="M120 0H250L60 700H-160ZM380 0H440L360 700H200ZM600 0H760L900 700H640ZM860 0H910L1100 700H990Z" fill="#fff" opacity=".13"/><path d="M0 470Q140 380 290 450T590 430 1000 400V700H0Z" fill="#0b6488" opacity=".45"/></svg><svg class="bed" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 74Q200 10 430 54T1000 30V260H0Z" fill="#f0c272"/><path d="M0 120Q260 60 520 110T1000 88V260H0Z" fill="#ffe2a6"/></svg>';
const spk=on=>svg(`<path d="M10 36H30L54 16V84L30 64H10Z" fill="currentColor"/>${on?'<path d="M67 34Q79 50 67 66M79 20Q101 50 79 80" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>':'<path d="M68 36 92 64M92 36 68 64" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>'}`);
const homeI=svg('<path d="M12 44Q12 18 34 18H66Q88 18 88 44Z" fill="currentColor"/><path d="M12 50H40V62H60V50H88V84H12Z" fill="currentColor"/>'),lampI=svg('<path d="M50 8C28 8 16 24 16 41 16 56 30 62 33 74H67C70 62 84 56 84 41 84 24 72 8 50 8Z" fill="#ffcb3d" stroke="currentColor" stroke-width="7"/><path d="M36 84H64M42 95H58" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>');
/* узоры ковра: форма s, цвет c, количество n */
const COL=['#e5473a','#1c7fd6','#f0a010','#7a3fc0'],SH=['<circle r="40"/>','<path d="M-36-36H36V36H-36Z"/>','<path d="M0-42 44 36H-44Z"/>','<path d="M0-46 13-15 46-14 20 8 29 40 0 21-29 40-20 8-46-14-13-15Z"/>','<path d="M0 40C-62-2-40-40-18-36-6-34 0-22 0-20 0-22 6-34 18-36 40-40 62-2 0 40Z"/>'];
const AT={1:[[50,50,.86]],2:[[28,50,.5],[72,50,.5]],3:[[50,27,.46],[27,72,.46],[73,72,.46]]};
const motif=m=>svg(`<g fill="${COL[m.c]}">${AT[m.n].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})">${SH[m.s]}</g>`).join('')}</g>`);
/* наложение: набор деталей */
const PART=['<circle cx="50" cy="50" r="42" fill="none" stroke="#1c7fd6" stroke-width="8"/>','<path d="M50 24V76M24 50H76" stroke="#e5473a" stroke-width="9" stroke-linecap="round"/>','<path d="M4 4H24L4 24ZM96 4V24L76 4ZM4 96V76L24 96ZM96 96H76L96 76Z" fill="#f0a010"/>','<path d="M32 32 68 68M68 32 32 68" stroke="#7a3fc0" stroke-width="8" stroke-linecap="round"/>','<g fill="#12905a"><circle cx="50" cy="17" r="8"/><circle cx="50" cy="83" r="8"/><circle cx="17" cy="50" r="8"/><circle cx="83" cy="50" r="8"/></g>','<circle cx="50" cy="50" r="11" fill="#0b3047"/>'];
const parts=a=>svg(a.map(i=>PART[i]).join(''));
/* фигуры из клеток; последняя клетка другого цвета */
const FIG=[[[1,0],[2,0],[0,1],[1,1],[1,2]],[[0,0],[1,0],[0,1],[1,1],[0,2]],[[0,0],[0,1],[0,2],[1,2]],[[1,0],[0,1],[1,1],[1,2],[1,3]],[[1,0],[1,1],[0,1],[0,2],[0,3]],[[0,0],[1,0],[1,1],[1,2],[2,2],[2,1]],[[0,0],[0,1],[1,1],[2,1],[2,2],[0,2]]];
const figure=(f,flip,r,c,done)=>{const w=Math.max(...f.map(x=>x[0]))+1,h=Math.max(...f.map(x=>x[1]))+1,k=22;return svg(`<g transform="translate(50 50) scale(${flip?-1:1} 1) translate(${-w*k/2} ${-h*k/2})">${f.map(([x,y],i)=>`<rect x="${x*k+1}" y="${y*k+1}" width="${k-2}" height="${k-2}" rx="4" fill="${i===f.length-1?'#ffcb3d':COL[c]}" stroke="#0b3047" stroke-width="2.5"/>`).join('')}</g>`,'0 0 100 100',`style="--t:${r*90}deg;${done?'':'transform:rotate(var(--t))'}" class="${done?'unturn':''}"`)};

/* ---------- задания ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const DIR=[[0,-1],[1,0],[0,1],[-1,0]],flipD=d=>(d+2)%4; // верх, право, низ, лево: биты 1, 2, 4, 8
const near=(c,d,w,h)=>{const x=c%w+DIR[d][0],y=Math.floor(c/w)+DIR[d][1];return x<0||y<0||x>=w||y>=h?-1:y*w+x};
const carve=(w,h)=>{const o=Array(w*h).fill(0),seen=new Set([0]),path=[0];while(path.length){const c=path.at(-1),d=mix([0,1,2,3]).find(d=>{const n=near(c,d,w,h);return n>=0&&!seen.has(n)});if(d===undefined){path.pop();continue}const n=near(c,d,w,h);o[c]|=1<<d;o[n]|=1<<flipD(d);seen.add(n);path.push(n)}return o};
const route=(o,w,h,a,b)=>{const from={[a]:-1},q=[a];for(const c of q){if(c===b)break;for(let d=0;d<4;d++)if(o[c]>>d&1){const n=near(c,d,w,h);if(n>=0&&!(n in from)){from[n]=c;q.push(n)}}}if(!(b in from))return null;const p=[];for(let c=b;c!==-1;c=from[c])p.unshift(c);return p};
const maze=l=>{const[w,h]=[[8,6],[10,7],[13,9]][l-1];for(;;){const o=carve(w,h),leaf=o.map((m,c)=>[1,2,4,8].includes(m)&&c?c:-1).filter(c=>c>0);
  const far=leaf.map(c=>[route(o,w,h,0,c).length,c]).sort((a,b)=>b[0]-a[0]),goal=far[0][1],main=new Set(route(o,w,h,0,goal)),side=mix(leaf.filter(c=>c!==goal)).map(c=>[route(o,w,h,c,goal).findIndex(x=>main.has(x)),c]).filter(x=>x[0]>=(l===3?1:2)).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  if(far[0][0]<w*h*.4||side.length<[0,1,4][l-1])continue;
  const things={};if(l>1)things[side[0]]='key';if(l===3)mix(side.slice(1)).slice(0,3).forEach(c=>things[c]='pearl');return{k:'maze',w,h,o,goal,things,at:0,trail:[0],show:null,a:o.join()}}};
/* судоку: полная сетка, потом убираем картинки, пока решение остаётся одно */
const sudoku=l=>{const n=l===3?6:4,[bw,bh]=[[0,0],[2,2],[3,2]][l-1],box=c=>bw?Math.floor(c%n/bw)+n*Math.floor(Math.floor(c/n)/bh):-1;
 const mates=Array.from({length:n*n},(_,a)=>Array.from({length:n*n},(_,b)=>b).filter(b=>b!==a&&(b%n===a%n||Math.floor(b/n)===Math.floor(a/n)||bw&&box(a)===box(b))));
 const can=(g,c)=>{const u=new Set(mates[c].map(m=>g[m]));return Array.from({length:n},(_,i)=>i).filter(v=>!u.has(v))};
 const solve=(g,max)=>{let c=-1,cs;for(let i=0;i<n*n;i++)if(g[i]<0){const v=can(g,i);if(c<0||v.length<cs.length){c=i;cs=v}}if(c<0){solve.last=[...g];return 1}let k=0;for(const v of mix(cs)){g[c]=v;k+=solve(g,max-k);if(k>=max)break}g[c]=-1;return k};
 solve(Array(n*n).fill(-1),1);const full=solve.last,g=[...full];let left=[6,9,17][l-1];
 for(const c of mix(full.map((_,i)=>i))){if(!left)break;const v=g[c];g[c]=-1;if(solve([...g],2)===1)left--;else g[c]=v}
 return{k:'sud',n,box,mates,full,g,first:g.map(v=>v>=0),now:-1,pick:-1,bad:[],pets:mix(PETS).slice(0,n),a:full.join()}};
const oddOne=l=>{if(l===3){const f=pick(FIG.map((_,i)=>i).filter(i=>!st.seen.has('f'+i)));st.seen.add('f'+f);const c=R(0,1),t=mix([0,1,2,3]).map(r=>({f,c,r,flip:false})),i=R(0,4);t.splice(i,0,{f,c,r:R(0,3),flip:true});return{k:'turn',o:t,a:i}}
  const i=pick(ODD.map((_,i)=>i).filter(i=>(l===1)===(i<7)&&!st.seen.has('o'+i)));st.seen.add('o'+i);const[why,inn,out]=ODD[i],x=pick(out.split(' ')),o=mix([x,...mix(inn.split(' ')).slice(0,4)]);return{k:'odd',o,a:o.indexOf(x),why}};
const choices=(right,wrong,n)=>{const seen=new Set([JSON.stringify(right)]),o=[right];for(const w of wrong){const k=JSON.stringify(w);if(o.length<n&&!seen.has(k)){seen.add(k);o.push(w)}}const m=mix(o);return{o:m,a:m.indexOf(right)}};
const carpet=l=>{if(l===3&&st.i%2){const pairs=[];while(pairs.length<3){const p=mix([0,1,2,3,4,5]),x=R(1,2),y=x===2?R(1,2):2,a=p.slice(0,x).sort(),b=p.slice(x,x+y).sort(),s=JSON.stringify([...a,...b].sort());if(!pairs.some(q=>JSON.stringify(q[2])===s))pairs.push([a,b,JSON.parse(s)])}
   const g=pairs.flat(),r=g[8],un=[0,1,2,3,4,5].filter(i=>!r.includes(i));const ch=choices(r,mix([g[6],g[7],r.slice(1),r.slice(0,-1),...un.map(i=>[...r,i].sort()),...un.map(i=>[...r.slice(1),i].sort())]),6);return{k:'add',g,hole:8,...ch}}
  const s=mix([0,1,2,3,4]).slice(0,3),c=mix([0,1,2,3]).slice(0,3),n=mix([1,2,3]),flat=Math.random()<.5,t=R(1,2),g=[];
  for(let y=0;y<3;y++)for(let x=0;x<3;x++)g.push(l===1?{s:s[flat?x:y],c:c[flat?y:x],n:1}:l===2?{s:s[(x+y*t)%3],c:c[0],n:n[flat?x:y]}:{s:s[(x+y*t)%3],c:c[(x+y*(3-t))%3],n:n[flat?x:y]});
  const hole=l===1?pick([4,5,7,8]):R(0,8),r=g[hole],alt=[...s.map(v=>({...r,s:v})),...(l===2?[]:c.map(v=>({...r,c:v}))),...(l===1?[]:n.map(v=>({...r,n:v}))),...s.flatMap(v=>(l===2?n:c).map(u=>l===2?{...r,s:v,n:u}:{...r,s:v,c:u}))];
  return{k:'mat',g,hole,...choices(r,alt,l===1?4:6)}};
const riddle=l=>{const i=pick(Array.from({length:10},(_,i)=>(l-1)*10+i).filter(i=>!st.seen.has('r'+i)));st.seen.add('r'+i);const p=RIDDLES[i].p.split(' '),o=mix(p);return{k:'rid',i,o,a:o.indexOf(p[0])}};
/* трубы: дерево дорог, из него берём путь от осьминога к рыбкам, остальные клетки случайные */
const turn=(m,t)=>{for(t%=4;t--;)m=(m<<1|m>>3)&15;return m};
const pipes=l=>{const[w,h,lo,hi]=[[4,3,5,9],[5,4,8,14],[6,5,14,24]][l-1];for(;;){const o=carve(w,h),from=R(0,h-1)*w,ends=mix(Array.from({length:h},(_,y)=>y*w+w-1)).slice(0,l===3?2:1),m=Array(w*h).fill(0);
  for(const e of ends){const p=route(o,w,h,from,e);p.forEach((c,i)=>{for(const n of[p[i-1],p[i+1]])if(n!==undefined)m[c]|=1<<[0,1,2,3].find(d=>near(c,d,w,h)===n)});m[e]|=2}m[from]|=8;
  const used=m.filter(Boolean).length;if(used<lo||used>hi||m.includes(15))continue;const base=m.map(x=>x||pick([5,3,3,7])),t=base.map(()=>R(0,3)),q={k:'pipe',w,h,from,ends,m:base,t,road:m.map((x,i)=>x?i:-1).filter(i=>i>=0),a:base.join()};
  if(q.road.filter(c=>turn(base[c],t[c])!==base[c]).length>=q.road.length*.6&&!flow(q).ok.some(Boolean))return q}};
const flow=q=>{const e=c=>turn(q.m[c],q.t[c]),wet=new Set();if(e(q.from)&8){wet.add(q.from);for(const c of wet)for(let d=0;d<4;d++){const n=near(c,d,q.w,q.h);if(e(c)>>d&1&&n>=0&&e(n)>>flipD(d)&1)wet.add(n)}}return{wet,ok:q.ends.map(c=>wet.has(c)&&!!(e(c)&2))}};
const make={maze,sud:sudoku,odd:oddOne,mat:carpet,rid:riddle,pipe:pipes};
const nextQ=()=>Object.assign(st,{q:make[st.g](st.l),out:[],done:false,ok:false,miss:false,msg:'',shake:''});

/* ---------- экраны ---------- */
const app=document.getElementById('app'),$=i=>document.getElementById(i),ROUND=()=>ROUNDS[st.g][st.l-1];
const askKey=()=>({maze:'maze.'+st.l,sud:'sud.'+(st.l===1?1:2),odd:'odd.1',turn:'odd.3',mat:'mat.1',add:'mat.add',rid:'q'+st.q.i,pipe:'pipe.'+(st.l===3?2:1)})[st.q.k];
const askText=()=>st.q.k==='rid'?W('g').rid:W(askKey());
const soundBtn=()=>`<button class="ico" id="sound" data-do="sound" aria-pressed="${S.sound}" aria-label="${W('sound')}">${spk(S.sound)}</button>`;
const homeView=()=>`<div class="sea">${seaBack}<div class="weed l">${weed}</div><div class="weed r">${weed}</div>
 <svg class="back" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[[90,9],[230,14],[420,7],[610,12],[770,8],[905,15]].map(([x,r],i)=>`<circle class="bub" style="animation-delay:-${i*1.6}s" cx="${x}" cy="640" r="${r}" fill="#ffffff55" stroke="#fff" stroke-width="2"/>`).join('')}</svg>
 <div class="bar"><div class="pill">${Object.entries(LANGS).map(([k,v])=>`<button id="lang-${k}" data-lang="${k}" lang="${k}" aria-pressed="${S.lang===k}">${v}</button>`).join('')}</div>${soundBtn()}</div>
 <div class="head"><h1>${W('title')}</h1></div>
 <div class="reef">${GAMES.map((g,i)=>`<button class="spot" style="grid-area:${'abcdef'[i]}" id="spot-${g}" data-game="${g}"><span class="ball">${pic(HOST[g])}</span><span class="name"><b>${W('g')[g]}</b><small>${W('s')[g]}</small><span class="mine">${[1,2,3].map(l=>gem(i+l*2,has(g,l))).join('')}</span></span></button>`).join('')}${chest(total(),W('gems'))}</div></div>`;
const cards=(html,small)=>`<div class="cards" style="--c:${small?6:html.length}">${html.map((h,i)=>`<button class="card ${small?'small':''} ${st.out.includes(i)?'out':''} ${st.shake===i?'no':''} ${st.done&&i===st.q.a?'yes':''}" id="opt-${i}" data-opt="${i}" aria-label="${i+1}">${h}</button>`).join('')}</div>`;
const Z=40,mid=c=>[c%st.q.w*Z+Z/2,Math.floor(c/st.q.w)*Z+Z/2];
const thing={key:'<image href="img/key.svg" x="-13" y="-13" width="26" height="26"/>',pearl:'<circle r="10" fill="#fff" stroke="#e48fb0" stroke-width="3"/><circle cx="-3" cy="-3" r="3" fill="#ffd7e4"/>'};
const mazeIn=q=>{const line=p=>p.map(c=>mid(c).join(' ')).join('L'),open=!Object.keys(q.things).length;
 return `<path d="M${line(q.trail)}" stroke="#ffcb3d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>${q.show?`<path d="M${line(q.show)}" stroke="#d8432f" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/>`:''}${Object.entries(q.things).map(([c,t])=>`<g transform="translate(${mid(+c)})">${thing[t]}</g>`).join('')}<g transform="translate(${mid(q.goal)})"><path d="M-15-2Q-15-14-5-14H5Q15-14 15-2Z" fill="#8c4520"/><path d="M-15 0H15V13H-15Z" fill="#a9592a"/><path d="M-16-3H16V2H-16Z" fill="#ffcb3d"/>${open?'<path d="M-9-12 0-24 9-12Z" fill="#ff5d6c"/>':''}<circle cy="4" r="4.5" fill="#ffcb3d"/></g>`};
const pipeArt=m=>{const p=[0,1,2,3].filter(d=>m>>d&1).map(d=>`M50 50L${50+DIR[d][0]*52} ${50+DIR[d][1]*52}`).join('');return `<path d="${p}" stroke="#e8fbff" stroke-width="42" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path class="in" d="${p}" stroke-width="26" stroke-linecap="round" fill="none"/><g class="foam" fill="#fff"><circle cx="50" cy="50" r="8"/>${[0,1,2,3].filter(d=>m>>d&1).map(d=>`<circle cx="${50+DIR[d][0]*30}" cy="${50+DIR[d][1]*30}" r="5"/>`).join('')}</g>`};
const view={
 maze:q=>{let wall='';q.o.forEach((m,c)=>{const x=c%q.w*Z,y=Math.floor(c/q.w)*Z;if(!(m&2)&&c%q.w<q.w-1)wall+=`M${x+Z} ${y}v${Z}`;if(!(m&4)&&y<(q.h-1)*Z)wall+=`M${x} ${y+Z}h${Z}`});const[x,y]=mid(q.at);
  return svg(`<path d="${wall}" stroke="#e8604f" stroke-width="7" stroke-linecap="round"/><g id="in">${mazeIn(q)}</g><g id="me" style="transform:translate(${x}px,${y}px)"><image href="img/fish.svg" x="-16" y="-16" width="32" height="32" transform="scale(-1 1)"/></g>`,`0 0 ${q.w*Z} ${q.h*Z}`,`id="maze" class="maze" style="--r:${q.w/q.h}"`)},
 sud:q=>`<div class="sud"><div class="board" style="--n:${q.n}">${q.g.map((v,c)=>{const b=q.box(c),t=b>=0?(Math.floor(c%q.n/(q.n/2))+Math.floor(Math.floor(c/q.n)/2))%2:0;return `<button class="sq ${t?'t':''} ${v<0?'e':''} ${q.now===c?'now':''} ${q.bad.includes(c)?'bad':''}" id="sq-${c}" ${v<0?`data-sq="${c}"`:'tabindex="-1"'} aria-label="${Math.floor(c/q.n)+1}, ${c%q.n+1}">${v<0?'':pic(q.pets[v])}</button>`}).join('')}</div>${st.done?'':`<div class="picks">${q.pets.map((p,i)=>`<button class="pick" id="pick-${i}" data-pick="${i}" aria-label="${p}" aria-pressed="${q.pick===i}">${pic(p)}</button>`).join('')}</div>`}</div>`,
 odd:q=>cards(q.o.map(p=>pic(p))),turn:q=>cards(q.o.map(t=>figure(FIG[t.f],t.flip,t.r,t.c,st.done))),
 mat:q=>{const f=q.k==='add'?parts:motif;return `<div class="rug">${q.g.map((m,i)=>i===q.hole&&!st.done?'<div class="tile q">?</div>':`<div class="tile ${i===q.hole?'pop':''}">${f(m)}</div>`).join('')}</div>${cards(q.o.map(f),true)}`},
 rid:q=>`<div class="riddle">${RIDDLES[q.i][S.lang][0]}</div>${cards(q.o.map(p=>pic(p)))}`,
 pipe:q=>{const{wet,ok}=flow(q);let s='';for(let y=0;y<q.h;y++){s+=`<div class="end1">${y*q.w===q.from?pic('octopus'):''}</div>`;for(let x=0;x<q.w;x++){const c=y*q.w+x;s+=`<button class="pipe ${wet.has(c)?'wet':''}" id="p-${c}" data-pipe="${c}" aria-label="${y+1}, ${x+1}"><span>${svg(pipeArt(q.m[c]),'0 0 100 100',`style="transform:rotate(${q.t[c]*90}deg)"`)}</span></button>`}const e=q.ends.indexOf(y*q.w+q.w-1);s+=e<0?'<div></div>':`<div class="end1 ${ok[e]?'glad':'sad'}" id="end-${e}">${pic(e?'puffer':'fish')}</div>`}return `<div class="pipes" style="--w:${q.w+2};--h:${q.h}">${s}</div>`}};
view.add=view.mat;
const playView=()=>{const{q,g,l}=st,n=ROUND(),gi=GAMES.indexOf(g);return `<div class="room" style="--a:${TONE[g][0]};--b:${TONE[g][1]}"><div class="bar"><button class="ico" id="home" data-do="home" aria-label="${W('home')}">${homeI}</button><div class="pill" role="group" aria-label="${W('level')}">${[1,2,3].map(x=>`<button id="lvl-${x}" data-level="${x}" aria-label="${W('level')} ${x}" aria-pressed="${x===l}">${x}</button>`).join('')}</div><div class="steps">${Array.from({length:n},(_,i)=>gem(gi+l*2,i<st.i||i===st.i&&st.done)).join('')}</div><div class="acts">${st.end?'':`<button class="ico" id="help" data-do="help" aria-label="${W('help')}">${lampI}</button>`}${soundBtn()}</div></div>
 ${st.end?`<div class="fin"><div class="prize pop">${gem(gi+l*2,true)}</div><h2>${W(total()===18?'all':'won')}</h2><p>${W('first')(st.good,n)}</p><div class="cards">${l<3?`<button class="go" id="harder" data-level="${l+1}">${W('harder')}</button>`:''}<button class="go alt" id="again" data-level="${l}">${W('again')}</button><button class="go alt" id="town" data-do="home">${W('home')}</button></div></div>`
 :`<div class="stage"><div class="ask">${pic(HOST[g])}<div class="bubble"><h2 id="ask" tabindex="-1">${askText()}</h2><button class="say" id="say" data-do="listen" aria-label="${W('listen')}">${spk(true)}</button></div></div><div class="scene">${view[q.k](q)}</div><div class="foot"><div class="msg ${st.ok?'ok':''}" id="msg" aria-live="polite">${st.msg}</div>${st.done?`<button class="go pop" id="next" data-do="next">${W('next')}</button>`:''}</div></div>`}</div>`};
const draw=()=>{document.documentElement.lang=S.lang;document.title=W('title');const f=document.activeElement?.id;app.innerHTML=st?playView():homeView();if(f)$(f)?.focus({preventScroll:true})};

/* ---------- ход игры ---------- */
const start=(g,l)=>{st={g,l,i:0,good:0,seen:new Set(),end:false};nextQ();draw();scrollTo(0,0);say(askKey())};
const right=()=>{const q=st.q;st.done=st.ok=true;if(!st.miss)st.good++;const y='yes'+R(1,4),k={odd:'r.'+q.why,turn:'odd.turn',rid:'a'+q.i}[q.k];
 st.msg=`${W(y)} ${q.k==='rid'?RIDDLES[q.i][S.lang][1]:k?W(k):''}`;tone([523,659,784,1047]);draw();$('next')?.scrollIntoView({block:'nearest'});say(y,k)};
const note=(k,miss=true)=>{if(miss)st.miss=true;st.msg=W(k);tone([330,262]);draw();st.shake='';say(k)};
const guess=i=>{const q=st.q;if(st.done||st.out.includes(i))return;if(i===q.a)return right();st.out.push(i);st.shake=i;note({odd:'odd.no',turn:'no',mat:'mat.no',add:'mat.sum',rid:'rid.no'}[q.k])};
const put=(c,v)=>{const q=st.q;q.bad=[];if(q.full[c]===v){q.g[c]=v;q.now=q.pick=-1;st.msg='';if(!q.g.includes(-1))return right();tone([659,880]);return draw()}
 q.now=c;q.pick=-1;q.bad=q.mates[c].filter(m=>q.g[m]===v);note(q.bad.length?'sud.clash':'sud.no');q.bad=[]};
/* лабиринт: двигаемся клетка за клеткой, не перерисовывая поле, чтобы палец не терялся */
const swim=c=>{const q=st.q;if(st.done||c<0||c===q.at)return;const p=route(q.o,q.w,q.h,q.at,c);if(!p||p.length>5)return;let shut=false;
 for(const s of p.slice(1)){if(s===q.goal&&Object.keys(q.things).length){shut=true;break}q.at=s;const i=q.trail.lastIndexOf(s);if(i>=0)q.trail.length=i+1;else q.trail.push(s);
  if(q.things[s]){const key=q.things[s]==='key';delete q.things[s];tone(key?[784,1047,1319]:[988,1319])}else tone([420+q.trail.length%8*30],.04,.05)}
 if(q.show&&q.show.includes(q.at))q.show=q.show.slice(q.show.indexOf(q.at));if(q.show?.length<2)q.show=null;
 const[x,y]=mid(q.at);$('me').style.transform=`translate(${x}px,${y}px)`;$('in').innerHTML=mazeIn(q);
 if(q.at===q.goal){finger=false;return right()}
 if(shut&&finger!=='told'){if(finger)finger='told';st.msg=$('msg').textContent=W('maze.shut');tone([330,262]);say('maze.shut')}else if(!shut&&st.msg){st.msg=$('msg').textContent=''}};
const twist=c=>{const q=st.q;if(st.done)return;q.t[c]++;tone([500],.05);const{wet,ok}=flow(q);app.querySelector(`#p-${c} svg`).style.transform=`rotate(${q.t[c]*90}deg)`;
 for(let i=0;i<q.m.length;i++)$('p-'+i).classList.toggle('wet',wet.has(i));ok.forEach((v,i)=>{$('end-'+i).className='end1 '+(v?'glad':'sad')});if(ok.every(Boolean))right()};
const help=()=>{const q=st.q;if(st.done)return;st.miss=true;
 if(q.k==='maze'){const left=Object.keys(q.things).map(Number),to=left.length?left.map(c=>route(q.o,q.w,q.h,q.at,c)).sort((a,b)=>a.length-b.length)[0]:route(q.o,q.w,q.h,q.at,q.goal);q.show=to;$('in').innerHTML=mazeIn(q);tone([660,880]);return}
 if(q.k==='sud'){const c=q.g.map((v,i)=>i).filter(i=>q.g[i]<0).sort((a,b)=>new Set(q.mates[a].map(m=>q.g[m])).size-new Set(q.mates[b].map(m=>q.g[m])).size).at(-1);return put(c,q.full[c])}
 if(q.k==='pipe'){const c=q.road.find(c=>turn(q.m[c],q.t[c])!==q.m[c]);if(c===undefined)return;while(turn(q.m[c],q.t[c]+1)!==q.m[c])q.t[c]++;return twist(c)}
 const w=q.o.map((_,i)=>i).filter(i=>i!==q.a&&!st.out.includes(i));if(w.length>1){st.out.push(pick(w));tone([660,880]);draw()}};
const act={home(){hush();st=null;draw();scrollTo(0,0)},sound(){S.sound=!S.sound;save();hush();draw();if(S.sound)say(st&&!st.end?askKey():'title')},listen(){say(askKey())},help,
 next(){if(++st.i<ROUND()){nextQ();draw();scrollTo(0,0);say(askKey());return}st.end=true;S.won[st.g+st.l]=1;save();draw();scrollTo(0,0);tone([523,659,784,1047,1319],.15);say(total()===18?'all':'won')}};
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,q=st?.q;
 if(d.do)act[d.do]();
 else if(d.lang){S.lang=d.lang;save();draw();say('title')}
 else if(d.game)start(d.game,[1,2,3].find(l=>!has(d.game,l))||3);
 else if(d.level)start(st.g,+d.level);
 else if(!q||st.done)return;
 else if(d.opt)guess(+d.opt);
 else if(d.sq){const c=+d.sq;st.msg='';if(q.pick>=0)return put(c,q.pick);q.now=q.now===c?-1:c;tone([600],.05);draw()}
 else if(d.pick){const v=+d.pick;st.msg='';if(q.now>=0)return put(q.now,v);q.pick=q.pick===v?-1:v;tone([600],.05);if(q.pick>=0)st.msg=W('sud.cell');draw()}
 else if(d.pipe)twist(+d.pipe)});
let finger=false;
const cell=e=>{const r=$('maze').getBoundingClientRect(),q=st.q,x=Math.floor((e.clientX-r.left)/r.width*q.w),y=Math.floor((e.clientY-r.top)/r.height*q.h);return x<0||y<0||x>=q.w||y>=q.h?-1:y*q.w+x};
app.addEventListener('pointerdown',e=>{if(!e.target.closest('#maze')||st.done)return;e.preventDefault();finger=true;swim(cell(e))});
addEventListener('pointermove',e=>{if(finger&&st&&!st.done&&$('maze'))swim(cell(e))});
for(const x of['pointerup','pointercancel'])addEventListener(x,()=>finger=false);
addEventListener('keydown',e=>{const d=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(e.key);if(d<0||st?.q?.k!=='maze'||st.done||st.end)return;e.preventDefault();const q=st.q;if(q.o[q.at]>>d&1)swim(near(q.at,d,q.w,q.h))});
draw();
}

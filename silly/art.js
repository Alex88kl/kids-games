// Рисунки: линии «от руки», монстрики, котики, машина и смешные наклейки
const C={r:'#e8443a',o:'#ff8a1f',y:'#ffc61a',g:'#35a853',b:'#2f7fe6',v:'#8a4fd0',p:'#ff7fb0',n:'#9a5b34',k:'#3a3f55'},INK='#27348b';
const rnd=s=>()=>(s=(s*16807+11)%2147483647)/2147483647,f1=x=>+x.toFixed(1);
const stroke=(a,b,s,k=1)=>{const r=rnd(s*7919+13),L=Math.hypot(b[0]-a[0],b[1]-a[1]),j=n=>(r()-.5)*n*k,m=Math.min(3.4,L*.06);let o='';for(let i=0;i<2;i++)o+=`M${f1(a[0]+j(1.6))} ${f1(a[1]+j(1.6))}Q${f1((a[0]+b[0])/2+j(m*2))} ${f1((a[1]+b[1])/2+j(m*2))} ${f1(b[0]+j(1.6))} ${f1(b[1]+j(1.6))}`;return o};
const poly=(p,s,k)=>p.map((a,i)=>stroke(a,p[(i+1)%p.length],s+i,k)).join('');
const svg=(b,vb='0 0 100 100',a='')=>`<svg viewBox="${vb}" ${a} aria-hidden="true">${b}</svg>`;
const im=(i,x,y,s,r=0,fl=0)=>`<image href="img/${i}.svg" x="${f1(x-s/2)}" y="${f1(y-s/2)}" width="${s}" height="${s}"${r||fl?` transform="${r?`rotate(${r} ${x} ${y})`:''}${fl?` translate(${2*x} 0) scale(-1 1)`:''}"`:''}/>`;
const ink=(d,w=5,c='currentColor',a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const at=(x,y,s,b,r=0)=>`<g transform="translate(${x} ${y}) scale(${s})${r?` rotate(${r})`:''}">${b}</g>`;
const dot=(x,y,r,c,a='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${c}" ${a}/>`;
const eye=(x,y,r,dx=0,dy=0)=>dot(x,y,r,'#fff',`stroke="${INK}" stroke-width="${f1(r*.2+.8)}"`)+dot(x+dx*r*.38,y+dy*r*.38,f1(r*.45),'#1b2050')+dot(x+dx*r*.38-r*.14,y+dy*r*.38-r*.16,f1(r*.14),'#fff');
const googly=(x,y,r,g=2.1)=>eye(x-r*g/2,y,r,1,.6)+eye(x+r*g/2,y,r*1.12,-.7,-.6);
const must=(x,y,s)=>at(x,y,s,`<path d="M0 0C-5-9-20-9-24 2-27 9-36 8-38 2-38 15-24 18-14 14-7 12-2 8 0 4 2 8 7 12 14 14 24 18 38 15 38 2 36 8 27 9 24 2 20-9 5-9 0 0Z" fill="#4a2f22" stroke="#2b1a12" stroke-width="2"/>`);
const party=(x,y,s,r=0)=>at(x,y,s,`<path d="M-20 22 0-26 20 22Q0 30-20 22Z" fill="${C.p}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>${ink('M-13 7 9-5M-17 18 15 7',4.4,C.y)}${dot(0,-27,6.5,C.b,`stroke="${INK}" stroke-width="2"`)}`,r);

/* ---------- монстрик: 120 × 150 ---------- */
const BODY=['M18 130C4 64 26 38 60 38 94 38 116 64 102 130 94 138 88 126 80 131 72 138 66 127 58 132 50 138 44 126 36 131 30 136 24 136 18 130Z','M28 42C48 36 74 36 92 42 104 48 106 116 98 126 84 136 36 136 22 126 14 116 16 48 28 42Z','M60 36C88 36 84 66 98 90 114 122 92 134 60 134 28 134 6 122 22 90 36 66 32 36 60 36Z','M60 34C92 34 106 66 104 94 102 124 84 134 60 134 36 134 18 124 16 94 14 66 28 34 60 34Z'];
const monster=(m,w='')=>{const c=C[m.col],L=INK,r=rnd(m.s*31+5),dx=r()*1.6-.8,dy=r()*1.4-.4,bl=ink('M44 130V146H35M76 130V146H85',5,L)+ink(m.s%2?'M17 90Q0 84 2 66M103 90Q120 96 118 110':'M17 92Q2 102 4 116M103 92Q120 84 117 66',5,L);
 let s=bl;if(m.horn)s+=`<path d="M34 50Q12 42 14 18 28 24 46 42ZM86 50Q108 42 106 18 92 24 74 42Z" fill="#ffe9b8" stroke="${L}" stroke-width="3.4" stroke-linejoin="round"/>`;
 s+=`<path d="${BODY[m.body]}" fill="${c}" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>`+ink('M36 52Q28 62 27 78',5,'#ffffff8c');
 if(m.dots)s+=[[32,98,7],[88,98,8],[40,119,6],[82,120,6],[91,76,5],[29,80,5]].map(a=>dot(...a,'#fff','opacity=".85"')).join('');
 const sad=w==='sad',E=m.eyes===1?[[60,68,18]]:m.eyes===2?[[43,67,13],[77,69,14]]:[[35,69,11],[60,62,12],[85,69,11]];s+=E.map(([x,y,R])=>eye(x,y,R,dx,dy)).join('');
 s+=m.tong?`<path d="M44 97Q60 110 76 97Z" fill="#7a1f33" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M53 103Q51 122 60 122 70 122 68 103Z" fill="#ff6f91" stroke="${L}" stroke-width="2.6"/>`:m.s%3?ink('M45 98Q60 110 75 98',4,L)+`<path d="M52 101l8 3v8l-8-2Z" fill="#fff" stroke="${L}" stroke-width="2"/>`:`<path d="M44 97Q60 92 76 97 74 110 60 110 46 110 44 97Z" fill="#7a1f33" stroke="${L}" stroke-width="3"/><path d="M50 96l5 6 5-7 5 7 5-6Z" fill="#fff"/>`;
 if(m.must)s+=must(60,88,.68);
 if(m.tie)s+=`<path d="M54 112h12l-3 8 6 16-9 8-9-8 6-16Z" fill="${m.col==='r'?C.b:C.r}" stroke="${L}" stroke-width="2.8" stroke-linejoin="round"/>`;
 if(m.hat)s+=`<path d="M40 8Q60 3 80 8L77 34H43Z" fill="#3a3f55" stroke="${L}" stroke-width="3" stroke-linejoin="round"/><path d="M43 26h34l-1 8H44Z" fill="${C.p}"/>${ink('M28 36Q60 44 92 36',7,'#3a3f55')}`;
 return s};

/* ---------- котик, который принимает любую форму ---------- */
const FUR=[['#ffa94d','#d9731a'],['#9aa5bd','#66718c'],['#f7dfb4','#c99d5c'],['#5b6075','#3a3f55'],['#ffb3cc','#dd6f98'],['#b98a62','#85593a'],['#a9dcc4','#5da98a'],['#c9b3f0','#8d6fc9']];
const cat=(cells,i,z,sleep)=>{const P=cells.map(([x,y])=>[(x+.5)*z,(y+.5)*z]),[c,d]=FUR[i%8],path='M'+P.map(p=>p.map(f1).join(' ')).join('L'),a=P[0],b=P[1],h=P.at(-1),ux=(a[0]-b[0])/z,uy=(a[1]-b[1])/z;let s='';
 s+=ink(path,z*.84,INK)+ink(path,z*.72,c);
 // полоски поперёк спины и хвост, свёрнутый на последней клетке
 for(let k=1;k<P.length-1;k++){const p=P[k],q=P[k+1],ex=(q[0]-p[0])/z,ey=(q[1]-p[1])/z,mx=(P[k][0]+P[k-1][0])/2,my=(P[k][1]+P[k-1][1])/2,gx=(p[0]-P[k-1][0])/z,gy=(p[1]-P[k-1][1])/z;s+=ink(`M${f1(mx-gy*z*.3)} ${f1(my-gx*z*.3)}L${f1(mx-gy*z*.08)} ${f1(my-gx*z*.08)}`,z*.08,d)}
 s+=ink(`M${f1(a[0]+ux*z*.18)} ${f1(a[1]+uy*z*.18)}q${f1(uy*z*.26-ux*z*.1)} ${f1(ux*z*.26-uy*z*.1)} ${f1(-ux*z*.3)} ${f1(-uy*z*.3)}`,z*.13,d);
 const e=sleep?ink('M-13 0q5 5 10 0M3 0q5 5 10 0',2.6,INK):eye(-8,-1,5.4,.5,.3)+eye(8,-1,5.4,.5,.3);
 s+=at(f1(h[0]),f1(h[1]),f1(z/50),`<path d="M-20-6-18-23-7-15Q0-17 7-15L18-23 20-6Q22 17 0 18-22 17-20-6Z" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${e}<path d="M-3 6h6l-3 3.6Z" fill="#e0567f"/>${ink('M0 9Q-4 14-8 11M0 9Q4 14 8 11M-14 7-25 5M-14 10-24 12M14 7 25 5M14 10 24 12',1.7,INK)}`);
 return s};

/* ---------- машина-обжора: 300 × 300 ---------- */
const machine=(t,w='')=>{const big=String(t).length>4;return ink('M70 262V286H52M230 262V286H248',9,INK)+`<path d="M222 190h52q16 0 16 16v36h-32v-16h-36Z" fill="#9aa5bd" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
 +ink('M60 70V34M240 70V34',6,INK)+dot(60,28,11,C.y,`stroke="${INK}" stroke-width="4"`)+dot(240,28,11,C.p,`stroke="${INK}" stroke-width="4"`)
 +`<path d="M44 72Q150 58 256 72 268 168 254 262 150 274 46 262 32 168 44 72Z" fill="${C.b}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`+ink('M62 90Q54 140 58 200',7,'#ffffff80')
 +eye(108,112,25,.5,.5)+eye(178,110,28,-.3,.5)+`<path d="M76 158Q146 140 214 158 212 208 146 210 78 208 76 158Z" fill="#7a1f33" stroke="${INK}" stroke-width="5"/><path d="M88 156l12 15 13-18 13 17 14-18 14 18 14-17 13 18 12-15Z" fill="#fff" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M116 206Q146 182 176 206 146 212 116 206Z" fill="#ff6f91"/>`
 +`<path d="M84 220h132v36H84Z" fill="#e9f7d4" stroke="${INK}" stroke-width="4"/><text x="150" y="247" style="font-size:${big?22:27}px">${t}</text>`
 +(w?`<g class="pop">${`<path d="M196 54q-4-44 46-44 54 0 52 34-2 30-50 30l-22 18 2-20q-26-2-28-18Z" fill="#fff" stroke="${INK}" stroke-width="4"/>`}<text x="244" y="52" style="font-size:26px;fill:${C.r}">${w}</text></g>`:'')};

const neck=(x,y,s,r=0)=>at(x,y,s,`<path d="M-7 0h14l-4 9 8 24-11 11-11-11 8-24Z" fill="${C.r}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,r);

/* ---------- смешные наклейки и картинки к фактам ---------- */
const ART={
 owl:()=>im('owl',50,57,78)+im('gradcap',50,17,46,-6),octopus:()=>im('octopus',50,56,84)+im('glasses',52,47,40)+im('tophat',59,17,36,8),dino:()=>im('dino',50,50,94)+neck(31,42,.72,8),
 dog:()=>im('dog',50,58,80)+must(50,70,.52)+im('tophat',50,18,46,-8),penguin:()=>im('penguin',50,54,88)+im('shades',48,30,42),raccoon:()=>im('raccoon',50,58,82)+im('crown',26,42,30,-6),
 cat:()=>im('cat',50,50,90)+must(50,69,.72),lion:()=>im('lion',50,54,88)+im('bow',66,17,38,16),tiger:()=>im('tiger',50,54,80)+im('phones',50,42,94),
 frog:()=>im('frog',50,60,80)+im('tophat',50,19,46,6),koala:()=>im('koala',50,59,80)+party(50,20,.72,-8),panda:()=>im('panda',50,54,88)+googly(50,48,13),
 pig:()=>im('pig',50,54,88)+im('shades',50,43,58),cow:()=>im('cow',50,58,82)+im('cap',46,18,50,-4),unicorn:()=>im('unicorn',50,52,92)+must(33,69,.5),
 monkey:()=>im('monkey',50,60,78)+im('banana',50,19,46,-30),bear:()=>im('bear',50,60,80)+im('spaghetti',50,21,52),chick:()=>im('chick',50,60,78)+im('tophat',50,20,42,-7)+neck(50,63,.62),
 banana:()=>im('banana',50,52,90)+googly(50,48,10)+must(50,69,.48),avocado:()=>im('avocado',50,52,90)+im('glasses',50,36,50)+ink('M43 53Q50 59 57 53',3,INK),cactus:()=>im('cactus',50,57,82)+googly(50,46,9)+party(50,13,.5,8)+ink('M43 62Q50 69 57 62',3,INK),
 robot:()=>im('robot',50,60,80)+im('sock',52,18,38,160),broccoli:()=>im('broccoli',50,54,88)+googly(48,38,14)+ink('M42 62Q49 57 56 62',3,INK),dragon:()=>im('dragon',50,54,90)+im('glasses',50,42,50)};
const PIC={octopus:()=>im('octopus',50,52,92),poo:()=>im('poo',50,50,86)+party(50,10,.42,10),choco:()=>im('cow',42,48,72)+im('choco',76,72,40,14),flamingo:()=>im('flamingo',50,50,94),moon:()=>im('moon',46,46,80)+im('cheese',76,76,40),spider:()=>im('spider',50,52,78)+googly(50,50,8),butterfly:()=>im('butterfly',50,50,90),
 penguin:()=>im('penguin',28,56,58)+im('polar',68,52,66),cow:()=>im('cow',29,54,56)+im('cow',72,54,56)+im('bow',80,24,24,12),elephant:()=>im('elephant',50,44,80)+ink('M30 92h40M38 98h24',3,INK),sloth:()=>im('sloth',50,50,92),otter:()=>im('otter',29,54,56)+im('otter',73,54,56,0,1),bat:()=>im('bat',50,50,92),
 crocodile:()=>im('crocodile',50,50,94),camel:()=>im('camel',50,50,92),polar:()=>im('polar',50,50,94),hedgehog:()=>im('hedgehog',48,60,76)+im('apple',62,27,32,10),jellyfish:()=>im('jellyfish',50,50,90)+googly(50,36,7),snail:()=>im('snail',46,58,78)+im('house',78,22,36),honey:()=>im('honey',50,50,88),
 astronaut:()=>im('astronaut',50,50,92),venus:()=>im('sun',24,26,42)+dot(62,60,31,'#f0b35c',`stroke="${INK}" stroke-width="3"`)+ink('M36 48Q62 58 88 46M33 66Q60 78 91 66',5,'#d98a3a')+googly(62,56,7)+ink('M55 72Q62 78 69 72',3,INK),alien:()=>im('alien',44,54,76)+ink('M80 34 94 24M83 50H98M80 66 94 76',4,C.r),
 ox:()=>im('ox',54,54,82)+`<path d="M4 14 30 10 27 58 15 50 6 58Z" fill="${C.r}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`,whale:()=>im('whale',50,50,94),banana:()=>im('banana',50,50,86)+googly(50,46,9),lightning:()=>im('storm',50,50,94),goldfish:()=>im('fish',50,50,86),sun:()=>im('sun',50,50,90),pebble:()=>im('penguin',42,46,82)+im('rock',80,78,32)};

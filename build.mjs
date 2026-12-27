// Redraws every picture on the profile. Zero dependencies: node build.mjs
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {pen,icon,win,svg,width,C} from './pixel.mjs';
const USER='priyanshuratnakar';
await mkdir('assets',{recursive:true});
const calm='@media (prefers-reduced-motion:reduce){*{animation:none!important}.loop{opacity:0!important}}';

/* ---------- 1. the desktop ---------- */
async function desktop(){
  const p=pen(), W=846,H=540; let b='';
  // monitor + wallpaper: a dithered pink sunrise
  b+=`<g shape-rendering="crispEdges"><rect width="${W}" height="${H}" rx="22" fill="#2a2431"/><rect x="3" y="3" width="${W-6}" height="${H-6}" rx="19" fill="#38303f"/><rect x="16" y="16" width="${W-32}" height="${H-46}" rx="8" fill="${C.ink}"/></g>`;
  b+=`<g clip-path="url(#scr)"><rect x="20" y="20" width="806" height="486" fill="url(#sky)"/><g shape-rendering="crispEdges">`;
  const stars=[[205,44],[260,98],[330,52],[410,36],[505,60],[610,40],[700,84],[770,46],[240,170],[790,150],[560,30],[180,120]];
  stars.forEach(([x,y],i)=>b+=`<rect class="tw" style="animation-delay:${(i*.37).toFixed(2)}s" x="${x}" y="${y}" width="3" height="3" fill="${C.cream}"/>`);
  for(let i=0;i<9;i++){const r=118-i*0; const yy=300+i*18; b+=`<rect x="0" y="${yy}" width="${W}" height="${2+i}" fill="${C.deep}" opacity="${(.10+i*.035).toFixed(2)}"/>`;}
  const hill=(base,amp,step,seed,fill)=>{let d=`M20 506`; for(let x=20;x<=826;x+=step){const h=Math.round((Math.sin(x/90+seed)+Math.sin(x/37+seed*2)*.45)*amp/6)*6; d+=`V${base-h}H${x+step}`;} return `<path d="${d}V506z" fill="${fill}"/>`;};
  b+=hill(420,30,8,1,'#5b2148')+hill(452,22,8,3.2,'#3a1631')+`</g>`;
  // icons
  [['palm','gta vi'],['diary','dear diary'],['dpad','iplayd'],['siren','kabir'],['bin','sleep']].forEach(([ic,l],i)=>{const y=36+i*84; b+=icon(ic,62,y,2.75)+p.text(l,84,y+51,{size:1.5,anchor:'middle'});});
  // terminal
  const tx=170,ty=42; b+=win(p,tx,ty,470,330,'hello.exe',{body:'#120f16'});
  const lines=[['> hello_',C.pink,3],['',0,2],["i'm priyanshu ratnakar.",C.cream,2],['started on computers at 12, in',C.cream,2],['cyber cafés and on a borrowed pc.',C.cream,2],['',0,2],['now i run ai & weekends:',C.cream,2],['people across india, building',C.cream,2],['with ai.',C.cream,2],['',0,2],['in the arena, trying stuff.',C.yellow,2],["some will work, some won't.",C.yellow,2]];
  let y=ty+48,t=.4,clips='';
  lines.forEach(([s,f,sz],i)=>{ if(!s){y+=12;return;} const w=width(s,sz)+sz, dur=s.length*.04; clips+=`<clipPath id="l${i}"><rect class="ty" x="${tx+22}" y="${y-2}" width="${w}" height="${9*sz}" style="animation-duration:${dur.toFixed(2)}s;animation-delay:${t.toFixed(2)}s;animation-timing-function:steps(${s.length})"/></clipPath>`; b+=`<g clip-path="url(#l${i})">${p.text(s,tx+22,y,{size:sz,fill:f})}</g>`; t+=dur+.12; y+=sz===3?28:23; });
  b+=`<rect class="cur" x="${tx+22+width("some will work, some won't.")+8}" y="${y-24}" width="10" height="16" fill="${C.pink}" style="animation-delay:${t.toFixed(2)}s"/>`;
  // cafe timer with ticking digits
  const cx=658,cy=42; b+=win(p,cx,cy,152,176,'timer',{bar:'#6d3fc4'});
  b+=p.text('PC 07',cx+76,cy+42,{size:3,fill:C.yellow,anchor:'middle'})+p.text('time used',cx+76,cy+76,{size:1.5,fill:C.mute,anchor:'middle'});
  b+=`<rect x="${cx+14}" y="${cy+92}" width="124" height="32" fill="#0a080c"/>`;
  const dg=(x,n,step)=>{ let col=''; for(let k=0;k<n;k++)col+=p.text(k,0,k*24,{size:2,fill:C.teal}); return `<g transform="translate(${x} ${cy+101})"><g clip-path="url(#dig)"><g>${col}<animateTransform attributeName="transform" type="translate" calcMode="discrete" dur="${n*step}s" repeatCount="indefinite" values="${Array.from({length:n},(_,k)=>`0 ${-24*k}`).join(';')}"/></g></g></g>`; };
  b+=p.text('12:',cx+22,cy+101,{fill:C.teal})+dg(cx+58,6,600)+dg(cx+70,10,60)+p.text(':',cx+82,cy+101,{fill:C.teal})+dg(cx+94,6,10)+dg(cx+106,10,1);
  b+=p.text('logged out: never',cx+76,cy+140,{size:1,fill:C.mute,anchor:'middle'})+p.text('no food near keyboard',cx+76,cy+154,{size:1,fill:C.mute,anchor:'middle'});
  // taskbar
  b+=`<g shape-rendering="crispEdges"><rect x="20" y="474" width="806" height="32" fill="#2b2433"/><rect x="20" y="474" width="806" height="2" fill="${C.lite}"/><rect x="26" y="480" width="76" height="21" fill="${C.deep}"/><rect x="110" y="480" width="150" height="21" fill="#120f16"/><rect x="268" y="480" width="110" height="21" fill="#3a3145"/></g>`+p.text('start',42,484,{size:1.75,fill:'#fff'})+p.text('hello.exe',122,486,{size:1.5})+p.text('timer',280,486,{size:1.5,fill:C.mute})+p.text('bengaluru, india',812,486,{size:1.5,anchor:'end'});
  // the popup loop: time's up, click yes, again and again
  const px=470,py=334; b+=`<g class="loop pop">${win(p,px,py,330,132,'cafe manager',{bar:C.red})}${p.text('your time is up.',px+165,py+40,{anchor:'middle'})}${p.text('one more hour?',px+165,py+62,{anchor:'middle',fill:C.yellow})}<g shape-rendering="crispEdges"><rect x="${px+58}" y="${py+88}" width="96" height="30" fill="${C.cream}"/><rect class="hit" x="${px+58}" y="${py+88}" width="96" height="30" fill="${C.pink}"/><rect x="${px+176}" y="${py+88}" width="96" height="30" fill="${C.cream}"/></g>${p.text('yes',px+107,py+96,{fill:C.ink,anchor:'middle'})}${p.text('also yes',px+224,py+98,{size:1.5,fill:C.ink,anchor:'middle'})}</g>`;
  b+=`<g class="loop ptr"><path transform="scale(2)" shape-rendering="crispEdges" fill="#fff" stroke="${C.ink}" stroke-width="1" d="M0 0v13l3-3 2 5 2-1-2-5h4z"/></g>`;
  b+=`<g opacity=".10" shape-rendering="crispEdges"><rect x="20" y="20" width="806" height="486" fill="url(#scan)"/></g></g>`;
  b+=`<circle class="led" cx="800" cy="523" r="4" fill="${C.teal}"/>`+p.text('RATNAKAR',423,518,{size:1.5,fill:C.lite,anchor:'middle'});
  const style=`.ty{animation-name:ty;animation-fill-mode:backwards;transform-box:fill-box;transform-origin:left}@keyframes ty{from{transform:scaleX(0)}}.cur{opacity:0;animation:cur 1s steps(1) infinite}@keyframes cur{0%{opacity:1}50%{opacity:0}}.tw{animation:tw 4s steps(2) infinite}@keyframes tw{50%{opacity:.2}}.led{animation:tw 2s steps(2) infinite}.loop{animation-duration:14s;animation-delay:${(t+2).toFixed(1)}s;animation-iteration-count:infinite;opacity:0}.pop{animation-name:pop;transform-box:fill-box;transform-origin:center}@keyframes pop{0%{opacity:0;transform:scale(.9)}1.5%,40%{opacity:1;transform:none}41%,100%{opacity:0}}.ptr{animation-name:ptr;transform:translate(760px,300px)}@keyframes ptr{0%,8%{opacity:1;transform:translate(760px,300px)}26%,40%{opacity:1;transform:translate(582px,440px)}48%,99%{opacity:0;transform:translate(640px,400px)}100%{opacity:0}}.hit{opacity:0;animation:hit 14s ${(t+2).toFixed(1)}s steps(1) infinite}@keyframes hit{0%{opacity:0}30%{opacity:1}40%{opacity:0}}${calm}`;
  const defs=p.defs()+`<clipPath id="scr"><rect x="20" y="20" width="806" height="486" rx="6"/></clipPath><clipPath id="dig"><rect width="12" height="18"/></clipPath><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17121f"/><stop offset=".55" stop-color="#3b1c40"/><stop offset="1" stop-color="#b13a78"/></linearGradient><pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#000"/></pattern>${clips}`;
  await writeFile('assets/desktop.svg',svg(W,H,"Priyanshu Ratnakar's desktop","A cyber café computer. A terminal types: hello, i'm priyanshu ratnakar. started on computers at 12, in cyber cafés and on a borrowed pc. now i run ai and weekends: people across india, building with ai. in the arena, trying stuff. some will work, some won't.",style,defs,b));
}

/* ---------- 2. program windows ---------- */
const APPS=[
 ['gta','gta-vi-factory.exe','palm','#c2357f',['long gameplay in,','reels out. posted','while you play.'],'python · mac'],
 ['diary','dear-diary.app','diary','#6d3fc4',['a private diary','for your mac, with','an ai to talk to.'],'swift · mac'],
 ['sketch','sketch-mode.crx','pencil','#b7791f',['makes your x','timeline look','hand-drawn.'],'chrome extension'],
 ['iplayd','iplayd.exe','dpad','#b3262b',['letterboxd','for gamers.','waitlist is open.'],'react · web'],
 ['kabir','kabir.exe','siren','#2f5fb8',['a bot that helped','people hit by','cybercrime.'],'next.js · 2023'],
 ['quick','quickplayer.exe','tv','#8a5a3c',['plays a random','episode, so lunch',"doesn't get cold."],'next.js · 2022']];
async function apps(){
  for(const [id,title,ic,bar,txt,foot] of APPS){
    const p=pen(),W=410,H=176; let b=win(p,2,2,398,164,title,{bar});
    b+=`<rect x="22" y="44" width="92" height="92" fill="#120f16" shape-rendering="crispEdges"/><g class="bob">${icon(ic,32,54,4.5)}</g>`;
    txt.forEach((s,i)=>b+=p.text(s,132,46+i*24));
    b+=`<rect x="7" y="142" width="388" height="19" fill="#17131c"/>`+p.text(foot,16,147,{size:1.25,fill:C.mute})+p.text('open →',386,147,{size:1.25,fill:C.pink,anchor:'end'});
    await writeFile(`assets/${id}.svg`,svg(W,H,title,txt.join(' '),`.bob{animation:bob 2.4s steps(4) infinite}@keyframes bob{50%{transform:translateY(-6px)}}${calm}`,p.defs(),b));
  }
}

/* ---------- 3. contribution graph as a disk defragmenter ---------- */
async function days(){
  const r=await fetch(`https://github.com/users/${USER}/contributions`,{headers:{'user-agent':USER+'-profile'}});
  if(!r.ok)throw new Error('GitHub returned '+r.status);
  const h=await r.text(), tips=new Map([...h.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)/g)].map(m=>[m[1],m[2]]));
  const out=[...h.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)].map(([t])=>{const a=n=>t.match(new RegExp(`\\b${n}="([^"]*)"`))?.[1]; return {date:a('data-date'),level:+a('data-level'),n:parseInt(tips.get(a('id'))?.replace(/,/g,''))||0};}).filter(d=>d.date).sort((a,b)=>a.date<b.date?-1:1);
  if(out.length<300)throw new Error('only found '+out.length+' days, GitHub may have changed its page');
  return out;
}
async function defrag(){
  const d=await days(), p=pen(), W=846,H=286; let b=win(p,2,2,834,274,'defrag - drive p: (priyanshu)',{bar:'#1f7a72'});
  const first=new Date(d[0].date+'T00:00Z').getUTCDay(), col=['#2d2636','#7a2a57','#b8367a','#ea5fa0','#ffb3d1'];
  d.forEach((x,i)=>{const k=i+first,c=Math.floor(k/7),r=k%7; b+=`<rect x="${20+c*15}" y="${44+r*17}" width="12" height="14" fill="${col[x.level]}"/>`;});
  const cols=Math.ceil((d.length+first)/7);
  b+=`<rect class="head" x="18" y="40" width="16" height="121" fill="none" stroke="${C.yellow}" stroke-width="2"/>`;
  const total=d.reduce((s,x)=>s+x.n,0), on=d.filter(x=>x.n).length, best=d.reduce((a,x)=>x.n>a.n?x:a,d[0]);
  let run=0,long=0; for(const x of d){run=x.n?run+1:0; long=Math.max(long,run);}
  const nice=s=>{const t=new Date(s+'T00:00Z');return `${t.getUTCDate()} ${['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'][t.getUTCMonth()]}`;};
  b+=`<rect x="20" y="176" width="798" height="16" fill="#120f16"/><rect class="bar" x="22" y="178" width="794" height="12" fill="url(#ch)"/>`;
  [[total.toLocaleString('en-US'),'blocks written'],[`${on}/${d.length}`,'days active'],[long+(long===1?' day':' days'),'longest streak'],[nice(best.date),`best day, ${best.n} blocks`]].forEach(([v,l],i)=>{const x=22+i*202; b+=p.text(v,x,206,{size:3,fill:C.yellow})+p.text(l,x,236,{size:1.25,fill:C.mute});});
  b+=p.text('one year on github, redrawn every night',818,254,{size:1,fill:C.lite,anchor:'end'});
  const style=`.head{animation:head 12s steps(${cols-1}) infinite}@keyframes head{to{transform:translateX(${(cols-1)*15}px)}}.bar{animation:bar 12s steps(66) infinite;transform-box:fill-box;transform-origin:left}@keyframes bar{from{transform:scaleX(0)}}${calm}`;
  await writeFile('assets/defrag.svg',svg(W,H,'Contributions in the last year',`${total} contributions on ${on} days. Longest streak ${long} days. Best day ${best.date}.`,style,p.defs()+`<pattern id="ch" width="12" height="12" patternUnits="userSpaceOnUse" x="22"><rect width="9" height="12" fill="${C.teal}"/></pattern>`,`<g shape-rendering="crispEdges">${b}</g>`));
  return total;
}

/* ---------- 4. the visitor register ---------- */
async function register(){
  const log=JSON.parse(await readFile('data/register.json','utf8')), p=pen(), W=846,H=332; const last=log.slice(-7).reverse();
  let b=`<g shape-rendering="crispEdges"><rect x="8" y="8" width="832" height="316" fill="#000" opacity=".35"/><rect x="2" y="2" width="832" height="316" fill="#7a2a57"/><rect x="10" y="8" width="816" height="304" fill="#f3ead6"/>`;
  for(let i=0;i<8;i++)b+=`<rect x="10" y="${98+i*28}" width="816" height="1" fill="#9db7d6"/>`;
  b+=`<rect x="70" y="8" width="2" height="304" fill="#e58a9b"/><rect x="560" y="70" width="1" height="242" fill="#9db7d6"/></g>`;
  for(let i=0;i<5;i++)b+=`<circle cx="38" cy="${46+i*58}" r="8" fill="#0d1117" opacity=".55"/>`;
  b+=p.text('visitor register',90,26,{size:3,fill:'#7a2a57'})+p.text(`${log.length} signed in`,808,32,{size:2,fill:'#7a2a57',anchor:'end'});
  b+=p.text('no.',90,78,{size:1.5,fill:'#8a7f6c'})+p.text('name',160,78,{size:1.5,fill:'#8a7f6c'})+p.text('time in',576,78,{size:1.5,fill:'#8a7f6c'});
  last.forEach((v,i)=>{const y=104+i*28,no=log.length-i; b+=p.text(String(no).padStart(3,'0'),90,y,{fill:'#23407a'})+p.text('@'+v.user,160,y,{fill:'#23407a',size:v.user.length>32?1.5:2})+p.text(v.at,576,y,{fill:'#23407a'});});
  if(last.length<7){const y=104+last.length*28; b+=p.text('your name here?',160,y,{fill:'#b9ad95'})+`<rect class="cur" x="350" y="${y-1}" width="10" height="16" fill="#d53f8c"/>`;}
  await writeFile('assets/register.svg',svg(W,H,'Visitor register',`${log.length} signed in. Latest: ${last.map(v=>'@'+v.user).join(', ')}`,`.cur{animation:cur 1s steps(1) infinite}@keyframes cur{50%{opacity:0}}${calm}`,p.defs(),b));
}
await desktop(); await apps(); await register();
try{ console.log('contributions:',await defrag()); }catch(e){ console.error('kept the old graph:',e.message); }

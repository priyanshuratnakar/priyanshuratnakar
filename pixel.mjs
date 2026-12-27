// A 5x7 pixel font and 16x16 icons, drawn as plain SVG paths. No web fonts, no image files.
const F = {
A:'7C1211127C',B:'7F49494936',C:'3E41414122',D:'7F4141413E',E:'7F49494941',F:'7F09090901',G:'3E41415173',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F021C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'2649494932',T:'03017F0103',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0304780403',Z:'6159494D43',
0:'3E5149453E',1:'00427F4000',2:'7249494946',3:'2141494D33',4:'1814127F10',5:'2745454539',6:'3C4A494931',7:'4121110907',8:'3649494936',9:'464949291E',
a:'2054547840',b:'7F28444438',c:'3844444428',d:'384444287F',e:'3854545418',f:'00087E0902',g:'18A4A49C78',h:'7F08040478',i:'00447D4000',j:'2040403D00',k:'7F10284400',l:'00417F4000',m:'7C04780478',n:'7C08040478',o:'3844444438',p:'FC18242418',q:'18242418FC',r:'7C08040408',s:'4854545424',t:'04043F4424',u:'3C4040207C',v:'1C2040201C',w:'3C4030403C',x:'4428102844',y:'4C9090907C',z:'4464544C44',
'&':'3649562050','.':'0060600000',',':'0080703000',"'":'0000070000',':':'0000140000','-':'0808080808','_':'4040404040','>':'0041221408','<':'0814224100','!':'00005F0000','/':'2010080402','+':'08083E0808','?':'0201590906','%':'2313086462','(':'001C224100',')':'0041221C00','=':'1414141414','|':'0000770000','#':'147F147F14','@':'3E415D594E','*':'1408 3E0814'.replace(' ',''),'é':'3854565518','₹':'0515154D25','∞':'1824182418','·':'0000080000','→':'08082A1C08','[':'007F414100',']':'0041417F00','"':'0007000700'};
const ids = new Map(Object.keys(F).map((k,i)=>[k,'g'+i.toString(36)]));
const glyph = k => { let d=''; for(let x=0;x<5;x++){ const b=parseInt(F[k].substr(x*2,2),16); for(let y=0;y<8;){ if(!(b>>y&1)){y++;continue;} let h=1; while(b>>(y+h)&1)h++; d+=`M${x} ${y}h1v${h}h-1z`; y+=h; } } return d; };
/** Text helper that remembers which glyphs a drawing uses, so each SVG only ships those. */
export function pen(){
  const used=new Set();
  const text=(s,x,y,{size=2,fill='#f4efe6',cls='',anchor='start'}={})=>{
    s=String(s); const w=(s.length*6-1)*size; if(anchor==='middle')x-=Math.round(w/2); if(anchor==='end')x-=w;
    const u=[...s].map((c,i)=>{ if(c===' ')return ''; if(!F[c])throw new Error('no glyph for '+c); used.add(c); return `<use href="#${ids.get(c)}"${i?` x="${i*6}"`:''}/>`; }).join('');
    return `<g transform="translate(${x} ${y}) scale(${size})" fill="${fill}"${cls?` class="${cls}"`:''}>${u}</g>`;
  };
  const defs=()=>[...used].map(k=>`<path id="${ids.get(k)}" d="${glyph(k)}"/>`).join('');
  return {text,defs};
}
export const width=(s,size=2)=>(s.length*6-1)*size;
const PAL={k:'#0d0b10',w:'#f4efe6',p:'#f687b3',d:'#d53f8c',y:'#f6d55c',o:'#f08a4b',r:'#e5484d',b:'#5b8def',t:'#4fd1c5',g:'#7a7484',n:'#8a5a3c',v:'#8b5cf6',c:'#efe3c8'};
const I={
palm:['.....yyyyyy.....','...yyyyyyyyyy...','..yyykkyykkkyy..','..ykkkkkkkkkky..','.ookkookkkookko.','.okooookkoooooo.','.ooooookkoooooo.','ppppppppkkpppppp','................','.pppppppkkppppp.','.dddddddkkddddd.','................','..ddddddkkdddd..','................','....vvvvkkvv....','................'],
diary:['................','..kkkkkkkkkkkk..','.kddkpppppppppk.','.kddkpppppppppk.','.kddkpwwwwwwwpk.','.kddkpwkkkkkwpk.','.kddkpwwwwwwwpk.','.kddkpppppppppk.','.kddkpppppppppk.','.kddkppppyyyppk.','.kddkppppykyppk.','.kddkppppyyyppk.','.kddkpppppppppk.','.kddkkkkkkkkkkk.','.kwwwwwwwwwwwk..','..kkkkkkkkkkkk..'],
pencil:['............kk..','...........kppk.','..........kgpppk','.........kyyggpk','........kyyyykk.','.......kyyoyk...','......kyyoyk....','.....kyyoyk.....','....kyyoyk......','...kyyoyk.......','..kccoyk........','..kcccck........','.kkcckk.........','.kkkk...........','................','.wwww.wwww.www..'],
dpad:['................','.....kkkkkk.....','.....kwwwwk.....','.....kwwwwk.....','.....kwwwwk.....','.kkkkkkwwkkkkkk.','.kwwwkrrrrkrrrk.','.kwwwwrrrrrrrrk.','.kwwwwrrrrrrrrk.','.kwwwkrrrrkrrrk.','.kkkkkkwwkkkkkk.','.....kwwwwk.....','.....kwwwwk.....','.....kwwwwk.....','.....kkkkkk.....','................'],
siren:['.......y........','..y....y....y...','...y.......y....','.....kkkkkk.....','....krrrrrrk....','...krrwrrrrrk...','...krwrrrrrrk...','...krrrryyrrk...','...krrrryyrrk...','...krrrrrrrrk...','...krrrrrrrrk...','..kkkkkkkkkkkk..','..kbbbbbbbbbbk..','..kbbbbbbbbbbk..','..kkkkkkkkkkkk..','................'],
tv:['....k......k....','.....k....k.....','......k..k......','.kkkkkkkkkkkkkk.','.knnnnnnnnnnnnk.','.knkkkkkkkkknnk.','.knkpppppppknyk.','.knkppwppppknnk.','.knkppwwpppknyk.','.knkppwwwppknnk.','.knkppwwpppkngk.','.knkppwppppkngk.','.knkkkkkkkkknnk.','.knnnnnnnnnnnnk.','.kkkkkkkkkkkkkk.','...kk......kk...'],
bin:['................','......kkkk......','..kkkkkkkkkkkk..','..kggggggggggk..','..kkkkkkkkkkkk..','...kwgwgwgwgk...','...kwgwgwgwgk...','...kwgwgwgwgk...','...kwgwgwgwgk...','...kwgwgwgwgk...','...kwgwgwgwgk...','...kwgwgwgwgk...','...kwgwgwgwgk...','...kkkkkkkkkk...','................','................'],
globe:['.....kkkkkk.....','...kkbbtbbbkk...','..kbbtttbbbbbk..','.kbbttttbbttbbk.','.kbtttttbtttbbk.','kbbtttbbbbttbbbk','kbbbttbbbbbtbbbk','kbbbbttbbbbbbbbk','kbbbbtttbbbttbbk','kbbbbttttbbtttbk','kbbbbttttbbttbbk','.kbbbtttbbbbtbk.','.kbbbttbbbbbbbk.','..kbbtbbbbbbbk..','...kkbbbbbbkk...','.....kkkkkk.....']};
export function icon(name,x,y,s=3){
  const by={}; I[name].forEach((row,r)=>{ if(row.length!==16)throw new Error(name+' row '+r+' has '+row.length); for(let c=0;c<16;){const ch=row[c]; if(ch==='.'){c++;continue;} let w=1; while(row[c+w]===ch)w++; (by[ch]??=[]).push(`M${c} ${r}h${w}v1h-${w}z`); c+=w;} });
  return `<g transform="translate(${x} ${y}) scale(${s})" shape-rendering="crispEdges">${Object.entries(by).map(([k,d])=>`<path fill="${PAL[k]}" d="${d.join('')}"/>`).join('')}</g>`;
}
export const C={ink:'#0d0b10',desk:'#17131c',win:'#211c28',edge:'#4a4155',lite:'#6b6078',cream:'#f4efe6',mute:'#a79db3',pink:'#f687b3',deep:'#d53f8c',yellow:'#f6d55c',teal:'#4fd1c5',red:'#e5484d'};
/** A chunky retro window. Returns the frame; content starts 30px below y. */
export function win(p,x,y,w,h,title,{bar=C.deep,body=C.win}={}){
  return `<g shape-rendering="crispEdges"><rect x="${x+6}" y="${y+6}" width="${w}" height="${h}" fill="#000" opacity=".45"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.ink}"/><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" fill="${C.edge}"/><path fill="${C.lite}" d="M${x+2} ${y+2}h${w-4}v2h-${w-6}v${h-6}h-2z"/><rect x="${x+5}" y="${y+5}" width="${w-10}" height="22" fill="${bar}"/><rect x="${x+5}" y="${y+29}" width="${w-10}" height="${h-34}" fill="${body}"/>${[0,1,2].map(i=>`<rect x="${x+w-23-i*18}" y="${y+9}" width="14" height="14" fill="${C.cream}"/>`).join('')}<path stroke="${C.ink}" stroke-width="2" d="M${x+w-20} ${y+12}l8 8m0-8l-8 8" shape-rendering="auto"/><rect x="${x+w-38}" y="${y+12}" width="8" height="8" fill="none" stroke="${C.ink}" stroke-width="2"/><rect x="${x+w-56}" y="${y+18}" width="8" height="2" fill="${C.ink}"/></g>${p.text(title,x+13,y+10,{size:1.5,fill:'#fff'})}`;
}
export const svg=(w,h,title,desc,style,defs,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d"><title id="t">${title}</title><desc id="d">${desc}</desc><style>${style}</style><defs>${defs}</defs>${body}</svg>\n`;

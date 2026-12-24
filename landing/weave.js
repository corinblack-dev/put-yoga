// Adapted from YOGAPATH /novella (6641937b). The landing has no game state or microphone access.
(async()=>{
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const hash=(n,k=1)=>{const x=Math.sin(n*127.1+k*313.7)*43758.5453;return x-Math.floor(x)};
const lerp=(a,b,t)=>a+(b-a)*t;
const tau=Math.PI*2;

const microPath=new Path2D("M251 83Q195 83 149.5 115.0Q104 147 70.0 199.5Q36 252 13 313L54 331Q86 252 130.0 205.0Q174 158 235 158Q273 158 297.0 181.5Q321 205 321 238Q321 267 309.5 295.0Q298 323 276 343Q248 332 210 321L174 393Q250 413 289.0 436.5Q328 460 328 497Q328 525 309.5 540.0Q291 555 263 555Q235 555 202.5 545.5Q170 536 138 521L100 596Q133 612 165.5 619.5Q198 627 226 627Q258 627 286.5 614.5Q315 602 343 571Q363 549 374.0 520.5Q385 492 385 467Q385 400 316 362Q340 352 366.5 345.5Q393 339 420 339Q449 339 476.5 347.0Q504 355 526 373V555H444L405 612V623H686L726 564V555H601V-6H591L526 42V285Q500 274 467 274Q438 274 410.0 283.5Q382 293 356 310Q374 286 381.5 260.5Q389 235 389 207Q389 148 350.0 115.5Q311 83 251 83Z");
const microBounds=[13,-6,726,627];
const uMicroPath=new Path2D("M285 13Q240 13 193.5 38.5Q147 64 102.5 121.5Q58 179 19 275L60 292Q75 259 95.5 224.0Q116 189 141.5 159.5Q167 130 198.0 112.0Q229 94 266 94Q316 94 341.0 121.0Q366 148 366 185Q366 219 351.5 251.0Q337 283 312 307Q274 289 221 277L183 353Q260 370 305.0 400.0Q350 430 350 474Q350 520 316 555H0L-40 612V623H489L529 564V555H370Q389 534 400.5 504.5Q412 475 412 441Q412 373 349 329Q391 292 415.0 247.0Q439 202 439 159Q439 86 394.0 49.5Q349 13 285 13Z");
const uMicroBounds=[-40, 13, 529, 623];
const mMicroPath=new Path2D("M153 162Q128 162 103.5 179.5Q79 197 63.0 223.5Q47 250 47 277Q47 308 68.5 317.5Q90 327 119 328V555H0L-40 612V623H556L596 564V555H471V-6H461L396 42V248Q374 249 323.0 250.5Q272 252 212 252Q208 252 203.5 252.0Q199 252 194 252V208Q194 184 183.0 173.0Q172 162 153 162ZM194 327Q264 324 320.5 316.5Q377 309 396 306V555H194Z");
const mMicroBounds=[-40, -6, 596, 623];
const cosmicShapes=[["M231 126Q185 126 154.5 142.0Q124 158 98 183Q71 209 55.0 240.0Q39 271 39 308Q39 352 61.5 384.0Q84 416 119.0 433.5Q154 451 193 451Q245 451 281.5 434.0Q318 417 343 398V555H0L-40 612V623H711L751 564V555H418V363Q441 382 466.0 394.0Q491 406 520 406Q552 406 578.0 393.0Q604 380 626 360Q649 338 661.5 308.0Q674 278 674 236Q674 194 653.5 150.5Q633 107 605 76L537 125Q552 145 569.5 170.0Q587 195 599.5 223.5Q612 252 612 282Q612 309 597.0 326.0Q582 343 557 343Q520 343 483.5 314.5Q447 286 418 254V-6H409L343 42V174Q323 154 294.5 140.0Q266 126 231 126ZM106 271Q106 240 128.0 216.5Q150 193 194 193Q236 193 274.5 217.0Q313 241 343 281V350Q293 383 235 383Q194 383 165.0 366.0Q136 349 121.0 323.5Q106 298 106 271Z",[-40,-6,751,623]],["M232 -13Q204 9 172.5 39.0Q141 69 113.5 104.5Q86 140 68.5 181.0Q51 222 51 267Q51 320 77.0 356.5Q103 393 146.5 412.0Q190 431 241 431Q278 431 314.0 427.0Q350 423 377 418V555H0L-40 613V623H538L578 564V555H453V-6H443L377 42V354Q355 356 323.5 358.0Q292 360 261 360Q194 360 161.5 325.0Q129 290 129 237Q129 197 148.0 158.0Q167 119 197.5 84.5Q228 50 263 21Z",[-40,-13,578,623]],["M142 187Q113 187 86.0 205.5Q59 224 42.5 251.5Q26 279 26 305Q26 333 45.5 352.0Q65 371 111 371Q161 371 211.0 367.0Q261 363 299.5 358.0Q338 353 353 350V555H0L-40 612V623H513L553 564V555H428V-6H418L353 42V290Q334 292 295.5 293.5Q257 295 214 295Q205 295 198.0 295.0Q191 295 182 294Q184 285 185.5 269.5Q187 254 187 237Q187 218 177.0 202.5Q167 187 142 187Z",[-40,-6,553,623]],["M298 -10Q251 29 208.5 73.5Q166 118 133.5 162.5Q101 207 82.0 247.5Q63 288 63 318Q63 372 120 372Q155 372 198 351Q210 370 214.0 393.5Q218 417 218 443Q218 472 213.5 501.0Q209 530 202 555H0L-40 612V623H374L414 564V555H268Q278 520 284.5 484.0Q291 448 291 413Q291 343 259.0 301.0Q227 259 163 251Q157 251 151.5 250.0Q146 249 141 249Q167 208 203.5 171.5Q240 135 279.5 104.0Q319 73 355 49Z",[-40,-10,414,623]],["M298 -10Q251 29 208.5 73.5Q166 118 133.5 162.5Q101 207 82.0 247.5Q63 288 63 318Q63 372 120 372Q154 372 198 351Q210 370 214.0 393.5Q218 417 218 443Q218 472 213.5 501.0Q209 530 202 555H0L-40 612V623H648L688 564V555H563V-6H553L488 42V260Q453 249 412 249Q365 249 323.5 262.0Q282 275 252 293Q220 256 163 251Q153 250 141 249Q167 208 203.5 171.5Q240 135 279.5 104.0Q319 73 355 49ZM291 413Q291 368 277 333Q298 324 322.0 318.5Q346 313 371 313Q405 313 434.5 321.0Q464 329 488 344V555H268Q278 520 284.5 484.0Q291 448 291 413Z",[-40,-10,688,623]],["M296 -109Q191 -72 130.0 -7.0Q69 58 69 143Q69 176 82.0 205.0Q95 234 118 256Q92 277 76.5 303.0Q61 329 61 358Q61 417 105.5 443.0Q150 469 214 469Q242 469 266.0 467.5Q290 466 314 463V555H0L-40 612V623H471L511 564V555H390V406Q371 408 338.0 409.5Q305 411 277 411Q193 411 161.5 387.5Q130 364 130 332Q130 304 154 283Q199 309 253 309Q303 309 335.0 293.5Q367 278 387 258Q409 236 425.0 207.5Q441 179 441 147Q441 113 427.0 87.0Q413 61 385 33L316 82Q337 99 355.5 124.0Q374 149 374 177Q374 213 348.5 229.0Q323 245 291 245Q230 245 187.0 209.0Q144 173 144 111Q144 80 160.0 46.5Q176 13 214.5 -17.5Q253 -48 321 -71Z",[-40,-109,511,623]]];
const fontsReady=document.fonts.load('24px ScriptWords','शिव शक्ति').catch(()=>[]);
function makePaths(){
 const ease=smooth;
 const microAtlas=[],glowAtlas=[],uAtlas=[],uGlowAtlas=[],mAtlas=[],mGlowAtlas=[];
 function makeMicroAtlas(shape=microPath, bounds=microBounds, atlas=microAtlas, glows=glowAtlas){
 const S=96, ink=42, [x0,y0,x1,y1]=bounds;
 const scale=ink/Math.max(x1-x0,y1-y0);
 for(let j=0;j<24;j++){
  const blend=j/23;
  const c=document.createElement('canvas');c.width=c.height=S;
  const g=c.getContext('2d');
  const rgb=[Math.round(lerp(255,230,blend)),Math.round(lerp(181,237,blend)),Math.round(lerp(65,248,blend))];
  g.translate(S/2,S/2);g.scale(scale,-scale);g.translate(-(x0+x1)/2,-(y0+y1)/2);
  g.fillStyle=`rgb(${rgb.join(',')})`;g.shadowColor=`rgba(${rgb.join(',')},.85)`;g.shadowBlur=12;g.fill(shape);
  g.shadowBlur=0;g.fill(shape);atlas.push(c);
  const halo=document.createElement('canvas');halo.width=halo.height=64;
  const hg=halo.getContext('2d'),gradient=hg.createRadialGradient(32,32,0,32,32,32);
  gradient.addColorStop(0,`rgba(${rgb.join(',')},.22)`);
  gradient.addColorStop(.35,`rgba(${rgb.join(',')},.09)`);
  gradient.addColorStop(1,`rgba(${rgb.join(',')},0)`);
  hg.fillStyle=gradient;hg.fillRect(0,0,64,64);glows.push(halo);
 }
}
makeMicroAtlas();
makeMicroAtlas(uMicroPath,uMicroBounds,uAtlas,uGlowAtlas);
makeMicroAtlas(mMicroPath,mMicroBounds,mAtlas,mGlowAtlas);
const cosmicAtlases=[microAtlas,uAtlas,mAtlas], cosmicGlows=[glowAtlas,uGlowAtlas,mGlowAtlas];

 for(const [path,bounds] of cosmicShapes){const a=[],g=[];makeMicroAtlas(new Path2D(path),bounds,a,g);cosmicAtlases.push(a);cosmicGlows.push(g);}

 function elementalAtlas(source,colors,glow=false){
 return source.map(atlas=>atlas.map((sprite,j)=>{
  const c=document.createElement('canvas');c.width=sprite.width;c.height=sprite.height;
  const g=c.getContext('2d');g.drawImage(sprite,0,0);g.globalCompositeOperation='source-in';
  const v=j/23;const rgb=colors[0].map((c,k)=>Math.round(lerp(c,colors[1][k],v)));
  g.fillStyle=`rgb(${rgb.join(',')})`;g.fillRect(0,0,c.width,c.height);return c;
 }));
}

 const thresholdDefs=[
 {side:-1,vert:-1,phase:.7,delay:0, speed:.041, bend:[.38,.025,.46,.87], broad:.31, colors:[[145,88,45],[255,223,174]]},
 {side: 1,vert:-1,phase:2.4,delay:2.5,speed:.036,bend:[.30,.025,.78,.50], broad:.33, colors:[[76,113,77],[218,238,172]]},
 {side:-1,vert: 1,phase:4.2,delay:5, speed:.038,bend:[.39,.075,.42,.80], broad:.32, colors:[[60,107,160],[192,222,247]]},
 {side: 1,vert: 1,phase:5.7,delay:7.5,speed:.033,bend:[.27,.045,.66,.72], broad:.34, colors:[[107,83,151],[224,213,250]]}
];
const thresholdAtlases=thresholdDefs.map(d=>elementalAtlas(cosmicAtlases,d.colors));
const thresholdGlows=thresholdDefs.map(d=>elementalAtlas(cosmicGlows,d.colors,true));
const thresholdRows=32, thresholdCols=176;
const thresholdMarks=thresholdDefs.map((d,j)=>Array.from({length:thresholdRows*thresholdCols},(_,i)=>{
 const k=2600000+j*11000+i,row=i%thresholdRows,col=Math.floor(i/thresholdRows);
 return {u:(col+hash(k,1)*.86+row*.013)/thresholdCols,lane:((row+.5+(.5-hash(k,2))*.65)/thresholdRows)*2-1,phase:hash(k,3)*tau,size:.74+.42*hash(k,4),kind:Math.floor(hash(k,5)*cosmicAtlases.length),strength:.65+.35*hash(k,6),rate:.997+.006*hash(k,7)};
}));
const thresholdStars=Array.from({length:1360},(_,i)=>({x:hash(i+981000,1),y:hash(i+981000,2),size:.50+1.55*Math.pow(hash(i+981000,3),4),phase:hash(i+981000,4)*tau,warm:hash(i+981000,5)>.43,depth:hash(i+981000,6)}));
// Crisp vector glyph atlas for the nucleus only. Existing ribbon sprites are unchanged.
const nucleusShapes=[[microPath,microBounds],[uMicroPath,uMicroBounds],[mMicroPath,mMicroBounds],...cosmicShapes.map(([p,b])=>[new Path2D(p),b])];
const nucleusInk=nucleusShapes.map(([shape,bounds])=>Array.from({length:8},(_,j)=>{
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
 const [x0,y0,x1,y1]=bounds,scale=48/Math.max(x1-x0,y1-y0),q=j/7;
 g.translate(32,32);g.scale(scale,-scale);g.translate(-(x0+x1)/2,-(y0+y1)/2);
 g.fillStyle='rgb('+[Math.round(lerp(220,248,q)),Math.round(lerp(161,239,q)),Math.round(lerp(85,221,q))].join(',')+')';
 g.fill(shape);return c;
}));
// The marks share one motion and a single spiral of light.
function nucleusField(count){
 return Array.from({length:count},(_,i)=>{
  const k=i+883000,r=Math.pow((i+.5)/count,.61);
  const a=i*2.39996323+(hash(k,1)-.5)*.084;
  const weight=.5*(1-ease(r))/(1+3.1*r*r)+.5*(1-ease((r-.42)/.58));
  const tone=Math.round(6.7-3.1*ease(r/.85)+.55*(hash(k,4)-.5));
  const kind=Math.floor(hash(k,5)*nucleusInk.length);
  return {r,drift:hash(k,8),seed:hash(k,9),x:r*Math.cos(a),y:r*Math.sin(a),ink:nucleusInk[kind][tone],
   size:(.86+.32*hash(k,7))*(1-.45*ease((r-.4)/.6)),
   light:(weight+.16*ease((r-.45)/.42))*(.68+.32*hash(k,6)),phase:a-tau*1.52*r,contrast:.58*ease((r-.055)/.23)};
 });
}
const nucleusPhone=nucleusField(340),nucleusWide=nucleusField(590);
function drawThresholdStars(age,t){
 const fade=ease(age/9);ctx.globalCompositeOperation='lighter';
 for(const p of thresholdStars){if(width<700&&p.depth<.36)continue;const tw=.35+.65*ease(.5+.5*Math.sin(t*.42+p.phase));const x=p.x*width,y=p.y*height;ctx.globalAlpha=fade*(.17+.64*p.depth)*tw;ctx.fillStyle=p.warm?'#ecd0a0':'#b8cce8';ctx.beginPath();ctx.arc(x,y,p.size*.5,0,tau);ctx.fill();if(p.size>1.45){ctx.globalAlpha*=.25;ctx.beginPath();ctx.arc(x,y,p.size*1.35,0,tau);ctx.fill();}}
 ctx.globalAlpha=1;
}
// The first movement. Two names appear whole, with combining signs shaped by the font.
function firstMovement(t){
 const unit=Math.min(width,height),small=unit<440,cycle=t*tau/12.8,pulse=Math.sin(cycle);
 const radius=unit*(.42+.019*pulse),angle=.019*t;
 const glow=ctx.createRadialGradient(coreX,coreY,0,coreX,coreY,radius*.58);
 glow.addColorStop(0,'#ffefd0');glow.addColorStop(.043,'#e1b97b');
 glow.addColorStop(.14,'#745127');glow.addColorStop(.36,'#291c0e');glow.addColorStop(1,'#0b070400');
 ctx.globalAlpha=.88+.12*pulse;ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
 const names=['शिव','शक्ति'].map((name,i)=>{
  const a=angle-.62+Math.PI*i+.16*Math.sin(cycle*.48);
  return {name,x:coreX+radius*.59*Math.cos(a),y:coreY+radius*.59*Math.sin(a)};
 });
 for(const p of (small?nucleusPhone:nucleusWide)){
  const edge=ease((p.r-.47)/.48),sweep=cycle+p.phase*.36+2.6*p.seed;
  const loose=.5+.5*Math.sin(sweep),release=edge*loose*loose;
  const d=radius*(1+release*(.1+.35*p.drift)),a=angle+.13*release*(p.seed-.5);
  const x=coreX+d*(Math.cos(a)*p.x-Math.sin(a)*p.y),y=coreY+d*(Math.sin(a)*p.x+Math.cos(a)*p.y);
  const wave=.5+.5*Math.cos(p.phase-cycle*.67);
  let alpha=p.light*(1+.1*pulse+p.contrast*(wave*wave-.375))*(1-release)*(1-ease((p.r-.9)/.10));
  for(const name of names)alpha*=.045+.955*ease((Math.hypot((name.x-x)*.56,name.y-y)/unit-.024)/.028);
  if(alpha<.005)continue;
  const sz=unit*(small?.047:.036)*p.size*(1-.38*release);
  ctx.globalAlpha=clamp(alpha);ctx.drawImage(p.ink,x-sz/2,y-sz/2,sz,sz);
 }
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=(unit*.049)+'px ScriptWords';
 for(const [i,n] of names.entries()){
  ctx.globalAlpha=.72+.24*Math.cos(cycle+i*Math.PI);ctx.fillStyle=i?'#ffcd81':'#fff4d9';
  ctx.fillText(n.name,n.x,n.y);
 }
 ctx.globalAlpha=1;
}
// Choice uses the living, asymmetric core from /novella/prologue.html (373e6bd).
const breathStart=315,thresholdStart=350;
const shardVariant=1;
const SHARD_SCALE=1/1.8;
const shardParticles=[];
function buildShard(v){
 shardParticles.length=0;
 const baseCount=[0,570,690,610,760][v];
 const count=baseCount+Math.round(baseCount*.25);
 for(let i=0;i<count;i++){
  const k=1500000+i*17,h=j=>hash(k,j);
  const a=(h(1)-.5)*2, lane=(h(2)*2-1), group=Math.floor(h(5)*7);
  // An asymmetric rising fold, with narrow open tips and unequal sides.
  // No mask, outline, or closed surface: every glyph has a procedural position.
  const belly=Math.pow(Math.max(0,1-a*a),.77);
  const skew=.55+.45*Math.sin(a*2.0+.6);
  const width0=[0,29,40,32,35][v];
  const side=lane<0?1.14:.83;
  const r=lane*width0*belly*side*(.75+.25*skew);
  const rag=3.3*Math.sin(a*19+group*.41)+2.4*Math.cos(a*33+group*.6);
  const bend=13*Math.sin(a*2.9)+6*Math.sin(a*5.2+.3);
  let x=64*a+bend+r*.79, y=-70*a+bend*.68+r*.66;
  x+=rag*lane*.65; y+=rag*lane;
  // Variants share the same small diagonal gesture; differ in how it is formed.
  if(v===1){x+=5*Math.sin(a*7+group*.6)*belly; y+=4*Math.cos(a*6+group*.5)*belly;}
  if(v===2){x+=8*Math.sin(a*5+group*.8)*belly; y+=7*Math.sin(a*5+group*.8)*belly;}
  if(v===3){const seam=.5+.5*Math.sin(a*8+group*.7); x+=Math.sign(lane)*seam*8*belly;y+=Math.sign(lane)*seam*6*belly;}
  if(v===4){x+=7*Math.sin(a*6+group*.9)*belly;y+=7*Math.cos(a*5+group*.7)*belly;}
  let edge=Math.min(1,.12+.75*Math.abs(lane)**1.6+.68*Math.abs(a)**3);
  // Detached tiny wisps continue the same motion beyond the changing edge.
  if(h(10)<[0,.16,.12,.23,.17][v]){const drift=6+15*h(11);x+=Math.sign(lane)*drift*.75;y+=Math.sign(lane)*drift*.6;edge=1;}
  // Break up the wider rim into irregular openings, never a continuous boundary.
  if(edge>.72 && h(12)<.14)continue;
  shardParticles.push({x,y,edge,group,newCore:i>=baseCount,kind:Math.floor(h(13)*cosmicAtlases.length),phase:h(14)*tau,
    delay:h(15)*3,angle:h(16)*tau,radius:.12+.34*h(17),size:.72+.38*h(18),strength:.45+.55*h(19),reach:Math.min(1,Math.hypot(x,y)/105)});
 }
}
buildShard(shardVariant);
// Asymmetric branches of the same living core continue through the choice.
// Each mark grows along a curved path; no painted silhouette, straight stroke or raster art.
const seekingBranches=[
 {count:205,delay:.65,duration:6.8,phase:.4,points:[[0,0],[-19,-7],[-17,-33],[-58,-43]]},
 {count:156,delay:2.1,duration:7.6,phase:2.0,points:[[1,2],[20,9],[13,40],[38,56]]},
 {count:78,delay:4.1,duration:7.1,phase:4.4,points:[[2,1],[12,3],[37,4],[49,-12]]}
].map((b,j)=>({...b,marks:Array.from({length:b.count},(_,i)=>{
 const k=1690000+j*10000+i*19,h=n=>hash(k,n);
 return {u:.025+.975*h(1),lane:2*h(2)-1,phase:h(3)*tau,group:Math.floor(h(4)*6),kind:Math.floor(h(5)*cosmicAtlases.length),size:.70+.37*h(6),strength:.43+.57*h(7),delay:h(8)*.8,rag:h(9)};
})}));
// A continuously evolving deformation field, anchored at the
// original center. No bitmap scaling, circular waves or closed boundary.
function breathEnvelope(t){return breathStart===null?0:ease((t-breathStart)/15);}
function livingThread(x,y,t){
 if(breathStart===null)return [x,y];
 const age=Math.max(0,t-breathStart),g=breathEnvelope(t);
 const r=Math.hypot(x,y),a=Math.atan2(y,x),tip=ease(r/90),phase=age*tau/9.2;
 // Differential elongation: tips follow different rhythms and open at different rates.
 const reach=1+g*(.66+.29*tip+.21*Math.sin(a*2+age*.21)+.13*Math.sin(a*3-age*.17)
    +(.16+.18*tip)*Math.sin(phase-r*.024+a*.46));
 const curl=g*tip*(.22*Math.sin(age*.32+a*1.7)+.10*Math.cos(age*.19-a*3+r*.025));
 const bend=g*tip*(8*Math.sin(age*.43-r*.045+a*2)+4*Math.cos(age*.22+r*.03));
 return [Math.cos(a+curl)*r*reach-Math.sin(a)*bend,
         Math.sin(a+curl)*r*reach+Math.cos(a)*bend];
}
function coreBreathing(t,x,y){
 if(breathStart===null)return 1;
 const age=Math.max(0,t-breathStart),amount=ease(age/5),r=Math.hypot(x,y),a=Math.atan2(y,x);
 const phase=age*tau/9.2;
 // An outward light pulse and a second slower counterflow, rather than uniform blinking.
 const wave=.5+.5*Math.sin(phase-r*.033+.38*Math.sin(a*2+age*.15));
 const counter=.5+.5*Math.sin(-age*.42-r*.047+a*1.6);
 return lerp(1,.64+.72*wave**2+.30*counter**3,amount);
}
// More marks emerge during the contemplative scene and stay with the core.
// Keep the original particles and their coordinates intact in all earlier scenes.
const breathMarks=shardParticles.map((p,i)=>({...p,x:p.x+3.8*Math.sin(p.phase),y:p.y+3.8*Math.cos(p.phase),phase:p.phase+1.8,group:p.group+2,strength:p.strength*.72,extra:true,appear:2+hash(i+1800000,1)*12}));
for(const b of seekingBranches)b.breathMarks=b.marks.map((p,i)=>({...p,u:Math.max(.025,Math.min(.999,p.u+.012*Math.sin(p.phase))),lane:Math.max(-1,Math.min(1,p.lane+.11*Math.cos(p.phase))),phase:p.phase+2.1,strength:p.strength*.75,extra:true,appear:2+hash(i+1801000,2)*12}));
function drawSeekingBranches(coreAge,t,unit,ink){
 if(coreAge===null||coreAge<0)return;
 for(const b of seekingBranches){
  const age=coreAge-b.delay;if(age<=0)continue;
  const reach=ease(age/b.duration), life=ease(age/2.2);
  // Unequal lengths and phase offsets ensure the tips never make a fixed X.
  const breath=1+.14*Math.sin(t*.37+b.phase)+.06*Math.sin(t*.19+b.phase*2);
  const p0=b.points[0],p1=b.points[1],p2=b.points[2],p3=b.points[3];
  const marks=breathStart===null?b.marks:b.marks.concat(b.breathMarks);
  for(const p of marks){
   const extraLife=p.extra?ease((t-breathStart-p.appear)/3.8):1;if(extraLife<=0)continue;
   const reveal=ease((reach-p.u+.06-p.delay*.055)/.22);if(reveal<=0)continue;
   const u=p.u,v=1-u;
   const a=v*v*v,bb=3*v*v*u,c=3*v*u*u,d=u*u*u;
   let x=a*p0[0]+bb*p1[0]+c*(p2[0]+7*Math.sin(t*.31+b.phase))+d*(p3[0]+9*Math.sin(t*.27+b.phase));
   let y=a*p0[1]+bb*p1[1]+c*(p2[1]+6*Math.cos(t*.29+b.phase))+d*(p3[1]+8*Math.cos(t*.34+b.phase));
   const tangentX=3*v*v*(p1[0]-p0[0])+6*v*u*(p2[0]-p1[0])+3*u*u*(p3[0]-p2[0]);
   const tangentY=3*v*v*(p1[1]-p0[1])+6*v*u*(p2[1]-p1[1])+3*u*u*(p3[1]-p2[1]);
   const mag=Math.max(.01,Math.hypot(tangentX,tangentY));
   const width=(3.5+8.5*Math.sin(Math.PI*u))*(1-.55*u);
   const rag=p.lane*width*(1+.24*Math.sin(u*23+p.group*.63-t*.42));
   x=x*breath-tangentY/mag*rag; y=y*breath+tangentX/mag*rag;
   const edge=ease((Math.abs(p.lane)-.35)/.65),tip=ease((u-.52)/.48);
   const window=.5+.5*Math.sin(u*13-t*.64+b.phase+p.group*.48);
   const aperture=lerp(1,.025+.975*(1-ease((window-.18)/.63)),Math.max(edge,tip));
   const tipDrift=tip*edge*window*4;
   x+=tipDrift*Math.cos(p.phase)+.7*Math.sin(t*.55+p.phase);
   y+=tipDrift*Math.sin(p.phase)+.7*Math.cos(t*.43+p.phase);
   const gold=(.5+.5*Math.sin(x*.10+y*.07-t*.85+.5*Math.sin(y*.11)))**4;
   const silver=(.5+.5*Math.sin(-x*.05+y*.12+t*.52+.4*Math.cos(x*.10)))**3;
   const mix=Math.round(23*Math.min(1,Math.max(0,.12+.60*silver-.30*gold)));
   const alpha=extraLife*life*reveal*p.strength*(.42+.48*gold+.28*silver)*aperture*(1-.16*tip)*coreBreathing(t,x,y);
   if(alpha<.004)continue;
   const [lx,ly]=livingThread(x,y,t);
   const sx=coreX+lx*unit,sy=coreY+ly*unit,sz=ink*p.size*96/42;
   ctx.globalAlpha=Math.min(.95,alpha);ctx.drawImage(cosmicAtlases[p.kind][mix],sx-sz/2,sy-sz/2,sz,sz);
   if(gold>.46||silver>.70){const g=sz*2.9;ctx.globalAlpha=alpha*(.13+.22*Math.max(gold,silver));ctx.drawImage(cosmicGlows[p.kind][mix],sx-g/2,sy-g/2,g,g);}
  }
 }
 ctx.globalAlpha=1;
}

function drawShard(age,t,coreAge=null){
 if(age===null||age<0)return;
 const maturation=coreAge===null?0:ease(coreAge/12);
 // Preserve the same moving threads as the paths emerge. Let their fine tips
 // stay legible against the brighter overlapping cloth.
 const opening=thresholdStart===null?0:ease((t-thresholdStart)/8);
 const ink=(width<700?1.85:2.85)*SHARD_SCALE;
 const minor=Math.min(width,height),unit=Math.min(minor*.19,132)/180*SHARD_SCALE*(1+.18*maturation);
 const cx=coreX,cy=coreY,seed=ease(age/2.8),expansion=ease((age-4.6)/10.2);
 const marks=breathStart===null?shardParticles:shardParticles.concat(breathMarks);
 for(const p of marks){
  const extraLife=p.extra?ease((t-breathStart-p.appear)/3.8):1;if(extraLife<=0)continue;
  if(p.newCore&&maturation===0)continue;
  const q=ease((age-p.delay)/3.7),birth=ease((age-4.6-p.delay-p.reach*2)/4.5);
  const distance=minor*p.radius*(1-q), drift=(.30+1.7*p.edge)*SHARD_SCALE;
  // Traveling edge apertures: adjacent glyphs fade in and out together, but each has a distinct phase.
  const window=.5+.5*Math.sin(p.y*.074+p.x*.061-t*.57+p.group*.66+.36*Math.sin(t*.21+p.x*.045));
  const edgeWeight=ease((p.edge-.28)/.56);
  const aperture=lerp(1,.025+.975*(1-ease((window-.20)/.60)),edgeWeight);
  const loose=p.edge*ease((window-.48)/.48);
  const seekBend=maturation*birth*unit;
   let x=cx+Math.cos(p.angle+t*.17)*distance+p.x*unit*expansion*birth+seekBend*6*Math.sin(p.y*.035+t*.32)*Math.min(1,Math.abs(p.y)/45)+birth*(drift*Math.sin(t*.52+p.y*.055+p.phase*.22)+loose*unit*12*Math.cos(p.angle));
  let y=cy+Math.sin(p.angle+t*.17)*distance+p.y*unit*expansion*birth+seekBend*5*Math.cos(p.x*.038-t*.27)*Math.min(1,Math.abs(p.x)/45)+birth*(drift*Math.cos(t*.43+p.x*.052+p.phase*.22)+loose*unit*12*Math.sin(p.angle));
  if(breathStart!==null){const [lx,ly]=livingThread((x-cx)/unit,(y-cy)/unit,t);x=cx+lx*unit;y=cy+ly*unit;}
  const f1=.5+.5*Math.sin(p.x*.10+p.y*.07-t*.85+.5*Math.sin(p.y*.11));
  const f2=.5+.5*Math.sin(-p.x*.05+p.y*.12+t*.52+.4*Math.cos(p.x*.10));
  const gold=f1**4,silver=f2**3;
  const mix=Math.round(23*Math.min(1,Math.max(0,.12+.60*silver-.30*gold)));
  const innerLift=1+.12*maturation*(1-p.edge);
  const alpha=extraLife*seed*p.strength*(.45+.48*gold+.28*silver)*(.16*(1-q)+.86*birth)*lerp(1,aperture,birth)*innerLift*(p.newCore?maturation:1)*coreBreathing(t,p.x,p.y);
  if(alpha<.004)continue;
  const sz=ink*p.size*(1+.36*opening*p.reach)*96/42;
  ctx.globalAlpha=Math.min(.95,alpha);ctx.drawImage(cosmicAtlases[p.kind][mix],x-sz/2,y-sz/2,sz,sz);
  if(birth>.3&&(gold>.46||silver>.70)){
   const g=sz*2.9;ctx.globalAlpha=alpha*(.13+.22*Math.max(gold,silver));ctx.drawImage(cosmicGlows[p.kind][mix],x-g/2,y-g/2,g,g);
  }
 }
 drawSeekingBranches(coreAge,t,unit,ink*(1+.18*opening));
 const a=seed*(1-expansion);
 for(let i=0;i<7;i++){
  const k=1480000+i,sz=2*96/42*SHARD_SCALE,dx=(hash(k,1)-.5)*4*SHARD_SCALE,dy=(hash(k,2)-.5)*4*SHARD_SCALE;
  ctx.globalAlpha=a*.44;ctx.drawImage(cosmicAtlases[i%cosmicAtlases.length][2],cx+dx-sz/2,cy+dy-sz/2,sz,sz);
 }
 ctx.globalAlpha=1;
}

function drawThreshold(age,t){
 if(age<0)return;
 const small=width<700;
 const bez=(a,b,c,d,u)=>{const v=1-u;return v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;};
 for(let j=0;j<4;j++){
  const d=thresholdDefs[j],a=age-d.delay;if(a<0)continue;
  const open=ease(a/3.2),sx=d.side,sy=d.vert;
  const highlight=highlightLevels[j];
  for(const p of thresholdMarks[j]){
   const u=(p.u+d.speed*a*p.rate)%1;
   const appear=ease((open*1.10-u)/.15);if(appear<.005)continue;
   const rootFade=ease((u-.025)/.19),endFade=1-ease((u-.92)/.08);
   // Curves begin with matched tangent and spread gradually; their cross sections are
   // perpendicular to the actual curve in screen coordinates, not fixed diagonals.
   const bend=d.bend;
   const cx=u=>bez(0,bend[0],bend[2],1.30,u);
   const cy=u=>bez(0,bend[1],bend[3],1.30,u);
   const tangentX=sx*width*.5*(cx(Math.min(1,u+.002))-cx(Math.max(0,u-.002)));
   const tangentY=sy*height*.5*(cy(Math.min(1,u+.002))-cy(Math.max(0,u-.002)));
   const length=Math.hypot(tangentX,tangentY)||1,nx=-tangentY/length,ny=tangentX/length;
   const bendWave=(.025*Math.sin(u*7.1-t*.37+d.phase)+.012*Math.sin(u*10.3+t*.23+d.phase))*ease(u/.28);
   const broad=Math.min(width,height)*(.008+.54*Math.pow(u,1.32))*(.84+.16*Math.cos(u*6.4-t*.21+d.phase));
   const cross=(p.lane*broad)+bendWave*Math.min(width,height);
   const x=coreX+sx*width*.5*cx(u)+nx*cross;
   const y=coreY+sy*height*.5*cy(u)+ny*cross;
   if(x<-10||x>width+10||y<-10||y>height+10)continue;
   const ridge=Math.max(Math.pow(Math.abs(p.lane),8),.28*Math.pow(.5+.5*Math.cos(p.lane*19+u*5-t*.35+d.phase),8));
   const gold=(.5+.5*Math.sin(u*10.2+p.lane*2.7-t*.85+d.phase))**4;
   const silver=(.5+.5*Math.sin(-u*7.7+p.lane*3.1+t*.52+d.phase))**3;
   const crest=(.5+.5*Math.cos(u*5.2+p.lane*2.1+t*.18+d.phase));
   const mix=Math.round(23*Math.min(1,.22+.38*gold+.50*silver));
   // Leave the inner threads of the prologue visible through the cloth.
   const radial=Math.hypot(x-coreX,y-coreY)/Math.min(width,height);
   const junction=.015+.985*ease((radial-.024)/.113);
   const alpha=junction*highlight*appear*(.04+.96*rootFade)*endFade*p.strength*(.30+.66*ridge+.49*gold+.32*silver)*(.66+.34*crest);
   if(alpha<.006)continue;
   const sz=(small?2.45:3.85)*p.size*96/42;
   const warm=gold*.30;
   ctx.globalAlpha=Math.min(.99,alpha)*(1-warm);ctx.drawImage(thresholdAtlases[j][p.kind][mix],x-sz/2,y-sz/2,sz,sz);
   if(warm>.035){ctx.globalAlpha=Math.min(.99,alpha)*warm;ctx.drawImage(cosmicAtlases[p.kind][Math.round(23*silver)],x-sz/2,y-sz/2,sz,sz);}
   if(ridge>.56&&(gold>.40||silver>.60)){const g=sz*2.9;ctx.globalAlpha=Math.min(.65,alpha*(.22+.35*Math.max(gold,silver)));ctx.drawImage(thresholdGlows[j][p.kind][mix],x-g/2,y-g/2,g,g);}
  }
 }
 ctx.globalAlpha=1;
}

 let ctx,width,height,coreX,coreY,highlightLevels;
 function renderPaths(surface,t,isCore,selection){
  const scale=Math.min(2,Math.max(1.25,devicePixelRatio),Math.sqrt(2350000/(surface.clientWidth*surface.clientHeight)));
  width=surface.clientWidth;height=surface.clientHeight;
  const w=Math.round(width*scale),h=Math.round(height*scale);
  if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h;}
  ctx=surface.getContext('2d');ctx.setTransform(scale,0,0,scale,0,0);
  ctx.clearRect(0,0,width,height);coreX=width*.5;coreY=height*.5;
  highlightLevels=thresholdDefs.map((_,j)=>selection<0?1.12:selection===j?1.75:.24);
  drawThresholdStars(22,t);
  ctx.globalCompositeOperation='lighter';
  if(isCore)firstMovement(t);
  else{
   drawThreshold(t+18,t);
   const elapsed=362+t;
   ctx.save();
   const magnification=width<700?1.38:1.21;
   ctx.translate(coreX,coreY);ctx.scale(magnification,magnification);ctx.translate(-coreX,-coreY);
   drawShard(elapsed-281.5,elapsed,elapsed-292.6666667);
   ctx.restore();
  }
 }
 return renderPaths;
}

const paths=makePaths(),wide=document.querySelector('#core'),stream=document.querySelector('#stream');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let frozen=reduced.matches,frame=0,lastPaint=-1,clock=17;
const toggle=document.querySelector('#motion');
function showMotion(){
 toggle.dataset.paused=frozen;
 toggle.setAttribute('aria-label',document.documentElement.lang==='ru'?(frozen?'Включить движение':'Остановить движение'):(frozen?'Play motion':'Pause motion'));
}
function queue(){if(!frame&&!document.hidden)frame=requestAnimationFrame(paint)}
function refresh(){lastPaint=-1;queue()}
function visible(c){const b=c.getBoundingClientRect();return b.bottom>=0&&b.top<innerHeight}
function paint(now){
 frame=0;
 const cover=visible(wide),choice=visible(stream);
 if(!cover&&!choice)return;
 if(lastPaint<0||now-lastPaint>54){
  if(!frozen&&lastPaint>=0)clock+=Math.min(.2,(now-lastPaint)/1000);
  lastPaint=now;
  if(cover){
   paths(wide,clock,true,-1);
  }
  if(choice)paths(stream,clock*.65,false,Number(stream.dataset.active));
 }
 if(!frozen)queue();
}
toggle.onclick=()=>{frozen=!frozen;showMotion();refresh()};
reduced.addEventListener('change',()=>{frozen=reduced.matches;showMotion();refresh()});
addEventListener('resize',refresh);

new IntersectionObserver(refresh).observe(wide);
new IntersectionObserver(refresh).observe(stream);
document.addEventListener('visibilitychange',refresh);
addEventListener('pageshow',refresh);
document.addEventListener('pathchange',refresh);
document.addEventListener('language',showMotion);
await fontsReady;
showMotion();refresh();
})();
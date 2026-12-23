// Adapted from YOGAPATH /novella (6641937b). The landing has no game state or microphone access.
(async()=>{
const wordmark=document.querySelector('#wordmark'),motto=document.querySelector('.motto'),glyphs=["अ","अ","अ","अ","अ","न","म","य","उ","ॐ","क","ह","त","प","स","श"];
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const hash=(n,k=1)=>{const x=Math.sin(n*127.1+k*313.7)*43758.5453;return x-Math.floor(x)};
const lerp=(a,b,t)=>a+(b-a)*t;
const tau=Math.PI*2;

const logoHash=i=>{const v=Math.sin(i*127.13+65)*43758.545;return v-Math.floor(v)};
const sheet=(w,h)=>{const a=document.createElement('canvas');a.width=w;a.height=h;return a};
const microPath=new Path2D("M251 83Q195 83 149.5 115.0Q104 147 70.0 199.5Q36 252 13 313L54 331Q86 252 130.0 205.0Q174 158 235 158Q273 158 297.0 181.5Q321 205 321 238Q321 267 309.5 295.0Q298 323 276 343Q248 332 210 321L174 393Q250 413 289.0 436.5Q328 460 328 497Q328 525 309.5 540.0Q291 555 263 555Q235 555 202.5 545.5Q170 536 138 521L100 596Q133 612 165.5 619.5Q198 627 226 627Q258 627 286.5 614.5Q315 602 343 571Q363 549 374.0 520.5Q385 492 385 467Q385 400 316 362Q340 352 366.5 345.5Q393 339 420 339Q449 339 476.5 347.0Q504 355 526 373V555H444L405 612V623H686L726 564V555H601V-6H591L526 42V285Q500 274 467 274Q438 274 410.0 283.5Q382 293 356 310Q374 286 381.5 260.5Q389 235 389 207Q389 148 350.0 115.5Q311 83 251 83Z");
const microBounds=[13,-6,726,627];
const uMicroPath=new Path2D("M285 13Q240 13 193.5 38.5Q147 64 102.5 121.5Q58 179 19 275L60 292Q75 259 95.5 224.0Q116 189 141.5 159.5Q167 130 198.0 112.0Q229 94 266 94Q316 94 341.0 121.0Q366 148 366 185Q366 219 351.5 251.0Q337 283 312 307Q274 289 221 277L183 353Q260 370 305.0 400.0Q350 430 350 474Q350 520 316 555H0L-40 612V623H489L529 564V555H370Q389 534 400.5 504.5Q412 475 412 441Q412 373 349 329Q391 292 415.0 247.0Q439 202 439 159Q439 86 394.0 49.5Q349 13 285 13Z");
const uMicroBounds=[-40, 13, 529, 623];
const mMicroPath=new Path2D("M153 162Q128 162 103.5 179.5Q79 197 63.0 223.5Q47 250 47 277Q47 308 68.5 317.5Q90 327 119 328V555H0L-40 612V623H556L596 564V555H471V-6H461L396 42V248Q374 249 323.0 250.5Q272 252 212 252Q208 252 203.5 252.0Q199 252 194 252V208Q194 184 183.0 173.0Q172 162 153 162ZM194 327Q264 324 320.5 316.5Q377 309 396 306V555H194Z");
const mMicroBounds=[-40, -6, 596, 623];
const cosmicShapes=[["M231 126Q185 126 154.5 142.0Q124 158 98 183Q71 209 55.0 240.0Q39 271 39 308Q39 352 61.5 384.0Q84 416 119.0 433.5Q154 451 193 451Q245 451 281.5 434.0Q318 417 343 398V555H0L-40 612V623H711L751 564V555H418V363Q441 382 466.0 394.0Q491 406 520 406Q552 406 578.0 393.0Q604 380 626 360Q649 338 661.5 308.0Q674 278 674 236Q674 194 653.5 150.5Q633 107 605 76L537 125Q552 145 569.5 170.0Q587 195 599.5 223.5Q612 252 612 282Q612 309 597.0 326.0Q582 343 557 343Q520 343 483.5 314.5Q447 286 418 254V-6H409L343 42V174Q323 154 294.5 140.0Q266 126 231 126ZM106 271Q106 240 128.0 216.5Q150 193 194 193Q236 193 274.5 217.0Q313 241 343 281V350Q293 383 235 383Q194 383 165.0 366.0Q136 349 121.0 323.5Q106 298 106 271Z",[-40,-6,751,623]],["M232 -13Q204 9 172.5 39.0Q141 69 113.5 104.5Q86 140 68.5 181.0Q51 222 51 267Q51 320 77.0 356.5Q103 393 146.5 412.0Q190 431 241 431Q278 431 314.0 427.0Q350 423 377 418V555H0L-40 613V623H538L578 564V555H453V-6H443L377 42V354Q355 356 323.5 358.0Q292 360 261 360Q194 360 161.5 325.0Q129 290 129 237Q129 197 148.0 158.0Q167 119 197.5 84.5Q228 50 263 21Z",[-40,-13,578,623]],["M142 187Q113 187 86.0 205.5Q59 224 42.5 251.5Q26 279 26 305Q26 333 45.5 352.0Q65 371 111 371Q161 371 211.0 367.0Q261 363 299.5 358.0Q338 353 353 350V555H0L-40 612V623H513L553 564V555H428V-6H418L353 42V290Q334 292 295.5 293.5Q257 295 214 295Q205 295 198.0 295.0Q191 295 182 294Q184 285 185.5 269.5Q187 254 187 237Q187 218 177.0 202.5Q167 187 142 187Z",[-40,-6,553,623]],["M298 -10Q251 29 208.5 73.5Q166 118 133.5 162.5Q101 207 82.0 247.5Q63 288 63 318Q63 372 120 372Q155 372 198 351Q210 370 214.0 393.5Q218 417 218 443Q218 472 213.5 501.0Q209 530 202 555H0L-40 612V623H374L414 564V555H268Q278 520 284.5 484.0Q291 448 291 413Q291 343 259.0 301.0Q227 259 163 251Q157 251 151.5 250.0Q146 249 141 249Q167 208 203.5 171.5Q240 135 279.5 104.0Q319 73 355 49Z",[-40,-10,414,623]],["M298 -10Q251 29 208.5 73.5Q166 118 133.5 162.5Q101 207 82.0 247.5Q63 288 63 318Q63 372 120 372Q154 372 198 351Q210 370 214.0 393.5Q218 417 218 443Q218 472 213.5 501.0Q209 530 202 555H0L-40 612V623H648L688 564V555H563V-6H553L488 42V260Q453 249 412 249Q365 249 323.5 262.0Q282 275 252 293Q220 256 163 251Q153 250 141 249Q167 208 203.5 171.5Q240 135 279.5 104.0Q319 73 355 49ZM291 413Q291 368 277 333Q298 324 322.0 318.5Q346 313 371 313Q405 313 434.5 321.0Q464 329 488 344V555H268Q278 520 284.5 484.0Q291 448 291 413Z",[-40,-10,688,623]],["M296 -109Q191 -72 130.0 -7.0Q69 58 69 143Q69 176 82.0 205.0Q95 234 118 256Q92 277 76.5 303.0Q61 329 61 358Q61 417 105.5 443.0Q150 469 214 469Q242 469 266.0 467.5Q290 466 314 463V555H0L-40 612V623H471L511 564V555H390V406Q371 408 338.0 409.5Q305 411 277 411Q193 411 161.5 387.5Q130 364 130 332Q130 304 154 283Q199 309 253 309Q303 309 335.0 293.5Q367 278 387 258Q409 236 425.0 207.5Q441 179 441 147Q441 113 427.0 87.0Q413 61 385 33L316 82Q337 99 355.5 124.0Q374 149 374 177Q374 213 348.5 229.0Q323 245 291 245Q230 245 187.0 209.0Q144 173 144 111Q144 80 160.0 46.5Q176 13 214.5 -17.5Q253 -48 321 -71Z",[-40,-109,511,623]]];
const fontsReady=document.fonts.load('26px Devanagari').catch(()=>[]);
const logoCtx=wordmark.getContext('2d');
function buildTitle(){
 const mask=sheet(1620,220),m=mask.getContext('2d',{willReadFrequently:true});
 const face=getComputedStyle(motto).fontFamily;
 m.font='400 260px '+face;m.fillStyle='#fff';m.strokeStyle='#fff';m.lineWidth=8;
 m.textBaseline='alphabetic';m.textAlign='center';
 const word='YOGAPATH';
 const metrics=m.measureText('H'),ascent=metrics.actualBoundingBoxAscent||170;
 const baseline=110+ascent/2;
 for(let j=0;j<word.length;j++){
  const x=110+200*j;
  m.strokeText(word[j],x,baseline,176);m.fillText(word[j],x,baseline,176);
 }
 const a=m.getImageData(0,0,mask.width,mask.height).data;
 const signs=[],pitch=13;
 for(let y=0;y<220;y+=pitch)for(let x=0;x<1620;x+=pitch){
  let sum=0,sx=0,sy=0;
  for(let yy=y;yy<Math.min(y+pitch,220);yy++)for(let xx=x;xx<Math.min(x+pitch,1620);xx++){
   const k=a[(yy*1620+xx)*4+3]/255;sum+=k;sx+=xx*k;sy+=yy*k;
  }
  if(sum<pitch*pitch*.23)continue;
  const seed=x+101*y;
  signs.push([sx/sum,sy/sum,Math.min(1,1.88*sum/(pitch*pitch)),glyphs[Math.floor(logoHash(seed+1)*glyphs.length)],logoHash(seed+2)]);
 }
 return signs;
}
let letters=[],lastLogo=-1;
function drawTitle(t){
 if(t-lastLogo<.09)return;
 lastLogo=t;logoCtx.clearRect(0,0,1620,220);
 logoCtx.textAlign='center';logoCtx.textBaseline='middle';logoCtx.font='21px Devanagari';
 logoCtx.lineWidth=.65;logoCtx.lineJoin='round';
 for(const [x,y,a,s,k] of letters){
  const light=.5+.5*Math.cos(x*.0054+y*.012-t*.45);
  logoCtx.globalAlpha=a*(.82+.17*light);
  logoCtx.strokeStyle=logoCtx.fillStyle=k<.38?'#f0c784':k<.73?'#ffe3b3':'#e7dfd0';
  logoCtx.strokeText(s,x,y);
  logoCtx.fillText(s,x,y);
 }
 logoCtx.globalAlpha=1;
}
function makePaths(){
 const ease=smooth, narrativeSpeed=1.5;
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
  return {x:r*Math.cos(a),y:r*Math.sin(a),ink:nucleusInk[kind][tone],
   size:(.86+.32*hash(k,7))*(1-.45*ease((r-.4)/.6)),
   light:weight*(.68+.32*hash(k,6)),phase:a-tau*1.52*r,contrast:.58*ease((r-.055)/.23)};
 });
}
const nucleusPhone=nucleusField(310),nucleusWide=nucleusField(620);
function drawThresholdStars(age,t){
 const fade=ease(age/9);ctx.globalCompositeOperation='lighter';
 for(const p of thresholdStars){if(width<700&&p.depth<.36)continue;const tw=.35+.65*ease(.5+.5*Math.sin(t*.42+p.phase));const x=p.x*width,y=p.y*height;ctx.globalAlpha=fade*(.17+.64*p.depth)*tw;ctx.fillStyle=p.warm?'#ecd0a0':'#b8cce8';ctx.beginPath();ctx.arc(x,y,p.size*.5,0,tau);ctx.fill();if(p.size>1.45){ctx.globalAlpha*=.25;ctx.beginPath();ctx.arc(x,y,p.size*1.35,0,tau);ctx.fill();}}
 ctx.globalAlpha=1;
}
function drawThresholdNucleus(age){
 const reveal=ease(age/7);
 if(reveal<=0)return;
 const unit=Math.min(width,height),small=unit<700,extent=unit*(standalone?.5:.222);
 // A steady warm focus softens the moving ribbon roots only at their junction.
 const glow=ctx.createRadialGradient(coreX,coreY,0,coreX,coreY,extent);
 glow.addColorStop(0,'rgba(255,245,219,.98)');
 glow.addColorStop(.023,'rgba(225,185,123,.94)');
 glow.addColorStop(.055,'rgba(134,102,62,.88)');
 glow.addColorStop(.11,'rgba(70,50,26,.74)');
 glow.addColorStop(.18,'rgba(38,26,14,.54)');
 glow.addColorStop(.31,'rgba(20,14,9,.29)');
 glow.addColorStop(.56,'rgba(6,5,4,0)');
 ctx.globalCompositeOperation='source-over';
 ctx.globalAlpha=reveal;ctx.fillStyle=glow;
 ctx.fillRect(coreX-extent,coreY-extent,2*extent,2*extent);
 ctx.globalCompositeOperation='lighter';
 // Half the original pulse and drift. Only positions turn, so the glyphs stay upright.
 const seconds=age/narrativeSpeed,breath=Math.cos(seconds*tau/6.6);
 const radius=extent*(1+.025*breath),angle=.0125*age;
 const dx=radius*Math.cos(angle),dy=radius*Math.sin(angle);
 const phase=seconds*tau/12,size=standalone?unit*.035:(small?4.6:5.7)*64/48;
 for(const p of (small?nucleusPhone:nucleusWide)){
  const wave=.5+.5*Math.cos(p.phase-phase);
  const alpha=reveal*p.light*(1+.024*breath+p.contrast*(wave*wave-.375));
  const x=coreX+dx*p.x-dy*p.y,y=coreY+.96*(dy*p.x+dx*p.y);
  const sz=size*p.size;
  ctx.globalAlpha=Math.min(1,alpha);
  ctx.drawImage(p.ink,x-sz/2,y-sz/2,sz,sz);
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
   const alpha=highlight*appear*(.04+.96*rootFade)*endFade*p.strength*(.30+.66*ridge+.49*gold+.32*silver)*(.66+.34*crest);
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

 let standalone,ctx,width,height,coreX,coreY,highlightLevels;
 function renderPaths(surface,t,isCore,selection){
  const scale=Math.min(2,Math.max(1.25,devicePixelRatio),Math.sqrt(2350000/(surface.clientWidth*surface.clientHeight)));
  width=surface.clientWidth;height=surface.clientHeight;
  const w=Math.round(width*scale),h=Math.round(height*scale);
  if(surface.width!==w||surface.height!==h){surface.width=w;surface.height=h;}
  ctx=surface.getContext('2d');ctx.setTransform(scale,0,0,scale,0,0);
  ctx.clearRect(0,0,width,height);coreX=width*.5;coreY=height*.5;
  standalone=isCore;highlightLevels=thresholdDefs.map((_,j)=>selection<0?1.12:selection===j?1.75:.24);
  drawThresholdStars(22,t);
  ctx.globalCompositeOperation='lighter';
  if(!isCore)drawThreshold(t+18,t);
  drawThresholdNucleus(t+18);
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
   
   
   
   paths(wide,clock*.48,true,-1);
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
letters=buildTitle();drawTitle(17);motto.classList.add("ready");showMotion();refresh();
})();
// YOGAPATH • The cover. The silhouette is a clipping guide only.
// Every visible mark comes from ध्यान, धारणा or दृष्टि in scripture.js.
(()=>{
'use strict';
const {canvas,rng,typeset,set}=YPInk;
const {sin,cos,min,max,round}=Math;
const W=690,H=590;
const clamp=t=>max(0,min(t,1));
const ease=t=>(t=clamp(t),t*t*(3-2*t));
const outline=`
 M345 54
 C313 54 294 76 296 108 L297 119
 C289 112 291 127 294 136 Q296 144 301 143
 Q306 158 318 168 C320 184 315 189 301 194
 L272 205 Q246 214 242 237
 C236 261 242 295 235 326
 Q235 341 222 355 C209 368 201 391 184 402
 Q177 407 169 400 C163 395 155 389 148 394
 Q141 398 140 411 C136 413 129 406 126 409
 Q121 413 129 420 Q136 428 153 432
 Q161 434 168 434
 C148 442 140 462 148 481 C160 511 217 517 253 523
 C275 528 304 531 326 518 Q336 514 345 514 Z
 M276 291
 C273 316 271 347 257 367
 C247 384 217 395 199 420
 C227 426 253 423 271 416
 C294 396 289 369 284 338 Z
 M149 411 Q150 394 159 403 L166 411 Q158 416 149 411 Z`;
const half=new Path2D(outline);
function both(g,fn){
 g.save();fn();g.translate(W,0);g.scale(-1,1);fn();g.restore();
}
function silhouette(){
 const c=canvas(W*3,H*3),g=c.getContext('2d');g.scale(3,3);
 both(g,()=>g.fill(half,'evenodd'));
 return c;
}
// Continuous light on the head, collarbones, forearms, drape and crossed shins.
// One channel supplies the light level, the other the distance to the perimeter.
function guide(){
 const sheet=canvas(W*2,H*2),m=sheet.getContext('2d',{willReadFrequently:true});
 m.scale(2,2);
 const grey=n=>'rgb('+n+',0,0)';
 const line=(d,v,w)=>{m.strokeStyle=typeof v==='number'?grey(v):v;m.lineWidth=w;m.stroke(new Path2D(d))};
 const wash=(x,y,u,v,tones)=>{
  const grad=m.createLinearGradient(x,y,u,v);
  tones.forEach((v,i)=>grad.addColorStop(i/(tones.length-1),grey(v)));
  return grad;
 };
 const shape=(d,paint)=>{m.fillStyle=paint;m.fill(new Path2D(d))};
 const light=(x,y,w,h,tone,a=1)=>{
  m.save();m.translate(x,y);m.scale(w,h);
  const color=m.createRadialGradient(0,0,0,0,0,1);
  color.addColorStop(0,grey(tone));color.addColorStop(1,'rgba('+tone+',0,0,0)');
  m.globalAlpha=a;m.fillStyle=color;m.fillRect(-1,-1,2,2);m.restore();
 };
 m.fillStyle=wash(243,0,447,0,[127,75,92,55,48,69,106,62,132]);m.fillRect(0,0,W,H);
 m.lineCap=m.lineJoin='round';
 light(335,252,95,85,155);
 light(345,188,30,40,22);
 light(345,348,57,105,38);
 both(m,()=>{
  light(262,237,44,55,190);
  light(251,352,28,49,188);
  light(161,415,56,22,203);
  line('M276 288 Q277 265 268 250',48,6);
  line('M273 293 Q276 263 263 244',160,2);
  line('M308 194 Q290 206 272 208 Q245 218 245 244',207,4);
  line('M272 217 Q299 212 330 226',147,3);
  line('M281 221 Q310 218 333 229',66,4);
  line('M245 257 C248 286 244 322 237 344 Q228 362 207 382 L181 407',190,4);
  line('M256 284 C258 330 252 348 241 362 L206 395',130,7);
  line('M278 286 Q283 330 291 363',43,6);
  line('M243 353 Q243 366 226 378 L190 411 Q177 418 168 416',193,3);
  line('M135 419 Q156 427 179 419',103,3);
  line('M151 431 Q170 431 188 421',42,3);
 });
 // Sweeping folds.
 shape('M397 200 Q372 251 280 300 L292 388 L272 421 L411 441 L401 356 Q402 320 417 256Z',wash(311,271,385,407,[127,67,103,53,76,45,87]));
 const folds=[
  ['M395 203 Q367 255 280 300',6],
  ['M401 210 Q367 270 285 316',3.3],
  ['M401 244 Q375 294 291 341',5.5],
  ['M398 289 Q354 348 293 367',3.1],
  ['M399 323 Q355 380 278 411',5.4],
  ['M399 368 Q370 404 309 419',3.5]
 ];
 for(const [d,w] of folds){
  m.save();m.translate(0,5);line(d,36,w+2);m.restore();
  line(d,wash(288,0,405,0,[95,143,194,162,100]),w);
 }
 shape('M305 53L388 52L391 125 Q389 150 369 167 Q345 193 321 167 Q302 151 299 125Z',wash(0,60,0,182,[194,153,95,56,76,131]));
 light(345,121,42,55,27);
 light(337,79,51,25,206,.79);
 both(m,()=>{
  line('M300 107 Q303 147 318 161 Q335 178 345 176',154,3.8);
  line('M319 176 Q336 189 345 187',29,6);
  line('M321 186 Q324 204 337 212',126,3);
  light(305,131,12,22,154);
 });
 // The upper knee and the opposing ankle cross slightly off axis.
 shape('M137 434 Q227 433 278 409 Q345 438 412 409 Q479 433 553 434 L545 543 H140Z',wash(0,417,0,523,[83,123,61,44,112]));
 both(m,()=>{
  line('M166 435 Q217 431 273 417',181,4);
  line('M186 442 Q262 444 316 462',146,4);
  light(178,458,36,35,183);
  light(261,453,67,20,145);
  line('M162 479 Q185 504 265 511',144,4);
 });
 shape('M175 443 Q222 441 308 467 C360 485 405 484 443 488 L495 501 Q433 523 371 514 C300 505 213 480 175 443Z',wash(0,447,0,517,[114,169,85,50,123]));
 line('M170 441 C213 438 287 465 355 478 Q412 486 444 486',182,4);
 line('M194 466 Q255 491 337 506',33,4);
 shape('M518 442 Q477 445 402 467 Q330 488 265 492 C236 493 216 490 207 499 Q272 554 353 509 C425 497 477 474 518 442Z',wash(0,443,0,527,[126,164,103,72,160]));
 line('M521 441 Q475 440 395 465 Q307 488 244 487',26,5);
 line('M519 444 Q477 444 396 470 Q308 494 238 494',205,3.8);
 line('M502 459 Q455 481 399 492 Q322 510 289 508',133,3);
 line('M375 506 Q468 485 500 462',38,3);
 line('M220 436 Q259 430 271 428 Q293 432 322 441 Q368 451 422 430',30,6);
 line('M242 430 Q300 459 346 461 Q379 463 424 438',65,6);
 line('M205 443 Q285 465 329 484',190,5);
 line('M207 450 Q278 484 316 486',45,6);
 line('M232 489 Q284 493 345 478 Q469 445 508 441',24,6);
 line('M238 495 Q286 500 353 482 Q467 451 504 446',213,5);
 line('M289 524 Q373 501 406 499 Q479 482 510 454',22,6);
 line('M319 170 Q345 193 371 170',24,8);
 line('M314 162 Q345 192 376 162',203,4);
 // Independent edge light. Omit the centre seam on the mirror axis.
 const outer=new Path2D(outline.replace('514 Z','514'));
 both(m,()=>{
  m.lineJoin='round';
  for(const [width,intensity] of [[20,29],[10,56],[5,98],[2.8,154],[1.2,204]]){
   m.strokeStyle='rgb('+Math.round(65+intensity*.65)+','+intensity+',0)';m.lineWidth=width;m.stroke(outer);
  }
 });
 const pixels=m.getImageData(0,0,sheet.width,sheet.height).data;sheet.width=1;
 return pixels;
}
function meditate(){
 const rand=rng(48410),mask=silhouette(),map=guide();
 const signs=set.pose;
 const plate=canvas(W*3,H*3),g=plate.getContext('2d');
 // Fired clay in shadow, rose copper in the brightest strokes and falling glints.
 function ink(t){
  t=clamp(t);
  return 'rgb('+[round(27+312*t-86*t*t),round(10+132*t+44*t**3),round(8+75*t+65*t**3)].join(',')+')';
 }
 // A fine lining of tiny type carries the edge through spaces between large letters.
 // Use physical pixel coordinates for every stamp, including when a browser flushes its text buffer.
 const inside=mask.getContext('2d').getImageData(0,0,W*3,H*3).data;
 for(const fine of [true,false]){
  const pitch=fine?2.02:6.14;
  typeset(g,3*pitch*(fine?1.64:1.28));

  for(let row=0;row*pitch<490;row++){
   const shift=rand()*pitch;
   for(let x=118+shift;x<576;x+=pitch){
    const y=47+row*pitch+.65*sin(x*.034+row*.06);
    const i=4*(round(y*2)*W*2+round(x*2));
    const rim=map[i+1]/255;
    const value=(map[i]*4+map[i-16]+map[i+16]+map[i-24*W]+map[i+24*W]+map[i-12*W]+map[i+12*W]+map[i+8]+map[i-8])/3060;
    const inBody=inside[4*(round(y*3)*W*3+round(x*3))+3];
    if(!inBody&&rim<.13)continue;
    const k=Math.floor(rand()*signs.length);
    const q=(.042+1.22*value**1.18+.28*rim)*(.945+.107*rand());
    g.fillStyle=ink(fine?(.46*q+.49*rim):q);
    g.fillText(signs[k],3*x,3*y,3*pitch*(fine?1.31:1.07));
   }
  }
 }
 g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);mask.width=1;
 const final=canvas(W*2,H*2),c=final.getContext('2d');c.imageSmoothingQuality='high';
 c.drawImage(plate,0,0,W*2,H*2);plate.width=1;
 const atlas=canvas(72*signs.length,72*5),a=atlas.getContext('2d');
 typeset(a,39);
 for(let row=0;row<5;row++){
  a.fillStyle=ink(.39+row*.152);
  signs.forEach((s,i)=>a.fillText(s,72*i+36,72*row+36,33));
 }
 // A column of rising aksharas leaves the fine lettering lit in its wake.
 // The same current runs under the reveal and through the completed figure.
 const curtain=canvas(1,1),v=curtain.getContext('2d');
 const drops=rng(79513),lanes=[];
 const veil=canvas(69,118),shade=veil.getContext('2d');
 const pixels=shade.createImageData(69,118);
 for(let i=0;i<69;i++){
  const x=i*10+5;
  const start=.51+.71*drops()+.12*Math.abs(sin(x*.041));
  const finish=2.74+1.49*drops()+.11*cos(x*.062);
  const trail=Array.from({length:18},()=>({
   sx:72*Math.floor(drops()*signs.length),power:.5+.5*drops()
  }));
  lanes.push({x,start,speed:540/(finish-start),trail,
   span:10+Math.floor(9*drops()),pitch:10+2*drops(),
   power:.45+.55*drops(),phase:drops()*6.283});
 }
 function emerge(ctx,t){
  ctx.save();
  const exit=ease((4.55-t)/.52);
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=exit;
  for(let i=0;i<lanes.length;i++){
   const lane=lanes[i],tip=563-(t-lane.start)*lane.speed;
   for(let j=0;j<118;j++){
    const lead=(j*5+2.5-tip)/lane.speed;
    pixels.data[(j*69+i)*4+3]=255*(1-ease((lead-.06)/.70));
   }
  }
  shade.putImageData(pixels,0,0);
  ctx.drawImage(veil,0,0,W,H);
  ctx.globalCompositeOperation='lighter';
  for(let i=12;i<57;i++){
   const lane=lanes[i],age=t-lane.start;
   if(age<=0)continue;
   const tip=563-age*lane.speed;
   const x=lane.x+.65*sin(age*1.6+lane.phase);
   for(let j=0;j<lane.span;j++){
    const y=tip+j*lane.pitch;
    if(y>581||y<30)continue;
    const mark=lane.trail[j],k=(y|0)*W+(x|0);
    const density=clamp((field[k]+field[k+5*W]+field[k-5*W]+field[k-4]+field[k+4])/245);
    // Outside the pose only a trace of a column remains, fading quickly
    // above the hands. No border, glow texture or independent light source.
    const haze=(.20+.29*ease((y-145)/325))*ease((y-34)/80);
    const presence=haze+(1-haze)*density;
    const fade=exit*ease(age/.25)*ease((581-y)/47)*ease((y-30)/50);
    const intensity=(1-j/lane.span)**1.25;
    const alpha=fade*presence*intensity*lane.power*(j?mark.power*1.14:1.16);
    if(alpha<.012)continue;
    ctx.globalAlpha=min(1,alpha);
    const size=j===0?26:23;
    ctx.drawImage(atlas,mark.sx,j===0?288:j<4?216:144,72,72,
       x-size/2,y-size/2,size,size);
   }
  }
  ctx.restore();
 }
 // Keep a low-resolution palette and clearance map for the rising letters.
 // Only sample far enough inside the silhouette to keep every mark inside it.
 const field=new Uint8Array(W*H);
 for(let y=52;y<531;y++)for(let x=118;x<570;x++){
  const i=4*(y*2*W*2+x*2);
  if(map[i+1]||!inside[4*(y*3*W*3+x*3)+3])continue;
  field[y*W+x]=map[i];
 }
 // Independent seed keeps the approved current stable across intro edits.
 const flow=rng(1340613313);
 const current=[];
 for(let col=0;col<58;col++){
  const speed=18+7*flow(),x=120+col*8;
  for(let row=0;row<67;row++)current.push({
   x:x+flow()*2,y:(row+flow()*.65)*7.6,rate:speed,
   phase:flow()*6.283,sx:72*Math.floor(signs.length*flow()),power:.56+flow()*.44
  });
 }
 // Resample the fine type once per size, then only move it with the breath.
 let cached=false;
 const stream=canvas(1,1);
 function weave(ctx,t){
  const w=ctx.canvas.width,h=ctx.canvas.height;
  if(!cached||curtain.width!==w||curtain.height!==h){
   curtain.width=w;curtain.height=h;
   v.imageSmoothingQuality='high';v.drawImage(final,0,0,w,h);
   const cell=max(1,round(15.3*w/W));
   stream.width=cell*signs.length;stream.height=cell;
   const glyphs=stream.getContext('2d');glyphs.imageSmoothingQuality='high';
   glyphs.drawImage(atlas,0,216,atlas.width,72,0,0,stream.width,cell);
   cached=true;
  }
  const split=round(422*h/H),cell=stream.height;
  ctx.imageSmoothingQuality='low';
  const settle=ease(t/1.1),cycle=t*.838;
  const breath=(.5-.5*cos(cycle))*settle;
  // The head and shoulders rise with the ribcage. Knees and mudra stay grounded.
  const lift=5.8*breath,base=split*H/h;
  ctx.globalAlpha=.89+settle*(-.137+.103*breath);
  ctx.drawImage(curtain,0,0,w,split,0,-lift,W,base+lift);
  ctx.drawImage(curtain,0,split,w,h-split,0,base,W,H-base);

  ctx.globalCompositeOperation='lighter';
  // The flowing layer moves through the form, without moving the contour.
  const rows=new Float32Array(H),drift=new Float32Array(H);
  for(let i=49;i<534;i++){
   const k=i*.026+cycle;
   rows[i]=(.14+.13*breath+.56*(.5+.5*cos(k))**4);
   drift[i]=4*sin(i*.025+t*.72)+2.4*sin(i*.039-t*.48);
  }
  for(const p of current){
   const offset=(p.y+t*p.rate)%509.2;
   const y=540-(offset<0?offset+509.2:offset),iy=y|0;
   const x=p.x+drift[iy]+1.8*sin(t*.71+p.phase);
   const v=field[iy*W+(x|0)];
   if(!v)continue;
   const Y=y-lift*max(0,1-y/base);
   const glow=rows[iy]*(.4+.68*clamp(v/148))*p.power;
   ctx.globalAlpha=glow;
   ctx.drawImage(stream,p.sx/72*cell,0,cell,cell,x-7.65,Y-7.65,15.3,15.3);
  }
 }
 return function render(target,t){

  const ctx=target.getContext('2d',{alpha:false});
  ctx.save();ctx.setTransform(target.width/W,0,0,target.height/H,0,0);
  ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.imageSmoothingQuality='high';
  if(t>.51){
   weave(ctx,t-4.55);
   if(t<4.55)emerge(ctx,t);
  }
  ctx.restore();
 };
}
// Cover mount
window.YPMeditator=meditate;
if(!document.getElementById("pose"))return;
const figure=document.getElementById('figure'),pose=document.getElementById('pose');
const motion=document.querySelector('#motion'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const topEntry=!location.hash||location.hash==='#top'||location.hash==='#manifest';
let ready=false;
const fallback=()=>{if(!ready)pose.classList.add('still')};
const guard=setTimeout(fallback,5500);
YPInk.fonts.then(fonts=>{
 if(!fonts.length||pose.classList.contains('still')){fallback();return}
 const render=meditate();
 let elapsed=0,previous=0,frame=0,active=false;
 const stopped=()=>reduced.matches||motion.dataset.paused==='true';
 if(stopped()||!topEntry)elapsed=4.55;
 function fit(){
  const width=max(1,min(1750,round(pose.clientWidth*max(2,devicePixelRatio))));
  if(figure.width!==width||!ready){
   figure.width=width;figure.height=round(width*H/W);render(figure,elapsed);
  }
 }
 function paint(now){
  frame=0;if(!active||document.hidden)return;
  if(stopped()){
   elapsed=max(4.55,elapsed);render(figure,elapsed);return;
  }
  if(!previous||now-previous>=(elapsed<4.55?15:31)){
   if(previous)elapsed+=(now-previous)/1000;
   previous=now;render(figure,elapsed);
  }
  frame=requestAnimationFrame(paint);
 }
 function resume(){
  previous=0;
  if(stopped()){elapsed=max(elapsed,4.55);render(figure,elapsed)}
  else if(active&&!document.hidden&&!frame)frame=requestAnimationFrame(paint);
 }
 fit();
 new ResizeObserver(fit).observe(pose);
 new IntersectionObserver(([entry])=>{
  active=entry.isIntersecting;
  if(!active&&elapsed>0)elapsed=max(4.55,elapsed);
  resume();
 }).observe(figure);
 new MutationObserver(resume).observe(motion,{attributes:true,attributeFilter:['data-paused']});
 reduced.addEventListener('change',resume);
 document.addEventListener('visibilitychange',resume);
 window.addEventListener('pageshow',resume);
 ready=true;clearTimeout(guard);pose.classList.add('drawn');
}).catch(fallback);
})();

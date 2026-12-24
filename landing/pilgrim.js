// A detail of Karuneshvari · Pilgrim 01. Geometry is a colour guide only.
// The teacher, the carved staff and the mala use separate vocabularies.
(()=>{
 const {canvas,rng,pick,typeset}=YPInk;
 function drawGuide(m,tag){
  let zone=1; // background, teacher, mala, staff, hand
  const red='#9b3236',wine='#4a1522',maroon='#33101c',rust='#c75343',gold='#e3a34e',bright='#ffe4a0',dark='#190f0f';
  const fill=(d,c)=>{m.fillStyle=c;const path=new Path2D(d);m.fill(path);tag.fillStyle='rgb('+zone+',0,0)';tag.fill(path)};
  const line=(d,c,w)=>{m.lineJoin=m.lineCap='round';m.strokeStyle=c;m.lineWidth=w;const path=new Path2D(d);m.stroke(path);tag.lineJoin=tag.lineCap='round';tag.lineWidth=w;tag.strokeStyle='rgb('+zone+',0,0)';tag.stroke(path)};
  const oval=(x,y,w,h,c)=>{m.beginPath();m.ellipse(x,y,w,h,0,0,7);m.fillStyle=c;m.fill();tag.beginPath();tag.ellipse(x,y,w,h,0,0,7);tag.fillStyle='rgb('+zone+',0,0)';tag.fill()};
  const grad=(x,y,a,b,colors)=>{const g=m.createLinearGradient(x,y,a,b);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g};
  const silk=(x,y,w)=>grad(x,y,x+w,y-w*.15,[maroon,'#782832','#be5045','#80222a',wine]);
  m.fillStyle='#08090c';m.fillRect(0,0,600,780);
  fill('M0 360L66 290L130 344L228 242L311 335L397 190L455 290L498 229L620 359V600H0Z','#16191b');
  fill('M0 410L121 301L222 407L326 311L388 410L521 274L610 334V600H0Z','#25211a');
  zone=2;
  fill('M243 174Q256 204 221 207Q192 215 174 255L124 323L156 352L144 382L185 413L218 356L214 456L139 524L236 514L290 475L349 520L378 492L345 363L346 301Q344 351 367 357L414 323L407 298Q383 264 365 239Q352 221 319 211L306 188Z',silk(150,320,224));
  fill('M243 190Q219 199 194 228L124 323L155 342Q184 270 214 252L247 244Z',grad(175,213,216,303,[rust,red,wine,maroon]));
  fill('M207 238Q174 288 160 343L145 381Q160 402 193 403L225 272Z',silk(148,334,74));
  line('M151 383Q177 403 201 398M189 241Q202 221 235 207','#d89350',2.2);
  fill('M233 206Q252 241 261 272L237 357L338 359L351 271L317 208Z',grad(247,260,345,279,['#683431','#a76138','#78462b','#341719']));
  fill('M242 191Q220 191 204 227L246 275L213 379L244 366L277 250Z',silk(205,289,68));
  fill('M315 207Q302 285 290 338L300 359Q350 307 360 243Q340 213 315 207Z',silk(293,264,60));
  line('M232 208Q253 236 255 274L233 347M315 217Q310 251 294 318','#de8162',2);
  fill('M328 219Q361 215 392 278L410 298Q390 333 365 356Q352 336 344 298Q361 278 326 258Z',grad(344,223,382,346,[wine,rust,'#ad3d40','#69212c',maroon]));
  line('M347 251Q370 257 386 282M347 272Q367 279 373 302M354 288L365 333','#812832',3);
  line('M364 355Q398 339 411 309',gold,3.8);
  line('M364 350Q385 337 405 309',bright,1);
  fill('M223 355Q280 365 344 352L353 379Q267 388 219 371Z','#332419');
  line('M222 356Q283 371 347 353M224 368Q271 382 346 367',gold,2.4);
  for(let i=0;i<32;i++)oval(224+i*3.86,362+7*Math.sin(i/9),1,1.3,bright);
  fill('M279 378Q258 415 254 461L284 429L291 390L307 430L317 419L295 377Z',wine);
  fill('M247 117L323 112L331 142L342 158L332 165L321 200L294 221L253 199Z',grad(244,161,339,148,['#46281b','#915231','#d2935a']));
  fill('M249 130Q238 111 251 94Q278 61 317 80Q341 93 333 125Q294 111 266 130L261 178L239 200L244 155Z',silk(238,111,98));
  fill('M260 164Q284 182 302 172Q324 173 334 160Q329 195 312 211L291 223L273 216Q257 210 260 164Z',grad(302,165,274,225,['#eddab0','#e8d8ba','#74654d']));
  for(let j=0;j<20;j++)line('M'+(262+j*3.6)+' '+(168+9*Math.sin(j/6))+'q6 16 '+(8-j)+' '+(24+15*Math.sin(j/6)),'#fff0c790',1.25);
  // Three-quarter profile seen past the edge of the turban.
  line('M248 119Q297 110 332 123M252 108Q289 93 328 103','#bb5952',3);
  fill('M291 122Q305 124 317 121L321 142L302 148L280 135Z','#af7345');
  line('M274 138Q296 129 309 140M318 139Q323 135 330 138','#492919',6.5);
  line('M275 136Q291 129 308 137M319 137Q323 133 328 136','#e6c6a0',2.45);
  line('M282 143Q298 149 307 143M322 143L330 142','#24161a',3.3);
  line('M287 149Q296 153 305 148M293 126L314 127','#c98450',1.8);
  line('M319 141L331 158L318 162','#5f2f25',4);
  line('M321 141L332 156L327 158','#f2bb79',2.7);
  oval(313,128,2,4.4,'#962d1c');
  oval(261,149,7,12,'#b67a46');oval(262,149,4,8,'#552921');
  oval(259,162,3.8,4.8,gold);
  line('M304 169Q316 163 329 168','#f1e0bb',6);
  line('M306 173Q318 176 326 171','#704535',2.5);
  for(let i=0;i<5;i++){
   const x=263+i*8;
   line('M'+x+' 170q-2 14 9 28','#84644b77',2.1);
  }
  // A continuous strand of beads ending at the tassel.
  m.save();m.globalCompositeOperation='source-over';
  zone=3;
  const bead=(x,y,s)=>{oval(x,y,s+1.1,s+1.1,'#371d11');oval(x,y,s,s,'#b97536');oval(x-.4,y-.6,s*.74,s*.75,'#df9f43');oval(x-.95,y-1.1,s*.46,s*.38,bright)};
  for(let j=0;j<=46;j++){
   const t=j/46;bead(261+56*t+6*Math.sin(Math.PI*t),210+112*Math.sin(Math.PI*t)**.86,2.65);
  }
  bead(295,326,4);bead(295,332,3.1);
  fill('M293 335L297 334L302 351L289 351Z',gold);line('M295 336L295 351',bright,1.5);
  m.restore();
  // Staff and gripping hand, with four distinct curled fingers.
  zone=4;
  const staff='M410 152Q429 182 417 256Q413 333 402 453L384 703';
  line(staff,'#281a11',10);line(staff,'#b37a3f',7);line(staff,'#704727',4);
  line('M412 152Q427 186 419 242L415 292M414 324L401 457',bright,1.8);
  for(let i=0;i<6;i++)line('M410 '+(274+i*3)+'l8 1','#edd491',1.3);
  zone=5;
  fill('M396 311L400 298Q406 292 415 294L427 298Q435 304 430 316L418 326L407 323Z',grad(401,291,425,323,['#d99955','#d59a61','#6d391e']));
  for(let j=0;j<4;j++){
   const x=417-j*.84,y=299+j*5.7;
   line('M'+x+' '+y+'q17 -2 12 4l-10 2','#68351c',3.3);
   line('M'+x+' '+y+'q13 0 11 2.5','#f3bf80',2.6);
  }
  line('M400 311Q398 296 413 301L418 305','#884023',6.3);
  line('M400 308Q400 295 412 301L417 304','#f3bc75',3.8);
 }
 function picture(close){
  const result=canvas(1728,1248),ctx=result.getContext('2d',{alpha:false});
  const mask=canvas(1800,2340),m=mask.getContext('2d',{willReadFrequently:true});m.scale(3,3);
  const zones=canvas(1800,2340),tag=zones.getContext('2d',{willReadFrequently:true});tag.scale(3,3);drawGuide(m,tag);
  const x0=close?263:148,y0=close?223:110,span=close?190:375,h=span*1248/1728;
  const w=Math.ceil(span*3),data=m.getImageData(3*x0,3*y0,w,Math.ceil(h*3)).data;
  const ids=tag.getImageData(3*x0,3*y0,w,Math.ceil(h*3)).data;
  const familyNames=['sky','sky','teacher','mala','staff','hand'];
  zones.width=mask.width=1;
  const rand=rng(73148),pitch=close?2.45:1.98,scale=1728/span;
  ctx.fillStyle='#050507';ctx.fillRect(0,0,1728,1248);
  typeset(ctx,pitch*scale*1.49);
  for(let y=.8;y<h;y+=pitch)for(let x=.8;x<span;x+=pitch){
   const u=x+(rand()-.5)*pitch*.38,v=y+(rand()-.5)*pitch*.35,rx=u+x0,ry=v+y0;
   const i=4*(Math.floor(v*3)*w+Math.floor(u*3));if(!data[i+3])continue;
   const lum=Math.max(data[i],data[i+1],data[i+2]),gain=(2.18+.45*rand())/(1+.0035*lum);
   const family=familyNames[ids[i]]||'teacher';
   ctx.fillStyle='rgb('+[0,1,2].map(j=>Math.min(255,Math.round(data[i+j]*gain))).join(',')+')';
   ctx.fillText(pick(family,rand()),u*scale,v*scale,pitch*scale*1.36);
  }
  return result;
 }
 // Viewer
 const button=document.querySelector('#inspect'),surface=document.querySelector('#detail'),out=surface.getContext('2d');
 let frames=[];
 function repaint(){
  const index=Number(button.getAttribute('aria-pressed')==='true');
  frames[index]??=picture(!!index);out.drawImage(frames[index],0,0);
 }
 const watch=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;watch.disconnect();
  YPInk.fonts.then(()=>{repaint();button.onclick=()=>{if(EDIT)return;button.setAttribute('aria-pressed',String(button.getAttribute('aria-pressed')!=='true'));repaint()}});
 },{rootMargin:'820px 0px'});watch.observe(button);
})();

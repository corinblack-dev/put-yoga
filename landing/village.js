// YOGAPATH — approach to the village. No image sources or underpainting.
// Player geometry from YOGAPATH · Player Human · Prototype 01.
(()=>{
'use strict';
const W=600,H=780;
const {pick}=YPInk;
const rnd=(seed)=>()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296};
function makeCanvas(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function painter(m){
 const fill=(p,c)=>{m.fillStyle=c;m.fill(new Path2D(p));};
 const stroke=(p,c,w=1)=>{m.strokeStyle=c;m.lineWidth=w;m.lineCap='round';m.lineJoin='round';m.stroke(new Path2D(p));};
 const ellipse=(x,y,rx,ry,c,rot=0)=>{m.fillStyle=c;m.beginPath();m.ellipse(x,y,rx,ry,rot,0,Math.PI*2);m.fill();};
 const grad=(x,y,x2,y2,stops)=>{const g=m.createLinearGradient(x,y,x2,y2);stops.forEach(([n,c])=>g.addColorStop(n,c));return g;};
 return {fill,stroke,ellipse,grad};
}
function player(m,bodyOnly=false){
 const {fill,stroke,ellipse,grad}=painter(m);
 const lit='#e5c28a', gold='#b79054', ochre='#9c7139', linen='#c6a575', cream='#e0c799', linenDark='#6b5236', brown='#372c24', dark='#161813', umber='#5c3928', rust='#80472e';
 const hair=grad(248,68,337,174,[[0,'#d7a35c'],[.16,'#5a3b24'],[.52,'#231d18'],[.78,'#30241b'],[1,'#a16c38']]);
 if(!bodyOnly){
 // The two flowing ends are behind the figure, rather than a cape or weapon.
 fill('M253 198 Q223 204 203 232 Q172 259 123 278 Q91 289 74 319 Q118 311 151 299 Q194 285 219 263 Q242 236 263 232Z',grad(73,315,248,203,[[0,'#8e683b'],[.35,'#b18c56'],[.66,'#dcc18b'],[1,'#725235']]));
 stroke('M81 316 Q111 297 151 286 Q199 270 230 229 M121 301 Q163 300 210 263 M153 284 Q191 256 227 230', '#c4a36a',2.2);
 fill('M230 249 Q200 287 168 329 Q140 366 97 380 Q73 387 51 410 Q100 406 139 391 Q206 362 225 332 L260 281Z',grad(54,408,251,258,[[0,'#c7a46d'],[.32,'#967044'],[.6,'#ddbe84'],[1,'#6e5233']]));
 stroke('M55 409 Q105 393 147 371 Q186 351 220 304 M112 392 Q177 359 207 320 M133 375 Q177 339 209 296', '#e4bf79',2.3);
 }
 // The stance follows the head and shoulders: rear three-quarter view, facing away to the right.
 ellipse(302,685,105,12,'#373025');
 // The far leg is slightly recessed; the near calf is rounded and seen from behind.
 fill('M250 424 Q227 467 224 507 Q221 543 237 566 Q249 584 256 602 L281 612 Q300 591 299 561 L291 498 301 452Z',grad(224,490,300,555,[[0,'#524537'],[.25,'#392f27'],[.7,'#292b26'],[1,'#5b4732']]));
 fill('M299 443 Q319 433 342 440 Q370 478 367 517 Q358 548 356 583 L337 610 310 605 Q295 584 301 552 L286 493Z',grad(288,481,365,575,[[0,'#352b22'],[.4,'#61503a'],[.83,'#2b2b25'],[1,'#8a653d']]));
 // Soft folds track the hamstrings, back of knees and calf rather than the front shin.
 stroke('M241 484 Q228 526 250 555 L266 578 M263 461 Q253 504 266 539 Q275 566 275 590 M292 489 Q284 529 288 551 M323 461 Q344 502 326 531 Q314 569 321 592 M352 489 Q363 539 348 575','#766044',2.5);
 stroke('M239 533 Q249 544 270 548 M262 568L278 591 M317 574L329 599 M352 577L339 596','#a07b4a',2.2);
 // Both boots turn the same way: toes recede up/right, heel counters face the viewer.
 // Toe ends are deliberately tucked behind the calf and kept off the lower edge.
 fill('M257 637 Q270 641 280 638 L284 646 Q291 643 295 647 Q298 652 293 656 L282 663 Q279 670 274 672 Q263 675 252 671 Q247 666 250 657 L252 645Z',grad(247,642,305,675,[[0,'#a37b4c'],[.30,'#745032'],[.65,'#604027'],[1,'#473025']]));
 fill('M311 640 Q326 645 341 638 L345 646 Q353 640 359 644 Q364 650 358 655 L344 665 Q342 676 335 679 L319 680 Q309 677 309 668Z',grad(309,641,369,680,[[0,'#986b42'],[.35,'#9b6c3e'],[.70,'#6a492d'],[1,'#3d291f']]));
 // Raised ankle wraps are above the boots, not across the receding toes.
 fill('M255 594 Q270 603 282 596 L280 637 Q279 647 282 654 Q268 660 253 654 L249 644Z',grad(247,610,284,652,[[0,'#674b31'],[.4,'#aa7e48'],[1,'#483426']]));
 fill('M310 600 Q326 602 339 593 L342 643 344 657 Q329 665 311 657 Q307 650 310 639Z',grad(309,607,348,650,[[0,'#5f432c'],[.5,'#aa7c43'],[1,'#5b412b']]));
 for(let i=0;i<7;i++){
  const y=605+i*6;stroke(`M252 ${y} Q266 ${y+7} 280 ${y-1}`,i%2?'#bc8b54':'#3e2e22',2.4);
  stroke(`M311 ${y} Q326 ${y+6} 340 ${y-1}`,i%2?'#bd8b51':'#442e21',2.4);
 }
 // Distinct rounded heel backs, vertical heel seams and short rear soles.
 fill('M253 650 Q265 656 281 650 L281 666 Q276 671 266 671 Q256 669 250 666Z',grad(250,650,283,671,[[0,'#9c7042'],[.55,'#735033'],[1,'#493122']]));
 fill('M312 654 Q326 660 344 652 L343 672 Q338 677 326 677 Q315 675 309 671Z',grad(309,653,344,678,[[0,'#9c7145'],[.55,'#7a5232'],[1,'#493122']]));
 stroke('M251 668 Q264 673 278 668 M311 673 Q326 679 340 673 M265 658Q264 664 265 669 M326 661Q324 668 325 675','#c3955c',1.8);
 stroke('M282 663 Q289 660 294 654 M344 665 Q352 661 359 654','#ad804d',1.4);
 stroke('M248 672 Q264 678 280 672 M309 678 Q326 684 340 679','#493627',2.9);
 // Terracotta hip wrap, visible below light outer robe.
 fill('M241 336 Q292 351 352 335 Q364 373 358 406 Q353 446 364 484 L349 530 Q317 507 304 473 L285 424 Q273 466 247 490 L211 516 Q229 442 222 410Z',grad(217,340,355,530,[[0,'#a06a3d'],[.2,'#633725'],[.6,'#8a4c30'],[1,'#422a22']]));
 stroke('M242 370 Q227 430 227 480 M270 372 Q260 435 238 479 M299 377 Q302 441 337 484 M327 365 Q345 411 344 468 L350 508','#c08048',2.6);
 stroke('M247 380 Q248 418 237 444 M316 385 Q315 453 340 471','#492c21',6);
 // Long light tunic panels, asymmetric drape; practical layered cloth.
 fill('M235 340 Q251 354 287 357 Q291 391 278 430 Q266 476 244 504 Q228 526 206 541 Q216 493 208 461 Q214 402 235 340Z',grad(207,392,279,500,[[0,'#d6b47e'],[.25,'#9b7444'],[.56,'#c3a06b'],[1,'#705137']]));
 stroke('M239 362 Q225 409 224 441 Q227 490 214 529 M250 371 Q239 419 242 462 Q242 486 228 506 M267 370 Q264 425 253 456','#e0bf85',2.3);
 fill('M300 358 Q328 351 347 340 Q356 399 365 440 Q371 475 384 496 L348 483 Q326 459 314 429 Q303 400 300 358Z',grad(302,350,380,484,[[0,'#e1c38f'],[.36,'#9e7a4c'],[.73,'#ccb181'],[1,'#65472c']]));
 stroke('M318 368 Q328 411 337 448 L349 475 M339 356Q344 420 366 465 L378 492','#e3c18a',2);
 stroke('M219 527L207 539 M352 482L383 495','#e3bb79',2.5);
 // Neck and torso under-layer, rear three-quarter view.
 fill('M274 155 Q290 166 316 154 L318 192 Q328 199 342 203 L319 227 265 219 247 201 Q272 193 274 176Z',grad(270,157,324,213,[[0,'#624630'],[.53,'#ab7948'],[1,'#c7925c']]));
 stroke('M276 173 Q289 185 313 171 M273 190 Q296 201 320 189','#5f3c27',2.1);
 fill('M251 194 Q225 198 220 229 Q217 271 235 310 L234 348 Q279 373 342 350 L356 300 Q372 269 362 234 Q355 212 325 198 L311 192 286 209Z',grad(220,204,360,360,[[0,'#c9a571'],[.17,'#89643a'],[.42,'#4e3228'],[.76,'#694631'],[1,'#ba9358']]));
 stroke('M244 221 Q236 281 251 329 M269 236 Q266 289 277 342 M319 225 Q336 278 320 332','#ad7c46',2.4);
 // Far arm, hand relaxed at the side. The closer arm lies on the right.
 fill('M223 281 Q211 295 208 325 L202 355 Q194 367 197 387 L202 400 Q207 410 212 405 L214 392 Q220 396 223 392 L221 380 221 357 Q232 326 235 307Z',grad(198,318,235,391,[[0,'#805031'],[.47,'#ad7747'],[.8,'#765132'],[1,'#38291f']]));
 stroke('M205 377Q201 390 206 403 M212 382L210 398','#d0a063',1.4);
 fill('M239 201 Q221 202 209 220 Q197 247 193 274 L183 319 Q201 332 227 323 Q236 293 249 258 L264 225Z',grad(183,225,262,320,[[0,'#e7c78e'],[.3,'#b18b54'],[.58,'#8f6c43'],[1,'#67482d']]));
 stroke('M213 223 Q197 265 190 308 Q207 313 227 311 M225 225Q216 264 207 303 M237 241 Q225 279 222 315', '#efd19b',2.3);
 stroke('M191 319Q207 327 228 320','#d8b27a',2.9);
 fill('M341 285 Q356 278 373 289 L378 320 Q378 337 385 355 L392 380 Q396 388 394 404 L386 423 Q380 430 376 426 L380 411 374 421 Q370 424 368 418 L371 401 366 406 Q361 404 364 396 L370 383 Q365 361 358 345 Q343 320 341 285Z',grad(340,287,393,420,[[0,'#7c4c2b'],[.34,'#c48f54'],[.66,'#9e673d'],[1,'#5b3826']]));
 stroke('M372 323Q371 343 379 359 L386 379 M381 400L377 416 M387 401L383 421 M391 398L389 413','#dfac70',1.5);
 // Broad linen sleeve on the closer shoulder with a coarse stitched edge.
 fill('M323 199 Q346 194 362 214 Q380 240 385 269 L395 307 Q379 323 349 318 Q339 296 328 266 L312 218Z',grad(315,201,393,310,[[0,'#f1d5a0'],[.25,'#ceac75'],[.55,'#a17a4c'],[.8,'#c8a772'],[1,'#64452a']]));
 stroke('M330 207 Q350 218 361 246 Q373 278 389 305 M340 219 Q350 252 350 280 L359 310 M357 224 Q365 256 378 281 M329 241 Q338 275 345 289','#ebcd93',2.4);
 stroke('M351 315 Q375 324 393 307','#eed099',2.8);
 // Wrapped bracelets, no talisman or weapon.
 for(let i=0;i<4;i++){let y=372+i*4;stroke(`M367 ${y} Q379 ${y+6} 390 ${y-1}`,i%2?'#d1a56a':'#503826',2.6);}
 for(let i=0;i<5;i++){ellipse(367+i*5,379+Math.sin(i/4*Math.PI)*4,2.1,2.2,'#b68a50');}
 // Scarf in a folded cowl across the back, as in the approved player sketch.
 fill('M248 197 Q261 186 273 192 Q296 212 320 188 Q335 195 345 211 Q333 241 300 260 Q266 244 243 218Z',grad(244,197,344,248,[[0,'#ddbf89'],[.28,'#a58150'],[.48,'#eed0a0'],[.72,'#b2905c'],[1,'#735234']]));
 stroke('M249 198 Q266 224 291 230Q316 225 335 202 M247 208 Q265 236 298 251 Q318 243 333 219 M263 203Q287 226 316 204','#f1d199',2.5);
 stroke('M249 218Q272 237 296 239 M304 246Q320 238 336 213','#7b5938',2.4);
 // Diagonal folded outer fabric, falls with gravity over the left hip.
 fill('M327 207 Q341 217 344 232 Q321 264 300 290 Q265 335 252 379 L231 433 Q204 458 171 478 Q183 445 193 417 L216 353 Q259 276 327 207Z',grad(172,452,339,221,[[0,'#ba965e'],[.18,'#e1c18b'],[.45,'#ba925a'],[.62,'#89663d'],[.84,'#e5c78e'],[1,'#c5a16b']]));
 stroke('M332 211Q280 283 248 334 Q213 394 180 468 M338 224Q299 278 273 312 Q237 363 218 412 Q205 449 184 465 M316 244Q279 274 245 335','#f0ca8d',2.4);
 stroke('M331 229Q303 280 263 334 Q232 379 218 426 M220 382L191 447','#85603a',2);
 // Rough dark-rust travel sash, tied off-centre.
 fill('M229 328 Q273 355 351 326 L355 344 Q299 373 230 351Z',grad(226,329,353,352,[[0,'#aa7346'],[.36,'#6d3926'],[.7,'#8d4e31'],[1,'#b87a44']]));
 stroke('M230 334Q290 361 352 332 M233 346 Q295 368 354 341','#c88a50',2.4);
 fill('M337 342 Q345 332 357 342 Q363 355 349 363 L361 392 353 422 336 383 332 361 Q327 350 337 342Z',grad(330,342,360,421,[[0,'#ba7843'],[.33,'#955130'],[1,'#532c20']]));
 stroke('M340 343Q353 345 354 352 L343 358 M345 364Q350 390 353 418','#d09259',1.8);
 // Crossbody satchel, visibly reads as a worn ordinary traveller’s bag.
 stroke('M327 210 Q313 259 279 307 Q254 346 227 407','#32291f',8);
 stroke('M325 211 Q309 263 277 308 Q253 350 226 406','#957343',2.2);
 stroke('M331 212 Q316 268 282 312 Q258 351 231 403','#c49b62',1.1);
 fill('M203 394 Q219 388 238 398 Q251 410 252 439 Q246 463 226 472 Q199 471 184 458 Q182 440 187 421Z',grad(183,393,251,470,[[0,'#b58a54'],[.25,'#795532'],[.65,'#59422b'],[1,'#322b20']]));
 fill('M192 406 Q215 391 243 406 L239 427 Q220 443 188 431Z',grad(189,402,242,439,[[0,'#ba8d53'],[.44,'#84613b'],[1,'#57412a']]));
 stroke('M191 406Q216 395 243 406 L239 427 Q221 443 189 431 M188 443 Q191 466 224 470 L245 458 M198 406 L194 427','#d9af72',1.45);
 ellipse(222,433,3.8,3.2,'#d7a76b');ellipse(222,433,1.8,1.7,'#46321f');
 // Head: visible primarily from behind. No facial gender or age cues.
 fill('M265 111 Q266 89 296 88 Q322 90 333 107 Q342 125 337 145 L342 153 334 158 Q333 174 320 178 Q308 185 290 174 Q274 167 266 150Z',grad(270,102,340,176,[[0,'#633f28'],[.4,'#95603a'],[.75,'#bd8a55'],[1,'#694127']]));
 ellipse(326,145,6,9,'#a57549',-.2);stroke('M326 139 Q321 144 325 151','#624128',1.4);
 // Tied hair and small deliberately messy knot; the nape is exposed.
 fill('M265 151 Q251 144 252 126 Q244 109 254 94 Q261 81 277 78 Q294 66 313 81 Q336 83 344 105 Q351 122 339 137 L328 124 Q317 123 312 135 Q304 153 291 163 L282 174 Q271 164 265 151Z',hair);
 fill('M273 94 Q260 82 260 65 Q264 49 281 49 Q291 39 306 48 Q322 54 323 69 Q321 84 307 92 L288 99Z',grad(259,48,325,94,[[0,'#d7a15c'],[.19,'#78502b'],[.45,'#2b2118'],[.83,'#36291d'],[1,'#a46b36']]));
 stroke('M260 75 Q252 56 269 46 Q283 37 301 43 M265 62 Q282 49 296 54 Q313 59 310 77 M275 49 Q291 43 306 54 Q322 63 317 78 M264 79 Q272 89 291 86 Q306 84 316 71', '#bb894b',2.4);
 stroke('M268 59Q274 47 285 47 M284 87 Q296 84 300 70 M269 73Q273 62 285 57','#edba72',1.5);
 // Hair strands follow the gathered knot. Fine rim light and wind-touched locks.
 stroke('M258 95 Q274 82 286 88 Q269 109 275 138 L284 162 M280 83Q259 104 262 127 Q266 143 277 151 M292 86 Q283 107 291 126 Q295 140 289 156 M301 87Q312 107 311 130 Q305 146 297 155 M311 86Q333 94 339 111 M316 92Q333 107 333 127','#b27d42',1.8);
 stroke('M254 111Q248 123 255 139 M259 97 Q247 106 249 121 M257 133 Q249 142 257 151 M270 153 Q265 165 274 176 M333 99Q349 109 346 126 M340 129Q345 142 338 150 M267 66Q258 62 260 79','#e7b77a',1.25);
 stroke('M277 83 Q287 93 305 86','#e3bf85',2.5);
 // Tight, warm edge stitching highlights the silhouette without thick solid outlines.
 stroke('M193 274L183 319 M209 220Q222 203 239 201 M345 211Q376 225 385 269 L395 307 M395 404L386 423 M365 440Q371 475 384 496 M224 507Q221 543 237 566 M356 583L337 610 M239 660L234 675', '#c39a60',1.3);
}
const V=1488,T=1057,PI=Math.PI;
const lamps=[];
function scenery(m){
 const {fill,stroke,ellipse,grad}=painter(m),r=rnd(123089);
 const box=(x,y,w,h,c)=>{m.fillStyle=c;m.fillRect(x,y,w,h)};
 const dot=(x,y,s,c)=>ellipse(x,y,s,s,c);
 const path=ps=>'M'+ps.map(([x,y])=>x+' '+y).join('L');
 const poly=(ps,c)=>fill(path(ps)+'Z',c);
 const line=(ps,c,w=2)=>stroke(path(ps),c,w);
 const choose=a=>a[Math.floor(r()*a.length)];
 const place=(x,y,s,fn)=>{m.save();m.translate(x,y);m.scale(s,s);fn();m.restore()};
 const ink='#090a0d',night='#050916',edge='#946637',light='#ffd27b',slate='#34374b';
 function aura(x,y,size,c){
  const g=m.createRadialGradient(x,y,0,x,y,size);
  g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');dot(x,y,size,g);
 }
 // The valley is a set of independently broken ridgelines.
 box(0,0,V,T,grad(0,0,0,495,[[0,'#03060f'],[1,'#111f35']]));
 for(let i=0;i<320;i++)dot(r()*V,r()*380,1+r()*2.9,choose(['#7b663f','#d5ba7b','#375175','#ffe9b5']));
 aura(1313,95,126,'#afc7ea20');
 fill('M1268 27 C1382 41 1380 149 1269 164 C1345 132 1349 60 1268 27Z','#fff2c9');
 function ridge(points,top,bottom,glint){
  const ps=[];
  for(let i=1;i<points.length;i++){
   const [x0,y0]=points[i-1],[x1,y1]=points[i];
   for(let x=x0;x<x1;x+=3)ps.push([x,y0+(x-x0)/(x1-x0)*(y1-y0)+Math.sin(x*.071)*3+r()*7]);
  }
  const y=Math.min(...points.map(p=>p[1]));
  poly([...ps,[V,T],[0,T]],grad(0,y,0,y+178,[[0,top],[.8,bottom]]));
  line(ps,glint,3);
  for(const [x,h] of ps){
   const b=r()*50;
   line([[x,h],[x-b*.75,h+b],[x-b*.84,h+b*1.56]],r()<.65?'#03081764':'#899bbb18',r()*6);
  }
 }
 ridge([[0,304],[235,251],[420,144],[560,215],[636,184],[782,260],[885,210],[1005,154],[1080,205],[1173,144],[1305,232],[1393,177],[1490,244]],'#496490','#0a152b','#829cbe');
 ridge([[0,321],[220,364],[465,264],[663,327],[842,257],[994,316],[1160,297],[1240,337],[1430,280],[1490,299]],'#263e5a','#071226','#4e6382');
 ridge([[0,460],[280,369],[370,400],[466,341],[554,383],[705,337],[861,386],[1080,324],[1213,394],[1422,332],[1490,350]],'#223233','#0a1416','#435053');
 function foliage(x,y,w,h,near=false){
  ellipse(x,y,w,h,'#101715');
  for(let i=0;i<58;i++){
   let a=r()*PI*2,d=Math.sqrt(r()),u=x+Math.cos(a)*d*w,v=y+Math.sin(a)*d*h;
   dot(u,v,1+r()*4,choose(v<y-h*.3?near?['#a57830','#665124','#ddae56','#3e4523']:['#6c622d','#8e6e2e','#39402b']:['#212c1e','#384329','#343725','#5c5620','#0b1515']));
  }
 }
 function grove(x,y,s){
  place(x,y,s,()=>{
   stroke('M1 0Q-7 -50 2 -91M-3 -32Q-35 -49 -41 -76M-1 -46Q28 -58 38 -83','#9e6830',3.3);
   for(let a=0;a<6;a++)foliage(35*Math.cos(a*1.28),-76+21*Math.sin(a*1.28),26,20,a%2);
  })
 }
 for(let x=45;x<V;x+=25+r()*42)grove(x,480+Math.sin(x/210)*40+r()*53,.4+r()*.85);
 // Meadow and riverbanks curve in towards the hill.
 fill('M0 535 Q254 499 412 515Q720 403 905 439Q1120 477 1490 527V1060H0Z',grad(0,448,0,T,[[0,'#20271b'],[.47,'#28291a'],[1,'#101616']]));
 for(let i=0;i<3900;i++){
  const x=r()*V,y=525+r()*532;
  ellipse(x,y,2+r()*13,.7+r()*2,choose(['#49432b','#352e1b','#61522e','#0f1712','#232d19']),-.06+.09*Math.sin(x/121));
 }
 const course='M1180 552 C1252 586 1473 586 1344 620 S1166 666 1311 687 Q1090 688 846 831 Q1058 922 1207 1059 H1490 V657 Q1448 699 1300 661 C1229 648 1534 597 1325 576 Z';
 m.save();m.clip(new Path2D(course));
 box(800,545,700,535,grad(0,562,0,T,[[0,'#43628a'],[.36,'#152d50'],[.74,'#294c75'],[1,'#111f39']]));
 for(let i=0;i<1800;i++){
  const x=820+690*r(),y=545+r()*520;
  ellipse(x,y,2+r()*26,.7+1.6*r(),choose(['#8299a6','#0b1528','#173862','#0a1626','#54759b','#1f3353']));
 }
 for(const [x,y,n] of [[1370,704,19],[1210,686,43],[1128,703,57],[1029,732,27],[1312,828,72],[1415,863,43]]){
  for(let i=0;i<n;i++)ellipse(x+Math.sin(i*.68)*6+(r()-.5)*17,y+i*2.15,3+r()*13,1.1+r()*1.7,choose([light,'#f3a133','#8f6230','#ffd47d']));
 }
 m.restore();
 function rock(x,y,s){
  place(x,y,s,()=>{
   fill('M-52 4Q-50 -19 -20 -30Q15 -48 43 -19L54 0Q8 15 -52 4Z',grad(0,-36,0,6,[[0,'#646274'],[.32,'#252531'],[1,'#101416']]));
   stroke('M-51 -3Q-23 -45 15 -33L36 -24M0 -33L20 -19L23 -6','#a18f74',2);
  });
 }
 for(let i=0;i<17;i++){const t=i/16;rock(870+t*462,826-143*t**.68,.37+r()*.45)}
 for(let i=0;i<10;i++)rock(1245+i*30,815-i*5,.45+r()*.66);
 // Stone terraces, timber frames and oil lamps.
 function wall(x,y,l,h){
  box(x,y,l,h,'#16161a');line([[x,y],[x+l,y]],'#9e7846',3);
  for(let j=0;j<h-4;j+=8)for(let k=0;k<l-14;k+=16)box(x+k+(j%16?0:6),y+j+2,14,6,choose(['#36302a','#574532','#746348','#393329']));
 }
 function lamp(x,y,s=1){
  const pos=m.getTransform().transformPoint({x,y});lamps.push([pos.x,pos.y,s]);aura(x,y,s*28,'#ff960596');
  ellipse(x,y,s*3.4,s*6,'#ffe9a8');
  box(x-6*s,y+6*s,12*s,2*s,'#ed8729');
 }
 function dwelling(x,y,s,flip=1,loft=false){
  place(x,y,s,()=>{
   m.scale(flip,1);
   const sh=loft?51:0;
   wall(-93,-2,192,15);
   if(loft){
    box(-18,-55,106,55,'#ab7441');box(-89,-53,73,53,'#392718');
    box(16,-44,27,45,'#190f0c');box(20,-41,18,42,'#51311d');
    for(let i=0;i<3;i++)box(9-i*6,i*5,44+12*i,4,i%2?edge:light);
    lamp(-2,-22);lamp(63,-22);
   }
   m.translate(0,-sh);
   box(-88,-61,81,61,grad(-86,-60,-34,2,[[0,'#875937'],[.45,'#d4a36a'],[1,'#75614b']]));
   box(-11,-60,99,60,'#4e311c');
   box(-64,-40,21,28,'#352219');box(-60,-36,13,20,'#ffc061');box(-55,-37,3,23,ink);
   for(let k=-6;k<83;k+=31){
    box(k,-47,22,44,'#201514');box(k+2,-41,15,32,'#703915');
    box(k+4,-34,11,21,'#ffa137');lamp(k+9,-25);
   }
   for(let k=-14;k<93;k+=26){
    box(k,-60,6,61,'#2c1913');box(k+1,-53,2,49,'#eba952');
    box(k-3,-54,12,6,edge);box(k-2,-12,9,10,'#b67a32');
   }
   for(let i=-9;i<89;i+=6)box(i,-16,3,13,'#c78c42');
   for(let y of [-61,-17,-3]){box(-15,y,110,5,'#4d3018');box(-15,y,110,2,'#ffbc5b')}
   poly([[-104,-54],[-51,-101],[11,-57]],'#231916');
   for(let j=0;j<4;j++)line([[-91+j*11,-62-j*8],[-1-j*13,-63-j*8]],'#ad7836',2);
   poly([[-55,-101],[51,-91],[109,-51],[3,-56]],slate);
   for(let j=0;j<6;j++)line([[-50+j*10,-99+j*7],[54+j*9,-89+j*6]],j%2?'#191723':'#766452',3);
   for(let j=0;j<9;j++)line([[-48+j*12,-99+j],[7+j*12,-55+j*.52]],'#0c101b',2);
   line([[-105,-53],[-51,-102],[52,-92],[109,-51],[5,-56],[-51,-102]],'#d59c54',3);
   line([[-107,-51],[-52,-96],[3,-51],[109,-45]],ink,4);
  });
 }
 function temple(){
  place(1125,485,1,()=>{
   wall(-64,0,148,19);
   fill('M-46 -7Q-34 -100 -5 -111Q24 -93 32 -7Z','#bf8141');
   for(let n=-4;n<=4;n++)stroke('M-5 -110 Q'+(-5+7*n)+' -81 '+(-5+10*n)+' -8',n%2?'#473529':'#ffce7e',3.7);
   for(let n=0;n<11;n++){let t=n/11,w=11+31*t;box(-6-w,-98+n*8,w*2,2,n%2?'#795125':light)}
   ellipse(-5,-108,13,5,light);dot(-5,-116,6,'#dd9c47');box(-6,-146,3,30,light);
   fill('M-3 -144 Q20 -140 27 -131L45 -126Q10 -125 -3 -133Z','#e95d2a');
   box(-57,-29,112,29,'#905426');for(let j=0;j<4;j++)box(-55,-28+j*8,107,3,light);
   box(-2,-40,60,40,'#261917');for(let i=0;i<4;i++){box(17*i,-41,5,41,'#dea156')}
   fill('M-14 -39Q1 -45 24 -65Q44 -46 67 -39Z','#d7994e');box(-13,-40,83,4,light);
   lamp(26,-15,1.6);
  });
 }
 for(let i=0;i<24;i++)grove(230+i*50,475+r()*116,.44+r()*.65);
 dwelling(708,439,.58,1);dwelling(921,444,.62,-1);grove(799,456,.75);
 dwelling(842,470,.54,-1);dwelling(612,475,.79);grove(1029,454,.86);
 temple();dwelling(437,513,.79,-1);dwelling(1282,505,.67,-1);
 dwelling(1037,491,.46);dwelling(792,532,.81);dwelling(982,541,.78);
 dwelling(1122,554,.48);dwelling(940,577,.78,-1);
 for(let i=0;i<18;i++)foliage(259+r()*890,540+r()*56,34,25);
 for(let j=0;j<16;j++)box(813+j*6,535+j*4,48,3,j%3?'#a77238':'#65431d');
 for(let i=0;i<16;i++)box(1007+i*9,584+i*6,59,3,'#b18145');
 grove(703,586,.72);grove(332,581,.95);grove(1219,506,.96);
 wall(452,615,267,25);dwelling(586,625,1.02,1,true);
 for(let i=0;i<13;i++){const x=304+i*34;if(x<540||x>681)foliage(x,616+18*r(),32,21,true)}
 // Flowers and grass flank the winding path.
 for(let i=0;i<925;i++){
  const x=r()*V,y=604+r()*464;
  if(x>840+Math.abs(836-y)*1.62&&x>820&&x<1490)continue;
  const s=(y-501)/500;
  for(let n=-2;n<3;n++)line([[x,y],[x+n*6*s,y-s*(6+r()*17)]],choose(['#7f6334','#60592d','#38482d','#363915']),.7+1.4*s);
  if(r()<.22)dot(x,y-s*14,1+3*s,choose(['#eaae45','#a9663c','#e98742','#f1d295']));
 }
 const trail='M607 638 C664 655 871 664 842 696 C811 732 458 724 573 755 C678 777 849 795 741 840 C649 876 477 862 442 946 Q422 995 314 1060H143 Q181 1012 331 961 C439 922 348 867 623 831 C835 805 440 797 522 738 C558 714 813 711 823 692 Q838 672 604 643Z';
 fill(trail,grad(0,630,0,1060,[[0,'#deb16a'],[.47,'#bd8a4c'],[1,'#755435']]));
 m.save();m.clip(new Path2D(trail));
 for(let i=0;i<3700;i++)ellipse(135+r()*720,635+r()*429,2+9*r(),.8+r()*2,choose(['#58412d','#957139','#ffe7a4','#413423','#d39e57']),-.09);
 m.restore();
 for(const [x,y,s] of [[333,786,1.26],[221,849,1.38],[117,968,1.95],[626,982,1.5],[537,1049,2.1],[776,956,2.2],[865,1010,1.25],[1117,1040,1.34],[1447,779,1.8]])rock(x,y,s);
 // Peepal: branching filaments, heart-shaped leaves and trailing tips.
 function leaf(x,y,s,a){
  m.save();m.translate(x,y);m.rotate(a);m.scale(s,s);
  const blade='M0 4 C-11 -7 -28 0 -21 19 Q-17 30 -4 39 L1 58 Q1 43 12 33 C38 5 16 -9 0 4Z';
  fill(blade,'#4e3417');stroke(blade,'#ffb945',2.55);
  stroke('M0 -9L0 40 M-1 20L-15 9M-2 29L-17 20M0 17L14 7M0 29L16 17','#da9938',2.2);m.restore();
 }
 function twig(x,y,dx,dy,s){
  stroke('M'+x+' '+y+'q'+dx*.52+' '+(dy*.33-25)+' '+dx+' '+dy,'#bc8039',s*4);
  for(let n=1;n<6;n++){
   const t=n/5,side=n%2?-1:1,px=x+dx*t,py=y+(dy*.66-50)*t*(1-t)+dy*t*t;
   line([[px,py],[px+side*12,py+18]],'#d79a4a',2.3);
   leaf(px+side*12,py+18,s*(.63+.48*r()),side*-.39+.55*r());
  }
 }
 const limbs=['M-100 958 C275 832 -68 604 17 432 S118 334 113 187Q117 66 284 -36','M-65 568 C-28 300 183 378 228 162','M82 283C61 74 40 104 -76 24','M114 193 Q270 31 416 59T647 -40','M163 169Q274 112 372 221','M-30 454Q64 377 119 407','M22 660Q118 786 237 833','M44 768Q80 874 291 953','M40 777Q108 833 91 951'];
 limbs.forEach((p,i)=>{
  const width=[82,27,41,26,12,16,19,23,28][i];
  stroke(p,'#c18940',width+5);stroke(p,'#291d15',width);
  for(let j=0;j<width*.44;j++){m.save();m.translate((r()-.5)*width,(r()-.5)*width);
   stroke(p,choose(['#815126','#513119','#d99137','#322119','#3c2616']),r()*2.9+1);m.restore()}
 });
 for(const b of [[48,43,173,35,1],[142,4,125,94,.85],[280,69,166,62,.94],[388,60,162,20,1],[493,44,174,-34,.82],[165,163,137,123,.91],[86,262,101,63,.91],[39,390,118,-39,.79],[246,135,118,46,.8],[148,227,121,-56,.79],[0,-28,173,22,1],[292,-37,228,20,.8],[384,75,90,66,.66]])twig(...b);
 aura(384,795,90,'#dfa14328');
 ellipse(377,970,50,6,'#19170f');
}
// The colour maps are transient geometry. Only fillText marks reach the visible surface.
const marks=[],silks=[],flares=[];
function glint(x,y,size,sign,rgb,kind){
 flares.push({x,y,size,sign,rgb,kind,phase:Math.sin(x*23+y*19)*3});
}
function drawScene(canvas){
 const scale=2.5, out=canvas.getContext('2d',{alpha:false});
 canvas.width=Math.round(V*scale);canvas.height=Math.round(T*scale);
 out.scale(scale,scale);out.fillStyle='#020308';out.fillRect(0,0,V,T);
 out.textAlign='center';out.textBaseline='middle';
 const mask=makeCanvas(V,T),m=mask.getContext('2d',{willReadFrequently:true});
 scenery(m);
 const data=m.getImageData(0,0,V,T).data;
 const r=rnd(78544);
 const model=makeCanvas(),p=model.getContext('2d',{willReadFrequently:true});player(p);
 const rgba=p.getImageData(0,0,W,H).data;
 p.clearRect(0,0,W,H);player(p,true);
 const body=p.getImageData(0,0,W,H).data;
 function glyph(x,y,red,green,blue,a,size,family="sky",silk=false){
  const lum=Math.max(red,green,blue);
  const gain=(2.24+.52*r())*a/(1+.00295*lum);
  const rgb='rgb('+Math.round(Math.min(255,red*gain))+','+Math.round(Math.min(255,green*gain*.935))+','+Math.round(Math.min(255,blue*gain*.94))+')';
  const moon=x>1266&&x<1360&&y<166&&red>154&&green>140;
  const sign=pick(moon?'moon':family,r());
  if(silk){
   const strand=(y-757)/.306,along=(x-276)/.306;
   silks.push({x,y,size,sign,rgb,tail:strand>371-.46*along?1:0,s:Math.max(0,Math.min(1,(239-along)/185))});return;
  }
  if(moon)glint(x,y,size,sign,rgb,0);
  else if(x>850&&y>685&&((red>120&&red>blue*1.1)||(blue>93&&blue>red*1.12)))glint(x,y,size,sign,rgb,1);
  else if(((x<720&&y<330)||(x<270&&y<472))&&red>100&&green>65&&blue<120)glint(x,y,size,sign,rgb,2);
  out.fillStyle=rgb;out.fillText(sign,x,y);marks.push(x,y,size,rgb,sign);
 }
 function layer(x0,y0,x1,y1,pitch){
  out.font=pitch*1.45+'px ValleyType';
  for(let y=y0+pitch/2;y<y1;y+=pitch)for(let x=x0+pitch/2;x<x1;x+=pitch){
   const u=x+(r()-.5)*pitch*.42,v=y+(r()-.5)*pitch*.37+Math.sin(x*.019)*8*Math.exp(-((y-345)**2)/1792)+Math.sin(x*.016)*5*Math.exp(-((y-650)**2)/1654);
   const i=4*(Math.floor(u)+Math.floor(v)*V);
   if(u>269&&u<450&&v>756&&v<990){
    const px=Math.floor((u-276)/.306),py=Math.floor((v-757)/.306);
    if(px>=0&&py>=0&&body[4*(px+W*py)+3]>55)continue;
   }
   glyph(u,v,data[i],data[i+1],data[i+2],pitch<=3?1.08:1-.48*Math.exp(-(((u-366)/112)**2+((v-867)/135)**2)),pitch*1.45);
  }
 }
 layer(0,0,V,345,5.05);layer(0,345,320,650,4.6);layer(320,345,1350,650,2.65);layer(1350,345,V,650,4.6);layer(0,650,V,T,4.35);
 // Flames are small clusters of light-coloured type.
 out.save();out.globalCompositeOperation='lighter';out.font='4.4px ValleyType';
 for(const [x,y,size] of lamps)for(let k=0;k<15;k++){
  const a=k*2.4,d=Math.sqrt(k)*size;
  const u=x+d*Math.cos(a),v=y+1.6*d*Math.sin(a);
  const rgb=k<5?'#ffe9a8':'#fd9936';
  out.fillStyle=rgb;out.fillText('अ',u,v);marks.push(u,v,4.4,rgb,'अ');glint(u,v,4.4,'अ',rgb,3);
 }
 out.restore();
 // The original character has its own denser weave. Composite over the path in glyphs only.
 const spacing=5.1,z=.306;
 out.font=spacing*z*1.54+'px ValleyType';
 for(let y=2;y<H;y+=spacing)for(let x=2;x<W;x+=spacing){
  const u=Math.floor(x+(r()-.5)*spacing*.52),v=Math.floor(y+(r()-.5)*spacing*.52);
  const i=4*(u+v*W);if(rgba[i+3]<45)continue;
  const edge=(!rgba[i-20+3]||!rgba[i+20+3]||!rgba[i-4*W*5+3]||!rgba[i+4*W*5+3])?1:0;
  glyph(276+u*z,757+v*z,rgba[i]+edge*132,rgba[i+1]+edge*97,rgba[i+2]+edge*48,1.63*rgba[i+3]/255,spacing*z*1.54,'human',body[i+3]<45);
 }
 mask.width=model.width=1;
}
// Browser controls. Reuse the one glyph surface at every scale.
const scene=makeCanvas(),thumbnail=document.getElementById('hamlet'),open=document.getElementById('valley');
const modal=document.getElementById('valleyView'),view=document.getElementById('panArea');
const plus=document.getElementById('more'),minus=document.getElementById('less');
let rendered=false,zoom=1,x=0,y=0;
const closeup=makeCanvas();closeup.setAttribute('aria-hidden','true');
const smallBase=makeCanvas(),effects=makeCanvas();
effects.setAttribute('aria-hidden','true');
let nowTime=0;
function animate(t){
 nowTime=t;
 if(!rendered)return;
 const enlarged=modal.open;
 const dest=enlarged?effects:thumbnail,c=dest.getContext('2d');
 c.setTransform(1,0,0,1,0,0);
 if(!enlarged)c.drawImage(smallBase,0,0);
 else c.clearRect(0,0,dest.width,dest.height);
 const ratio=enlarged?dest.width/view.clientWidth:1;
 const scale=enlarged?ratio*zoom:dest.width/V,dx=enlarged?ratio*x:0,dy=enlarged?ratio*y:0;
 const visible=(u,v)=>u*scale+dx>-32&&u*scale+dx<dest.width+32&&v*scale+dy>-32&&v*scale+dy<dest.height+32;
 c.save();c.textAlign='center';c.textBaseline='middle';
 const glyphScale=scale/16;
 // Two hanging scarf ends, held at the shoulder. Each letter follows its own arc.
 c.font=(5.1*.306*1.54*16)+'px ValleyType';
 for(const p of silks){
  if(!visible(p.x,p.y))continue;
  const s=p.s,phase=t*1.55-3.72*s+p.tail*.97;
  const gust=.8+.24*Math.sin(t*.79);
  const ax=s*(3.25*Math.cos(phase)+1.4*Math.cos(2.2*phase))*gust;
  const ay=s*(11.2*Math.sin(phase)+3.6*Math.sin(2.03*phase-.2))*gust;
  c.setTransform(glyphScale,0,0,glyphScale,dx+(p.x+ax)*scale,dy+(p.y+ay)*scale);
  c.fillStyle=p.rgb;c.fillText(p.sign,0,0);
 }
 // Moving highlights follow only existing letters. No painted stars, glows or waves.
 c.globalCompositeOperation='lighter';
 let size=-1;
 for(const p of flares){
  if(!visible(p.x,p.y))continue;
  let u=p.x,v=p.y,a=0;
  if(p.kind===0)a=.05+.54*(.5+.5*Math.cos(t*.96-v*.056+u*.026+p.phase*.23))**3;
  if(p.kind===1){
   const wave=t*1.86+v*.185+u*.023;
   a=.83*(.5+.5*Math.sin(wave+p.phase*.45))**4;
   u+=3.8*Math.sin(wave)+1.2*Math.cos(v*.16+t*.87);
  }
  if(p.kind===2){
   const wind=t*1.52-u*.024-v*.018;
   u+=2.4*Math.sin(wind);v+=1.4*Math.cos(wind*.82);
   a=.36*(.5+.5*Math.sin(wind+p.phase*.46))**2;
  }
  if(p.kind===3)a=.1+.43*(.5+.5*Math.cos(t*2.7+u*.21+p.phase*.14));
  if(a<.018)continue;
  if(p.size!==size){size=p.size;c.font=(size*16)+'px ValleyType'}
  c.setTransform(glyphScale,0,0,glyphScale,dx+u*scale,dy+v*scale);
  c.globalAlpha=a;c.fillStyle=p.rgb;c.fillText(p.sign,0,0);
 }
 c.restore();
}
const renderSmall=()=>{
 if(!rendered)return;
 const d=Math.min(2.5,devicePixelRatio||1);
 const width=Math.round(open.getBoundingClientRect().width*d);
 if(!width||thumbnail.width===width&&thumbnail.dataset.ready)return;
 thumbnail.width=width;thumbnail.height=Math.round(width*T/V);
 const ctx=thumbnail.getContext('2d',{alpha:false});
 ctx.filter='brightness(115%) contrast(106%)';ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 ctx.drawImage(scene,0,0,width,thumbnail.height);
 ctx.filter='none';
 thumbnail.dataset.ready='true';
 smallBase.width=width;smallBase.height=thumbnail.height;
 smallBase.getContext('2d').drawImage(thumbnail,0,0);
 animate(nowTime);
};
new ResizeObserver(renderSmall).observe(open);
let pending=0;
function detail(){
 pending=0;if(!modal.open)return;
 const w=view.clientWidth,h=view.clientHeight,d=Math.min(2,window.devicePixelRatio||1,3000/Math.max(w,h));
 const ww=Math.round(w*d),hh=Math.round(h*d);
 if(closeup.width!==ww||closeup.height!==hh){closeup.width=ww;closeup.height=hh;closeup.style.width=w+'px';closeup.style.height=h+'px'}
 effects.width=ww;effects.height=hh;effects.style.width=w+'px';effects.style.height=h+'px';animate(nowTime);
 const ctx=closeup.getContext('2d',{alpha:false});
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#020308';ctx.fillRect(0,0,ww,hh);
 ctx.setTransform(d*zoom,0,0,d*zoom,d*x,d*y);
 if(d*zoom<2.1){
  ctx.imageSmoothingQuality='high';ctx.drawImage(scene,0,0,V,T);return;
 }
 const minX=-x/zoom-9,minY=-y/zoom-9,maxX=(w-x)/zoom+9,maxY=(h-y)/zoom+9;
 let last=0;ctx.textBaseline='middle';ctx.textAlign='center';
 for(let i=0;i<marks.length;i+=5){
  const u=marks[i],v=marks[i+1];if(u<minX||v<minY||u>maxX||v>maxY)continue;
  const size=marks[i+2];
  if(size!==last){last=size;ctx.font=size*16+'px ValleyType'}
  ctx.fillStyle=marks[i+3];ctx.setTransform(d*zoom/16,0,0,d*zoom/16,d*(x+u*zoom),d*(y+v*zoom));
  ctx.fillText(marks[i+4],0,0)
 }
}
function fit(){return Math.min(view.clientWidth/V,view.clientHeight/T)}
function position(){
 const w=view.clientWidth,h=view.clientHeight;
 zoom=Math.min(12,Math.max(fit(),zoom));
 x=w>V*zoom?(w-V*zoom)/2:Math.min(0,Math.max(w-V*zoom,x));
 y=h>T*zoom?(h-T*zoom)/2:Math.min(0,Math.max(h-T*zoom,y));
 if(!pending)pending=requestAnimationFrame(detail);
 minus.disabled=zoom<=fit()+.001;plus.disabled=zoom>=12;
}
function magnify(k,u=view.clientWidth/2,v=view.clientHeight/2){
 const z=Math.min(12,Math.max(fit(),zoom*k));
 x=u-(u-x)*z/zoom;y=v-(v-y)*z/zoom;zoom=z;position();
}
plus.onclick=()=>magnify(1.65);minus.onclick=()=>magnify(1/1.65);
document.getElementById('overview').onclick=()=>magnify(fit()/zoom);
document.getElementById('dismiss').onclick=()=>modal.close();
open.onclick=e=>{
 if(!rendered||modal.open)return;
 const rect=open.getBoundingClientRect();
 const focus=e.detail===0||e.target!==open;
 const u=focus?375:V*(e.clientX-rect.left)/rect.width,v=focus?838:T*(e.clientY-rect.top)/rect.height;
 modal.showModal();view.append(closeup,effects);
 view.setAttribute('aria-label',thumbnail.getAttribute('aria-label'));
 zoom=Math.max(2.55,fit()*2.9);x=view.clientWidth/2-u*zoom;y=view.clientHeight/2-v*zoom;
 position();view.focus({preventScroll:true});
};
modal.onclose=()=>{closeup.remove();effects.remove();effects.width=1;closeup.width=1;animate(nowTime);pointers.clear();open.focus({preventScroll:true})};
const pointers=new Map();
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])};
view.onlostpointercapture=e=>pointers.delete(e.pointerId);
view.onpointermove=e=>{
 const a=pointers.get(e.pointerId);if(!a)return;
 const b=[e.clientX,e.clientY];pointers.set(e.pointerId,b);
 if(pointers.size===2){
  const c=[...pointers.values()].find(p=>p!==b);
  magnify(Math.hypot(b[0]-c[0],b[1]-c[1])/Math.max(1,Math.hypot(a[0]-c[0],a[1]-c[1])),(c[0]+b[0])/2,(c[1]+b[1])/2);
 }else{x+=b[0]-a[0];y+=b[1]-a[1];position()}
};
view.addEventListener('wheel',e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.002),e.clientX,e.clientY)},{passive:false});
modal.onkeydown=e=>{
 const d={ArrowLeft:[90,0],ArrowRight:[-90,0],ArrowUp:[0,90],ArrowDown:[0,-90]}[e.key];
 if(d){e.preventDefault();x+=d[0];y+=d[1];position()}
 if(e.key==='+'||e.key==='=')magnify(1.5);
 if(e.key==='-')magnify(1/1.5);
};
window.addEventListener('resize',()=>{if(modal.open)position()});
const watch=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)return;
 watch.disconnect();
 document.fonts.load('24px ValleyType','अम').catch(()=>[]).then(()=>{
  drawScene(scene);rendered=true;renderSmall();
  // The dialog and the thumbnail share a phase, even on repeated zooms.
  let previousT=0,previousModalT=0;
  YPInk.clock(open,t=>{
   if(!modal.open)animate(nowTime+t-previousT);
   previousT=t;
  },20);
  YPInk.clock(modal,t=>{
   if(modal.open)animate(nowTime+t-previousModalT);
   previousModalT=t;
  },20);
 });
},{rootMargin:'1400px 0px'});
watch.observe(open);
})();

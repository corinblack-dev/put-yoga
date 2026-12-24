// The landscape is a height field. Only letters reach the visible canvas.
(()=>{
 const {canvas,pick,rng,typeset}=YPInk;
 const W=1120,H=930,shore=548,mx=673,my=222,R=92;
 const {abs,sin,cos,exp,min,max,floor,hypot}=Math;
 const bell=u=>exp(-u*u);
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const rgb=(a,s)=>'rgb('+a.map(v=>min(255,Math.round(v*s))).join(',')+')';
 function mountain(points,roughness,random){
  const line=new Float32Array(W+1);
  function slope(x,y,u,v){
   if(u-x<2){line[x]=y;line[u]=v;return}
   const i=(u+x)>>1,h=(y+v)*.5+(random()-.5)*Math.pow(u-x,.76)*roughness;
   slope(x,y,i,h);slope(i,h,u,v);
  }
  for(let i=1;i<points.length;i++)slope(...points[i-1],...points[i]);
  return x=>line[min(W,max(0,Math.round(x)))];
 }
 function landscape(){
  const rand=rng(22537),b=canvas(W,H),g=b.getContext('2d');
  g.fillStyle='#020308';g.fillRect(0,0,W,H);
  const far=mountain([[0,318],[161,246],[393,301],[454,258],[521,319],[572,297],[627,348],[710,361],[811,297],[906,210],[1120,325]],1.67,rand);
  const peak=mountain([[0,326],[85,284],[142,301],[200,222],[219,232],[294,137],[374,232],[413,220],[521,345],[561,336],[652,402],[727,369],[788,332],[822,355],[927,270],[946,284],[1038,183],[1120,263]],1.27,rand);
  const foot=mountain([[0,306],[182,355],[336,446],[433,417],[569,476],[646,469],[762,421],[934,379],[1120,271]],1.11,rand);
  const trees=mountain([[0,368],[169,425],[360,494],[426,502],[562,534],[696,518],[830,485],[926,421],[1120,378]],.95,rand);
  const spruces=[];
  for(let x=0;x<W;x+=1+rand()*5){
   const h=(.27+rand()**3)*(.32+abs(x-620)/620)**2*58;
   spruces.push([x,trees(x)+3,h]);
  }
  function shade(x,y){
   const d=hypot(x-mx,y-my);
   const haze=bell(d/234);
   let tone=mix([8,13,31],[95,130,176],(y/shore)**1.55);
   tone=mix(tone,[255,192,103],.71*haze+.27*bell((d-R)/23));
   if(d<R)return [255,238+10*sin(x*.13),168+40*cos(y*.078)];
   if(y>far(x))tone=mix([85,104,161],[242,193,142],haze*.83);
   const depth=y-peak(x);
   if(depth>0){
    const toward=x<680?1:-1;
    const k=x+toward*(y-234)*.29+sin(y*.056+x*.025)*6+sin(y*.17+x*.036)*2;
    const wall=(peak(k+14)-peak(k-14))*toward;
    const facet=(peak(k+3)-peak(k-3))*toward;
    const sun=.5+.5*sin(k*.088+sin(k*.13)*1.3);
    const streak=.44*sun+.012*wall+.043*facet;
    tone=mix([30,42,82],[89,113,153],max(.02,min(1,.17+streak)));
    const snow=(343-y)/119-depth/148+.68*streak;
    if(snow>.52&&depth<120||depth<6&&y<359)
     tone=mix([94,129,187],[255,216,169],min(1,max(0,.27+streak*.67-depth/240)));
    tone=mix(tone,[251,174,107],haze*.48);
   }
   if(y>foot(x))tone=mix([24,37,67],[135,133,157],.14+.52*bell((y-494)/72)+.22*haze);
   if(y>trees(x))tone=mix([9,14,24],[38,54,76],rand()*.63+haze*.24);
   return tone;
  }
  const pitch=4.4;
  typeset(g,6.8);
  function mark(x,y,family,color,gain){
   g.fillStyle=rgb(color,gain);g.fillText(pick(family,rand()),x,y,5.84);
  }
  for(let j=1;j<shore;j+=pitch)for(let i=1;i<W;i+=pitch){
   let x=i+rand()*1.7,y=j+rand()*1.7;
   const moon=hypot(x-mx,y-my)<R;
   let tone=shade(x,y);
   if(!moon&&rand()<.003&&y<min(far(x),peak(x)))tone=[255,215,146];
   mark(x,y,moon?'moon':'sky',tone,moon?1.34+.3*rand():1.02+.83*rand());
   if(moon){g.fillStyle='rgba(255,215,140,.67)';g.fillText(pick('moon',rand()),x+2.2,y+2.4,5.84)}
  }
  for(const [x,y,h] of spruces){
   for(let v=0;v<h;v+=3.8)for(let k=0;k<=v*.09;k+=3.4){
    mark(x+(rand()-.5)*v*.39,y-h+v,'sky',[11,19,32],1+rand()*.75);
   }
  }
  // Lit windows and their vertical reflections on the far bank.
  const fires=Array.from({length:48},()=>[rand()>.42?935+rand()*93:230+rand()*63,515+21*rand(),.32+rand()*.68]);
  for(const [x,y,p] of fires)mark(x,y,'sky',[255,149,48],1.53*p);
  const stars=[];
  for(let j=shore;j<H;j+=pitch)for(let i=1;i<W;i+=pitch){
   const x=i+rand()*2,y=j+rand()*1.6,v=y-shore,a=v/(H-shore);
   const wind=sin(y*.43+sin(x*.018))*.45+.45*sin(y*.153+x*.003)+.1*sin(x*.09);
   const u=x+(4+27*a)*wind;
   let tone=shade(u,max(0,shore-v*1.03+wind*13));
   tone=mix(tone,[15,29,53],.38+a*.34);
   const dx=u-mx-13*sin(y*.078);
   const path=bell(dx/(36+93*a))*(.12+(.5+.5*wind)**3*.89);
   const disk=bell(dx/(44+a*68))*bell((v-286)/84)*(.45+.5*wind);
   let light=min(1,path+disk);
   for(const [fx,fy,p] of fires)if(abs(fx-u)<7)light=max(light,.62*p*bell((v+fy-shore)/48)*rand());
   tone=mix(tone,[255,191+light*44,129+light*37],light);
   const gain=(.82+rand()*.88)*(1-.32*a**3);
   mark(x,y,'water',tone,gain);
   if(light>.21&&rand()<.38)stars.push([x,y,pick('water',rand()),light]);
  }
  // One overhanging bough with pointed leaves.
  const branch=(x,y,len,angle,n)=>{
   let xx=x,yy=y;
   for(let k=0;k<len;k+=3){
    const d=angle+.21*sin(k/len*5);
    xx+=3*cos(d);yy+=3*sin(d);
    for(let i=0;i<1+n*.7;i++)mark(xx+rand()*n*1.1,yy+rand()*n*3,'sky',[84,57,38],.35+rand()*.75);
    if(k>len*.34&&n>0&&k%33===0)branch(xx,yy,len*(.34+rand()*.18),d+(rand()>.55?-.91:.82),n-1);
    if(n===0&&rand()<.49){
     const u=xx+rand()*12,v=yy+rand()*13,c=rand();
     for(let q=0;q<7;q++)mark(u+rand()*9+q*.5,v+q*2.7,'sky',[192,129,52],c*(1.5-q*.14));
    }
   }
  };
  branch(-23,157,200,-.68,3);branch(-17,88,157,-.27,2);
  return {b,stars};
 }
 // Stillness returns once the last crest has passed.
 const surface=document.querySelector('#touchWater'),pond=document.querySelector('#lake'),ctx=pond.getContext('2d');
 let onset=null,px=mx,py=704,now=0,refresh,ink;
 function calm(){surface.classList.remove('rippling');onset=null}
 function paint(t,paused){
  now=t;let age=onset===null?0:t-onset;
  if(age>6.4)calm();
  const power=onset===null?0:paused?.67:(1-age/6.4)**1.45;
  if(paused)age=.92;
  const radius=age*136;
  ctx.drawImage(ink.b,0,0);
  typeset(ctx,6.8);
  if(power){
   // Slice just the water. Displace each patch according to the radial wavefront.
   for(let y=shore+4;y<H;y+=6){
    const dy=(y-py)*2.65;if(abs(dy)>radius+96)continue;
    for(let x=0;x<W;x+=20){
     const dx=x-px,d=hypot(dx,dy),diff=d-radius;
     if(diff>96||diff< -281)continue;
     const a=power*bell((diff+50)/102)*sin(diff*.086);
     const shift=9*a*dx/(d+1),rise=4*a*dy/(d+1);
     ctx.drawImage(ink.b,x+shift,y+rise,20,6,x,y,20,6);
    }
   }
  }
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='#ffdc96';
  for(const [x,y,sign,b] of ink.stars){
   ctx.globalAlpha=b*.38*(.5+.5*cos(y*.235+x*.033+t*1.65))**3;
   ctx.fillText(sign,x+3*sin(y*.14+t*.9),y);
  }
  if(power)typeset(ctx,8.5);
  if(power)for(let i=0;i<4;i++){
   const r=radius-i*47;if(r<3)continue;
   for(let a=0;a<6.28;a+=5.8/r){
    const x=px+r*cos(a),y=py+r*sin(a)*.377;
    if(y<shore||x<0||x>W)continue;
    ctx.globalAlpha=min(1,power*(1.17-.22*i))*(.72+.28*sin(x*.032+a));
    ctx.fillText(YPInk.set.water[i%2],x,y);
   }
  }
  ctx.restore();
 }
 const observer=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting)return;observer.disconnect();
  YPInk.fonts.then(()=>{
   ink=landscape();refresh=YPInk.clock(pond,paint,22);
   surface.onclick=e=>{
    if(EDIT)return;
    if(onset!==null){calm();refresh();return}
    const rect=pond.getBoundingClientRect();
    px=e.detail?W*(e.clientX-rect.left)/rect.width:mx;
    py=e.detail?H*(e.clientY-rect.top)/rect.height:713;
    if(py<shore||e.target.tagName==='SPAN'){px=mx;py=713}
    onset=now;surface.classList.add('rippling');refresh();
   };
  });
 },{rootMargin:'650px 0px'});
 observer.observe(surface);
})();

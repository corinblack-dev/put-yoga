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
  return {b,reflect:water(shade,fires)};
 }
 // Trace the mirrored shore and moon on the water plane. The light field
 // is visible only through the ink of ज and ल, including in the wave crests.
 function water(shade,fires){
  const level=474,focus=875,ref=244,rows=H-shore;
  const nx=320,ny=128,dx=W/nx,dy=rows/ny;
  const paper=canvas(W,rows),p=paper.getContext('2d');
  const wash=canvas(nx,ny),q=wash.getContext('2d');
  const plane=canvas(W,rows),out=plane.getContext('2d');
  const pixels=q.createImageData(nx,ny),rgba=pixels.data;
  const rand=rng(9812);
  typeset(p,6.8);p.fillStyle='#fff';
  for(let y=1;y<rows;y+=4.4)for(let x=0;x<W;x+=4.4){
   p.globalAlpha=.72+.28*rand();
   p.fillText(pick('water',rand()),x+rand()*1.7,y+rand()*1.55,5.84);
  }
  // Sample the mountains and the lights once. Keep the specular moon separate.
  const scene=new Uint8ClampedArray(nx*ny*3);
  const surfaceDepth=new Float32Array(ny),scales=new Float32Array(ny);
  const path=new Float32Array(nx*ny);
  for(let j=0;j<ny;j++){
   const h=(j+.5)*dy;
   scales[j]=ref/(shore+h-level);
   surfaceDepth[j]=focus*scales[j];
   for(let i=0;i<nx;i++){
    const x=(i+.5)*dx,k=j*nx+i;
    let [r,g,b]=shade(x,shore-h);
    if(hypot(x-mx,shore-h-my)<R+8){r=117;g=102;b=78}
    const fade=.96-.65*h/rows;
    const gain=fade*(.72+.25*rand());
    let fire=0;
    if(h<125)for(const [fx,fy,s] of fires)if(abs(fx-x)<11)
     fire+=.46*s*bell((fx-x)/3.3)*bell((fy+h-shore)/28);
    scene[k*3]=r*gain+fire*220;
    scene[k*3+1]=g*gain+fire*134;
    scene[k*3+2]=b*gain+fire*54;
    path[k]=.8+.2*rand();
   }
  }
  const mirror=2*level-my;
  return function draw(ctx,t,age,px,py){
   const active=age>0&&age<6.4;
   const hitScale=ref/(py-level),cx=(px-W/2)*hitScale,cz=focus*hitScale;
   const radius=age*168,amp=active?min(1,age*10)*(1-age/6.4)**1.17:0;
   // A travelling, dispersing wave packet. The projected radius varies with
   // depth. Local slope displaces the reflected scene and redirects moonlight.
   for(let j=0;j<ny;j++){
    const z=surfaceDepth[j],dz=z-cz,scale=scales[j],v=(j+.5)*dy;
    const y=shore+v,depth=v/rows;
    const row=sin(z*.086+t*1.35),row2=cos(z*.037-t*.85);
    const live=active&&abs(dz)<radius+65;
    for(let i=0;i<nx;i++){
     const x=(i+.5)*dx,k=j*nx+i;
     let sx=0,sy=0,crest=0;
     if(live){
      const du=(x-W/2)*scale-cx,d=Math.sqrt(du*du+dz*dz),front=d-radius;
      if(front<60&&front> -260){
       const packet=bell((front+42)/(front>0?42:93));
       const slope=amp*packet*sin(.109*front-.00014*front*front)*min(1,d/14)/(1+d*.0016);
       sx=slope*du/(d+.001);sy=slope*dz/(d+.001);crest=slope;
      }
     }
     const wind=.42*sin(x*.016+row+z*.064+t*1.48)+.32*sin(z*.133-x*.009-t*1.24)+.26*row2;
     const u=x+wind*(4+16*depth)+sx*51;
     const h=v+(wind*11+sy*91)*min(1,v/18);
     const id=(min(ny-1,max(0,floor(h/dy)))*nx+min(nx-1,max(0,floor(u/dx))))*3;
     const cross=u-mx+7*row2;
     const glint=wind+.26*row+sy*1.78;
     const axis=bell(cross/(35+75*depth));
     const highlight=bell((y-mirror-glint*124)/41);
     const lane=bell((y-mirror-glint*305)/76);
     const moon=axis*(.13+1.23*highlight+.64*lane)*(.35+depth)*path[k];
     const sky=(.65+depth*.28)*(1+.12*wind+crest*.48);
     const edge=max(0,crest)*(.37+.63*abs(sy))*(.72+wind*.21);
     const light=moon*(1+max(0,sy)*1.3);
     rgba[4*k]=scene[id]*sky+13+edge*115+light*266;
     rgba[4*k+1]=scene[id+1]*sky+23+edge*149+light*196;
     rgba[4*k+2]=scene[id+2]*sky+42+edge*182+light*102;
     rgba[4*k+3]=255;
    }
   }
   q.putImageData(pixels,0,0);
   out.globalCompositeOperation='copy';out.drawImage(paper,0,0);
   out.globalCompositeOperation='source-in';out.drawImage(wash,0,0,W,rows);
   ctx.drawImage(plane,0,shore);
  };
 }
 // Stillness returns once the last crest has passed.
 const surface=document.querySelector('#touchWater'),pond=document.querySelector('#lake'),ctx=pond.getContext('2d');
 let onset=null,px=mx,py=704,now=0,refresh,ink;
 function calm(){surface.classList.remove('rippling');onset=null}
 function paint(t,paused){
  now=t;let age=onset===null?0:t-onset;
  if(age>6.4)calm();
  ctx.drawImage(ink.b,0,0);
  ink.reflect(ctx,t,onset===null?0:paused?.78:age,px,py);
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
    py=e.detail?H*(e.clientY-rect.top)/rect.height:727;
    if(py<shore||e.target.tagName==='SPAN'){px=mx;py=727}
    onset=now;surface.classList.add('rippling');refresh();
   };
  });
 },{rootMargin:'650px 0px'});
 observer.observe(surface);
})();

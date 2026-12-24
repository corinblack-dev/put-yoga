// The Sanskrit vocabulary is also the source of the public, bilingual key.
// Each akshara is kept intact. Standalone consonants are drawn from the same words.
const YPInk=(()=>{
 const words={
  shiva:['शि व','Шива','Shiva'],shakti:['श क्ति','Шакти','Shakti'],
  dhyana:['ध्या न','созерцание','meditation'],dharana:['धा र णा','сосредоточение','concentration'],drishti:['दृ ष्टि','взгляд','gaze'],
  sakshi:['सा क्षी','свидетель','witness'],moksha:['मो क्ष','освобождение','liberation'],
  guru:['गु रु','учитель','teacher'],acharya:['आ चा र्य','наставник','guide'],karuna:['क रु णा','сострадание','compassion'],
  hand:['ह स्त','рука','hand'],staff:['द ण्ड','посох','staff'],mala:['मा ला','чётки','prayer beads'],
  moon:['च न्द्र','луна','moon'],water:['ज ल','вода','water']
 };
 const groups={origin:['shiva','shakti'],pose:['dhyana','dharana','drishti'],human:['sakshi','moksha'],teacher:['guru','acharya','karuna'],moon:['moon'],water:['water']};
 const word=k=>words[k][0].replaceAll(' ','');
 const pieces=k=>words[k][0].split(' ');
 const pool=keys=>[...new Set([...keys.flatMap(pieces),...[...keys.map(word).join('')].filter(s=>/[ऄ-ह]/u.test(s))])];
 const set=Object.fromEntries(Object.entries(groups).map(([k,keys])=>[k,pool(keys)]));
 set.sky=[...'अआइईउऊऋॠऌॡएऐओऔकखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह','अं','अः'];
 for(const key of ['hand','staff','mala'])set[key]=pool([...groups.teacher,key]);
 const pick=(family,n)=>set[family][Math.floor(n*set[family].length)];
 const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
 // Shape at a large point size, then use an optical width limit to keep conjuncts legible.
 function typeset(ctx,size){
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=size+'px ValleyType';
 }
 function clock(element,draw,fps=20){
  const button=document.querySelector('#motion');
  let active=false,raf=0,last=0,age=0;
  function paint(now){
   raf=0;if(!active||document.hidden)return;
   const paused=button.dataset.paused==='true';
   if(!last||now-last>=1000/fps||paused){
    if(last&&!paused)age+=Math.min(.125,(now-last)/1000);
    last=now;draw(age,paused);
   }
   if(!paused)raf=requestAnimationFrame(paint);
  }
  function refresh(){last=0;if(!raf&&active&&!document.hidden)raf=requestAnimationFrame(paint)}
  new IntersectionObserver(([e])=>{active=e.isIntersecting;refresh()}).observe(element);
  new MutationObserver(refresh).observe(button,{attributes:true,attributeFilter:['data-paused']});
  document.addEventListener('visibilitychange',refresh);window.addEventListener('pageshow',refresh);
  return refresh;
 }
 const fonts=document.fonts.load('30px ValleyType','ध्यान दृष्टि शिव शक्ति गुरु').catch(()=>[]);
 return {word,words,groups,set,pick,rng,canvas,typeset,clock,fonts};
})();

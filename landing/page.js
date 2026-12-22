const REPO={owner:'corinblack-dev',repo:'put-yoga',path:'landing/content.json',branch:'main'};
const PASS='d313169be066b1fc542122915bc3394e67df9e28bd734ecc46942506ac36219e';
let C=null,LANG='ru',EDIT=false;
const $=s=>document.querySelector(s);
const get=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const set=(o,p,v)=>{const ks=p.split('.');let a=o;for(let i=0;i<ks.length-1;i++)a=a[ks[i]];a[ks[ks.length-1]]=v;};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={get:k=>{try{return localStorage.getItem(k);}catch(e){return null;}},set:(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}},del:k=>{try{localStorage.removeItem(k);}catch(e){}}};
function toast(t,ms){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),ms||2600);}
const ST={ru:{done:'готово',now:'сейчас',next:'дальше'},en:{done:'done',now:'now',next:'next'}};
/* ===== админка: Ctrl/Cmd+Shift+K или 5 касаний по ॐ в шапке ===== */
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');}
function askPass(){modal(`<h3>Вход</h3><label>Пароль<input id="pw" type="password" autocomplete="current-password"></label>`,async m=>{const v=m.querySelector('#pw').value.trim();
  const cap=v.charAt(0).toUpperCase()+v.slice(1).toLowerCase();if(await sha(v)===PASS||await sha(cap)===PASS){LS.set('py.admin','1');openAdmin();}else toast('Неверный пароль');},'Войти');setTimeout(()=>{const p=$('#pw');p&&p.focus();},50);}
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.code==='KeyK'){e.preventDefault();EDIT?closeAdmin():askPass();}});
let taps=[];$('#logo').addEventListener('click',()=>{const n=Date.now();taps=taps.filter(x=>n-x<2000);taps.push(n);if(taps.length>=5){taps=[];if(!EDIT)askPass();}});

function saveDraft(){LS.set('yp.woven.draft',JSON.stringify(C));const s=$('#admSt');if(s)s.textContent='черновик сохранён';}
function enableEditing(){document.querySelectorAll('[data-k]').forEach(el=>{el.contentEditable='true';el.spellcheck=true;
  const a=el.closest('a');if(a){a.dataset.href=a.getAttribute('href');a.removeAttribute('href');}
  el.oninput=()=>{const v=el.innerText.replace(/\n+$/,'');set(C[LANG],el.dataset.k,v);document.querySelectorAll(`[data-k="${el.dataset.k}"]`).forEach(o=>{if(o!==el)o.textContent=v;});saveDraft();};
  el.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!['P','SPAN'].includes(el.tagName)){e.preventDefault();el.blur();}};});}
function disableEditing(){document.querySelectorAll('[data-k]').forEach(el=>{el.contentEditable='false';el.oninput=null;el.onkeydown=null;});document.querySelectorAll('a[data-href]').forEach(a=>{a.setAttribute('href',a.dataset.href);delete a.dataset.href;});}

function openAdmin(silent){EDIT=true;document.body.classList.add('edit');
  if(!$('#adm')){const d=document.createElement('div');d.id='adm';d.innerHTML=`<span class="st">Редактирование</span>
    <button data-a="lang">RU / EN</button><button data-a="road">Дорожная карта</button><button data-a="links">Ссылки и донаты</button>
    <button data-a="save" class="pri">Опубликовать</button><button data-a="dl">Скачать JSON</button><button data-a="reset">Сбросить</button><button data-a="exit">Выйти</button><span class="st" id="admSt"></span>`;
    document.body.appendChild(d);d.onclick=e=>{const a=e.target.dataset.a;if(!a)return;({lang:()=>setLang(LANG==='ru'?'en':'ru'),road:roadModal,links:linksModal,save:publish,dl:download,reset:resetDraft,exit:closeAdmin})[a]();};}
  render();if(!silent)toast('Режим редактирования. Нажми на любой текст, чтобы изменить его.',3500);}
function closeAdmin(){EDIT=false;document.body.classList.remove('edit');LS.del('py.admin');const d=$('#adm');d&&d.remove();disableEditing();render();toast('Редактирование выключено');}
function resetDraft(){if(!confirm('Сбросить несохранённые правки и вернуть опубликованную версию?'))return;LS.del('yp.woven.draft');fetch('content.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{C=j;render();toast('Черновик сброшен');});}
function download(){const b=new Blob([JSON.stringify(C,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='content.json';a.click();}
function modal(html,onOk,okText){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="card">${html}<div class="row"><button data-x>Отмена</button><button class="pri" data-ok>${okText||'Готово'}</button></div></div>`;document.body.appendChild(m);
  const ok=()=>{onOk(m);m.remove();};m.querySelector('[data-x]').onclick=()=>m.remove();m.querySelector('[data-ok]').onclick=ok;
  m.onclick=e=>{if(e.target===m)m.remove();};m.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){e.preventDefault();ok();}if(e.key==='Escape')m.remove();};return m;}

function linksModal(){const L=C.links,d=L.donate||(L.donate=[]);while(d.length<3)d.push({label:'',url:''});
  modal(`<h3>Ссылки и донаты</h3>
  <label>Telegram<input id="l_tg" value="${esc(L.telegram)}" placeholder="https://t.me/..."></label>
  <label>Instagram<input id="l_ig" value="${esc(L.instagram)}" placeholder="https://instagram.com/..."></label>
  <label>Адрес формы вайтлиста (Formspree)<input id="l_fs" value="${esc(L.formspree)}" placeholder="https://formspree.io/f/..."></label>
  <label>Ссылка на политику обработки данных<input id="l_privacy" value="${esc(L.privacy)}" placeholder="https://"></label>
  <p class="hint">Кнопки поддержки: название и ссылка. Кнопки без ссылки не показываются.</p>
  ${d.map((x,i)=>`<div style="display:grid;grid-template-columns:1fr 1.6fr;gap:8px"><label>Название ${i+1}<input id="d_l${i}" value="${esc(x.label)}"></label><label>Ссылка ${i+1}<input id="d_u${i}" value="${esc(x.url)}" placeholder="https://..."></label></div>`).join('')}`,
  m=>{L.telegram=m.querySelector('#l_tg').value.trim();L.instagram=m.querySelector('#l_ig').value.trim();L.formspree=m.querySelector('#l_fs').value.trim();L.privacy=m.querySelector('#l_privacy').value.trim();
    d.forEach((x,i)=>{x.label=m.querySelector('#d_l'+i).value.trim();x.url=m.querySelector('#d_u'+i).value.trim();});saveDraft();render();});}

function roadModal(){
  const draw=m=>{m.querySelector('#rl').innerHTML=C.ru.roadmap.items.map((_,i)=>`<div class="ri" data-i="${i}"><div class="tools"><select data-f="st">${['done','now','next'].map(s=>`<option value="${s}" ${C.roadmapStatus[i]===s?'selected':''}>${ST.ru[s]}</option>`).join('')}</select>
      <button class="mini" data-f="up">↑</button><button class="mini" data-f="dn">↓</button><button class="mini" data-f="rm">удалить</button></div>
      <label>Название (RU)<input data-f="rt" value="${esc(C.ru.roadmap.items[i].t)}"></label><label>Описание (RU)<textarea data-f="rd">${esc(C.ru.roadmap.items[i].d)}</textarea></label>
      <label>Title (EN)<input data-f="et" value="${esc((C.en.roadmap.items[i]||{}).t)}"></label><label>Description (EN)<textarea data-f="ed">${esc((C.en.roadmap.items[i]||{}).d)}</textarea></label></div>`).join('');};
  const sync=m=>m.querySelectorAll('.ri').forEach(r=>{const i=+r.dataset.i;C.roadmapStatus[i]=r.querySelector('[data-f=st]').value;C.ru.roadmap.items[i]={t:r.querySelector('[data-f=rt]').value,d:r.querySelector('[data-f=rd]').value};C.en.roadmap.items[i]={t:r.querySelector('[data-f=et]').value,d:r.querySelector('[data-f=ed]').value};});
  const m=modal(`<h3>Дорожная карта</h3><p class="hint">Этапы идут сверху вниз. Статус: готово, сейчас, дальше.</p><div id="rl"></div><button class="mini" id="radd">+ этап</button>`,mm=>{sync(mm);saveDraft();render();});
  draw(m);
  const mv=(i,j)=>{for(const a of [C.ru.roadmap.items,C.en.roadmap.items,C.roadmapStatus]){const t=a[i];a[i]=a[j];a[j]=t;}};
  m.querySelector('#rl').onclick=e=>{const f=e.target.dataset.f;if(!['up','dn','rm'].includes(f))return;sync(m);const i=+e.target.closest('.ri').dataset.i,n=C.ru.roadmap.items.length;
    if(f==='up'&&i>0)mv(i,i-1);if(f==='dn'&&i<n-1)mv(i,i+1);if(f==='rm'&&confirm('Удалить этап?')){C.ru.roadmap.items.splice(i,1);C.en.roadmap.items.splice(i,1);C.roadmapStatus.splice(i,1);}draw(m);};
  m.querySelector('#radd').onclick=()=>{sync(m);C.ru.roadmap.items.push({t:'Новый этап',d:''});C.en.roadmap.items.push({t:'New stage',d:''});C.roadmapStatus.push('next');draw(m);};
}

function b64(str){const bytes=new TextEncoder().encode(str);let bin='';for(let i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));return btoa(bin);}
async function publish(){
  const tok=LS.get('py.ghtoken');
  if(!tok){modal(`<h3>Ключ GitHub</h3><p class="hint">Чтобы правки увидели все, странице нужен ключ доступа к репозиторию. Он хранится только в этом браузере и вводится один раз.<br><br>
    github.com → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.<br>Repository access: Only select repositories → <b>put-yoga</b>.<br>Permissions → Contents: <b>Read and write</b>.<br>Скопируй ключ и вставь сюда.</p>
    <label>Ключ<input id="tk" placeholder="github_pat_..."></label>`,m=>{const v=m.querySelector('#tk').value.trim();if(v){LS.set('py.ghtoken',v);publish();}},'Сохранить ключ');return;}
  const st=$('#admSt');st.textContent='публикую…';
  const api=`https://api.github.com/repos/${REPO.owner}/${REPO.repo}/contents/${REPO.path}`,H={'Authorization':'Bearer '+tok,'Accept':'application/vnd.github+json'};
  try{
    const g=await fetch(api+'?ref='+REPO.branch+'&t='+Date.now(),{headers:H,cache:'no-store'});
    if(g.status===401||g.status===403){LS.del('py.ghtoken');throw new Error('ключ не подошёл, введи его заново');}
    const cur=g.ok?(await g.json()).sha:undefined;
    const r=await fetch(api,{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},H),body:JSON.stringify({message:'Правки лендинга из админки',content:b64(JSON.stringify(C,null,1)),sha:cur,branch:REPO.branch})});
    if(!r.ok)throw new Error('GitHub ответил '+r.status);
    LS.del('yp.woven.draft');st.textContent='опубликовано';toast('Опубликовано. На сайте обновится через 1–2 минуты.',4500);
  }catch(e){st.textContent='ошибка';toast('Не получилось: '+e.message+'. Можно скачать JSON.',5500);}
}

const all=s=>Array.from(document.querySelectorAll(s));
let selected=-1, expanded=false;
function region(){
 $('#stream').dataset.active=selected;
 all('.path').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selected)));
 const story=$('#story');
 story.replaceChildren();
 for(const key of (selected<0?['manifest.12','manifest.13']:['paths.'+selected+'.2'])){
  const p=document.createElement('p');p.dataset.k=key;p.textContent=get(C[LANG],key);story.append(p);
 }
 document.dispatchEvent(new Event('pathchange'));
}
function expand(on){
 expanded=on;
 $('#full').hidden=!on;
 $('#expand').setAttribute('aria-expanded',String(on));
 $('#expand span').dataset.k=on?'less':'more';
 $('#expand span').textContent=C[LANG][on?'less':'more'];
}
function link(where,url,label){
 if(!label||!url||!(/^(https:\/\/|\.\.\/whitelist\/)/.test(url)))return;
 const a=document.createElement('a');a.textContent=label;a.href=url;
 a.rel='noopener noreferrer';a.target='_blank';$(where).append(a);
}
function render(){
 const T=C[LANG],links=C.links;
 document.documentElement.lang=LANG;
 document.title='YOGAPATH — '+T.motto;
 $('#figure').setAttribute('aria-label',LANG==='ru'?'Медитирующая фигура из знаков деванагари':'Meditating figure woven from Devanagari signs');
 $('#stages').innerHTML=T.roadmap.items.map((item,i)=>'<div class="stage"><small>'+esc(ST[LANG][C.roadmapStatus[i]])+'</small><h3 data-k="roadmap.items.'+i+'.t"></h3><p data-k="roadmap.items.'+i+'.d"></p></div>').join('');
 all('[data-k]').forEach(n=>n.textContent=get(T,n.dataset.k)??'');
 all('.lang button').forEach(el=>{
  const active=el.dataset.set===LANG;el.setAttribute('aria-pressed',String(active));el.classList.toggle('on',active);
 });
 $('#social').replaceChildren();$('#links').replaceChildren();
 link('#social',links.telegram,T.channel);link('#social',links.instagram,'Instagram');
 if(links.formspree?.startsWith('https://')&&links.privacy?.startsWith('https://'))link('#links','../whitelist/?lang='+LANG,T.join);
 for(const d of links.donate||[])link('#links',d.url,d.label);
 menu(false);region();expand(expanded);
 document.dispatchEvent(new Event('language'));
 if(EDIT)enableEditing();
}
function menu(on){
 $('#nav').classList.toggle('open',on);$('#burger').setAttribute('aria-expanded',String(on));
 $('#burger').setAttribute('aria-label',C?.[LANG]?.[on?'close':'menu']||'Меню');
}
function setLang(l){
 LANG=l;LS.set('py.lang',l);
 const u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u);render()
}
all('.lang button').forEach(b=>b.onclick=()=>{if(C)setLang(b.dataset.set)});
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#burger').focus()}});
all('.path').forEach((b,i)=>b.onclick=e=>{
 if(!C||EDIT&&e.target.isContentEditable)return;
 selected=selected===i?-1:i;region();if(EDIT)enableEditing();
});
$('#expand').onclick=()=>{
 if(!C||EDIT)return;
 expand(!expanded);
 if(!expanded)$('#manifest').scrollIntoView();else $('#full').scrollIntoView({block:'start'});
};
all('.copy').forEach(b=>b.onclick=async()=>{
 if(!C||EDIT)return;
 const url=new URL(b.dataset.share==='game'?'../novella/':'./?lang='+LANG+'#manifest',location.href).href;
 try{await navigator.clipboard.writeText(url);toast(C[LANG].copied)}
 catch{window.prompt(C[LANG].copy,url)}
});
async function load(){
 let draft;
 try{draft=JSON.parse(LS.get('yp.woven.draft'))}catch{}
 try{C=await (await fetch('content.json?'+Date.now(),{cache:'no-store'})).json()}catch{}
 if(draft?.edition==='woven'&&LS.get('py.admin')==='1')C=draft;
 if(C?.edition!=='woven'){
  
  C={"edition":"woven","links":{"telegram":"https://t.me/ikaruneshvari","instagram":"","formspree":"","donate":[{"label":"Buy Me a Coffee","url":""},{"label":"Boosty","url":""},{"label":"","url":""}]},"roadmapStatus":["done","now","next"],"ru":{"nav":["Пролог","Воплощения","Манифест","О проекте"],"play":"Начать пролог","read":"Читать манифест","motto":"Мир откликается тебе","hero":"Интерактивная новелла о йоге","title":"Сотворить вселенную","intro":"В YOGAPATH ты участвуешь в сотворении мира. Сначала у тебя есть только голос или прикосновение. Чуть позже тебе предстоит выбрать, кем войти в этот мир.","steps":[["Звучание","Веди звук от «А» через «У» к «М». Если хочется играть в тишине, выбери «Касанием» и удерживай знак."],["Пауза","Звук исчезает. На мгновение остаётся вибрация. Дай ей стихнуть."],["Пять стихий","Коснись экрана. С каждым касанием сквозь ткань знаков проходит новая волна цвета. Так проявляются пространство, воздух, огонь, вода и земля."]],"question":"Кем ты придёшь в мир?","directions":"Коснись ленты, чтобы узнать о ней. Сам выбор ты сделаешь в прологе.","paths":[["Человек","Среди людей","Каково прожить жизнь другого человека? Войти в дом, где тебя ждут, и услышать, каким именем тебя зовут."],["Природа","Жизнь вдали от человека","Что ты почувствуешь раньше — перемену ветра или то, как всё вокруг вдруг стихло?"],["Сказания","Мир древних преданий","Вода хранит память. Здесь древняя история может оказаться частью твоей собственной."],["Неведомое","Выйти за пределы","Ты уже здесь. Пока у тебя нет ни имени, ни знакомых очертаний. Как мир узнает о тебе?"]],"manifest":["Мир откликается тебе.","До появления света не существовало даже темноты.","И всё же — нечто было готово откликнуться.","Едва различимый импульс нарушил неподвижность. Из него родилось первое движение.","А теперь нужен твой голос. Или прикосновение.","Ты тянешь «А». Звук меняется, переходит в «У», смыкается в «М». Когда губы уже сомкнуты, ты ещё чувствуешь вибрацию.","Побудь здесь, пока и она не исчезнет.","Один знак касается другого. Между ними впервые возникает расстояние. Пространство, воздух, огонь, вода, земля. У мира появляются очертания. А у тебя?","Ты можешь прийти в человеческом облике. Почувствовать жизнь среди других людей, столкнуться с их решениями, отношениями и противоречиями.","Или оказаться частью мира природы — воспринимать происходящее через движение, инстинкты и ритмы жизни, не похожие на человеческие.","Или войти в мифологический мир, в котором память, вода и древние истории переплетаются, а знакомые границы возможного меняются.","А может быть, твоё присутствие проявится совсем иначе — не в привычном облике, а как нечто, чему пока невозможно дать имя.","Каждое воплощение — самостоятельная история.","И ничто не объясняет тебе заранее, кем ты должен стать.","Мир меняется от твоего присутствия.","Сказанное слово. Совершённое действие. Внимание к другому существу. Решение вмешаться или остановиться.","Всё оставляет след.","Через эти встречи мы исследуем философию и традиции йоги. Не как перечень правил, которые необходимо заучить, а как живые вопросы, возникающие внутри истории.","Что означает ненасилие, когда наши действия неизбежно затрагивают других?","Где проходит граница между намерением и последствием?","Можно ли услышать то, что прежде заглушало собственное звучание?","Здесь нет счётчика духовного превосходства.","Мы не предлагаем соревноваться в осознанности или искать единственный правильный способ существования.","Иногда ты будешь двигаться.","Иногда — выбирать.","Иногда — дышать, звучать или наблюдать.","А иногда важнейшим действием станет пауза.","Мир YOGAPATH соткан из мельчайших знаков. Они соединяются в линии, фигуры, существ, пейзажи и целые пространства. В них скрываются истории, которые открываются постепенно.","Эту вселенную вдохновляют йогические тексты, философские традиции, мифология и искусство. Мы исследуем их с уважением, сохраняя различие между первоисточниками и авторским художественным прочтением.","YOGAPATH не обещает сделать тебя другим человеком.","Она предлагает войти в историю и заметить, как ты встречаешься с миром.","Практика и есть игра.","Мир соткан из знаков.","Без спешки.","YOGAPATH — an independent world by Karuneshvari."],"more":"Читать целиком","less":"Свернуть манифест","copy":"Скопировать ссылку","copied":"Ссылка скопирована","source":"Традиция и авторский замысел","origin":"В прологе Шива назван сознанием, а Шакти — силами его проявления. Так мы вводим вопрос о том, как из неподвижности возникает действие. Движение знаков и ответ мира на прикосновение — наше художественное прочтение этой встречи.","roadmap":{"heading":"Где мы сейчас","items":[{"t":"Пролог открыт","d":"Можно пройти весь путь от заставки до выбора воплощения. Здесь заканчивается доступный фрагмент."},{"t":"Первая история","d":"Мы работаем над тем, как человек впервые увидит мир и встретится с другими людьми."},{"t":"Ранний доступ","d":"Запись на следующий тест пока закрыта. Пролог уже можно пройти без регистрации."}]},"support":"Поддержать проект","share":"Поделиться прологом","author":"Автор проекта — Карина Карунешвари","channel":"Телеграм автора","join":"Присоединиться к первым игрокам","archive":"Первый прототип · архив","back":"К началу","close":"Закрыть","menu":"Меню"},"en":{"nav":["Prologue","Incarnations","Manifesto","About"],"play":"Play in Russian","read":"Read the manifesto","motto":"The world responds to you","hero":"An interactive story about yoga","title":"Create a universe","intro":"In YOGAPATH, you take part in the creation of a world. At first, all you have is your voice or your touch. Soon you’ll choose how to enter that world.","steps":[["Sound","Let the sound move from A through U to M. To play in silence, choose “Касанием” (touch) and hold the sign."],["The pause","The sound fades. For a moment you can still feel the vibration. Give it time to settle."],["Five elements","Tap the screen. Each touch sends a new wave of colour through the woven signs. Space, air, fire, water and earth emerge."]],"question":"How will you enter the world?","directions":"Touch a ribbon to explore it. You’ll make your choice in the prologue.","paths":[["Human","Among people","What is it like to live another person’s life? To walk into a home where someone is waiting and hear the name they call you."],["Nature","Far from human life","What will you notice first? A change in the wind, or the sudden stillness all around you?"],["Legends","Ancient stories","Water remembers. Here, an ancient story may turn out to be part of your own."],["The unknown","Beyond familiar limits","You are already here. You have no name yet, no familiar shape. How will the world know you?"]],"manifest":["The world responds to you.","Before light appeared, even darkness did not exist.","And yet something was ready to respond.","A barely perceptible impulse disturbed the stillness. From it came the first movement.","Now the world needs your voice. Or your touch.","You sustain an A. It becomes a U and closes into an M. Your lips are together and you can still feel the vibration.","Stay here until that, too, fades.","One sign touches another. For the first time, there is a distance between them. Space, air, fire, water, earth. The world is taking shape. What about you?","You might arrive in human form. You might live among others and come up against their decisions, relationships and contradictions.","Or you might become part of the natural world, sensing it through movement, instinct and rhythms of life unlike our own.","Or enter a world of myth where memory, water and ancient stories intertwine, and the boundaries of what is possible shift.","Perhaps your presence will take an entirely different form, one that has no name yet.","Each incarnation is a story of its own.","Nothing tells you in advance who you should become.","Your presence changes the world.","A word spoken. An action taken. The attention you give another living being. A decision to intervene or to stop.","Everything leaves a trace.","Through these encounters we explore the philosophy and traditions of yoga. Questions come alive as the story unfolds.","What does nonviolence mean when our actions inevitably affect others?","Where is the boundary between intention and consequence?","Can you hear what the sound of your own voice once drowned out?","There is no spiritual score here.","We invite you to let go of competition and the search for a single right way to live.","Sometimes you will move.","Sometimes you will choose.","Sometimes you will breathe, make a sound or simply watch.","And sometimes the most important thing you do will be to pause.","The world of YOGAPATH is woven from tiny signs. They form lines, figures, beings, landscapes and entire spaces. Stories lie hidden in them, unfolding little by little.","Yogic texts, philosophical traditions, mythology and art inspire this universe. We explore them with care, distinguishing original sources from our artistic interpretations.","YOGAPATH makes no promise to turn you into someone else.","It invites you into a story to notice how you meet the world.","Practice is the game.","The world is woven from signs.","Take your time.","YOGAPATH — an independent world by Karuneshvari."],"more":"Read in full","less":"Close the manifesto","copy":"Copy link","copied":"Link copied","source":"Tradition and interpretation","origin":"The prologue introduces Shiva as consciousness and Shakti as the powers through which it manifests. How can action spring from stillness? The moving signs and the way the world responds to touch are our artistic interpretation of that encounter.","roadmap":{"heading":"Where we are","items":[{"t":"The prologue is open","d":"Play from the opening sequence up to the choice of incarnation. This is where the current version ends."},{"t":"The first story","d":"We’re working on a human being’s first glimpse of the world and their encounters with others."},{"t":"Early access","d":"Sign-ups for the next test are closed. You can play the prologue without registering."}]},"support":"Support the project","share":"Share the prologue","author":"Created by Karina Karuneshvari","channel":"Author’s Telegram","join":"Join the first players","archive":"First prototype · archive","back":"Back to top","close":"Close","menu":"Menu"}};
 }
 const lang=new URLSearchParams(location.search).get('lang')||LS.get('py.lang')||'ru';
 LANG=lang==='en'?'en':'ru';
 if(LS.get('py.admin')==='1')openAdmin(true);else render();
 const target=location.hash;
 if(['#manifest','#roadmap','#donate','#prologue','#world'].includes(target))$(target).scrollIntoView({behavior:'instant'});
 requestAnimationFrame(()=>document.documentElement.classList.add('ready'));
}
load();

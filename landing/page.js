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

function saveDraft(){LS.set('yp.threads.draft',JSON.stringify(C));const s=$('#admSt');if(s)s.textContent='черновик сохранён';}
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
function resetDraft(){if(!confirm('Сбросить несохранённые правки и вернуть опубликованную версию?'))return;LS.del('yp.threads.draft');fetch('content.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{C=j;render();toast('Черновик сброшен');});}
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
    LS.del('yp.threads.draft');st.textContent='опубликовано';toast('Опубликовано. На сайте обновится через 1–2 минуты.',4500);
  }catch(e){st.textContent='ошибка';toast('Не получилось: '+e.message+'. Можно скачать JSON.',5500);}
}

const all=s=>Array.from(document.querySelectorAll(s));
let selected=-1;
function region(){
 $('#stream').dataset.active=selected;
 all('.path').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selected)));
 const story=$('#story');
 story.replaceChildren();
 for(const key of (selected<0?['worldEnd.0','worldEnd.1']:['paths.'+selected+'.2'])){
  const p=document.createElement('p');p.dataset.k=key;p.textContent=get(C[LANG],key);story.append(p);
 }
 document.dispatchEvent(new Event('pathchange'));
}
function link(where,url,label){
 if(!label||!url||!(/^(https:\/\/|\.\.\/whitelist\/)/.test(url)))return;
 const a=document.createElement('a');a.textContent=label;a.href=url;
 a.rel='noopener noreferrer';a.target='_blank';$(where).append(a);
}
function render(){
 const T=C[LANG],links=C.links;
 document.documentElement.lang=LANG;
 document.title='YOGAPATH — '+T.tagline;
 all('[data-alt]').forEach(n=>{const label=T.alt[n.dataset.alt];if(n.tagName==='IMG')n.alt=label;else n.setAttribute('aria-label',label)});$('#openBook').setAttribute('aria-label','YOGAPATH · '+T.entry);
 $('#stages').innerHTML=T.roadmap.items.map((item,i)=>'<div class="stage"><small>'+esc(ST[LANG][C.roadmapStatus[i]])+'</small><h3 data-k="roadmap.items.'+i+'.t"></h3><p data-k="roadmap.items.'+i+'.d"></p></div>').join('');
 all('[data-k]').forEach(n=>n.textContent=get(T,n.dataset.k)??'');
 all('.lang button').forEach(el=>{
  const active=el.dataset.set===LANG;el.setAttribute('aria-pressed',String(active));el.classList.toggle('on',active);
 });
 $('#social').replaceChildren();$('#links').replaceChildren();
 const contact=msg=>links.telegram?.startsWith('https://t.me/')?links.telegram+'?text='+encodeURIComponent(msg):'';
 for(const d of links.donate||[])link('#links',d.url,d.label);
 if(!$('#links').childElementCount)link('#links',contact(T.support[2]),T.support[1]);
 link('#links',links.instagram,'Instagram');
 link('#links',links.telegram,'Telegram');
 if(links.formspree?.startsWith('https://')&&links.privacy?.startsWith('https://'))link('#social','../whitelist/?lang='+LANG,T.join);
 else link('#social',contact(T.support[4]),T.support[3]);
 menu(false);region();
 $('#less').setAttribute('aria-label',T.zoom[1]);$('#more').setAttribute('aria-label',T.zoom[0]);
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
all('.copy').forEach(b=>b.onclick=async()=>{
 if(!C||EDIT)return;
 const url=new URL(b.dataset.share==='game'?'../novella/':'./?lang='+LANG+'#manifest',location.href).href;
 try{await navigator.clipboard.writeText(url);toast(C[LANG].copied)}
 catch{window.prompt(C[LANG].copy,url)}
});
async function load(){
 let draft;
 try{draft=JSON.parse(LS.get('yp.threads.draft'))}catch{}
 try{C=await (await fetch('content.json?'+Date.now(),{cache:'no-store'})).json()}catch{}
 if(draft?.edition==='threads'&&LS.get('py.admin')==='1')C=draft;
 if(C?.edition!=='threads'||!C?.ru?.zoom){
  
  C={"edition":"threads","links":{"telegram":"https://t.me/ikaruneshvari","instagram":"https://www.instagram.com/ikaruneshvari/","formspree":"","donate":[{"label":"Buy Me a Coffee","url":""},{"label":"Boosty","url":""},{"label":"","url":""}],"privacy":""},"roadmapStatus":["done","now","next"],"ru":{"nav":["Манифест","Воплощения","Практика","О проекте","Поддержать"],"play":"Начать пролог","question":"Четыре воплощения","directions":"Коснись полотна, чтобы заглянуть в историю.","paths":[["Человек","Среди людей","В окне зажигают лампу. Из дома тебя зовут по имени. Почему этот голос так знаком?"],["Природа","На языке чувств","Ветер переменился. Лес замер. Ты чувствуешь чьё-то присутствие ещё до того, как слышишь первый шорох."],["Сказания","В глубине вод","Здесь у воды есть память. Ты входишь в древнее сказание и узнаёшь место, которого никогда не видел."],["Неведомое","За пределами формы","В темноте возникает пульсация. Ты откликаешься. Или это она откликнулась на тебя?"]],"copy":"Скопировать ссылку","copied":"Ссылка скопирована","roadmap":{"heading":"О проекте","items":[{"t":"Пролог","d":"Создание вселенной и выбор одного из четырёх воплощений."},{"t":"Первая глава","d":"Создаём человеческий мир, встречи и последствия решений."},{"t":"Следующие главы","d":"Практики, чтение текстов и новые истории."}]},"share":"Поделиться прологом","author":"Автор проекта — Карина Карунешвари","channel":"Телеграм автора","join":"Присоединиться к первым игрокам","archive":"Первый прототип · архив","back":"К началу","close":"Закрыть","menu":"Меню","tagline":"Путь йога","closing":"Кем ты придёшь в этот мир?","entry":"Открыть манифест","intro":["Манифест","Путь йога","Игра для самопознания и знакомства с традициями йоги.","Ты создаёшь вселенную. Выбираешь, кем родиться. И, проживая чью-то жизнь, начинаешь узнавать себя."],"core":["Рождение вселенной","Первое движение","Шива — сознание. Шакти — сила его проявления. Их встреча становится первым движением.","Среди знаков пульсирует ядро. У тебя нет облика, но ты уже здесь."],"worldEnd":["Каждое воплощение — самостоятельная история.","И ничто не объясняет тебе заранее, кем ты должен стать."],"village":["Один из путей · Человек","В деревне уже зажгли свет","За плечом сумка. Тропа вьётся между травами. До деревни ещё идти, а с площади уже доносится крик."],"weave":["Мир соткан из знаков","Издали — рука Странника на посохе. Приблизь рисунок. Какие слова ты различаешь в узоре?","Приблизить","Отдалить"],"karma":["Карма","Ты поднимаешь с земли яблоко и через минуту забываешь об этом. А вечером в переполненной лодке кто-то подвигается, освобождая тебе место.","Эскиз главы · сделать выбор","Торговец кричит на помощника. Из корзины сыплются яблоки. Одно останавливается у твоей ноги.","Выбрать иначе"],"choices":[["Остановить торговца","Торговец замолкает. Вечером у реки он сам подойдёт к тебе. «Знаешь, я просто испугался за него»."],["Помочь собрать яблоки","Вы вдвоём закрываете дыру в корзине. Вечером на переправе помощник машет тебе рукой. Он оставил для тебя место."],["Присмотреться","Ты замечаешь, как одно и то же яблоко выпадает сквозь прутья. Позже в лодке ты узнаешь эту корзину по красной ленте, которой перевязано дно."]],"practice":["Практика и есть игра","Телефон становится ковриком","В следующих главах ты сможешь медитировать, осваивать пранаямы, работать с голосом и вниманием. А иногда игра может поставить тебя в асану."],"pond":["Тишина — тоже механика","Коснись воды. В какой момент исчезает последний круг?","Коснуться воды","Вернуть тишину"],"ideas":[["Равновесие","В позе дерева стопа вдруг касается пола. Что вернётся первым — равновесие или привычка себя ругать?"],["Дыхание","На вдохе вода подступает к каменным ступеням. На выдохе обнажает их. Кто за кем следует — вода за тобой или ты за водой?"],["Традиция","Как остановить крик, не закричав в ответ? Так у лавки начинается разговор об ахимсе. В основе игры — моё прочтение Вед, Упанишад и «Йога-сутр» Патанджали."]],"status":"Пролог открыт до выбора воплощения. Иди в своём темпе.","alt":["Медитирующая фигура из знаков деванагари","Среди золотых букв деванагари возникают имена Шивы и Шакти.","Путник на извилистой тропе к индийской деревне. Над горами месяц. В реке отражаются огни. Весь пейзаж соткан из знаков деванагари.","Рука Странника на посохе и чётки, сотканные из деванагари","Луна и её отражение в воде"],"fifth":"А что, если между полотнами прячется пятая нить?","art":"Мне хотелось войти в старинную индийскую миниатюру и пройти по тропе к деревне. В YOGAPATH я соединяю мотивы этих миниатюр и свои зарисовки с 2D-графикой и современным игровым интерфейсом.","words":["Прочесть узор","рука","посох","чётки"],"support":["Поддержать YOGAPATH","Спросить о донате в Telegram","Карина, привет! Хочу поддержать YOGAPATH. Как можно сделать донат?","Узнать о следующей главе","Карина, привет! Хочу узнать, когда откроется следующая глава YOGAPATH."],"zoom":["Приблизить","Отдалить","Закрыть","Рассмотреть рисунок","Вся сцена"]},"en":{"nav":["Manifesto","Incarnations","Practice","About","Support"],"play":"Play in Russian","question":"Four incarnations","directions":"Touch a tapestry to glimpse a story.","paths":[["Human","Among people","A lamp lights up in a window. Someone inside calls your name. Why does that voice sound so familiar?"],["Nature","Through the senses","The wind turns. The forest falls silent. You sense a presence before you hear the first rustle."],["Myth","Beneath the water","Here, water remembers. You step into an ancient tale and recognise a place you have never seen."],["The unknown","Beyond form","A pulse in the dark. You answer it. Or was it answering you?"]],"copy":"Copy link","copied":"Link copied","roadmap":{"heading":"About","items":[{"t":"Prologue","d":"Create a universe and choose one of four incarnations."},{"t":"First chapter","d":"We’re developing the human world, encounters and consequences."},{"t":"Future chapters","d":"Practices, readings and new stories."}]},"share":"Share the prologue","author":"Created by Karina Karuneshvari","channel":"Author’s Telegram","join":"Join the first players","archive":"First prototype · archive","back":"Back to top","close":"Close","menu":"Menu","tagline":"The path of a yogi","closing":"Who will you be in this world?","entry":"Open the manifesto","intro":["Manifesto","The path of a yogi","A game of self-discovery and an introduction to the traditions of yoga.","You create a universe. You choose a life. And in living it, you begin to recognise yourself."],"core":["The birth of a universe","The first movement","Shiva is consciousness. Shakti is its power to take form. Their meeting becomes the first movement.","A core pulses among the letters. You have no form, but you’re already here."],"worldEnd":["Each incarnation is a story of its own.","And nothing tells you in advance who you’re meant to become."],"village":["One of four paths · Human","The village lights are on","A bag over your shoulder. The path winds through the grass. The village is still some way off when a shout reaches you from the square."],"weave":["A world woven from letters","From a distance you can see the Wanderer holding a staff. Look closer. Can you read the words woven into the drawing?","Look closer","Step back"],"karma":["Karma","You pick up an apple and forget about it a minute later. That evening, someone shifts over to make room for you in a crowded boat.","Chapter sketch · make a choice","A merchant shouts at his assistant. Apples tumble out of a basket. One comes to rest at your feet.","Choose again"],"choices":[["Stop the merchant","The merchant falls silent. That evening he comes over to you at the river. “You know, I was just afraid he’d get hurt.”"],["Help gather the apples","Together you cover a hole in the basket. That evening the assistant waves from the ferry. He’s saved you a seat."],["Watch closely","The same apple keeps slipping through the wicker. Later on the ferry, you recognise the basket by a red ribbon tied around its base."]],"practice":["Practice is the game","Your phone becomes your yoga mat","In the chapters ahead, you’ll explore meditation, pranayama, voice and attention. Sometimes the game might even put you in a yoga pose."],"pond":["Stillness is a game mechanic too","Touch the water. When does the last ripple disappear?","Touch the water","Restore stillness"],"ideas":[["Balance","You wobble in Tree Pose. Your foot touches the floor. What comes back first, your balance or the urge to scold yourself?"],["Breath","As you breathe in, water climbs the stone steps. As you breathe out, the steps reappear. Is the water following you, or are you following the water?"],["Tradition","How do you stop someone shouting without raising your own voice? At the stall, a question about ahimsa comes to life. The game draws on my reading of the Vedas, the Upanishads and Patanjali’s Yoga Sutras."]],"status":"The prologue is open up to the choice of incarnation. Take your time.","alt":["A meditating figure woven from Devanagari letters","The names Shiva and Shakti emerge among golden Devanagari letters.","A traveller on a winding path to an Indian village. A crescent moon above the mountains. Lights on the river. The entire scene is woven from Devanagari characters.","The Wanderer’s hand on a staff and prayer beads woven from Devanagari letters","Moonlight reflected on water"],"fifth":"What if a fifth thread lies hidden between the tapestries?","art":"I wanted to step inside an Indian miniature and walk that path. In YOGAPATH, my sketches meet the traditions of Indian painting, 2D art and a modern game interface.","words":["Read the pattern","hand","staff","prayer beads"],"support":["Support YOGAPATH","Ask about donating on Telegram","Hi Karina! How can I make a donation to support YOGAPATH?","Ask about the next chapter","Hi Karina! I’d like to know when the next chapter of YOGAPATH opens."],"zoom":["Look closer","Zoom out","Close","Explore the drawing","Full view"]}};
 }
 const lang=new URLSearchParams(location.search).get('lang')||LS.get('py.lang')||'ru';
 LANG=lang==='en'?'en':'ru';
 if(LS.get('py.admin')==='1')openAdmin(true);else render();
 const target=location.hash; openTarget();
 if(['#manifest','#roadmap','#donate','#prologue','#world','#people','#karma','#practice','#water','#texts','#weave','#core','#intro'].includes(target))$(target).scrollIntoView({behavior:'instant'});
 requestAnimationFrame(()=>document.documentElement.classList.add('ready'));
}
load();

function openTarget(){
 if(location.hash==='#karma'||location.hash==='#roadmap')$(location.hash).open=true;
}
window.addEventListener('hashchange',openTarget);
(()=>{
 const choices=$('#options'),out=$('#outcome'),inspect=$('#inspect'),source=new Image();
 source.src='wanderer.png';
 const repaint=()=>detailFrame($('#detail'),source,inspect.getAttribute('aria-pressed')==='true');
 Promise.all([document.fonts.load('24px ScriptWords','हस्त दण्ड माला').catch(()=>{}),source.decode()]).then(()=>{
  repaint();
  inspect.onclick=()=>{if(!EDIT){inspect.setAttribute('aria-pressed',String(inspect.getAttribute('aria-pressed')!=='true'));repaint()}};
 }).catch(()=>{inspect.disabled=true});
 let last;
 for(const b of all('[data-way]'))b.onclick=()=>{
  if(EDIT)return;
  last=b;all('.result').forEach((el,i)=>el.hidden=i!==Number(b.dataset.way));
  out.hidden=false;choices.hidden=true;out.focus({preventScroll:true});
 };
 $('#restart').onclick=()=>{
  if(EDIT)return;
  out.hidden=true;choices.hidden=false;last.focus({preventScroll:true});
 };
})();
function detailFrame(target,source,zoom){
 const w=target.width,h=target.height,c=target.getContext('2d');
 const thumb=document.createElement('canvas'),m=thumb.getContext('2d');
 const bounds=zoom?[298,224,174,126]:[183,197,318,230];
 // Keep each Sanskrit word intact. Sample the colour under each stroke of the drawing.
 const scale=zoom?52:24,dy=scale*1.05,words=['हस्त','दण्ड','माला'];
 thumb.width=w;thumb.height=h;m.imageSmoothingQuality='high';
 m.drawImage(source,...bounds,0,0,w,h);
 c.fillStyle='#080604';c.fillRect(0,0,w,h);c.globalAlpha=zoom?.37:.43;
 c.drawImage(thumb,0,0);c.globalAlpha=1;
 const layer=document.createElement('canvas');layer.width=w;layer.height=h;
 const ink=layer.getContext('2d');ink.fillStyle='white';ink.font=scale+'px ScriptWords';ink.textBaseline='middle';
 const span=words.map(word=>ink.measureText(word).width+scale*.31);
 for(let j=0;j*dy<h+dy;j++){
  const y=dy*(j+.45);let x=-scale*((j*1.38)%3);
  for(let i=0;x<w;i++){
   const k=(i+2*j)%3;
   ink.fillText(words[k],x,y+scale*.085*Math.sin(x*.012+j*.7));x+=span[k];
  }
 }
 ink.globalCompositeOperation='source-in';ink.filter='brightness(210%)';ink.drawImage(thumb,0,0);
 c.globalCompositeOperation='lighter';c.drawImage(layer,0,0);c.globalCompositeOperation='source-over';
}
(()=>{
 const seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const glyphs='अउकतनपमयशसह',letter=r=>glyphs[Math.floor(r()*glyphs.length)];
 const pond=$('#lake'),ctx=pond.getContext('2d'),surface=$('#touchWater');
 let timer=0,base,reflected;
 function lake(){
  const r=seed(777);
  base=document.createElement('canvas');base.width=1120;base.height=930;
  const c=base.getContext('2d');
  const g=c.createRadialGradient(563,308,21,555,370,593);
  g.addColorStop(0,'#34425a');g.addColorStop(.45,'#0d1b32');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,1120,930);
  c.textAlign='center';c.textBaseline='middle';c.font='6.5px Devanagari';
  for(let y=0;y<478;y+=4.4)for(let x=0;x<1120;x+=4.4){
   const u=x+r()*3,v=y+r()*3,d=Math.hypot(u-560,v-256),hill=441-135*Math.abs(Math.cos(u*.003+.1))+33*Math.sin(u*.014)+6*Math.sin(u*.053);
   if(v>hill){c.fillStyle='#06101b';c.globalAlpha=.84}
   else if(d<112){c.fillStyle=r()<.45?'#fff5cd':'#ffce87';c.globalAlpha=.68+.32*r()}
   else {if(r()>.07)continue;c.fillStyle='#b8d5f9';c.globalAlpha=.17+.66*r()}
   c.fillText(letter(r),u,v);
  }
  c.globalAlpha=1;
  for(let y=477;y<930;y++){
   c.drawImage(base,0,Math.max(0,476-(y-477)),1120,1,(r()-.5)*(.5+(y-477)*.08),y,1120,1);
   c.fillStyle='rgba(0,5,12,'+(.18+r()*.35)+')';c.fillRect(0,y,1120,1);
  }
  reflected=true;paint(0);
 }
 function paint(power,age=0){
  ctx.fillStyle='#030810';ctx.fillRect(0,0,1120,930);
  ctx.drawImage(base,0,0,1120,477,0,0,1120,477);
  for(let y=477;y<930;y+=3){
   const d=(y-477)/453,m=power*(36+82*d);
   const shift=m*(.72*Math.sin(d*47-age*9)+.32*Math.sin(d*142+age*7)+.33*Math.sin(d*12-age*4));
   ctx.drawImage(base,0,y,1120,3,shift,y,1120,3);
  }
  if(power>0)for(let i=0;i<4;i++){
   const k=age*83-i*41+19;if(k<1)continue;
   ctx.beginPath();ctx.ellipse(557,690,k,k*.32,0,0,Math.PI*2);ctx.strokeStyle='rgba(239,217,180,'+power*.8+')';ctx.lineWidth=2;ctx.stroke();
  }
 }
 function restore(){cancelAnimationFrame(timer);surface.classList.remove('rippling');if(reflected)paint(0)}
 surface.onclick=()=>{
  if(!reflected||EDIT)return;
  if(surface.classList.contains('rippling')){restore();return}
  surface.classList.add('rippling');
  if($('#motion').dataset.paused==='true'){paint(.9,1.67);return}
  let start=performance.now(),last=0;
  function tick(now){
   let age=(now-start)/1000;
   if(age>6.2||$('#motion').dataset.paused==='true'){restore();return}
   if(now-last>34){paint((1-age/6.2)**1.65,age);last=now}
   timer=requestAnimationFrame(tick);
  }
  timer=requestAnimationFrame(tick);
 };
 document.fonts.load('7px Devanagari').catch(()=>{}).then(()=>{lake()});
})();

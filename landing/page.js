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

function saveDraft(){LS.set('yp.tale.draft',JSON.stringify(C));const s=$('#admSt');if(s)s.textContent='черновик сохранён';}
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
function resetDraft(){if(!confirm('Сбросить несохранённые правки и вернуть опубликованную версию?'))return;LS.del('yp.tale.draft');fetch('content.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{C=j;render();toast('Черновик сброшен');});}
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
    LS.del('yp.tale.draft');st.textContent='опубликовано';toast('Опубликовано. На сайте обновится через 1–2 минуты.',4500);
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
 all('[data-alt]').forEach(n=>n.alt=T.alt[n.dataset.alt]);$('#lake').setAttribute('aria-label',T.alt[3]);
 document.documentElement.lang=LANG;
 document.title='YOGAPATH — '+T.tagline;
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
 menu(false);region();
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
 try{draft=JSON.parse(LS.get('yp.tale.draft'))}catch{}
 try{C=await (await fetch('content.json?'+Date.now(),{cache:'no-store'})).json()}catch{}
 if(draft?.edition==='tale'&&LS.get('py.admin')==='1')C=draft;
 if(C?.edition!=='tale'){
  
  C={"edition":"tale","links":{"telegram":"https://t.me/ikaruneshvari","instagram":"","formspree":"","donate":[{"label":"Buy Me a Coffee","url":""},{"label":"Boosty","url":""},{"label":"","url":""}],"privacy":""},"roadmapStatus":["done","now","next"],"ru":{"nav":["Манифест","Воплощения","Карма","Практика","О проекте"],"play":"Начать пролог","read":"Читать манифест","motto":"Мир откликается тебе","question":"Кем ты придёшь в этот мир?","directions":"Перед тобой четыре воплощения. Коснись любой из четырёх лент, чтобы заглянуть в её историю. В конце пролога ты сам выбираешь, кем воплотиться.","paths":[["Человек","Среди людей","Каково прожить жизнь другого человека? Войти в дом, где тебя ждут, и услышать, каким именем тебя зовут."],["Природа","Жизнь вдали от человека","Что ты почувствуешь раньше — перемену ветра или то, как всё вокруг вдруг стихло?"],["Сказания","Мир древних преданий","Вода хранит память. Здесь древняя история может оказаться частью твоей собственной."],["Неведомое","Выйти за пределы","Ты уже здесь. Пока у тебя нет ни имени, ни знакомых очертаний. Как мир узнает о тебе?"]],"more":"Читать целиком","less":"Свернуть манифест","copy":"Скопировать ссылку","copied":"Ссылка скопирована","source":"Как мы будем работать с текстами","origin":"Рядом с каждым фрагментом будут указаны источник и перевод. Вопросы в манифесте и разговоры героев — авторское прочтение Карины Карунешвари. Главы с чтением текстов ещё впереди.","roadmap":{"heading":"Где мы сейчас","items":[{"t":"Пролог открыт","d":"Можно пройти весь путь от заставки до выбора воплощения. Здесь заканчивается доступный фрагмент."},{"t":"Первая история","d":"Сейчас мы создаём человеческий мир и его первые встречи. В последующих главах появятся телесные практики, медитации и знакомство с текстами йоги."},{"t":"Ранний доступ","d":"Запись на следующий тест пока закрыта. Пролог уже можно пройти без регистрации."}]},"support":"Поддержать проект","share":"Поделиться прологом","author":"Автор проекта — Карина Карунешвари","channel":"Телеграм автора","join":"Присоединиться к первым игрокам","archive":"Первый прототип · архив","back":"К началу","close":"Закрыть","menu":"Меню","tagline":"Путь йога","closing":"Практика и есть игра.","cover":"Игра для самопознания и знакомства с йогой","lead":["Манифест YOGAPATH","Сначала ты создаёшь целую вселенную.","А чуть позже решаешь, поднять ли с земли одно яблоко.","Где начинается моя практика йоги? В ту минуту, когда я расстилаю коврик? Или чуть раньше, по дороге на занятие, когда я спешу и кто-то очень медленно идёт впереди меня?","YOGAPATH — игра для самопознания, мой способ познакомить тебя с традициями йоги и пригласить в практику. Мне хочется, чтобы здесь можно было прожить целую жизнь и вдруг задержаться в одной её секунде."],"begin":["Пролог","Мир соткан из знаков","Вначале у тебя нет ни имени, ни тела. Даже земли под ногами ещё нет. Под твоими пальцами вспыхивают крошечные знаки. Они собираются в потоки, расходятся, и постепенно у мира появляются очертания.","Пространство. Воздух. Огонь. Вода. Земля.","А теперь представь, что ты стоишь на берегу реки. Издали видишь горы, тонкий месяц, чью-то спину. Приблизь изображение. И горы, и человек, который на них смотрит, сложены из одного и того же письма — деванагари.","Долина · эскиз человеческого мира","Приблизить","Отдалить"],"worldEnd":["Каждое воплощение — самостоятельная история.","И ничто не объясняет тебе заранее, кем ты должен стать."],"people":["Человеческая история · эскизы персонажей","Двое на одной дороге","Путник","В человеческом воплощении за плечом у тебя сумка. Впереди дорога в горы. Ты идёшь в паломничество и ещё не знаешь, что первую остановку сделаешь у фруктовой лавки.","Странник","У него в руке посох, на груди длинные чётки. Он станет твоим наставником. Когда ты начнёшь рассказывать ему о торговце и его помощнике, он захочет узнать, что в эту минуту происходило с тобой."],"market":["Интерактивный эскиз будущей главы","Одно яблоко","Сначала ты слышишь крик. Потом стук. Десятки яблок катятся по каменным ступеням. Одно останавливается у твоей ноги.","Торговец распекает помощника. Тот на коленях собирает яблоки в корзину. Чем быстрее он их складывает, тем быстрее они выкатываются обратно.","Что ты сделаешь?","У лавки","Вечером у переправы","Попробовать другой путь","Твой поступок"],"choices":[["Остановить торговца","Ты кричишь «Хватит!» и вздрагиваешь от собственного голоса. Торговец замолкает. На мгновение вся улица смотрит на тебя. Помощник тем временем переворачивает корзину.","Торговец узнаёт тебя в очереди на лодку. «Я ведь тоже испугался, когда он упал», — говорит он. Впервые за день ты слышишь, как тихо он умеет говорить.","Что тебе хотелось остановить в ту минуту?"],["Опуститься рядом и собрать яблоки","Ты поднимаешь яблоко и подаёшь его помощнику. Ваши руки встречаются под корзиной, там, где разошлись прутья. Пока он собирает плоды, ты ладонью закрываешь дыру.","Помощник машет тебе с лодки. Он приберёг для тебя место. Всю дорогу до другого берега вы тихонько смеётесь, вспоминая, как долго ловили одно и то же яблоко.","В какой момент вы с ним стали друзьями?"],["Остаться и присмотреться","Ты следишь за одним яблоком. Вот оно в корзине. А вот уже на земле. В дне разошлись прутья. Помощник ловит твой взгляд и тоже замечает дыру.","В первой лодке ты узнаёшь корзину. Дно перевязано красной полоской ткани. У помощника на рукаве не хватает как раз такой полоски. Ты хочешь заговорить с ним, но лодка уже отходит от берега.","Что ты успел заметить? А что так и не успел сказать?"]],"after":"На другом берегу тебя ждёт Странник. Ты рассказываешь ему о случившемся. Он долго слушает. У него к тебе один вопрос.","karma":["Карма","У поступка есть продолжение","Для меня самое интересное начинается в тот миг, когда ты уже забыл о своём выборе. Ты пришёл к реке, чтобы переправиться на другой берег. А там тебя кто-то помнит.","Так я хочу показать карму в игре. Одни последствия ты увидишь сразу. Другие откроются спустя несколько встреч. Иногда от твоего поступка зависит, кто заговорит с тобой первым и какую часть истории ты вообще услышишь.","В меню персонажа ты сможешь вернуться к важным решениям, увидеть их последствия и проследить, как меняется твой герой."],"mat":["Практика и есть игра","Телефон становится ковриком","Представь, что после переправы Странник садится у воды. Ты ждёшь следующей реплики. Проходит минута. Он молчит.","А потом до тебя доходит, что сейчас твоя очередь сесть рядом.","В следующих главах у каждой практики будет своё место в истории. Иногда ты будешь играть кончиками пальцев. Иногда положишь телефон рядом, встанешь и освободишь место для движения."],"pond":["Тихая заводь · этюд для манифеста","Тишина — тоже механика","Коснись воды. Посмотри, как рассыпается отражение луны. Оставь воду в покое и проследи за последним кругом. В какой момент он исчез?","Коснуться воды","Вернуть тишину"],"lessons":[["Созерцание и концентрация","Взгляд следует за бликом на воде. Ты замечаешь, что уже думаешь о завтрашнем дне. В этот момент у тебя появляется выбор — ещё раз вернуться к блику."],["Пранаяма","У берега лежит камень. На вдохе ты касаешься его, и вода поднимается. На выдохе отпускаешь, и она отступает. Так у твоего дыхания появляется видимый след."],["Голос и медитация","Ты тянешь звук. Слышишь его и одновременно чувствуешь вибрацию под ладонью на груди. Звук заканчивается. Можно закрыть глаза и ещё немного побыть в тишине."],["Иногда — асана","На экране дерево гнётся от ветра. Ты встаёшь в позу Дерева, теряешь равновесие, и стопа касается пола. Сколько всего ты успеваешь сказать себе за ту секунду, пока снова встаёшь на одну ногу?"]],"book":["Традиции йоги","Как древний текст попадает на деревенскую площадь","Позже, когда Странник заговорит об ахимсе, о ненасилии, ты, возможно, вспомнишь голос торговца. А может быть, свой собственный голос, когда ты пытался его остановить.","Можно ли защитить одного человека и не причинить боли другому?","С такими вопросами мне хочется открывать вместе с тобой «Йога-сутры» Патанджали. А когда ты проживёшь историю в одном теле и захочешь узнать, каково это — прийти в другом, мы обратимся к Упанишадам.","Если у меня другое тело, другое имя и совсем другая память, кого я по-прежнему называю «я»?"],"end":["В своём темпе","Ты можешь провести вечер в дороге. Можешь несколько дней возвращаться к одной практике. А можешь закрыть игру посреди разговора и только через неделю понять, что бы ты ответил Страннику.","Мне хочется, чтобы игра продолжалась и тогда, когда ты откладываешь телефон.","Вот ты снова куда-то спешишь. Перед тобой кто-то очень медленно идёт. И вдруг ты замечаешь, что уже несколько шагов идёшь с этим человеком в ногу.","Карина Карунешвари"],"alt":["Лунная долина, река и фигура на берегу, сотканные из знаков деванагари","Путник в светлой одежде с дорожной сумкой","Седобородый Странник в красном с посохом и чётками","Отражение луны на воде"]},"en":{"nav":["Manifesto","Incarnations","Karma","Practice","About"],"play":"Play in Russian","read":"Read the manifesto","motto":"The world responds to you","question":"Who will you be in this world?","directions":"Four incarnations await you. Touch a ribbon to glimpse its story. You’ll make your choice at the end of the prologue.","paths":[["Human","Among people","What is it like to live another person’s life? To walk into a home where someone is waiting and hear the name they call you."],["Nature","Far from human life","What will you notice first? A change in the wind, or the sudden stillness all around you?"],["Legends","Ancient stories","Water remembers. Here, an ancient story may turn out to be part of your own."],["The unknown","Beyond familiar limits","You are already here. You have no name yet, no familiar shape. How will the world know you?"]],"more":"Read in full","less":"Close the manifesto","copy":"Copy link","copied":"Link copied","source":"How we will read the texts","origin":"Each passage will appear with its source and translation. The questions in this manifesto and the conversations in the game are Karina Karuneshvari’s own interpretation. Chapters with readings are still to come.","roadmap":{"heading":"Where we are","items":[{"t":"The prologue is open","d":"Play from the opening sequence up to the choice of incarnation. This is where the current version ends."},{"t":"The first story","d":"We’re creating the human world and its first encounters. Later chapters will bring in physical practice, meditation and readings from the traditions of yoga."},{"t":"Early access","d":"Sign-ups for the next test are closed. You can play the prologue without registering."}]},"support":"Support the project","share":"Share the prologue","author":"Created by Karina Karuneshvari","channel":"Author’s Telegram","join":"Join the first players","archive":"First prototype · archive","back":"Back to top","close":"Close","menu":"Menu","tagline":"The path of a yogi","closing":"Practice is the game.","cover":"A game of self-discovery and an introduction to yoga","lead":["The YOGAPATH manifesto","First, you create an entire universe.","A little later, you decide whether to pick up a single apple.","Where does my yoga practice begin? The moment I unroll my mat? Or a few minutes earlier, on my way to class, when I’m in a hurry and the person ahead of me is walking very, very slowly?","YOGAPATH is a game of self-discovery. It’s my way of inviting you into the practice and traditions of yoga. I want to give you a whole life to live. And to look, together, at what happens in a single second of that life."],"begin":["Prologue","A world woven from letters","You have no name yet, no body. There isn’t even any ground beneath your feet. Tiny letters light up under your fingertips. They gather in streams, drift apart, and a world begins to take shape.","Space. Air. Fire. Water. Earth.","Now imagine standing on a riverbank. From a distance you can make out mountains, a sliver of moon, a figure facing away from you. Look closer. The mountains and the person looking at them are made of the very same script — Devanagari.","The valley · a study for the human world","Look closer","Step back"],"worldEnd":["Each incarnation is a story of its own.","And nothing tells you in advance who you’re supposed to become."],"people":["The human story · character studies","Two travellers on one road","The Traveller","In your human life, a bag hangs from your shoulder. The road ahead leads into the mountains. You’re setting out on a pilgrimage. You have no idea that your first stop will be a fruit stall.","The Wanderer","A staff in his hand, a long string of beads around his neck. He’ll be your guide. When you start telling him about the merchant and his assistant, he’ll want to know what was happening inside you."],"market":["Interactive sketch for a future chapter","One apple","First, a shout. Then a clatter. Dozens of apples tumble down the stone steps. One comes to rest at your feet.","The merchant is shouting at his assistant. On his knees, the young man scrambles to get the apples back into the basket. The faster he puts them in, the faster they roll out.","What will you do?","At the stall","That evening at the ferry","Try another path","Your choice"],"choices":[["Speak up to stop the merchant","“Stop!” you shout, startling yourself with the sound of your own voice. The merchant falls silent. For a moment the entire street is looking at you. Meanwhile the assistant turns the basket upside down.","The merchant recognises you in the queue for the ferry. “I was scared too, when he fell,” he says. It’s the first time all day you’ve heard how softly he can speak.","What did you want to stop in that moment?"],["Kneel down and gather the apples","You pick up the apple and offer it to the assistant. Your hands meet under the basket, where the wicker has come apart. You cover the gap with your palm as he gathers the fruit.","The assistant waves from the boat. He’s saved you a seat. All the way across you laugh quietly together about how long you spent chasing the very same apple.","When did you two become friends?"],["Stay and watch a little longer","You follow one apple with your eyes. Now it’s in the basket. Now it’s on the ground again. The wicker at the bottom has come loose. The assistant follows your gaze and spots the hole too.","You recognise the basket in the first boat. A strip of red cloth holds the bottom together. A strip just that size is missing from the assistant’s sleeve. You want to speak to him, but the boat is pulling away.","What did you get to see? What did you leave unsaid?"]],"after":"On the far bank the Wanderer is waiting. You tell him what happened. He listens for a long time before asking you a question.","karma":["Karma","An action lives on","For me, the most interesting moment comes long after you’ve forgotten the choice you made. You’ve come to the river to get to the other side. And there’s someone there who remembers you.","This is how I want you to encounter karma in the game. Some consequences are immediate. Others take several meetings to unfold. Sometimes what you did determines who speaks to you first, and which part of the story you ever get to hear.","In the character menu you’ll be able to revisit important decisions, see their consequences and trace the changes in your character."],"mat":["Practice is the game","Your phone becomes your yoga mat","Imagine the Wanderer sitting down by the water after the crossing. You wait for his next line. A minute passes. He says nothing.","Then it dawns on you. It’s your turn to sit down beside him.","In the chapters to come, each practice will have its place in the story. Sometimes you’ll play with your fingertips. Sometimes you’ll set the phone down, stand up and make room to move."],"pond":["Still water · a study for the manifesto","Silence is a game mechanic too","Touch the water. Watch the moon’s reflection scatter. Leave the water alone and follow the last ripple. At what point does it disappear?","Touch the water","Restore stillness"],"lessons":[["Contemplation and concentration","Your eyes follow a glint of light on the water. You notice you’re already making plans for tomorrow. That’s the moment you can choose to come back to the light."],["Pranayama","There’s a stone at the water’s edge. Touch it as you breathe in and the water rises. Release it as you breathe out and the water recedes. Your breath leaves a visible trace."],["Voice and meditation","You sustain a sound. You hear it and feel it vibrate beneath the hand resting on your chest. The sound ends. You can close your eyes and stay a little longer in the silence."],["Sometimes, an asana","A tree on the screen bends in the wind. You stand in Tree Pose, lose your balance and touch one foot to the ground. How much do you manage to say to yourself in the second before you try again?"]],"book":["Yoga traditions","How an ancient text finds its way to a village square","Later, when the word ahimsa — nonviolence — comes up in conversation with the Wanderer, you might recall the merchant’s voice. Or perhaps your own voice as you tried to stop him.","Can you protect one person without hurting another?","These are the questions I’d like us to bring to Patanjali’s Yoga Sutras. And once you’ve lived a story in one body and wondered what it would be like to arrive in another, we’ll turn to the Upanishads.","If I have another body, another name and entirely different memories, who do I still call “I”?"],"end":["At your own pace","You can spend an evening on the road. You might return to a single practice for days. Or close the game halfway through a conversation and only realise a week later what you’d like to say to the Wanderer.","I want the game to go on after you put your phone away.","Once again, you’re in a hurry. The person ahead of you is walking very slowly. And suddenly you notice you’ve been walking in step with them for a while now.","Karina Karuneshvari"],"alt":["A moonlit valley, a river and a figure on the bank, woven from Devanagari letters","The Traveller in pale clothes with a shoulder bag","The white-bearded Wanderer in red with a staff and beads","Moonlight reflected on water"]}};
 }
 const lang=new URLSearchParams(location.search).get('lang')||LS.get('py.lang')||'ru';
 LANG=lang==='en'?'en':'ru';
 if(LS.get('py.admin')==='1')openAdmin(true);else render();
 const target=location.hash;
 if(['#manifest','#roadmap','#donate','#prologue','#world','#people','#karma','#practice','#water','#texts','#homeward'].includes(target))$(target).scrollIntoView({behavior:'instant'});
 requestAnimationFrame(()=>document.documentElement.classList.add('ready'));
}
load();

// Standalone studies. No game state, storage or microphone.
(()=>{
 const choices=$('#try'),result=$('#result'),again=$('#again');
 let last;
 for(const b of all('.act')) b.onclick=()=>{
  if(EDIT)return;
  last=b;
  all('.outcome').forEach((el,i)=>el.hidden=i!==Number(b.dataset.act));
  choices.hidden=true;result.hidden=false;result.focus({preventScroll:true});result.scrollIntoView({block:'start'});
 };
 again.onclick=()=>{
  if(EDIT)return;
  result.hidden=true;choices.hidden=false;last.focus({preventScroll:true});choices.scrollIntoView({block:'center'});
 };
 const frame=$('#enlarge');
 frame.onclick=()=>{if(!EDIT)frame.setAttribute('aria-pressed',String(frame.getAttribute('aria-pressed')!=='true'))};
 const seed=n=>()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296);
 const glyphs='अउकतनपमयशसह',letter=r=>glyphs[Math.floor(r()*glyphs.length)];
 function apple(){
  const c=$('#apple').getContext('2d'),r=seed(732);
  c.textAlign='center';c.textBaseline='middle';
  const fruit=new Path2D('M356 191 C445 130 584 162 596 309 C609 449 520 611 437 581 Q398 562 354 581 C247 624 132 468 135 326 C135 187 239 122 356 191Z');
  const leaf=new Path2D('M362 164 Q410 48 551 77 Q468 171 362 164Z');
  const stalk=new Path2D('M347 208 Q368 144 303 85 L322 77 Q373 131 359 208Z');
  const glow=c.createRadialGradient(330,310,40,360,360,343);
  glow.addColorStop(0,'#651d10');glow.addColorStop(1,'#0c020000');c.fillStyle=glow;c.fill(fruit);
  for(let y=53;y<660;y+=4.4)for(let x=28;x<711;x+=4.45){
   const u=x+r()*3,v=y+r()*3;
   let t=.3+r()*.7,color;
   if(c.isPointInPath(fruit,u,v)){
    const light=Math.exp(-(((u-244)/123)**2+((v-275)/125)**2)),edge=Math.max(0,Math.hypot((u-366)/240,(v-369)/220)-.88)*5;
    t*=.34+.42*light+.22*edge+.17*Math.sin(.049*u+.007*v)+r()*.23;
    color='rgb('+(210+50*light)+' '+(54+141*light+56*edge)+' '+(21+93*light)+')';
   }else if(c.isPointInPath(leaf,u,v)){color=v<185-(u-360)*.53?'#ccd080':'#8c8d3c'}
   else if(c.isPointInPath(stalk,u,v))color='#dea868';
   else {if(r()>.045)continue;color='#f9c880';t*=.6*Math.max(0,1-Math.hypot(u-350,v-340)/356)}
   c.fillStyle=color;c.globalAlpha=Math.min(1,Math.max(0,t));c.font=(r()<.8?'6.5':'8')+'px Devanagari';c.fillText(letter(r),u,v);
  }
  c.globalAlpha=1;
 }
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
 document.fonts.load('7px Devanagari').catch(()=>{}).then(()=>{apple();lake()});
})();

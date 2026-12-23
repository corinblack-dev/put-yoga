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

function saveDraft(){LS.set('yp.path.draft',JSON.stringify(C));const s=$('#admSt');if(s)s.textContent='черновик сохранён';}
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
function resetDraft(){if(!confirm('Сбросить несохранённые правки и вернуть опубликованную версию?'))return;LS.del('yp.path.draft');fetch('content.json?'+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{C=j;render();toast('Черновик сброшен');});}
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
    LS.del('yp.path.draft');st.textContent='опубликовано';toast('Опубликовано. На сайте обновится через 1–2 минуты.',4500);
  }catch(e){st.textContent='ошибка';toast('Не получилось: '+e.message+'. Можно скачать JSON.',5500);}
}

const all=s=>Array.from(document.querySelectorAll(s));
let selected=-1;
function region(){
 $('#stream').dataset.active=selected;
 all('.path').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===selected)));
 const story=$('#story');
 story.replaceChildren();
 for(const key of (selected<0?['manifest.7','manifest.8']:['paths.'+selected+'.2'])){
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
 try{draft=JSON.parse(LS.get('yp.path.draft'))}catch{}
 try{C=await (await fetch('content.json?'+Date.now(),{cache:'no-store'})).json()}catch{}
 if(draft?.edition==='path'&&LS.get('py.admin')==='1')C=draft;
 if(C?.edition!=='path'){
  
  C={"edition":"path","links":{"telegram":"https://t.me/ikaruneshvari","instagram":"","formspree":"","donate":[{"label":"Buy Me a Coffee","url":""},{"label":"Boosty","url":""},{"label":"","url":""}],"privacy":""},"roadmapStatus":["done","now","next"],"ru":{"nav":["Об игре","Воплощения","Манифест","О проекте"],"play":"Начать пролог","read":"Читать манифест","motto":"Мир откликается тебе","hero":"Игра для самопознания","title":"Как начинается путь","intro":"Сначала ты создаёшь вселенную. Затем выбираешь одно из четырёх воплощений. До этого момента уже можно дойти в открытом прологе. Дальше у каждого воплощения будет своя история, и ты сможешь прожить её в удобном для тебя темпе.","steps":[["История","Чьи-то слова задевают тебя. Что захочется сделать в первую секунду? В игре ты сможешь выбрать, как ответить, и увидеть, что изменится после твоего решения."],["Практика","В одних эпизодах ты сможешь отложить телефон и выполнить асану. В других тебя ждут медитации, упражнения на внимание и концентрацию, практики с голосом."],["Традиции йоги","Вопросы, которые возникнут по ходу игры, познакомят тебя с разными традициями йоги. Мы будем читать фрагменты Упанишад и других текстов и возвращаться к тому, что ты переживаешь в игре."]],"question":"Кем ты придёшь в мир?","directions":"Здесь можно познакомиться со всеми четырьмя направлениями. Выбор воплощения ждёт тебя в конце пролога.","paths":[["Человек","Среди людей","Каково прожить жизнь другого человека? Войти в дом, где тебя ждут, и услышать, каким именем тебя зовут."],["Природа","Жизнь вдали от человека","Что ты почувствуешь раньше — перемену ветра или то, как всё вокруг вдруг стихло?"],["Сказания","Мир древних преданий","Вода хранит память. Здесь древняя история может оказаться частью твоей собственной."],["Неведомое","Выйти за пределы","Ты уже здесь. Пока у тебя нет ни имени, ни знакомых очертаний. Как мир узнает о тебе?"]],"manifest":["Путь йога","Я создаю YOGAPATH как игру для самопознания. Возможно, именно с неё начнётся твоё знакомство с йогой. А если ты уже практикуешь, мне хочется предложить тебе ещё один способ исследовать себя.","Для меня путь йога начинается с интереса к тому, как я живу. Как чувствую своё тело. Куда уходит моё внимание. Что происходит со мной рядом с другими людьми. И как я поступаю, когда у меня есть выбор.","Я хочу поделиться с тобой тем, как сама проживаю этот путь. И мне очень интересно, каким он окажется у тебя.","Сначала ты создаёшь вселенную. А потом выбираешь, кем в неё войти.","Ты можешь прийти в человеческом облике и прожить жизнь среди других людей. Можешь оказаться в мире природы, где о приближении перемен узнаёшь по тому, как вдруг стихает всё вокруг.","Можешь войти в мир сказаний, где переплетаются память, вода и древние истории. Или шагнуть в неведомое и какое-то время побыть без имени.","Каждое воплощение — самостоятельная история.","И ничто не объясняет тебе заранее, кем ты должен стать.","Ты сможешь идти в своём темпе. Остановиться на одном вопросе. Вернуться к нему через несколько дней и обнаружить, что сегодня тебе хочется ответить совсем иначе.","Мне хочется, чтобы игра продолжалась и тогда, когда ты откладываешь телефон.","Представь, ты выполняешь асану. Стоишь на одной ноге, стараешься удержать равновесие. И вдруг вторая стопа касается пола.","Что ты скажешь себе в эту секунду?","Может быть, мелькнёт мысль «Опять не получилось». Может быть, ты рассмеёшься. А может, впервые заметишь, как сильно всё это время пальцы опорной ноги цеплялись за пол.","Мне интересно, как ты обходишься с собой в эту секунду. И как часто ты делаешь то же самое в жизни, когда что-то идёт не по плану.","Так через движение можно начать узнавать себя. У кого-то входом в практику станет медитация. У кого-то — работа с голосом, наблюдение за тем, как движется внимание, или попытка сосредоточиться на одной точке.","А бывает, что вопрос о йоге возникает посреди самой обыкновенной встречи.","Ты видишь, как один человек обижает другого. Вмешаться? Промолчать? И если ты промолчишь, кого убережёт твоё молчание?","Так в твоей истории может возникнуть вопрос об ахимсе — ненасилии.","Мне хочется исследовать вместе с тобой разные традиции йоги. Однажды, прожив несколько совсем разных жизней, мы сможем открыть Упанишады с вопросом, который родился у нас в игре.","Если меняются тело, имя, целая жизнь, что я по-прежнему называю «я»?","И, может быть, к какой-то из прочитанных строк ты вернёшься гораздо позже. Когда в твоей собственной жизни произойдёт что-то, что позволит тебе понять её по-своему.","Для меня в этот момент игра продолжается.","Карина Карунешвари"],"more":"Читать целиком","less":"Свернуть манифест","copy":"Скопировать ссылку","copied":"Ссылка скопирована","source":"Как в игре появятся Упанишады","origin":"В будущих историях рядом с фрагментом текста мы укажем его источник и перевод. Вопросы, встречи и игровые сцены — авторское прочтение Карины Карунешвари. В открытом прологе этих эпизодов пока нет.","roadmap":{"heading":"Где мы сейчас","items":[{"t":"Пролог открыт","d":"Можно пройти весь путь от заставки до выбора воплощения. Здесь заканчивается доступный фрагмент."},{"t":"Первая история","d":"Сейчас мы создаём человеческий мир и его первые встречи. В последующих главах появятся телесные практики, медитации и знакомство с текстами йоги."},{"t":"Ранний доступ","d":"Запись на следующий тест пока закрыта. Пролог уже можно пройти без регистрации."}]},"support":"Поддержать проект","share":"Поделиться прологом","author":"Автор проекта — Карина Карунешвари","channel":"Телеграм автора","join":"Присоединиться к первым игрокам","archive":"Первый прототип · архив","back":"К началу","close":"Закрыть","menu":"Меню","tagline":"Путь йога","closing":"Практика и есть игра."},"en":{"nav":["The game","Incarnations","Manifesto","About"],"play":"Play in Russian","read":"Read the manifesto","motto":"The world responds to you","hero":"A game of self-discovery","title":"How the journey begins","intro":"You create a universe and choose one of four incarnations. That’s how far you can go in the open prologue today. Each incarnation will unfold into a story you can explore at your own pace.","steps":[["Story","Someone’s words sting. What’s your first impulse? You’ll choose how to respond and see how your decision changes what happens next."],["Practice","Some episodes will invite you to put your phone down and explore an asana. Others will offer meditation, exercises in attention and concentration, or a chance to work with your voice."],["Yoga traditions","Questions that arise as you play will introduce you to different traditions of yoga. We’ll read passages from the Upanishads and other texts, then return to what you experienced in the game."]],"question":"How will you enter the world?","directions":"Explore all four possibilities here. You’ll make your choice at the end of the prologue.","paths":[["Human","Among people","What is it like to live another person’s life? To walk into a home where someone is waiting and hear the name they call you."],["Nature","Far from human life","What will you notice first? A change in the wind, or the sudden stillness all around you?"],["Legends","Ancient stories","Water remembers. Here, an ancient story may turn out to be part of your own."],["The unknown","Beyond familiar limits","You are already here. You have no name yet, no familiar shape. How will the world know you?"]],"manifest":["The path of a yogi","I’m creating YOGAPATH as a game of self-discovery. It might be your first encounter with yoga. If you already practise, I’d like to offer you another way to explore who you are.","For me, the path of a yogi begins with curiosity about how I live. How I feel in my body. Where my attention goes. What happens to me around other people. And what I do when I have a choice.","I want to share what walking this path feels like for me. And I’m curious to see what it will be like for you.","First you create a universe. Then you choose how to enter it.","You can take human form and live among other people. You can enter the natural world, where a sudden hush tells you that something is about to change.","You can step into a world of legends where water, memory and ancient stories intertwine. Or venture into the unknown and spend a little time without a name.","Each incarnation is a story of its own.","Nothing tells you in advance who you should become.","You’ll be able to go at your own pace. Linger over a question. Come back to it days later and find that today you want to give an entirely different answer.","I want you to be able to put your phone down and still be playing.","Imagine you’re practising an asana. You’re standing on one leg, trying to keep your balance. Suddenly your other foot touches the floor.","What do you say to yourself in that instant?","Maybe it’s “I got it wrong again.” Maybe you laugh. Or perhaps for the first time you notice how tightly the toes of your standing foot have been gripping the floor.","I’m curious about how you treat yourself in that moment. And how often you respond in much the same way when life takes an unexpected turn.","Movement can be a way of getting to know yourself. For someone else, practice might begin with meditation, working with their voice, noticing where their attention goes or trying to focus on a single point.","Sometimes a question about yoga comes up in the middle of an ordinary encounter.","You see someone mistreating another person. Do you step in? Stay silent? If you say nothing, whom does your silence protect?","That might be how the question of ahimsa, or nonviolence, enters your story.","I’d like us to explore different traditions of yoga together. One day, after living several very different lives, we might open the Upanishads with a question that came to us as we played.","When my body, my name, my whole life change, what do I still call “I”?","You might find yourself returning to a line you read long afterwards, when something happens in your own life that lets you understand it in your own way.","For me, that’s the moment the game continues.","Karina Karuneshvari"],"more":"Read in full","less":"Close the manifesto","copy":"Copy link","copied":"Link copied","source":"How the Upanishads will appear in the game","origin":"In future stories, passages will be accompanied by their sources and translation credits. The questions, encounters and scenes are Karina Karuneshvari’s artistic interpretation. These episodes are still in development.","roadmap":{"heading":"Where we are","items":[{"t":"The prologue is open","d":"Play from the opening sequence up to the choice of incarnation. This is where the current version ends."},{"t":"The first story","d":"We’re creating the human world and its first encounters. Later chapters will bring in physical practice, meditation and readings from the traditions of yoga."},{"t":"Early access","d":"Sign-ups for the next test are closed. You can play the prologue without registering."}]},"support":"Support the project","share":"Share the prologue","author":"Created by Karina Karuneshvari","channel":"Author’s Telegram","join":"Join the first players","archive":"First prototype · archive","back":"Back to top","close":"Close","menu":"Menu","tagline":"The path of a yogi","closing":"Practice is the game."}};
 }
 const lang=new URLSearchParams(location.search).get('lang')||LS.get('py.lang')||'ru';
 LANG=lang==='en'?'en':'ru';
 if(LS.get('py.admin')==='1')openAdmin(true);else render();
 const target=location.hash;
 if(['#manifest','#roadmap','#donate','#prologue','#world'].includes(target))$(target).scrollIntoView({behavior:'instant'});
 requestAnimationFrame(()=>document.documentElement.classList.add('ready'));
}
load();

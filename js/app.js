
const GameLists = window.HV_ARCHIVE;

const ROLE_INFO={
 god:{name:'Бог',icon:'👑',file:'user/roles/god.png',rank:6,desc:'Супер-администратор: полный контроль над платформой.'},
 hunterio:{name:'Хантерио',icon:'🛡️',file:'user/roles/hunterio.png',rank:5,desc:'Администратор: управление контентом и рекомендациями.'},
 mudon:{name:'Мудон',icon:'✏️',file:'user/roles/mudon.png',rank:3,desc:'Редактор: редактирование контента.'},
 bread:{name:'Хлеб',icon:'🍞',file:'user/roles/bread.png',rank:2,desc:'Пользователь.'},
 leps:{name:'Лепс',icon:'👁️',file:'user/roles/leps.png',rank:1,desc:'Гостевой аккаунт.'},
 demon:{name:'Демон',icon:'⛔',file:'user/roles/demon.png',rank:0,desc:'Заблокированный аккаунт.'}
};
const HOLIDAYS={
 newyear:{label:'Новый год',phrase:'Список подарков загружен. Дед Мороз уже проверяет библиотеку.',emoji:'🎄'},
 halloween:{label:'Хэллоуин',phrase:'Некоторые игры сегодня сами выбирают тебя. Не открывай подозрительные ссылки.',emoji:'🎃'},
 teacher:{label:'День учителя',phrase:'Сегодня даже список долгов выставляет оценки.',emoji:'📚'},
 september:{label:'1 сентября',phrase:'Новый сезон, новые планы и старые долги.',emoji:'🎒'},
 march:{label:'8 марта',phrase:'Цветы всем, а постеры — в избранное.',emoji:'🌷'},
 birthday:{label:'21 мая · День создателя',phrase:'Создатель сегодня принимает поздравления и новые идеи.',emoji:'🎂'},
 streamer:{label:'13 июля · День стримера',phrase:'Микрофон проверен. Чат готов. Контент ждёт.',emoji:'🎙️'},
 may:{label:'9 мая',phrase:'День памяти и уважения. Помним историю.',emoji:'🕊️'},
 space:{label:'День космонавтики',phrase:'Библиотека вышла на орбиту. Следующая остановка — космос.',emoji:'🚀'}
};
const CATS=[
 ['passed','Пройденные','🎮'],['party','На вечерок','🌙'],['unpassed','Не пройденные','🕹️'],['debts','Долги','📌'],['reactions','Реакции','🎬'],['fnf','ФНФ','🎵'],['mods','Моды','🧩'],['comics','Комиксы','📖'],['abandoned','Заброшенные','🗑️'],['unlikely','Врядли','🤔'],['other','Другое','📦'],['recommendations','Рекомендации','⭐']
];
const SUBS={debts:[['debts','Долги'],['mabs','Поиграть с Мабом'],['toch','Точно']],reactions:[['toFilm','Надо снять'],['filmed','Отснятые'],['toPodd','Для Стрима'],['abandoned','Заброшенные реакции']],other:[['castle','Замок'],['characters','Персонажи'],['hunterTries','Хантер пробует'],['cities','Города'],['gratitude','Благодарности'],['films','Фильмы'],['interesting','Самое интересное'],['prazdnik','Новый Год'],['doso','Достопримечательности'],['otherActivity','Другая деятельность']],recommendations:[['games','Игры'],['videos','Реакции']]};
function pack(list,type,cat,sub=''){return (list||[]).map((x,i)=>({...x,id:x.id||`${cat}-${sub||'main'}-${i}`,type,sub,addedBy:'Архив'}))}
const seed={
 passed:pack(GameLists.passed,'game','passed'),party:pack(GameLists.party,'game','party'),unpassed:pack(GameLists.unpassed,'game','unpassed'),
 debts:[...pack(GameLists.debts.debts,'game','debts','debts'),...pack(GameLists.debts.mabs,'game','debts','mabs'),...pack(GameLists.debts.toch,'game','debts','toch')],
 reactions:[...pack(GameLists.reactions.toFilm,'reaction','reactions','toFilm'),...pack(GameLists.reactions.filmed,'reaction','reactions','filmed'),...pack(GameLists.reactions.toPodd,'reaction','reactions','toPodd')],
 fnf:pack(GameLists.fnf,'game','fnf'),mods:pack(GameLists.mods,'game','mods'),comics:pack(GameLists.comics,'game','comics'),
 abandoned:pack(GameLists.abandoned,'game','abandoned'),unlikely:pack(GameLists.unlikely,'game','unlikely'),
 other:Object.entries(GameLists.other).flatMap(([sub,items])=>pack(items,'game','other',sub)),recommendations:[
  ['games','Игры'],
  ['videos','Реакции']
]
};
const STORAGE='hunterio-vibe-v2';
let db=loadDB(),currentCat='passed',currentSub='',currentUser=null,currentPage=document.body.dataset.page||'library',searchText='';
function loadDB(){try{let x=JSON.parse(localStorage.getItem(STORAGE));if(x)return x}catch(e){}return {users:[{id:'u-god',login:'Bog',password:'god12345',role:'god',name:'Бог',avatar:'',favorites:[],personalGames:[],created:Date.now()}],items:seed};}
function save(){localStorage.setItem(STORAGE,JSON.stringify(db))}
function loadSession(){try{const id=localStorage.getItem('hv-session');return db.users.find(u=>u.id===id)||null}catch(e){return null}}
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function roleBadge(role){let r=ROLE_INFO[role]||ROLE_INFO.bread;let base=currentPage==='admin'?'../':'';return `<span class="rolepill"><img class="roleicon" src="${base}${esc(r.file)}" onerror="this.outerHTML='${r.icon}'">${r.name}</span>`}
function canEdit(){return !!currentUser&&['god','hunterio','mudon'].includes(currentUser.role)}
function isGod(){return currentUser?.role==='god'}
function isHunter(){return currentUser?.role==='hunterio'}
function canRecommend(){return !!currentUser&&currentUser.role!=='hunterio'&&currentUser.role!=='demon'}
function canAct(){return !!currentUser&&currentUser.role!=='leps'&&currentUser.role!=='demon'}
function allItems(){return Object.values(db.items).flat()}
function showPage(page){
 const base=currentPage==='admin'?'../':'';const routes={library:base+'index.html',login:base+'login.html',register:base+'register.html',profile:base+'profile.html',favorites:base+'favorites.html',settings:base+'settings.html',admin:base+'admin/accounts.html'};
 location.href=routes[page]||base+'index.html';
}
function openModal(markup){document.getElementById('modal').innerHTML=markup;document.getElementById('modalBack').classList.add('show')}
function closeModal(){document.getElementById('modalBack').classList.remove('show')}
function toast(msg){let n=document.createElement('div');n.textContent=msg;n.style='position:fixed;bottom:20px;right:20px;z-index:100;background:#27344a;border:1px solid #60718e;padding:12px 16px;border-radius:12px;box-shadow:0 10px 30px #0009';document.body.append(n);setTimeout(()=>n.remove(),2400)}
function renderNav(){
  const base = currentPage === 'admin' ? '../' : '';

  document.getElementById('nav').innerHTML = CATS.map(([k,n,ic]) => `
    <a
      class="tab ${currentPage === 'library' && currentCat === k ? 'active' : ''}"
      href="${base}index.html#${k}"
      onclick="
        if(currentPage === 'library'){
          event.preventDefault();
          localStorage.setItem('hv-category','${k}');
          history.replaceState(null,'','#${k}');
          goCat('${k}');
        } else {
          localStorage.setItem('hv-category','${k}');
        }
      "
    >
      ${ic} ${n}
      <span class="count">${(db.items[k] || []).length}</span>
    </a>
  `).join('');
}function goCat(k){currentCat=k;currentSub=SUBS[k]?.[0]?.[0]||'';currentPage='library';render()}
function setSub(k){currentSub=k;render()}
function render(){renderNav();const title=document.getElementById('pageTitle'),desc=document.getElementById('pageDesc'),icon=document.getElementById('heroIcon'),c=document.getElementById('content');
if(currentPage==='library'){let cat=CATS.find(x=>x[0]===currentCat);title.textContent=cat?.[1]||'Библиотека';desc.textContent=currentCat==='recommendations'?'Предложения сообщества. Добавляйте игры и реакции на общий просмотр.':'Общий список Хантарио Вайб — изменения видны в этой браузерной версии.';icon.textContent=cat?.[2]||'✦';renderLibrary(c)}
else if(currentPage==='profile'){title.textContent='Профиль';desc.textContent='Ваш аккаунт и персональные настройки.';icon.textContent='◉';renderProfile(c)}
else if(currentPage==='favorites'){title.textContent='Избранное';desc.textContent='Личные любимые игры и реакции.';icon.textContent='♥';renderFavorites(c)}
else if(currentPage==='admin'){title.textContent='Управление аккаунтами';desc.textContent='Панель супер-администратора.';icon.textContent='⚙';renderAdmin(c)}
else if(currentPage==='settings'){title.textContent='Настройки';desc.textContent='Внешний вид и праздничные темы.';icon.textContent='⚙';renderSettings(c)}
}


function itemCard(item,cat,index){
  let fav=currentUser?.favorites?.includes(item.id);
  let buttons='';
  let statusCats=['fnf','mods','comics','reactions'];

  if(currentUser && currentUser.role!=='demon'){

    if(cat==='recommendations' && item.decision==='pending'){
      if(currentUser.role!=='hunterio'){
        buttons=`
          <button class="btn good" onclick="event.stopPropagation();decideRecommendation('${item.id}')">Согласиться</button>
          <button class="btn danger" onclick="event.stopPropagation();rejectRecommendation('${item.id}')">Отказать</button>
        `;
      }
    }

    else if(cat==='unpassed'){
      buttons=`
        <button class="btn good" onclick="event.stopPropagation();moveItem('${item.id}','passed')">Пройдено</button>
        <button class="btn danger" onclick="event.stopPropagation();moveItem('${item.id}','abandoned')">Заброшено</button>
      `;
    }

    else if(cat==='debts'){
      buttons=`
        <button class="btn" onclick="event.stopPropagation();moveChoice('${item.id}')">Отправить</button>
        <button class="btn danger" onclick="event.stopPropagation();moveItem('${item.id}','abandoned')">Заброшено</button>
      `;
    }

    else if(cat==='unlikely'){
      buttons=`
        <button class="btn" onclick="event.stopPropagation();moveItem('${item.id}','debts')">Долг</button>
      `;
    }

    else if(cat==='reactions'){
      buttons=`
        <button class="btn good" onclick="event.stopPropagation();reactionAction('${item.id}','filmed')">Посмотрено</button>
        <button class="btn danger" onclick="event.stopPropagation();reactionAction('${item.id}','abandoned')">Заброшено</button>
      `;
    }

    else if(cat==='abandoned'){
      buttons=`
        <button class="btn good" onclick="event.stopPropagation();rehabilitateItem('${item.id}')">Реабилитация</button>
      `;
    }

    if(canEdit() && cat!=='recommendations'){
      buttons+=`
        <button class="btn" onclick="event.stopPropagation();editItem('${item.id}')">✎</button>
      `;
    }
  }

  let statusHTML='';

  if(statusCats.includes(cat)){
    statusHTML=`
      <button class="posterbadge"
        style="cursor:pointer;border:0"
        onclick="event.stopPropagation();editStatus('${item.id}')"
        title="Нажмите, чтобы изменить статус">
        ${esc(item.statusLabel || 'Статус не задан')} ✎
      </button>
    `;
  }

  // Ссылка открывается только при нажатии на постер.
  let link = (item.url || item.link || '').trim();

  let posterHTML=`
    <img class="poster"
      src="${esc(item.poster||'')}"
      onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 450%22%3E%3Crect width=%22300%22 height=%22450%22 fill=%22%23232b3a%22/%3E%3Ctext x=%22150%22 y=%22230%22 text-anchor=%22middle%22 fill=%22%23aab5c8%22 font-size=%2220%22%3EУпс тут Пусто%3C/text%3E%3C/svg%3E'">
  `;

  if(link){
    posterHTML=`
      <a class="posterlink"
        href="${esc(link)}"
        target="_blank"
        rel="noopener noreferrer"
        title="Открыть предмет">
        ${posterHTML}
      </a>
    `;
  }

  return `
    <article class="card">
      <div class="posterwrap">

        ${posterHTML}

        <button class="heart ${fav?'on':''}"
          title="В избранное"
          onclick="event.stopPropagation();toggleFav('${item.id}')">
          ${fav?'♥':'♡'}
        </button>

        ${statusHTML}
        ${item.badge?`<span class="posterbadge">${esc(item.badge)}</span>`:''}

      </div>

      <div class="cardbody">
        <div class="cardtitle">${esc(item.title)}</div>
        <div class="cardmeta">
          ${item.type==='reaction'?'Реакция':'Игра'} · ${esc(item.addedBy||'Архив')}
        </div>
      </div>

      <div class="cardactions">${buttons}</div>
    </article>
  `;
}


function renderLibrary(c){
 let items=db.items[currentCat]||[];

if(currentCat==='recommendations'){
  let sub=currentSub||'games';
  currentSub=sub;
  items=items.filter(x=>
    x.type===(sub==='games'?'game':'reaction')
  );
}
else if(SUBS[currentCat]){
  let sub=currentSub||SUBS[currentCat][0][0];
  currentSub=sub;
  items=items.filter(x=>x.sub===sub);
}

  if(searchText){
    items=items.filter(x=>
      x.title.toLowerCase().includes(searchText.toLowerCase())
    );
  }

  let subhtml=SUBS[currentCat]?
    `<div class="tabsrow">
      ${SUBS[currentCat].map(([k,n])=>`
        <button class="subtab ${currentSub===k?'active':''}"
          onclick="setSub('${k}')">${n}</button>
      `).join('')}
    </div>`:'';

  let recommendAdd=currentCat==='recommendations'?
    `<div class="recommend-empty" onclick="openRecommend()">
      <div>
        <div class="plus">＋</div>
        <b>Добавить рекомендацию</b>
        <div class="muted">Предложить игру или реакцию</div>
      </div>
    </div>`:'';

  // Счётчики реакций — отдельная строка над карточками.
  let reactionStats=currentCat==='reactions'?
    `<div class="reaction-stats">
      <span>Надо посмотреть: ${db.reactionStats?.need??0}</span>
      <span>Просмотрено: ${db.reactionStats?.watched??0}</span>

      ${canEdit()?`
        <button class="btn" onclick="editReactionStats()">
          ✎ Изменить цифры
        </button>
      `:''}
    </div>`:'';

  c.innerHTML=`
    <div class="sectionhead">
      <h2>${CATS.find(x=>x[0]===currentCat)?.[1]||''}</h2>
      <span class="muted">${items.length} элементов</span>
    </div>

    <div class="toolbar">
      <input placeholder="Поиск по названию..."
        value="${esc(searchText)}"
        oninput="searchText=this.value;render()">

      ${canEdit()&&currentCat!=='recommendations'?
        `<button class="btn primary"
          onclick="openAdd('${currentCat}')">＋ Добавить</button>`:''}
    </div>

    ${subhtml}
    ${recommendAdd}
    ${reactionStats}

    ${items.length?
      `<div class="grid">
        ${items.map((x,i)=>itemCard(x,currentCat,i)).join('')}
      </div>`:
      `<div class="empty">
        <div class="big">🗂️</div>
        <b>Упс тут Пусто</b>
        <div>В этой категории пока ничего нет.</div>
      </div>`
    }
  `;
}
function moveChoice(id){
  const choices=[
    ['toch','Долги (Точно)'],
    ['passed','Пройдено'],
    ['unpassed','Не пройдено'],
    ['party','На вечерок']
  ];

  openModal(`
    <h2>Куда отправить?</h2>
    <div class="formgrid">
      ${choices.map(([k,n])=>`
        <button class="btn"
          onclick="moveItem('${id}','${k}');closeModal()">
          ${n}
        </button>
      `).join('')}
    </div>
    <div class="actions">
      <button class="btn" onclick="closeModal()">Отмена</button>
    </div>
  `);
}
function findItem(id){for(let [k,arr] of Object.entries(db.items)){let i=arr.findIndex(x=>x.id===id);if(i>=0)return {item:arr[i],key:k,index:i}}return null}
function moveItem(id,to){
  if(!canAct()) return toast('Недостаточно прав');

  let f=findItem(id);
  if(!f) return;

  const item=f.item;

  // Запоминаем, откуда элемент попал в заброшенные.
  if(to==='abandoned'){
    item.previousCategory=f.key;
    item.previousSub=item.sub||'';
  }

  db.items[f.key].splice(f.index,1);

  // Реакции остаются внутри категории Реакции.
  if(item.type==='reaction'){
    item.sub=to==='abandoned'?'abandoned':to;
    item.statusLabel=item.statusLabel||'';
    db.items.reactions.push(item);
  }

  // Игра в подкатегорию Долги (Точно).
  else if(to==='toch'){
    item.sub='toch';
    item.status='toch';
    db.items.debts.push(item);
  }

  else{
    if(!db.items[to]) db.items[to]=[];

    item.sub=to==='debts'?'debts':'';
    item.status=to;
    db.items[to].push(item);
  }

  save();
  render();
  toast('Элемент перемещён');
}

function reactionAction(id,to){
  moveItem(id,to);
}

function rehabilitateItem(id){
  if(!canAct()) return toast('Недостаточно прав');

  let f=findItem(id);
  if(!f || f.key!=='abandoned') return;

  const item=f.item;

  if(item.type==='reaction'){
    db.items.abandoned.splice(f.index,1);
    item.sub='toFilm';
    db.items.reactions.push(item);

    save();
    render();
    toast('Реакция возвращена в «Надо снять»');
    return;
  }

  openModal(`
    <h2>Реабилитация</h2>
    <p class="muted">Куда вернуть игру?</p>

    <div class="formgrid">
      <button class="btn"
        onclick="finishRehabilitation('${id}','debts')">
        Долги
      </button>

      <button class="btn"
        onclick="finishRehabilitation('${id}','unpassed')">
        Не пройдено
      </button>
    </div>

    <div class="actions">
      <button class="btn" onclick="closeModal()">Отмена</button>
    </div>
  `);
}

function finishRehabilitation(id,to){
  let f=findItem(id);

  if(!f || f.key!=='abandoned') return;

  let item=f.item;
  db.items.abandoned.splice(f.index,1);

  item.sub=to==='debts'?'debts':'';
  item.status=to;

  db.items[to].push(item);

  save();
  closeModal();
  render();
  toast('Элемент реабилитирован');
}
function decideRecommendation(id){
 if(!currentUser||currentUser.role==='hunterio')return toast('Недостаточно прав для проверки рекомендаций');
 let f=findItem(id);if(!f)return;
function approveRecommendation(id,to){
  let f=findItem(id);
  if(!f) return;

  let item=f.item;
  db.items[f.key].splice(f.index,1);

  if(item.type==='reaction'){
    item.sub=to;
    db.items.reactions.push(item);
  }
  else if(to==='toch'){
    item.sub='toch';
    db.items.debts.push(item);
  }
  else{
    item.sub=to==='debts'?'debts':'';
    db.items[to].push(item);
  }

  item.decision='approved';

  save();
  closeModal();
  render();
  toast('Рекомендация добавлена в список');
}
}
function approveRecommendation(id,to){
 let f=findItem(id);if(!f)return;let item=f.item;db.items[f.key].splice(f.index,1);
 if(item.type==='reaction'){item.sub=to;item.status=to;db.items.reactions.push(item)}else{if(!db.items[to])db.items[to]=[];item.status=to;db.items[to].push(item)}item.decision='approved';save();closeModal();render();toast('Рекомендация добавлена в список');
}
function rejectRecommendation(id){let f=findItem(id);if(!f)return;if(!confirm('Отказать и удалить эту рекомендацию навсегда?'))return;db.items[f.key].splice(f.index,1);save();render();toast('Рекомендация удалена')}
function rehabilitateRecommendation(id){
 let f=findItem(id);if(!f)return;
 let destinations=f.item.type==='reaction'?[['toFilm','Надо снять']]:[['debts','Долги'],['unpassed','Не пройдено']];
 openModal(`<h2>Реабилитация</h2><p class="muted">Выберите, куда вернуть элемент.</p><div class="formgrid">${destinations.map(([k,n])=>`<button class="btn" onclick="approveRecommendation('${id}','${k}')">${n}</button>`).join('')}</div>`);
}
function toggleFav(id){if(!currentUser)return authModal('login');let u=db.users.find(x=>x.id===currentUser.id);u.favorites=u.favorites||[];u.favorites.includes(id)?u.favorites=u.favorites.filter(x=>x!==id):u.favorites.push(id);currentUser=u;save();render()}
function renderProfile(c){if(!currentUser){c.innerHTML=`<div class="panel"><h2>Вы не вошли в аккаунт</h2><p class="muted">Войдите или зарегистрируйтесь, чтобы получить профиль.</p><div class="actions"><button class="btn primary" onclick="authModal('login')">Войти</button><button class="btn" onclick="authModal('register')">Регистрация</button></div></div>`;return}
let u=currentUser;c.innerHTML=`<div class="panel"><div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><img class="avatar" style="width:82px;height:82px" src="${esc(u.avatar||((currentPage==='admin'?'../':'')+'user/ava/default.png'))}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 80 80%22%3E%3Ccircle cx=%2240%22 cy=%2240%22 r=%2240%22 fill=%22%23404b60%22/%3E%3Ctext x=%2240%22 y=%2252%22 text-anchor=%22middle%22 font-size=%2238%22 fill=%22white%22%3E${u.name[0]}%3C/text%3E%3C/svg%3E'"><div><h2>${esc(u.name)}</h2>${roleBadge(u.role)}<div class="muted" style="font-size:12px;margin-top:6px">@${esc(u.login)}</div></div></div><div class="notice">${ROLE_INFO[u.role].desc}</div><div class="actions"><button class="btn" onclick="editOwnProfile()">Изменить профиль</button><button class="btn" onclick="showPage('favorites')">Любимые игры и реакции</button></div></div><div class="panel" style="margin-top:14px"><h3>Личные списки</h3><p class="muted">Эти материалы видны только в вашем профиле и не добавляются в общую библиотеку.</p><button class="btn" onclick="addPersonal()">＋ Добавить в личный список</button><div class="grid" style="margin-top:14px">${(u.personalGames||[]).map(x=>itemCard(x,'personal',0)).join('')}</div></div>`}
function renderFavorites(c){if(!currentUser){c.innerHTML='<div class="empty">Войдите, чтобы просматривать избранное.</div>';return}let ids=currentUser.favorites||[],items=ids.map(id=>findItem(id)?.item).filter(Boolean);c.innerHTML=`<div class="panel"><h2>Любимые игры и реакции</h2><p class="muted">Нажимайте сердечко на постере, чтобы добавлять и убирать элементы из избранного.</p></div><div class="grid" style="margin-top:15px">${items.map(x=>itemCard(x,'favorites',0)).join('')}</div>${items.length?'':'<div class="empty" style="margin-top:15px">Пока нет избранного. Нажмите ♡ на любом постере.</div>'}`}
function authModal(mode){openModal(`<h2>${mode==='login'?'Вход в аккаунт':'Регистрация'}</h2><form class="formgrid" onsubmit="submitAuth(event,'${mode}')">${mode==='register'?`<div><label class="label">Отображаемое имя</label><input name="name" required maxlength="30"></div>`:''}<div><label class="label">Логин</label><input name="login" required minlength="3" maxlength="24" autocomplete="username"></div><div><label class="label">Пароль</label><input name="password" type="password" required minlength="6" autocomplete="${mode==='login'?'current-password':'new-password'}"></div>${mode==='register'?`<div><label class="label">Аватар</label><input name="avatar" type="file" accept="image/*"></div>`:''}<button class="btn primary" type="submit">${mode==='login'?'Войти':'Создать аккаунт'}</button></form><div class="actions"><button class="btn" onclick="authModal('${mode==='login'?'register':'login'}')">${mode==='login'?'Создать аккаунт':'Уже есть аккаунт? Войти'}</button></div><div class="notice">Демо-режим: аккаунты и данные хранятся только в этом браузере. Для публичного сайта потребуется серверная авторизация.</div>${mode==='login'?'<div class="muted" style="font-size:11px">Первый запуск: демо-суперадминистратор Bog / god12345</div>':''}`)}
async function submitAuth(e,mode){e.preventDefault();let f=new FormData(e.target),login=String(f.get('login')).trim(),password=String(f.get('password'));if(mode==='login'){let u=db.users.find(x=>x.login.toLowerCase()===login.toLowerCase()&&x.password===password);if(!u)return toast('Неверный логин или пароль');if(u.role==='demon')return toast('Этот аккаунт заблокирован');currentUser=u;localStorage.setItem('hv-session',u.id);location.href=(currentPage==='admin'?'../':'')+'index.html'}
else{if(db.users.some(x=>x.login.toLowerCase()===login.toLowerCase()))return toast('Такой логин уже занят');let avatar='';let file=f.get('avatar');if(file&&file.size)avatar=await fileToData(file);let u={id:'u-'+Date.now(),login,password,name:String(f.get('name')).trim()||login,role:'bread',avatar,favorites:[],personalGames:[],created:Date.now()};db.users.push(u);currentUser=u;save();localStorage.setItem('hv-session',u.id);location.href=(currentPage==='admin'?'../':'')+'index.html'}}
function fileToData(file){
  return new Promise((resolve,reject)=>{
    if(!file || !file.type.startsWith('image/')){
      reject(new Error('Выберите изображение'));
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        const maxSize = 512;
        const scale = Math.min(1, maxSize / Math.max(img.width,img.height));

        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img,0,0,canvas.width,canvas.height);

        try {
          resolve(canvas.toDataURL('image/webp',0.82));
        } catch(e) {
          reject(e);
        }
      };

      img.onerror = () => reject(new Error('Не удалось прочитать изображение'));
      img.src = reader.result;
    };

    reader.onerror = () => reject(new Error('Ошибка загрузки файла'));
    reader.readAsDataURL(file);
  });
}
function logout(){currentUser=null;localStorage.removeItem('hv-session');location.href=(currentPage==='admin'?'../':'')+'index.html'}
function renderMenu(){let m=document.getElementById('profileMenu');if(!currentUser){const base = currentPage === 'admin' ? '../' : '';
m.innerHTML = `
  <a href="${base}login.html">↪ Войти</a>
  <a href="${base}register.html">＋ Регистрация</a>
`;document.getElementById('topUserLabel').textContent='Войти';document.getElementById('topAvatar').src=(currentPage==='admin'?'../':'')+'user/ava/default.png'}else{m.innerHTML=`<button onclick="showPage('profile')">◉ Посмотреть профиль</button><button onclick="showPage('favorites')">♥ Любимые игры</button><button onclick="showPage('favorites')">♥ Любимые реакции</button><button onclick="showPage('settings')">⚙ Настройки</button>${isGod()?'<button onclick="showPage(\'admin\')">♛ Управление аккаунтами</button>':''}<button onclick="logout()">↪ Выйти</button>`;document.getElementById('topUserLabel').textContent=currentUser.name;document.getElementById('topAvatar').src=currentUser.avatar||((currentPage==='admin'?'../':'')+'user/ava/default.png')}document.getElementById('adminNav').classList.toggle('hidden',!isGod())}
function editOwnProfile(){let u=currentUser;openModal(`<h2>Редактирование профиля</h2><form class="formgrid" onsubmit="saveOwnProfile(event)"><div><label class="label">Имя</label><input name="name" value="${esc(u.name)}" required></div><div><label class="label">Новая аватарка (можно загрузить свою)</label><input name="avatar" type="file" accept="image/*"></div><div><label class="label">Или путь к стандартной аватарке</label><input name="avatarPath" placeholder="user/ava/avatar01.png" value="${esc(u.avatar||'')}"></div><button class="btn primary">Сохранить</button></form>`)}
async function saveOwnProfile(e){
  e.preventDefault();

  const f = new FormData(e.target);
  const u = db.users.find(x => x.id === currentUser.id);

  if(!u) return;

  const oldName = u.name;
  const oldAvatar = u.avatar;

  try {
    u.name = String(f.get('name')).trim();

    const file = f.get('avatar');

    if(file && file.size){
      u.avatar = await fileToData(file);
    } else {
      const path = String(f.get('avatarPath') || '').trim();
      if(path) u.avatar = path;
    }

    save();

    currentUser = u;
    closeModal();
    renderMenu();
    render();

    toast('Аватарка и профиль обновлены');

  } catch(error) {
    u.name = oldName;
    u.avatar = oldAvatar;
    currentUser = u;

    console.error('Ошибка сохранения аватарки:',error);
    toast('Не удалось сохранить аватарку. Попробуйте изображение поменьше.');
  }
}
function renderAdmin(c){if(!isGod()){c.innerHTML='<div class="empty">Доступ только для роли «Бог».</div>';return}c.innerHTML=`<div class="panel"><div class="sectionhead"><h2>Пользователи</h2><span class="muted">${db.users.length} аккаунтов</span></div><div class="notice">Только супер-администратор может менять роли, блокировать и удалять аккаунты. Хантерио может управлять контентом, но не пользователями.</div>${db.users.map(u=>`<div class="adminrow"><div><b>${esc(u.name)}</b><div class="muted" style="font-size:11px">@${esc(u.login)}</div></div><div>${roleBadge(u.role)}</div><select id="role-${u.id}">${Object.entries(ROLE_INFO).map(([k,r])=>`<option value="${k}" ${u.role===k?'selected':''}>${r.name}</option>`).join('')}</select><div style="display:flex;gap:5px"><button class="btn small" onclick="changeRole('${u.id}')">Сохранить</button>${u.id!=='u-god'?`<button class="btn small danger" onclick="deleteUser('${u.id}')">Удалить</button>`:''}</div></div>`).join('')}</div><div class="panel" style="margin-top:14px"><h3>Визуализация ролей</h3><p class="muted">Для каждой роли можно указать PNG или GIF. Замените файлы в папке user/roles/ либо измените пути в ROLE_INFO.</p>${Object.entries(ROLE_INFO).map(([k,r])=>`<div class="adminrow"><div>${r.icon} <b>${r.name}</b></div><div class="muted">${esc(r.file)}</div><input id="rolefile-${k}" value="${esc(r.file)}"><button class="btn small" onclick="setRoleFile('${k}')">Путь</button></div>`).join('')}</div>`}
function changeRole(id){let u=db.users.find(x=>x.id===id);if(!u||!isGod())return;u.role=document.getElementById('role-'+id).value;save();render();toast('Роль изменена')}
function deleteUser(id){if(!isGod()||!confirm('Удалить аккаунт без возможности восстановления?'))return;db.users=db.users.filter(x=>x.id!==id);save();render();toast('Аккаунт удалён')}
function setRoleFile(k){ROLE_INFO[k].file=document.getElementById('rolefile-'+k).value;toast('Путь к иконке изменён. Для постоянного хранения внесите его в ROLE_INFO.')}
function renderSettings(c){c.innerHTML=`<div class="panel"><h2>Праздничное оформление</h2><p class="muted">Выберите тему. Для реальных фоновых изображений замените пути в блоке праздничных настроек в CSS.</p><div class="tabsrow">${Object.entries(HOLIDAYS).map(([k,h])=>`<button class="subtab" onclick="setHoliday('${k}')">${h.emoji} ${h.label}</button>`).join('')}</div><button class="btn" onclick="setHoliday('')">Обычная тема</button><div class="notice" id="holidayPhrase">Праздничные темы меняют акцентные цвета и короткие фразы.</div></div><div class="panel" style="margin-top:14px"><h3>Папки оформления</h3><div class="notice">Аватарки: <b>user/ava/</b> · Иконки ролей: <b>user/roles/</b> · Фоны праздников: <b>user/holidays/</b> · Иконка сайта: <b>user/system/site-icon.png</b></div><p class="muted">Пути вынесены отдельно, чтобы можно было заменить изображения без перестройки интерфейса.</p></div>`}
function setHoliday(k){document.body.className=k?'holiday-'+k:'';let h=HOLIDAYS[k];let p=document.getElementById('holidayPhrase');if(p)p.textContent=h?`${h.emoji} ${h.phrase}`:'Стандартное оформление восстановлено.';toast(h?`Тема: ${h.label}`:'Стандартная тема')}
function openAdd(cat){if(!canEdit())return;openModal(`<h2>Добавить элемент</h2><form class="formgrid" onsubmit="saveNewItem(event,'${cat}')"><div><label class="label">Название</label><input name="title" required></div><div><label class="label">Ссылка</label><input name="link" type="url" placeholder="https://..."></div><div><label class="label">Постер (URL, если есть)</label><input name="poster" type="url" placeholder="https://..."></div><button class="btn primary">Добавить в категорию</button></form>`)}
function openRecommend(){if(!canRecommend())return toast('Ваша роль не может отправлять рекомендации');openModal(`<h2>Новая рекомендация</h2><form class="formgrid" onsubmit="saveRecommendation(event)"><div><label class="label">Что рекомендуем?</label><select name="type"><option value="game">Игра</option><option value="reaction">Реакция / видео</option></select></div><div><label class="label">Название</label><input name="title" required></div><div><label class="label">Ссылка на Steam, видео, торрент или страницу</label><input name="link" type="url" required></div><div><label class="label">Постер (необязательно)</label><input name="poster" type="url"></div><div class="notice">Если постер не указан, карточка покажет «Упс тут Пусто». Автоматическое получение постера по ссылке подключается на серверной стороне.</div><button class="btn primary">Отправить рекомендацию</button></form>`)}
function newId(){return 'item-'+Date.now()+'-'+Math.random().toString(16).slice(2)}
function saveNewItem(e,cat){e.preventDefault();if(!canEdit())return;let f=new FormData(e.target);db.items[cat].push({id:newId(),title:f.get('title'),link:f.get('link'),poster:f.get('poster'),type:cat==='reactions'?'reaction':'game',addedBy:currentUser.name});save();closeModal();render();toast('Добавлено')}
function saveRecommendation(e) {
  e.preventDefault();

  if (!currentUser || !canRecommend()) {
    return toast('Нет прав для отправки рекомендации');
  }

  const f = new FormData(e.target);
  const type = f.get('type');

  if (!db.items.recommendations) {
    db.items.recommendations = [];
  }

  const item = {
    id: newId(),
    title: String(f.get('title')).trim(),
    link: f.get('link'),
    poster: f.get('poster'),
    type: type,
    sub: type === 'game' ? 'games' : 'videos',
    addedBy: currentUser.name,
    decision: 'pending'
  };

  db.items.recommendations.push(item);

  save();

  currentCat = 'recommendations';
  currentSub = item.sub;

  closeModal();
  render();

  toast('Рекомендация отправлена');
}
function editItem(id){let f=findItem(id);if(!f||!canEdit())return;let x=f.item;openModal(`<h2>Редактировать элемент</h2><form class="formgrid" onsubmit="saveEdit(event,'${id}')"><div><label class="label">Название</label><input name="title" value="${esc(x.title)}" required></div><div><label class="label">Ссылка</label><input name="link" value="${esc(x.link||'')}"></div><div><label class="label">Постер</label><input name="poster" value="${esc(x.poster||'')}"></div><button class="btn primary">Сохранить</button><button type="button" class="btn danger" onclick="deleteItem('${id}')">Удалить элемент</button></form>`)}
function editStatus(id){
  if(!canAct()) return toast('Недостаточно прав');

  let f=findItem(id);
  if(!f) return;

  let item=f.item;

  openModal(`
    <h2>Изменить статус</h2>

    <form class="formgrid" onsubmit="saveStatus(event,'${id}')">
      <div>
        <label class="label">Статус элемента</label>
        <input
          name="statusLabel"
          value="${esc(item.statusLabel||'')}"
          placeholder="Введите статус"
          required
          maxlength="50"
        >
      </div>

      <button class="btn primary" type="submit">
        Сохранить статус
      </button>
    </form>
  `);
}

function saveStatus(e,id){
  e.preventDefault();

  let f=findItem(id);
  if(!f) return;

  let data=new FormData(e.target);

  f.item.statusLabel=String(data.get('statusLabel')).trim();

  save();
  closeModal();
  render();

  toast('Статус изменён');
}

function editReactionStats(){
  if(!canEdit()) return toast('Недостаточно прав');

  if(!db.reactionStats){
    db.reactionStats={need:0,watched:0};
  }

  openModal(`
    <h2>Счётчики реакций</h2>

    <form class="formgrid" onsubmit="saveReactionStats(event)">

      <label class="label">
        Надо посмотреть
        <input type="number" name="need"
          min="0" value="${db.reactionStats.need}">
      </label>

      <label class="label">
        Просмотрено
        <input type="number" name="watched"
          min="0" value="${db.reactionStats.watched}">
      </label>

      <button class="btn primary" type="submit">
        Сохранить цифры
      </button>

    </form>
  `);
}

function saveReactionStats(e){
  e.preventDefault();

  if(!canEdit()) return;

  const data=new FormData(e.target);

  db.reactionStats={
    need:Math.max(0,parseInt(data.get('need'),10)||0),
    watched:Math.max(0,parseInt(data.get('watched'),10)||0)
  };

  save();
  closeModal();
  render();

  toast('Счётчики обновлены');
}
function saveEdit(e,id){e.preventDefault();let f=findItem(id),d=new FormData(e.target);if(!f)return;Object.assign(f.item,{title:d.get('title'),link:d.get('link'),poster:d.get('poster')});save();closeModal();render()}
function deleteItem(id){let f=findItem(id);if(!f||!canEdit())return;if(!confirm('Удалить элемент?'))return;db.items[f.key].splice(f.index,1);save();closeModal();render()}
function addPersonal(){if(!currentUser)return;openModal(`<h2>Личный список</h2><form class="formgrid" onsubmit="savePersonal(event)"><div><label class="label">Название</label><input name="title" required></div><div><label class="label">Ссылка</label><input name="link"></div><div><label class="label">Постер URL</label><input name="poster"></div><button class="btn primary">Добавить только себе</button></form>`)}
function savePersonal(e){e.preventDefault();let f=new FormData(e.target),u=db.users.find(x=>x.id===currentUser.id);u.personalGames=u.personalGames||[];u.personalGames.push({id:newId(),title:f.get('title'),link:f.get('link'),poster:f.get('poster'),type:'game'});currentUser=u;save();closeModal();render()}

document.getElementById('profileBtn').onclick=()=>document.getElementById('profileMenu').classList.toggle('show');

// Фоновая музыка Hantario Vibe
const music = new Audio(
  (currentPage === 'admin' ? '../' : '') +
  'user/audio/hantario-vibe-theme.m4a'
);

music.loop = true;
music.preload = 'auto';
music.volume = 0.35;

// Пробуем включить музыку сразу.
// Если браузер запретит автозапуск — включим при первом действии.
let musicStarted = false;

function startMusic() {
  if (musicStarted) return;

  music.play()
    .then(() => {
      musicStarted = true;
    })
    .catch(() => {
      // Браузер пока не разрешил воспроизведение.
    });
}

startMusic();

['click', 'keydown', 'touchstart'].forEach(eventName => {
  document.addEventListener(eventName, startMusic, {
    once: true,
    passive: true
  });
});

// Кнопка звука открывает настройки громкости
document.getElementById('audioBtn').onclick = () => {
  document.getElementById('audioPop').classList.toggle('show');
  startMusic();
};

// Настоящая регулировка громкости
const volumeSlider = document.getElementById('volume');

if (volumeSlider) {
  volumeSlider.min = 0;
  volumeSlider.max = 100;
  volumeSlider.step = 1;
  volumeSlider.value = 35;

  volumeSlider.oninput = e => {
    music.volume = Number(e.target.value) / 100;
  };
}

document.addEventListener('click',e=>{if(!e.target.closest('.dropdown')){document.getElementById('profileMenu').classList.remove('show');document.getElementById('audioPop').classList.remove('show')}});

function renderAuthPage(){
 const mode=currentPage==='register'?'register':'login';
 const c=document.getElementById('content');
 document.getElementById('pageTitle').textContent=mode==='login'?'Вход в аккаунт':'Регистрация';
 document.getElementById('pageDesc').textContent=mode==='login'?'Войдите, чтобы работать с общей библиотекой.':'Создайте аккаунт Хантарио Вайб.';
 document.getElementById('heroIcon').textContent=mode==='login'?'↪':'＋';
 c.innerHTML=`<div class="panel" style="max-width:560px;margin:auto"><h2>${mode==='login'?'Войти':'Создать аккаунт'}</h2>
 <form class="formgrid" onsubmit="submitAuth(event,'${mode}')">
 ${mode==='register'?'<div><label class="label">Отображаемое имя</label><input name="name" required maxlength="30"></div>':''}
 <div><label class="label">Логин</label><input name="login" required minlength="3" maxlength="24" autocomplete="username"></div>
 <div><label class="label">Пароль</label><input name="password" type="password" required minlength="6" autocomplete="${mode==='login'?'current-password':'new-password'}"></div>
 ${mode==='register'?'<div><label class="label">Аватар (необязательно)</label><input name="avatar" type="file" accept="image/*"></div>':''}
 <button class="btn primary" type="submit">${mode==='login'?'Войти':'Зарегистрироваться'}</button></form>
 <div class="actions"><a class="btn" href="${mode==='login'?'register.html':'login.html'}">${mode==='login'?'Создать аккаунт':'Уже есть аккаунт? Войти'}</a></div>
 <div class="notice">Демо-режим: данные сохраняются в браузере. Для общего доступа с разных устройств подключите серверную базу и авторизацию.</div></div>`;
}

function boot(){
 currentUser=loadSession();
 if(currentPage==='library'){const hash=location.hash.replace('#','');const saved=localStorage.getItem('hv-category');if(CATS.some(x=>x[0]===hash))currentCat=hash;else if(CATS.some(x=>x[0]===saved))currentCat=saved;currentSub=SUBS[currentCat]?.[0]?.[0]||'';}
 renderMenu();
 if(currentPage==='login'||currentPage==='register')renderAuthPage();
 else render();
}
boot();
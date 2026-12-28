const C=window.HV_CONFIG,$=id=>document.getElementById(id);
const ready=!C.url.includes('ТВОЙ')&&window.supabase;
const sb=ready?supabase.createClient(C.url,C.key):null;
const MAIL='@mistermab2004-oss.github.io';
const ROLES={god:['Бог','👑'],hunterio:['Хантерио','🛡️'],mudon:['Мудон','✏️'],bread:['Хлеб','🍞'],leps:['Лепс','👁️'],demon:['Демон','⛔']};
const CATS=[['passed','🎮 Пройденные'],['party','🌙 На вечерок'],['unpassed','🕹️ Не пройденные'],['debts','📌 Долги'],['reactions','🎬 Реакции'],['fnf','🎵 ФНФ'],['mods','🧩 Моды'],['comics','📖 Комиксы'],['abandoned','🗑️ Заброшенные'],['unlikely','🤔 Врядли'],['other','📦 Другое'],['recommendations','⭐ Рекомендации']];
const SUBS={debts:{debts:'Долги',mabs:'Поиграть с Мабом',toch:'Точно'},reactions:{toFilm:'Надо снять',filmed:'Отснятые',toPodd:'Для стрима',abandoned:'Заброшенные реакции'},other:{castle:'Замок',characters:'Персонажи',hunterTries:'Хантер пробует',cities:'Города',gratitude:'Благодарности',films:'Фильмы',interesting:'Самое интересное',prazdnik:'Новый Год',doso:'Достопримечательности',otherActivity:'Другая деятельность'},recommendations:{game:'Игры',reaction:'Реакции'}};
const STAT=[['Жду','#ffd166'],['В процессе','#4cc9f0'],['Огонь','#ff6b35'],['Готово','#36c98f'],['Пауза','#b388ff'],['Отмена','#ff4d5e']];
const MOODS={online:['В сети','#36c98f'],play:['Играю','#4cc9f0'],stream:['Стримлю','#b388ff'],busy:['Занят','#ff4d5e'],away:['Отошёл','#ffd166']};
const HOL={newyear:['🎄','Новый год','Долги в подарок не принимаются!'],halloween:['🎃','Хэллоуин','Заброшенные игры восстают из мёртвых…'],teacher:['📚','День учителя','Кто не прошёл — тому двойка.'],september:['🎒','1 сентября','Домашка: закрыть один долг.'],march:['🌷','8 марта','Всем цветы и по сердечку на постер!'],birthday:['🎂','День создателя','Создатель сегодня всегда прав.'],streamer:['🎙️','День стримера','Чат, мы в эфире!'],may:['🕊️','9 мая','Помним и чтим.'],space:['🚀','День космонавтики','Поехали!']};
let me=null,items=[],favs=new Set(),cfg={},sub='',search='';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const url=u=>/^(https?:|data:image\/|user\/)/i.test(u||'')?esc(u):'';
const role=()=>me?.role||'guest',edit=()=>['god','hunterio','mudon'].includes(role()),act=()=>edit()||role()==='bread',rec=()=>['god','mudon','bread','leps'].includes(role());
const NOIMG="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#232b3a"/><text x="100" y="155" fill="#aab5c8" text-anchor="middle" font-family="sans-serif">Упс тут Пусто</text></svg>');
const img=(src,cls)=>`<img class="${cls}" src="${url(src)||NOIMG}" onerror="this.onerror=null;this.src=NOIMG">`;
const ava=p=>img(p?.avatar||C.avatars[0],'avatar big');
const badge=r=>`<span class="rolepill">${img(cfg.icons?.[r]||`user/roles/${r}.png`,'roleicon')}${ROLES[r][0]}</span>`;
const glow=(t,c)=>`<span class="glow" style="--c:${/^#[0-9a-f]{6}$/i.test(c)?c:'#9ba7bb'}">${esc(t)}</span>`;
const btn=(t,a,c='')=>`<button class="btn ${c}" data-a="${esc(a)}">${t}</button>`;
function toast(t){const n=document.createElement('div');n.className='toast';n.textContent=t;document.body.append(n);setTimeout(()=>n.remove(),3500)}
async function q(p){const{data,error}=await p;if(error){toast(error.message);throw error}return data}
const modal=h=>{$('modal').innerHTML=h;$('modalBack').classList.add('show')},closeModal=()=>$('modalBack').classList.remove('show');
function form(title,fields,done){modal(`<h2>${title}</h2><form class="formgrid">${fields}<button class="btn primary">Готово</button></form>`);$('modal').querySelector('form').onsubmit=async e=>{e.preventDefault();await done(Object.fromEntries(new FormData(e.target)));closeModal();route()}}
const inp=(n,l,v='',x='')=>`<label class="label">${l}<input name="${n}" value="${esc(v)}" ${x}></label>`;
const sel=(n,l,o,v)=>`<label class="label">${l}<select name="${n}">${Object.entries(o).map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
async function picture(file,size=300){if(!file?.size)return '';if(file.type==='image/gif'){if(file.size>200000){toast('GIF больше 200 КБ');return ''}return new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(file)})}
 const b=await createImageBitmap(file),k=Math.min(1,size/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/webp',.82)}
async function autoPoster(link){let m;if(m=link.match(/store\.steampowered\.com\/app\/(\d+)/))return `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${m[1]}/library_600x900.jpg`;
 if(m=link.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/))return `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`;
 try{const j=await(await fetch('https://api.microlink.io/?url='+encodeURIComponent(link))).json();return j.data?.image?.url||''}catch{return ''}}
async function load(){if(!sb){const d=window.HV_ARCHIVE;items=[];for(const[cat,v]of Object.entries(d))for(const[s,l]of Object.entries(Array.isArray(v)?{'':v}:v))l.forEach((x,i)=>items.push({...x,id:cat+s+i,cat,sub:s,type:cat==='reactions'?'reaction':'game'}));return}
 const{data:{session}}=await sb.auth.getSession();
 me=session?(await q(sb.from('profiles').select().eq('id',session.user.id).maybeSingle())):null;
 items=await q(sb.from('items').select().order('created_at'));
 cfg=Object.fromEntries((await q(sb.from('settings').select())).map(r=>[r.key,r.value]));
 favs=new Set(me?(await q(sb.from('favorites').select('item_id'))).map(r=>r.item_id):[])}
function card(x){const a=(t,n,c)=>btn(t,n+':'+x.id,c);let b='';
 if(x.pending){if(edit())b=a('Согласиться','approve','good')+a('Отказать','del','danger')}
 else if(act())b={unpassed:a('Пройдено','move.passed','good')+a('Заброшено','move.abandoned','danger'),debts:a('Отправить','send')+a('Заброшено','move.abandoned','danger'),unlikely:a('Долг','move.debts'),reactions:x.sub==='abandoned'?a('Реабилитация','rehab','good'):a('Посмотрено','move.filmed','good')+a('Заброшено','move.abandoned','danger'),abandoned:a('Реабилитация','rehab','good')}[x.cat]||'';
 if(edit())b+=a('✎','edit');
 const status=['fnf','mods','comics','reactions'].includes(x.cat)&&(x.status||act())?`<button class="posterbadge" data-a="status:${x.id}">${glow(x.status||'Статус ✎',x.color)}</button>`:'';
 const pic=img(x.poster,'poster'),link=url(x.link);
 return `<article class="card"><div class="posterwrap">${link?`<a href="${link}" target="_blank" rel="noopener">${pic}</a>`:pic}<button class="heart ${favs.has(x.id)?'on':''}" data-a="fav:${x.id}">${favs.has(x.id)?'♥':'♡'}</button>${status}</div><div class="cardbody"><div class="cardtitle">${esc(x.title)}</div><div class="cardmeta">${x.type==='reaction'?'Реакция':'Игра'} · ${esc(x.added_name||'Архив')}</div></div><div class="cardactions">${b}</div></article>`}
const grid=l=>l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<div class="empty">Упс тут Пусто</div>';
const need=()=>me?'':'<div class="panel">Сначала <a href="#/login">войди</a> или <a href="#/register">зарегистрируйся</a>.</div>';
const PAGES={
 lib(cat){const s=SUBS[cat];if(s&&!(sub in s))sub=Object.keys(s)[0];
  const list=items.filter(x=>x.cat===cat&&(!s||(cat==='recommendations'?x.type:x.sub)===sub)&&x.title.toLowerCase().includes(search.toLowerCase()));
  const count=t=>items.filter(x=>x.cat==='reactions'&&x.sub===t).length;
  return [CATS.find(c=>c[0]===cat)[1],`<div class="toolbar"><input id="search" placeholder="Поиск..." value="${esc(search)}">${edit()&&cat!=='recommendations'?btn('＋ Добавить','add:'+cat,'primary'):''}</div>${s?`<div class="tabsrow">${Object.entries(s).map(([k,n])=>`<button class="subtab ${k===sub?'active':''}" data-a="sub:${k}">${n}</button>`).join('')}</div>`:''}${cat==='reactions'?`<p class="muted">Надо снять: ${count('toFilm')} · Отснято: ${count('filmed')}</p>`:''}${cat==='recommendations'?(rec()?'<div class="recommend-empty" data-a="recommend"><div><div class="plus">＋</div><b>Добавить рекомендацию</b></div></div><br>':''):''}<div id="list">${grid(list)}</div>`]},
 login:()=>auth(false),register:()=>auth(true),
 profile:async()=>{if(!me)return['Профиль',need()];const p=await q(sb.from('personal').select());const m=MOODS[me.mood]||MOODS.online;
  return['Профиль',`<div class="panel">${ava(me)}<h2>${esc(me.name)}</h2>${badge(me.role)} ${glow(me.status||m[0],m[1])}<div class="actions">${btn('Изменить','me')}</div></div><h3>Мои списки (видишь только ты)</h3>${btn('＋ Игра или видео','mine')}<div class="grid">${p.map(x=>`<article class="card"><a href="${url(x.link)||'#/profile'}" target="_blank" rel="noopener">${img(x.poster,'poster')}</a><div class="cardbody">${esc(x.title)}</div><div class="cardactions">${btn('Удалить','unmine:'+x.id,'danger')}</div></article>`).join('')}</div>`]},
 games:()=>['Любимые игры',need()||grid(items.filter(x=>favs.has(x.id)&&x.type==='game'))],
 videos:()=>['Любимые реакции',need()||grid(items.filter(x=>favs.has(x.id)&&x.type==='reaction'))],
 users:()=>people(false),friends:()=>people(true),
 history:async()=>{const h=sb?await q(sb.from('history').select().order('at',{ascending:false}).limit(200)):[];const n={};h.forEach(r=>n[r.who]=(n[r.who]||0)+1);
  return['Кто что менял',`<p>${Object.entries(n).map(([w,c])=>`<span class="rolepill">${esc(w)}: ${c}</span>`).join(' ')}</p>${h.map(r=>`<div class="notice"><b>${esc(r.who)}</b> ${esc(r.action)} «${esc(r.title)}» <span class="muted">${esc(r.details)} · ${new Date(r.at).toLocaleString('ru')}</span></div>`).join('')||'<div class="empty">Изменений пока нет</div>'}`]},
 settings:()=>['Настройки',`<div class="panel"><h3>Праздничный стиль (только у тебя)</h3>${btn('Авто по дате','theme:')}${btn('Обычный','theme:none')}${Object.entries(HOL).map(([k,h])=>btn(h[0]+' '+h[1],'theme:'+k)).join('')}</div>`],
 admin:async()=>{if(role()!=='god')return['Управление','<div class="empty">Только для Бога</div>'];const u=await q(sb.from('profiles').select().order('login'));
  return['Управление аккаунтами',u.map(p=>`<div class="notice row">${ava(p)}<b>${esc(p.name)}</b> @${esc(p.login)} ${badge(p.role)}${btn('Изменить','user:'+p.id)}${p.id!==me.id?btn('Удалить','kill:'+p.id,'danger'):''}</div>`).join('')+'<h3>Мини-иконки ролей</h3>'+Object.keys(ROLES).map(r=>badge(r)+btn('PNG/GIF','icon:'+r)).join(' ')]}
};
function auth(reg){setTimeout(()=>{const f=$('auth');if(f)f.onsubmit=async e=>{e.preventDefault();if(!sb)return toast('Сначала подключи базу: js/config.js');const d=Object.fromEntries(new FormData(f)),cred={email:d.login.toLowerCase()+MAIL,password:d.password};
  await q(reg?sb.auth.signUp({...cred,options:{data:{name:d.name}}}):sb.auth.signInWithPassword(cred));await load();location.hash='#/profile'}});
 return[reg?'Регистрация':'Вход',`<div class="panel narrow"><form id="auth" class="formgrid">${reg?inp('name','Имя','','required maxlength="30"'):''}${inp('login','Логин (латиницей)','','required pattern="[A-Za-z0-9_]{3,24}"')}${inp('password','Пароль','','type="password" required minlength="6"')}<button class="btn primary">${reg?'Создать аккаунт':'Войти'}</button></form><p><a href="#/${reg?'login':'register'}">${reg?'Уже есть аккаунт':'Регистрация'}</a></p></div>`]}
async function people(only){const title=only?'Друзья':'Пользователи';if(!me)return[title,need()];const[u,f]=await Promise.all([q(sb.from('profiles').select()),q(sb.from('friends').select())]);
 return[title,u.filter(p=>p.id!==me.id).map(p=>{const r=f.find(x=>x.from_id===p.id||x.to_id===p.id);if(only&&!r)return'';const m=MOODS[p.mood]||MOODS.online;
  const b=!r?btn('Запрос дружбы','ask:'+p.id):r.accepted?'✅ Друг '+btn('Убрать','unfriend:'+p.id):r.to_id===me.id?btn('Принять','accept:'+p.id,'good')+btn('Отклонить','unfriend:'+p.id,'danger'):'⏳ Отправлено '+btn('Отменить','unfriend:'+p.id);
  return `<div class="notice row">${ava(p)}<b>${esc(p.name)}</b>${badge(p.role)}${glow(p.status||m[0],m[1])}${b}</div>`}).join('')||'<div class="empty">Упс тут Пусто</div>']}
const move=(id,cat,s='')=>{const x=items.find(i=>i.id===id);if(x.type==='reaction'){s=cat==='abandoned'?'abandoned':cat==='reactions'?s:cat;cat='reactions'}else if(cat==='debts'&&!s)s='debts';return q(sb.rpc('move_item',{i:id,c:cat,s}))};
function choose(title,list,done){modal(`<h2>${title}</h2><div class="formgrid">${list.map((l,i)=>`<button class="btn" data-i="${i}">${l[0]}</button>`).join('')}</div>`);$('modal').querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{await done(...list[b.dataset.i].slice(1));closeModal();await load();route()})}
const fields=(x={})=>inp('title','Название',x.title,'required')+inp('link','Ссылка (Steam, видео, торрент…)',x.link,'type="url"')+inp('poster','Ссылка на постер (пусто = найду сам)',x.poster)+'<label class="label">или файл<input type="file" name="file" accept="image/*"></label>';
async function read(d){const link=d.link||'';return{title:d.title,link,poster:await picture(d.file)||d.poster||(link?await autoPoster(link):'')}}
async function action(name,arg){const x=items.find(i=>i.id===arg);
 if(name==='sub'){sub=arg;return route()}
 if(name==='theme'){localStorage.setItem('hv-theme',arg);return theme()}
 if(!sb)return toast('Сначала подключи базу: js/config.js');
 if(!me)return location.hash='#/login';
 if(name.startsWith('move.'))await move(arg,name.slice(5));
 else if(name==='send')return choose('Куда отправить?',[['Долги (Точно)','debts','toch'],['Пройдено','passed'],['Не пройдено','unpassed'],['На вечерок','party']],(c,s)=>move(arg,c,s));
 else if(name==='rehab'){if(x.type==='reaction')await move(arg,'reactions','toFilm');else return choose('Реабилитация',[['Долг','debts'],['Не пройдено','unpassed']],c=>move(arg,c))}
 else if(name==='approve')return choose('В какой список?',x.type==='reaction'?[['Надо снять','reactions','toFilm'],['Снятое','reactions','filmed']]:[['Долг','debts','debts'],['Точно','debts','toch'],['Врядли','unlikely','']],(cat,s)=>q(sb.from('items').update({cat,sub:s,pending:false}).eq('id',arg)));
 else if(name==='del'){if(!confirm('Удалить навсегда?'))return;await q(sb.from('items').delete().eq('id',arg));closeModal()}
 else if(name==='fav')await q(favs.has(arg)?sb.from('favorites').delete().eq('item_id',arg):sb.from('favorites').insert({item_id:arg}));
 else if(name==='status')return act()&&form('Статус',sel('p','Выбери',Object.fromEntries(STAT.map((s,i)=>[i,s[0]])))+inp('t','или свой текст','','maxlength="50"'),d=>q(sb.rpc('set_status',{i:arg,t:d.t||STAT[d.p][0],col:STAT[d.p][1]})).then(load));
 else if(name==='add')return form('Добавить',fields(),async d=>{await q(sb.from('items').insert({...await read(d),cat:arg,sub:SUBS[arg]?sub:'',type:arg==='reactions'?'reaction':'game',added_name:me.name}));await load()});
 else if(name==='recommend')return form('Рекомендация',sel('type','Что это?',{game:'Игра',reaction:'Реакция'})+fields(),async d=>{await q(sb.from('items').insert({...await read(d),type:d.type,cat:'recommendations',pending:true,added_name:me.name}));sub=d.type;search='';await load();toast('Добавлено!')});
 else if(name==='edit'){form('Изменить',fields(x)+btn('Удалить','del:'+arg,'danger').replace('<button','<button type="button"'),async d=>{await q(sb.from('items').update(await read(d)).eq('id',arg));await load()});return}
 else if(name==='me')return form('Мой профиль',inp('name','Имя',me.name,'required maxlength="30"')+sel('avatar','Стандартная аватарка',Object.fromEntries([['','оставить'],...C.avatars.map(a=>[a,a.split('/').pop()])]))+'<label class="label">или своя<input type="file" name="file" accept="image/*"></label>'+sel('mood','Свет статуса',Object.fromEntries(Object.entries(MOODS).map(([k,v])=>[k,v[0]])),me.mood)+inp('status','Текст статуса',me.status,'maxlength="60"'),async d=>{await q(sb.from('profiles').update({name:d.name,mood:d.mood,status:d.status,avatar:await picture(d.file)||d.avatar||me.avatar}).eq('id',me.id));await load()});
 else if(name==='mine')return form('В мой список',sel('type','Тип',{game:'Игра',reaction:'Видео'})+fields(),async d=>q(sb.from('personal').insert({...await read(d),type:d.type})));
 else if(name==='unmine')await q(sb.from('personal').delete().eq('id',arg));
 else if(name==='ask')await q(sb.from('friends').insert({from_id:me.id,to_id:arg}));
 else if(name==='accept')await q(sb.from('friends').update({accepted:true}).eq('from_id',arg).eq('to_id',me.id));
 else if(name==='unfriend')await q(sb.from('friends').delete().or(`from_id.eq.${arg},to_id.eq.${arg}`).or(`from_id.eq.${me.id},to_id.eq.${me.id}`));
 else if(name==='user'){const p=await q(sb.from('profiles').select().eq('id',arg).single());return form('Аккаунт',inp('name','Имя',p.name,'required')+sel('role','Роль',Object.fromEntries(Object.entries(ROLES).map(([k,v])=>[k,v[0]])),p.role),d=>q(sb.from('profiles').update(d).eq('id',arg)).then(load))}
 else if(name==='kill'){if(!confirm('Удалить аккаунт?'))return;await q(sb.rpc('delete_user',{u:arg}))}
 else if(name==='icon')return form('Иконка роли','<input type="file" name="file" accept="image/*" required>',async d=>{const p=await picture(d.file,64);if(p){await q(sb.from('settings').upsert({key:'icons',value:{...cfg.icons,[arg]:p}}));await load()}});
 else if(name==='logout'){await sb.auth.signOut();location.hash='#/passed'}
 await load();route()}
function theme(){const d=new Date(),md=(d.getMonth()+1)*100+d.getDate(),auto=md>=1220||md<=110?'newyear':{1031:'halloween',1005:'teacher',901:'september',308:'march',521:'birthday',713:'streamer',509:'may',412:'space'}[md];
 const k=localStorage.getItem('hv-theme')||auto,h=HOL[k];document.body.className=h?'holiday-'+k:'';
 document.body.style.backgroundImage=h?`linear-gradient(#0b0d12bb,#0b0d12ee),url(user/holidays/${k}.jpg)`:'';
 $('phrase').innerHTML=h?`<div class="notice"><span class="bounce">${h[0]}</span> <b>${h[1]}:</b> ${h[2]}</div>`:''}
async function route(){let p=location.hash.slice(2)||'passed';const cat=CATS.some(c=>c[0]===p);
 $('nav').innerHTML=CATS.map(([k,n])=>`<a class="tab ${k===p?'active':''}" href="#/${k}">${n}<span class="count">${items.filter(x=>x.cat===k).length}</span></a>`).join('');
 $('profileBtn').innerHTML=me?ava(me)+esc(me.name)+' ⌄':'Войти ⌄';
 $('profileMenu').innerHTML=(me?[['profile','👤 Мой профиль'],['games','♥ Любимые игры'],['videos','♥ Любимые реакции'],['users','👥 Пользователи'],['friends','🤝 Друзья'],['history','📊 Изменения'],['settings','⚙ Настройки'],...(role()==='god'?[['admin','👑 Управление']]:[])]:[['login','Войти'],['register','Регистрация'],['settings','⚙ Настройки']]).map(([k,n])=>`<a href="#/${k}">${n}</a>`).join('')+(me?btn('↪ Выйти','logout'):'');
 let title,html;if(role()==='demon'){[title,html]=['⛔ Бан','<div class="empty">Этот аккаунт заблокирован.</div>'+btn('Выйти','logout')]}
 else if(!sb&&['profile','users','friends','admin'].includes(p))[title,html]=['Нужна база','<div class="panel">Заполни js/config.js по инструкции README.</div>'];
 else[title,html]=await(cat?PAGES.lib(p):(PAGES[p]||(()=>PAGES.lib('passed')))());
 $('title').textContent=title;$('content').innerHTML=html;
 const s=$('search');if(s)s.oninput=()=>{search=s.value;const at=s.selectionStart;route().then(()=>{$('search').focus();$('search').setSelectionRange(at,at)})}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a){e.preventDefault();const[n,...r]=a.dataset.a.split(':');action(n,r.join(':'))}
 for(const[b,p]of[['profileBtn','profileMenu'],['audioBtn','audioPop']]){if(e.target.closest('#'+b))$(p).classList.toggle('show');else if(!e.target.closest('#'+p)||e.target.closest('a'))$(p).classList.remove('show')}});
const music=new Audio('user/audio/hantario-vibe-theme.m4a');music.loop=true;music.volume=.35;
$('play').onclick=()=>music.paused?music.play():music.pause();music.onplay=()=>$('play').textContent='⏸ Пауза';music.onpause=()=>$('play').textContent='▶ Играть';
$('volume').oninput=e=>music.volume=e.target.value/100;
$('modalBack').onclick=e=>{if(e.target.id==='modalBack')closeModal()};
addEventListener('hashchange',()=>{sub='';search='';closeModal();route()});
(async()=>{theme();try{await load()}catch(e){console.error(e)}await route();if(!sb)toast('База не подключена: только просмотр');
 sb?.channel('items').on('postgres_changes',{event:'*',schema:'public',table:'items'},async()=>{await load();if(!$('modalBack').classList.contains('show')&&!['#/login','#/register'].includes(location.hash))route()}).subscribe()})();
// Автозапуск музыки
(()=>{
  const events=['click','keydown','touchend'];
  const off=()=>events.forEach(n=>removeEventListener(n,go,true));
  const go=e=>{
    if(e.target.closest?.('#play')) return; // кнопка сама включит
    music.play().catch(()=>{});
  };
  events.forEach(n=>addEventListener(n,go,true));
  music.addEventListener('play',off,{once:true});
  music.play().catch(()=>{});
})();

const C=window.HV_CONFIG,$=id=>document.getElementById(id);
const ready=!C.url.includes('ТВОЙ')&&window.supabase;
const sb=ready?supabase.createClient(C.url,C.key):null;
const MAIL='@mistermab2004-oss.github.io';
const ROLES={god:['Бог','👑'],hunterio:['Хантерио','🛡️'],mudon:['Мудон','✏️'],bread:['Хлеб','🍞'],leps:['Лепс','👁️'],demon:['Демон','⛔']};
const DEF=[['passed','🎮 Пройденные'],['party','🌙 На вечерок'],['unpassed','🕹️ Не пройденные'],['debts','📌 Долги'],['reactions','🎬 Реакции'],['fnf','🎵 ФНФ'],['mods','🧩 Моды'],['comics','📖 Комиксы'],['abandoned','🗑️ Заброшенные'],['unlikely','🤔 Врядли'],['other','📦 Другое'],['recommendations','⭐ Рекомендации']];
const DSUB={debts:{debts:'Долги',mabs:'Поиграть с Мабом',toch:'Точно'},reactions:{toFilm:'Надо снять',filmed:'Отснятые',toPodd:'Для стрима',abandoned:'Заброшенные реакции'},other:{castle:'Замок',characters:'Персонажи',hunterTries:'Хантер пробует',cities:'Города',gratitude:'Благодарности',films:'Фильмы',interesting:'Самое интересное',prazdnik:'Новый Год',doso:'Достопримечательности',otherActivity:'Другая деятельность'},recommendations:{game:'Игры',reaction:'Реакции'}};
let CATS=[],SUBS={},tree=[],all=[],arch=new URLSearchParams(location.search).get('a')||localStorage.getItem('hv-arch')||'hunter';
const ARCH={hunter:{name:'XAHTEPIO VAIB',logo:'logo',icon:'site-icon',yt:['XaHTepplaystream','timewithxahtep4954']},mab:{name:'MABARIO VAIB',logo:'logo_mab',icon:'mab_icon',yt:['MisterMABPlay']}};
const BTN={passed:'Пройдено',abandoned:'Заброшено',send:'Отправить',debt:'Долг',watched:'Посмотрено',rehab:'Реабилитация'};
const DB={unpassed:['passed','abandoned'],debts:['send','abandoned'],unlikely:['debt'],reactions:['watched','abandoned'],abandoned:['rehab']};
function applyCats(){const h=arch==='hunter';tree=cfg['cats:'+arch]||[...DEF,['inbox','📥 Разобрать']].map(([k,n])=>{const s={};if(k!=='recommendations'&&(h||k==='reactions'))for(const[a,t]of Object.entries(DSUB[k]||{}))if(h||a!=='toPodd')s[a]={n:t,...(a==='filmed'?{b:[]}:a==='abandoned'?{b:['rehab']}:{})};return{k,n,b:DB[k]||[],s}});
 if(!tree.some(c=>c.k==='shorts'))tree.push({k:'shorts',n:'📱 Шортсы',b:[],s:{}});
 if(!cfg['cats:'+arch]){const i=tree.findIndex(c=>c.k==='shorts'),[sh]=tree.splice(i,1),f=tree.findIndex(c=>c.k==='fnf');tree.splice(f<0?i:f,0,sh)}
 tree.forEach(c=>c.n=c.n.replace(/[<>]/g,''));CATS=tree.map(c=>[c.k,c.n]);SUBS={};tree.forEach(c=>{if(Object.keys(c.s).length)SUBS[c.k]=Object.fromEntries(Object.entries(c.s).map(([k,v])=>[k,v.n]))});SUBS.recommendations=DSUB.recommendations}
const auto=t=>/заброш|отмен/i.test(t)?'#ff5c6c':/готов|прочит|пройд/i.test(t)?'#4ade80':/сери|сезон/i.test(t)?'#38d9ff':/песн/i.test(t)?'#c9a0ff':/видео/i.test(t)?'#ff9f43':'#ffe066';
const STAT=[['Жду','#ffd166'],['В процессе','#4cc9f0'],['Огонь','#ff6b35'],['Готово','#36c98f'],['Пауза','#b388ff'],['Отмена','#ff4d5e']];
const MOODS={online:['В сети','#36c98f'],play:['Играю','#4cc9f0'],stream:['Стримлю','#b388ff'],busy:['Занят','#ff4d5e'],away:['Отошёл','#ffd166']};
const HOL={newyear:['🎄','Новый год','Долги в подарок не принимаются!'],halloween:['🎃','Хэллоуин','Заброшенные игры восстают из мёртвых…'],teacher:['📚','День учителя','Кто не прошёл — тому двойка.'],september:['🎒','1 сентября','Домашка: закрыть один долг.'],march:['🌷','8 марта','Всем цветы и по сердечку на постер!'],birthday:['🎂','День создателя','Создатель сегодня всегда прав.'],streamer:['🎙️','День стримера','Чат, мы в эфире!'],may:['🕊️','9 мая','Помним и чтим.'],space:['🚀','День космонавтики','Поехали!']};
let me=null,items=[],favs=new Set(),cfg={},sub='',search='';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const url=u=>/^(https?:|data:image\/|user\/)/i.test(u||'')?esc(u):'';
const role=()=>me?.role||'guest',edit=()=>['god','hunterio','mudon'].includes(role()),act=()=>edit()||role()==='bread',rec=()=>!me?.guest&&['god','mudon','bread','leps'].includes(role());
const NOIMG="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#232b3a"/><text x="100" y="155" fill="#aab5c8" text-anchor="middle" font-family="sans-serif">Упс тут Пусто</text></svg>');
const img=(src,cls)=>`<img class="${cls}" src="${url(src)||NOIMG}" onerror="this.onerror=null;this.src=NOIMG">`;
const ava=p=>img(p?.avatar||C.avatars[0],'avatar big');
const badge=r=>`<span class="rolepill">${img(cfg.icons?.[r]||`user/roles/${r}.png`,'roleicon')}${ROLES[r][0]}</span>`;
const glow=(t,c)=>`<span class="glow" style="--c:${/^#[0-9a-f]{6}$/i.test(c)?c:auto(t)}">${esc(t)}</span>`;
const btn=(t,a,c='')=>`<button class="btn ${c}" data-a="${esc(a)}">${t}</button>`;
function toast(t){const n=document.createElement('div');n.className='toast';n.textContent=t;document.body.append(n);setTimeout(()=>n.remove(),3500)}
async function q(p){const{data,error}=await p;if(error){toast(error.message);throw error}return data}
const modal=h=>{$('modal').innerHTML=h;$('modalBack').classList.add('show')},closeModal=()=>$('modalBack').classList.remove('show');
function form(title,fields,done){modal(`<h2>${title}</h2><form class="formgrid">${fields}<button class="btn primary">Готово</button></form>`);$('modal').querySelector('form').onsubmit=async e=>{e.preventDefault();const f=e.target;if(f.busy)return;f.busy=true;await done(Object.fromEntries(new FormData(e.target)));closeModal();route()}}
const inp=(n,l,v='',x='')=>`<label class="label">${l}<input name="${n}" value="${esc(v)}" ${x}></label>`;
const sel=(n,l,o,v)=>`<label class="label">${l}<select name="${n}">${Object.entries(o).map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${t}</option>`).join('')}</select></label>`;
async function picture(file,size=300){if(!file?.size)return '';if(file.type==='image/gif'){if(file.size>200000){toast('GIF больше 200 КБ');return ''}return new Promise(r=>{const f=new FileReader;f.onload=()=>r(f.result);f.readAsDataURL(file)})}
 const b=await createImageBitmap(file),k=Math.min(1,size/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c.toDataURL('image/webp',.82)}
async function autoPoster(link){let m;if(m=link.match(/store\.steampowered\.com\/app\/(\d+)/))return `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${m[1]}/library_600x900.jpg`;
 if(m=link.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/))return `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`;
 try{const j=await(await fetch('https://api.microlink.io/?url='+encodeURIComponent(link))).json();return j.data?.image?.url||''}catch{return ''}}
const norm=t=>String(t).toLowerCase().replace(/\(.*?\)|\[.*?\]|прохождение|#\d+|[^a-zа-я0-9]/g,'');
const clean=t=>String(t).replace(/\(.*?\)|\[.*?\]|прохождение|#\d+|\|.*/gi,'').trim();
async function steam(title){const{data,error}=await sb.functions.invoke('steam',{body:{term:clean(title)}});if(error)throw error;return data.map(g=>({name:g.name,link:`https://store.steampowered.com/app/${g.id}/`,poster:`https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${g.id}/library_600x900.jpg`}))}
const exact=async t=>(await steam(t)).find(g=>norm(g.name)===norm(t));
const uniq=l=>[...new Map(l.map(v=>[v.u,v])).values()];
let queue=Promise.resolve(),timer;
const load=()=>queue=queue.catch(()=>{}).then(doLoad);
async function doLoad(){await fetchAll();items.forEach(i=>{if(i.list)i.list=uniq(i.list)});applyCats();all=items;items=all.filter(x=>(x.arch||'hunter')===arch)}
async function fetchAll(){if(!sb){const d=window.HV_ARCHIVE;items=[];for(const[cat,v]of Object.entries(d))for(const[s,l]of Object.entries(Array.isArray(v)?{'':v}:v))l.forEach((x,i)=>items.push({...x,id:cat+s+i,cat,sub:s,type:cat==='reactions'?'reaction':'game'}));return}
 const{data:{session}}=await sb.auth.getSession();
 me=session?(await q(sb.from('profiles').select().eq('id',session.user.id).maybeSingle())):null;
 const fresh=[];for(let from=0,part;!part||part.length===1000;from+=1000){part=await q(sb.from('items').select().order('created_at').order('id').range(from,from+999));fresh.push(...part)}
 if(!session&&localStorage.getItem('hv-guest'))me={id:'guest',guest:true,name:'Лепс',role:'leps',avatar:'user/roles/leps.png'};
 cfg=Object.fromEntries((await q(sb.from('settings').select())).map(r=>[r.key,r.value]));
 favs=new Set(me?.guest?JSON.parse(localStorage.getItem('hv-gfav')||'[]'):me?(await q(sb.from('favorites').select('item_id'))).map(r=>r.item_id):[]);items=fresh}
function card(x){const a=(t,n,c)=>btn(t,n+':'+x.id,c);let b='';
 if(x.pending){if(edit())b=a('Согласиться','approve','good')+a('Отказать','del','danger')}
 else if(act()){const c=tree.find(c=>c.k===x.cat),m={passed:['move.passed','good'],abandoned:['move.abandoned','danger'],send:['send',''],debt:['move.debts',''],watched:['move.filmed','good'],rehab:['rehab','good']};b=(c?.s[x.sub]?.b??c?.b??[]).map(k=>m[k]?a(BTN[k],...m[k]):'').join('')}
 if(x.list?.length)b+=a('📚 Плейлист ('+x.list.length+')','list','yt');
 if(!x.pending&&url(x.yt))b+=`<a class="btn yt" href="${url(x.yt)}" target="_blank" rel="noopener">📺 Смотреть</a>`;
 if(edit()&&!x.pending)b+=(x.cat==='inbox'?a('⇄','shift'):'')+a('✎','edit');
 const status=window.statusHtml?statusHtml(x):'';
 const pic=img(x.poster,'poster'),link=url(x.link);
 return `<article class="card"><div class="posterwrap">${link?`<a href="${link}" target="_blank" rel="noopener">${pic}</a>`:pic}<button class="heart ${favs.has(x.id)?'on':''}" data-a="fav:${x.id}">${favs.has(x.id)?'♥':'♡'}</button>${status}${x.list?.length?'<span class="plbadge">📚 ПЛЕЙЛИСТ</span>':''}</div><div class="cardbody"><div class="cardtitle">${esc(x.title)}</div><div class="cardmeta">${x.type==='reaction'?'Реакция':'Игра'} · ${esc(x.added_name||'Архив')}</div></div><div class="cardactions">${b}</div></article>`}
const grid=l=>l.length?`<div class="grid">${l.map(card).join('')}</div>`:'<div class="empty">Упс тут Пусто</div>';
const need=()=>me&&!me.guest?'':'<div class="panel">Сначала <a href="#/login">войди</a> или <a href="#/register">зарегистрируйся</a>.</div>';
const PAGES={
 lib(cat){const s=SUBS[cat];if(s&&!(sub in s))sub=Object.keys(s)[0];
  const list=items.filter(x=>x.cat===cat&&(!s||(cat==='recommendations'?x.type===sub:(x.sub in s?x.sub:Object.keys(s)[0])===sub))&&x.title.toLowerCase().includes(search.toLowerCase()));
  const count=t=>items.filter(x=>x.cat==='reactions'&&x.sub===t).length;
  return [CATS.find(c=>c[0]===cat)[1],`<div class="toolbar"><input id="search" placeholder="Поиск..." value="${esc(search)}">${edit()&&cat!=='recommendations'?btn('＋ Добавить','add:'+cat,'primary'):''}${edit()&&cat!=='recommendations'?btn('📚 Собрать плейлист','merge:'+cat):''}${edit()&&cat==='inbox'?btn('🗑️ Очистить «Разобрать»','wipe','danger'):''}</div>${s?`<div class="tabsrow">${Object.entries(s).map(([k,n])=>`<button class="subtab ${k===sub?'active':''}" data-a="sub:${k}">${n}</button>`).join('')}</div>`:''}${cat==='reactions'?`<p class="muted">Надо снять: ${count('toFilm')} · Отснято: ${count('filmed')}</p>`:''}<div id="list">${cat==='recommendations'&&rec()?`<div class="grid"><div class="recommend-empty" data-a="recommend"><div><div class="plus">＋</div><b>Добавить рекомендацию</b></div></div>${list.map(card).join('')}</div>`:grid(list)}</div>`]},
 login:()=>auth(false),register:()=>auth(true),
 profile:async()=>{if(me?.guest)return['Гость',`<div class="panel">${ava(me)}<h2>Лепс</h2>${badge('leps')}<p>Гость может смотреть архивы, переходить на YouTube и Steam, ставить сердечки (хранятся в этом браузере) и крутить рулетку. Чтобы рекомендовать и дружить, зарегистрируйся.</p></div>`];if(!me)return['Профиль',need()];const p=await q(sb.from('personal').select());const m=MOODS[me.mood]||MOODS.online;
  return['Профиль',`<div class="panel">${ava(me)}<h2>${esc(me.name)}</h2>${badge(me.role)} ${glow(me.status||m[0],m[1])}<div class="actions">${btn('Изменить','me')}</div></div><h3>Мои списки (видишь только ты)</h3>${btn('＋ Игра или видео','mine')}<div class="grid">${p.map(x=>`<article class="card"><a href="${url(x.link)||'#/profile'}" target="_blank" rel="noopener">${img(x.poster,'poster')}</a><div class="cardbody">${esc(x.title)}</div><div class="cardactions">${btn('Удалить','unmine:'+x.id,'danger')}</div></article>`).join('')}</div>`]},
 games:()=>['Любимые игры',(!me&&need())||grid(items.filter(x=>favs.has(x.id)&&x.type==='game'))],
 videos:()=>['Любимые реакции',(!me&&need())||grid(items.filter(x=>favs.has(x.id)&&x.type==='reaction'))],
 cats:()=>['Категории — '+ARCH[arch].name,!edit()?'<div class="empty">Нет прав</div>':(role()==='god'?btn('＋ Категория','newcat','primary'):'')+tree.filter(c=>c.k!=='recommendations').map(c=>`<div class="notice row"><b>${c.n}</b>${btn('Кнопки','btns:'+c.k)}${btn('＋ Подкатегория','newsub:'+c.k)}${role()==='god'?btn('✕','delcat:'+c.k,'danger'):''}</div>`+Object.entries(c.s).map(([k,v])=>`<div class="row sublist">↳ ${esc(v.n)} ${btn('Кнопки',`btns:${c.k}.${k}`)}${btn('✕',`delcat:${c.k}.${k}`,'danger')}</div>`).join('')).join('')],
 users:()=>people(false),friends:()=>people(true),
 history:async()=>{const h=sb?await q(sb.from('history').select().order('at',{ascending:false}).limit(200)):[];const n={};h.forEach(r=>n[r.who]=(n[r.who]||0)+1);
  return['Кто что менял',`<p>${Object.entries(n).map(([w,c])=>`<span class="rolepill">${esc(w)}: ${c}</span>`).join(' ')}</p>${h.map(r=>`<div class="notice"><b>${esc(r.who)}</b> ${esc(r.action)} «${esc(r.title)}» <span class="muted">${esc(r.details)} · ${new Date(r.at).toLocaleString('ru')}</span></div>`).join('')||'<div class="empty">Изменений пока нет</div>'}`]},
 settings:()=>['Настройки',`<div class="panel"><h3>Праздничный стиль (только у тебя)</h3>${btn('Авто по дате','theme:')}${btn('Обычный','theme:none')}${Object.entries(HOL).map(([k,h])=>btn(h[0]+' '+h[1],'theme:'+k)).join('')}</div>`],
 admin:async()=>{if(role()!=='god')return['Управление','<div class="empty">Только для Бога</div>'];const u=await q(sb.from('profiles').select().order('login'));
  return['Управление аккаунтами',u.map(p=>`<div class="notice row">${ava(p)}<b>${esc(p.name)}</b> @${esc(p.login)} ${badge(p.role)}${btn('Изменить','user:'+p.id)}${p.id!==me.id?btn('Удалить','kill:'+p.id,'danger'):''}</div>`).join('')+'<h3>Мини-иконки ролей</h3>'+Object.keys(ROLES).map(r=>badge(r)+btn('PNG/GIF','icon:'+r)).join(' ')]}
};
function auth(reg){setTimeout(()=>{const f=$('auth');if(f)f.onsubmit=async e=>{e.preventDefault();if(!sb)return toast('Сначала подключи базу: js/config.js');const d=Object.fromEntries(new FormData(f)),cred={email:d.login.toLowerCase()+MAIL,password:d.password};
  await q(reg?sb.auth.signUp({...cred,options:{data:{name:d.name}}}):sb.auth.signInWithPassword(cred));await load();location.hash='#/profile'}});
 return[reg?'Регистрация':'Вход',`<div class="panel narrow"><form id="auth" class="formgrid">${reg?inp('name','Имя','','required maxlength="30"'):''}${inp('login','Логин (латиницей)','','required pattern="[A-Za-z0-9_]{3,24}"')}${inp('password','Пароль','','type="password" required minlength="6"')}<button class="btn primary">${reg?'Создать аккаунт':'Войти'}</button></form><p><a href="#/${reg?'login':'register'}">${reg?'Уже есть аккаунт':'Регистрация'}</a></p>${btn('👁️ Войти как гость (Лепс)','guest')}</div>`]}
async function people(only){const title=only?'Друзья':'Пользователи';if(!me||me.guest)return[title,need()];const[u,f]=await Promise.all([q(sb.from('profiles').select()),q(sb.from('friends').select())]);
 return[title,u.filter(p=>p.id!==me.id).map(p=>{const r=f.find(x=>x.from_id===p.id||x.to_id===p.id);if(only&&!r)return'';const m=MOODS[p.mood]||MOODS.online;
  const b=!r?btn('Запрос дружбы','ask:'+p.id):r.accepted?'✅ Друг '+btn('Убрать','unfriend:'+p.id):r.to_id===me.id?btn('Принять','accept:'+p.id,'good')+btn('Отклонить','unfriend:'+p.id,'danger'):'⏳ Отправлено '+btn('Отменить','unfriend:'+p.id);
  return `<div class="notice row">${ava(p)}<b>${esc(p.name)}</b>${badge(p.role)}${glow(p.status||m[0],m[1])}${b}</div>`}).join('')||'<div class="empty">Упс тут Пусто</div>']}
const move=(id,cat,s='')=>{const x=items.find(i=>i.id===id);if(x.type==='reaction'){s=cat==='abandoned'?'abandoned':cat==='reactions'?s:cat;cat='reactions'}else if(cat==='debts'&&!s)s='debts';const twin=cat==='reactions'&&s==='filmed'&&edit()&&all.find(i=>i.id!==id&&i.arch===x.arch&&i.sub==='filmed'&&i.title.trim().toLowerCase()===x.title.trim().toLowerCase());
 if(twin){const t=twin.status||'1';return q(sb.from('items').update({status:/\d+/.test(t)?t.replace(/\d+/,n=>+n+1):t+' +1'}).eq('id',twin.id)).then(()=>q(sb.from('items').delete().eq('id',id)))}
 return q(sb.rpc('move_item',{i:id,c:cat,s}))};
function choose(title,list,done){modal(`<h2>${title}</h2><div class="formgrid">${list.map((l,i)=>`<button class="btn" data-i="${i}">${l[0]}</button>`).join('')}</div>`);$('modal').querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{await done(...list[b.dataset.i].slice(1));closeModal();await load();route()})}
const fields=(x={})=>inp('title','Название',x.title,'required')+inp('link','Ссылка (Steam, видео, торрент…)',x.link,'type="url"')+inp('yt','YouTube: видео или плейлист',x.yt,'type="url"')+inp('poster','Ссылка на постер (пусто = найду сам)',x.poster)+'<label class="label">или файл<input type="file" name="file" accept="image/*"></label>';
async function read(d){let link=d.link||'';if(!link&&!d.yt&&d.type!=='reaction'){const g=await exact(d.title).catch(()=>null);if(g)link=g.link}return{title:d.title,link,yt:d.yt||'',poster:await picture(d.file)||d.poster||(link||d.yt?await autoPoster(link||d.yt):'')}}
async function action(name,arg){const x=items.find(i=>i.id===arg);
 if(name==='sub'){sub=arg;return route()}
 if(name==='arch'){arch=arg;localStorage.setItem('hv-arch',arg);$('archPanel').classList.remove('show');sub='';search='';await load();location.hash='#/passed';return route()}
 if(name==='guest'){localStorage.setItem('hv-guest','1');await load();location.hash='#/passed';return route()}
 if(name==='random'){const l=items.filter(x=>['party','debts','unpassed'].includes(x.cat)),x=l[Math.floor(Math.random()*l.length)];return modal(x?`<h2>🎲 Сегодня выпало</h2><div class="grid">${card(x)}</div>`:'<h2>Пока не из чего выбирать</h2>')}
 if(name==='fav'&&me?.guest){favs.has(arg)?favs.delete(arg):favs.add(arg);localStorage.setItem('hv-gfav',JSON.stringify([...favs]));return route()}
 if(name==='logout'&&me?.guest){localStorage.removeItem('hv-guest');await load();location.hash='#/passed';return route()}
 if(name==='list')return modal(`<h2>📚 ${esc(x.title)}</h2><ol class="plist">${(x.list||[]).map(v=>`<li><a href="${url(v.u)}" target="_blank" rel="noopener">${esc(v.t)}</a></li>`).join('')}</ol>${edit()?btn('＋ Добавить видео','addvid:'+arg,'primary'):''}`)
 if(name==='addvid'){if(!edit()||!x)return;const l=items.filter(i=>i.id!==arg&&(i.cat===x.cat||i.cat==='inbox')&&!i.list?.length&&url(i.yt||i.link));
  return form('Добавить в плейлист',inp('t','Название видео')+inp('u','Ссылка на видео','','type="url"')+(l.length?'<p class="muted">или отметь готовые карточки (они переедут в плейлист)</p>':'')+l.map(i=>`<label class="row"><input type="checkbox" class="chk" name="${i.id}">${esc(i.title)}</label>`).join(''),async d=>{const p=l.filter(i=>i.id in d),add=p.map(i=>({t:i.title,u:i.yt||i.link}));
   if(d.u)add.unshift({t:d.t||'Видео '+((x.list?.length||0)+1),u:d.u});if(!add.length)return toast('Нечего добавлять');
   await q(sb.from('items').update({list:uniq([...(x.list||[]),...add])}).eq('id',arg));if(p.length)await q(sb.from('items').delete().in('id',p.map(i=>i.id)));await load();toast('Добавлено видео: '+add.length)})}
 if(name==='theme'){localStorage.setItem('hv-theme',arg);return theme()}
 if(!sb)return toast('Сначала подключи базу: js/config.js');
 if(!me)return location.hash='#/login';
 const save=async()=>{await q(sb.from('settings').upsert({key:'cats:'+arch,value:tree}));await load()},[ck,sk]=(arg||'').split('.'),C0=tree.find(c=>c.k===ck),id='c'+Date.now();
 if(name==='shift'){if(!edit()||x?.cat!=='inbox')return;const l=[];tree.filter(c=>c.k!=='recommendations').forEach(c=>{const e=Object.entries(c.s);e.length?e.forEach(([k,v])=>l.push([c.n+' › '+esc(v.n),c.k,k])):l.push([c.n,c.k,''])});return choose('Куда переместить?',l,(cat,s)=>q(sb.from('items').update({cat,sub:s,type:cat==='reactions'?'reaction':'game'}).eq('id',arg)))}
 if(name==='newcat')return form('Новая категория',inp('n','Название','','required'),async d=>{tree.push({k:id,n:d.n,b:[],s:{}});await save()});
 if(name==='newsub')return form('Новая подкатегория',inp('n','Название','','required'),async d=>{C0.s[id]={n:d.n};await save()});
 if(name==='delcat'){if(!await ask('Убрать? Карточки останутся в базе.'))return;if(sk)delete C0.s[sk];else tree=tree.filter(c=>c!==C0);await save();return route()}
 if(name==='btns'){const t=sk?C0.s[sk]:C0,cur=t.b??C0.b;return form('Кнопки',Object.entries(BTN).map(([k,n])=>`<label class="row"><input type="checkbox" class="chk" name="${k}" ${cur.includes(k)?'checked':''}>${n}</label>`).join(''),async d=>{t.b=Object.keys(BTN).filter(k=>k in d);await save()})}
 if(name==='import'){if(window.importing)return toast('Загрузка уже идёт, подожди');window.importing=true;try{const key=await askText('Ключ YouTube Data API v3',localStorage.getItem('yt-key')||'');if(!key)return;localStorage.setItem('yt-key',key);toast('Загружаю плейлисты…');
  const api=async p=>{const j=await(await fetch('https://www.googleapis.com/youtube/v3/'+p+'&key='+encodeURIComponent(key))).json();if(j.error){toast(j.error.message);throw j.error}return j};
  const seen=new Set(all.flatMap(i=>[i.yt,i.link,...(i.list||[]).map(v=>v.u)])),rows=[];
  (cfg['cats:split-'+arch]||[]).forEach(u=>seen.add(u));
  const videos=async(list,every)=>{let t='';do{const j=await api(`playlistItems?part=snippet&maxResults=50&playlistId=${list}&pageToken=${t}`);t=j.nextPageToken||'';
   for(const{snippet:v}of j.items){const u='https://www.youtube.com/watch?v='+v.resourceId.videoId;if(seen.has(u)||!v.thumbnails.high||!(every||/реакц|react/i.test(v.title)))continue;seen.add(u);
    rows.push({title:v.title,yt:u,poster:v.thumbnails.high.url,arch,cat:'inbox',sub:'',type:'reaction',added_name:'YouTube'})}}while(t)};
  for(const h of ARCH[arch].yt){const c=(await api('channels?part=contentDetails&forHandle='+h)).items?.[0];if(!c){toast('Канал не найден: '+h);continue}let t='';
   do{const j=await api(`playlists?part=snippet&maxResults=50&channelId=${c.id}&pageToken=${t}`);t=j.nextPageToken||'';
    for(const p of j.items){const u='https://www.youtube.com/playlist?list='+p.id;if(!/реакц|react/i.test(p.snippet.title)&&!seen.has(u))rows.push({title:p.snippet.title,yt:u,poster:p.snippet.thumbnails.high?.url||'',arch,cat:'inbox',sub:'',type:'game',added_name:'YouTube'});
     else if(/реакц|react/i.test(p.snippet.title))await videos(p.id,true)}}while(t);
   await videos(c.contentDetails.relatedPlaylists.uploads,false)}
  if(rows.length)await q(sb.from('items').insert(rows));toast('Добавлено: '+rows.length);await load();return route()}finally{window.importing=false}}
 if(name==='autofill'){if(!edit())return;const l=items.filter(i=>i.type==='game'&&(!i.link||i.link==='#'||!i.poster));if(!await ask('Искать в Steam для карточек: '+l.length+'?'))return;toast('Ищу, подожди…');let n=0;
  for(const i of l){let g;try{g=await exact(i.title)}catch(e){toast('Функция steam не отвечает');break}if(!g)continue;await q(sb.from('items').update({link:i.link&&i.link!=='#'?i.link:g.link,poster:i.poster||g.poster}).eq('id',i.id));n++}
  toast('Заполнено: '+n+' из '+l.length);await load();return route()}
 if(name==='find'){const l=await steam(x.title).catch(()=>null);if(!l?.length)return toast('В Steam не найдено');return choose('Какая игра?',l.map(g=>[esc(g.name),g]),g=>q(sb.from('items').update({link:g.link,poster:g.poster}).eq('id',arg)))}
 if(name==='wipe'){if(!edit()||!await ask('Удалить ВСЕ карточки из «Разобрать» в этом архиве? Вернуть будет нельзя.'))return;await q(sb.from('items').delete().eq('cat','inbox').eq('arch',arch))}
 if(name==='merge'){if(!edit())return;const l=items.filter(i=>i.cat===arg&&(!SUBS[arg]||(i.sub in SUBS[arg]?i.sub:Object.keys(SUBS[arg])[0])===sub)&&(i.list?.length||url(i.yt)||url(i.link)));
  return form('Собрать плейлист',inp('n','Название плейлиста','','required')+l.map(i=>`<label class="row"><input type="checkbox" class="chk" name="${i.id}">${esc(i.title)}</label>`).join(''),async d=>{const p=l.filter(i=>i.id in d);if(p.length<2)return toast('Отметь хотя бы две карточки');
   await q(sb.from('items').insert({title:d.n,arch,cat:arg,sub:p[0].sub||'',type:p[0].type,poster:p[0].poster,added_name:me.name,list:uniq(p.flatMap(i=>i.list?.length?i.list:[{t:i.title,u:i.yt||i.link}]))}));
   await q(sb.from('items').delete().in('id',p.map(i=>i.id)));await load()})}
 if(name==='poster'){if(!edit()||!x)return;const t=await askText('Что искать?',clean(x.title).replace(/реакция( на)?/i,'').trim());if(!t)return;toast('Ищу…');const e=encodeURIComponent(t),get=async u=>{try{return await(await fetch(u)).json()}catch{return null}};
  const wiki=l=>get(`https://${l}.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=6&prop=pageimages&piprop=thumbnail&pithumbsize=600&pilicense=any&gsrsearch=${e}`).then(j=>Object.values(j?.query?.pages||{}).map(v=>[v.title,v.thumbnail?.source]));
  const[tv,ru,en]=await Promise.all([get('https://api.tvmaze.com/search/shows?q='+e),wiki('ru'),wiki('en')]);
  const l=[...(tv||[]).slice(0,6).map(v=>[v.show.name,v.show.image?.original]),...ru,...en].filter(v=>url(v[1]));
  modal(`<h2>Выбери постер</h2><div class="grid">${l.map((v,i)=>`<div data-p="${i}" style="cursor:pointer">${img(v[1],'poster')}<div>${esc(v[0])}</div></div>`).join('')||'<p>Ничего не нашлось</p>'}</div><p><a target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q=${e}+poster">Искать фан-постер в Google Картинках</a></p>`);
  $('modal').querySelectorAll('[data-p]').forEach(b=>b.onclick=async()=>{await q(sb.from('items').update({poster:l[b.dataset.p][1]}).eq('id',arg));closeModal();await load();route()});return}
 if(name==='split'){if(!edit()||!x||window.splitting)return;if(!await ask('Разобрать на отдельные видео? Карточка плейлиста удалится, видео попадут в «Разобрать».'))return;window.splitting=true;try{
  let l=x.list||[];const pl=(x.yt||'').match(/[?&]list=([\w-]+)/)?.[1];
  if(pl){const key=localStorage.getItem('yt-key')||await askText('Ключ YouTube Data API v3');if(!key)return;localStorage.setItem('yt-key',key);toast('Разбираю…');let t='';
   do{const j=await(await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${pl}&pageToken=${t}&key=${encodeURIComponent(key)}`)).json();if(j.error)return toast(j.error.message);t=j.nextPageToken||'';
    l=l.concat(j.items.filter(v=>v.snippet.thumbnails.high).map(v=>({t:v.snippet.title,u:'https://www.youtube.com/watch?v='+v.snippet.resourceId.videoId})))}while(t)}
  const have=new Set(all.filter(i=>i.id!==arg).flatMap(i=>[i.yt,i.link,...(i.list||[]).map(v=>v.u)]));
  const rows=uniq(l).filter(v=>!have.has(v.u)).map(v=>{const m=v.u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);return{title:v.t,yt:v.u,poster:m?`https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`:'',arch,cat:'inbox',sub:'',type:x.type,added_name:me.name}});
  if(!l.length)return toast('В плейлисте не нашлось видео');
  if(rows.length)await q(sb.from('items').insert(rows));
  if(pl)await q(sb.from('settings').upsert({key:'cats:split-'+arch,value:[...new Set([...(cfg['cats:split-'+arch]||[]),x.yt])]}));
  await q(sb.from('items').delete().eq('id',arg));closeModal();await load();toast('Добавлено в «Разобрать»: '+rows.length);return route()}finally{window.splitting=false}}
 if(name==='shorts'){if(!['god','hunterio'].includes(role())||window.importing)return;const key=localStorage.getItem('yt-key')||await askText('Ключ YouTube Data API v3');if(!key)return;localStorage.setItem('yt-key',key);window.importing=true;toast('Загружаю шортсы…');
  try{const api=async p=>(await fetch('https://www.googleapis.com/youtube/v3/'+p+'&key='+encodeURIComponent(key))).json(),vid=u=>String(u||'').match(/(?:v=|shorts\/|youtu\.be\/)([\w-]{11})/)?.[1];
   const seen=new Set(all.flatMap(i=>[i.yt,i.link,...(i.list||[]).map(v=>v.u)]).map(vid)),rows=[];
   for(const h of ARCH[arch].yt){const c=await api('channels?part=id&forHandle='+h);if(c.error)return toast(c.error.message);const id=c.items?.[0]?.id;if(!id)continue;let t='';
    do{const j=await api(`playlistItems?part=snippet&maxResults=50&playlistId=UUSH${id.slice(2)}&pageToken=${t}`);if(j.error)break;t=j.nextPageToken||'';
     for(const{snippet:v}of j.items){const i=v.resourceId.videoId;if(seen.has(i)||!v.thumbnails.high)continue;seen.add(i);rows.push({title:v.title,yt:'https://www.youtube.com/shorts/'+i,poster:v.thumbnails.high.url,arch,cat:'shorts',sub:'',type:/реакц|react/i.test(v.title)?'reaction':'game',added_name:'YouTube'})}}while(t)}
   if(rows.length)await q(sb.from('items').insert(rows));await load();toast('Добавлено шортсов: '+rows.length);return route()}finally{window.importing=false}}
 if(name.startsWith('move.'))await move(arg,name.slice(5));
 else if(name==='send')return choose('Куда отправить?',[['Долги (Точно)','debts','toch'],['Пройдено','passed'],['Не пройдено','unpassed'],['На вечерок','party']],(c,s)=>move(arg,c,s));
 else if(name==='rehab'){if(x.type==='reaction')await move(arg,'reactions','toFilm');else return choose('Реабилитация',[['Долг','debts'],['Не пройдено','unpassed']],c=>move(arg,c))}
 else if(name==='approve')return choose('В какой список?',x.type==='reaction'?[['Надо снять','reactions','toFilm'],['Снятое','reactions','filmed']]:[['Долг','debts','debts'],['Точно','debts','toch'],['Врядли','unlikely','']],(cat,s)=>q(sb.from('items').update({cat,sub:s,pending:false}).eq('id',arg)));
 else if(name==='del'){if(!await ask('Удалить навсегда?'))return;await q(sb.from('items').delete().eq('id',arg));closeModal()}
 else if(name==='fav')await q(favs.has(arg)?sb.from('favorites').delete().eq('item_id',arg):sb.from('favorites').insert({item_id:arg}));
 else if(name==='status')return act()&&form('Статус',sel('p','Выбери',Object.fromEntries(STAT.map((s,i)=>[i,s[0]])))+inp('t','или свой текст','','maxlength="50"'),d=>q(sb.rpc('set_status',{i:arg,t:d.t||STAT[d.p][0],col:STAT[d.p][1]})).then(load));
 else if(name==='add')return form('Добавить',fields(),async d=>{await q(sb.from('items').insert({...await read(d),arch,cat:arg,sub:SUBS[arg]?sub:'',type:arg==='reactions'?'reaction':'game',added_name:me.name}));await load()});
 else if(name==='recommend')return form('Рекомендация',sel('type','Что это?',{game:'Игра',reaction:'Реакция'})+fields(),async d=>{await q(sb.from('items').insert({...await read(d),type:d.type,arch,cat:'recommendations',pending:true,added_name:me.name}));sub=d.type;search='';await load();toast('Добавлено!')});
 else if(name==='edit'){form('Изменить',fields(x)+(x.list?.length||/[?&]list=/.test(x.yt||'')?btn('✂️ Разобрать плейлист на видео','split:'+arg).replace('<button','<button type="button"'):'')+btn('🔎 Постер сериала или веб-проекта','poster:'+arg).replace('<button','<button type="button"')+(x.type==='game'?btn('✨ Найти в Steam','find:'+arg).replace('<button','<button type="button"'):'')+btn('Удалить','del:'+arg,'danger').replace('<button','<button type="button"'),async d=>{await q(sb.from('items').update(await read(d)).eq('id',arg));await load()});return}
 else if(name==='me')return form('Мой профиль',inp('name','Имя',me.name,'required maxlength="30"')+sel('avatar','Стандартная аватарка',Object.fromEntries([['','оставить'],...C.avatars.map(a=>[a,a.split('/').pop()])]))+'<label class="label">или своя<input type="file" name="file" accept="image/*"></label>'+sel('mood','Свет статуса',Object.fromEntries(Object.entries(MOODS).map(([k,v])=>[k,v[0]])),me.mood)+inp('status','Текст статуса',me.status,'maxlength="60"'),async d=>{await q(sb.from('profiles').update({name:d.name,mood:d.mood,status:d.status,avatar:await picture(d.file)||d.avatar||me.avatar}).eq('id',me.id));await load()});
 else if(name==='mine')return form('В мой список',sel('type','Тип',{game:'Игра',reaction:'Видео'})+fields(),async d=>q(sb.from('personal').insert({...await read(d),type:d.type})));
 else if(name==='unmine')await q(sb.from('personal').delete().eq('id',arg));
 else if(name==='ask')await q(sb.from('friends').insert({from_id:me.id,to_id:arg}));
 else if(name==='accept')await q(sb.from('friends').update({accepted:true}).eq('from_id',arg).eq('to_id',me.id));
 else if(name==='unfriend')await q(sb.from('friends').delete().or(`from_id.eq.${arg},to_id.eq.${arg}`).or(`from_id.eq.${me.id},to_id.eq.${me.id}`));
 else if(name==='user'){const p=await q(sb.from('profiles').select().eq('id',arg).single());return form('Аккаунт',inp('name','Имя',p.name,'required')+sel('role','Роль',Object.fromEntries(Object.entries(ROLES).map(([k,v])=>[k,v[0]])),p.role),d=>q(sb.from('profiles').update(d).eq('id',arg)).then(load))}
 else if(name==='kill'){if(!await ask('Удалить аккаунт?'))return;await q(sb.rpc('delete_user',{u:arg}))}
 else if(name==='icon')return form('Иконка роли','<input type="file" name="file" accept="image/*" required>',async d=>{const p=await picture(d.file,64);if(p){await q(sb.from('settings').upsert({key:'icons',value:{...cfg.icons,[arg]:p}}));await load()}});
 else if(name==='logout'){await sb.auth.signOut();location.hash='#/passed'}
 await load();route()}
function theme(){const d=new Date(),md=(d.getMonth()+1)*100+d.getDate(),auto=md>=1220||md<=110?'newyear':{1031:'halloween',1005:'teacher',901:'september',308:'march',521:'birthday',713:'streamer',509:'may',412:'space'}[md];
 const k=localStorage.getItem('hv-theme')||auto,h=HOL[k];document.body.className=h?'holiday-'+k:'';
 document.body.style.backgroundImage=h?`linear-gradient(#0b0d12bb,#0b0d12ee),url(user/holidays/${k}.jpg)`:'';
 $('phrase').innerHTML=h?`<div class="notice"><span class="bounce">${h[0]}</span> <b>${h[1]}:</b> ${h[2]}</div>`:''}
async function route(){let p=location.hash.slice(2)||'passed';const inbox=edit()&&items.some(x=>x.cat==='inbox');if(p==='inbox'&&!inbox)p='passed';const cat=CATS.some(c=>c[0]===p);
 $('nav').innerHTML=CATS.filter(c=>(c[0]!=='inbox'||inbox)&&(c[0]!=='shorts'||items.some(x=>x.cat==='shorts'))).map(([k,n])=>`<a class="tab ${k===p?'active':''}" href="#/${k}">${n}<span class="count">${items.filter(x=>x.cat===k).length}</span></a>`).join('');
 $('profileBtn').innerHTML=me?ava(me)+esc(me.name)+' ⌄':'Войти ⌄';
 $('profileMenu').innerHTML=(me?.guest?[['profile','👁️ Гость'],['games','♥ Любимые игры'],['videos','♥ Любимые реакции'],['register','Регистрация'],['login','Войти'],['settings','⚙ Настройки']]:me?[['profile','👤 Мой профиль'],['games','♥ Любимые игры'],['videos','♥ Любимые реакции'],['users','👥 Пользователи'],['friends','🤝 Друзья'],['history','📊 Изменения'],['settings','⚙ Настройки'],...(edit()?[['cats','🗂️ Категории']]:[]),...(role()==='god'?[['admin','👑 Управление']]:[])]:[['login','Войти'],['register','Регистрация'],['settings','⚙ Настройки']]).map(([k,n])=>`<a href="#/${k}">${n}</a>`).join('')+(['god','hunterio'].includes(role())?'<a href="schedule.html" target="_blank">🗓️ Расписание</a>'+btn('⬇ Из YouTube','import')+btn('📱 Загрузить шортсы','shorts'):'')+(edit()?btn('✨ Найти постеры','autofill'):'')+btn('🎲 Во что поиграть?','random')+(me?btn('↪ Выйти','logout'):btn('👁️ Войти как гость','guest'));
 const A=ARCH[arch]||ARCH.hunter;document.title=A.name;const src=v=>/^https:/.test(v)?v:`user/system/${v}.png`;$('logo').src=src(A.logo);$('logo').alt=A.name;document.querySelector('link[rel=icon]').href=src(A.icon);
 $('archPanel').innerHTML=Object.entries(ARCH).map(([k,v])=>`<button class="btn ${k===arch?'primary':''}" data-a="arch:${k}">${v.name}</button>`).join('');
 let title,html;if(role()==='demon'){[title,html]=['⛔ Бан','<div class="empty">Этот аккаунт заблокирован.</div>'+btn('Выйти','logout')]}
 else if(!sb&&['profile','users','friends','admin'].includes(p))[title,html]=['Нужна база','<div class="panel">Заполни js/config.js по инструкции README.</div>'];
 else[title,html]=await(cat?PAGES.lib(p):(PAGES[p]||(()=>PAGES.lib('passed')))());
 $('title').textContent=title;$('content').innerHTML=html;
 const s=$('search');if(s)s.oninput=()=>{search=s.value;const at=s.selectionStart;route().then(()=>{$('search').focus();$('search').setSelectionRange(at,at)})}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(a){e.preventDefault();const[n,...r]=a.dataset.a.split(':');action(n,r.join(':'))}
 for(const[b,p]of[['profileBtn','profileMenu'],['archBtn','archPanel'],['audioBtn','audioPop']]){if(e.target.closest('#'+b))$(p).classList.toggle('show');else if(!e.target.closest('#'+p)||e.target.closest('a'))$(p).classList.remove('show')}});
const music=new Audio('user/audio/hantario-vibe-theme.m4a');music.loop=true;music.volume=.35;
$('play').onclick=()=>music.paused?music.play():music.pause();music.onplay=()=>$('play').textContent='⏸ Пауза';music.onpause=()=>$('play').textContent='▶ Играть';
$('volume').oninput=e=>music.volume=e.target.value/100;
$('modalBack').onclick=e=>{if(e.target.id==='modalBack')closeModal()};
addEventListener('hashchange',()=>{sub='';search='';closeModal();route()});
(async()=>{theme();try{await load()}catch(e){console.error(e)}await route();if(!sb)toast('База не подключена: только просмотр');
 sb?.channel('items').on('postgres_changes',{event:'*',schema:'public',table:'items'},()=>{clearTimeout(timer);timer=setTimeout(async()=>{await load();if(!$('modalBack').classList.contains('show')&&!['#/login','#/register'].includes(location.hash))route()},600)}).subscribe()})();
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

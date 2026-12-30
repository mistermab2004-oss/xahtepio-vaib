// Свои окна, перетаскивание и настройки сайта для Бога
function dialog(text,value){return new Promise(done=>{const w=document.createElement('div');w.className='askback';
 w.innerHTML=`<form class="askbox"><p>${esc(text)}</p>${value===undefined?'':`<input value="${esc(value)}">`}<div class="row"><button type="button" class="btn" data-no>Отмена</button><button class="btn primary">Да</button></div></form>`;
 document.body.append(w);const f=w.firstElementChild,i=f.querySelector('input'),end=v=>{w.remove();done(v)};
 f.onsubmit=e=>{e.preventDefault();end(i?i.value:true)};f.querySelector('[data-no]').onclick=()=>end(i?null:false);w.onkeydown=e=>{if(e.key==='Escape')end(i?null:false)};(i||f.querySelector('.primary')).focus()})}
const ask=t=>dialog(t),askText=(t,v='')=>dialog(t,v);
// ---------- архивы, статусы, роли из базы ----------
const BUILTIN=JSON.parse(JSON.stringify(ARCH)),STAT0=STAT.map(s=>[...s]),ROLE0=Object.keys(ROLES);
const cats8=applyCats;applyCats=()=>{
 for(const k in ARCH)if(!BUILTIN[k])delete ARCH[k];Object.assign(ARCH,JSON.parse(JSON.stringify(BUILTIN)));for(const[k,v]of Object.entries(cfg.archives||{}))ARCH[k]={...ARCH[k],...v};
 if(!ARCH[arch])arch='hunter';
 STAT.length=0;STAT.push(...(cfg.statuses?.length?cfg.statuses:STAT0));
 for(const k in ROLES)if(!ROLE0.includes(k))delete ROLES[k];for(const[k,v]of Object.entries(cfg.roles||{})){ROLES[k]=[esc(v.name),'🎭'];if(v.icon)cfg.icons={...cfg.icons,[k]:v.icon}}
 cats8()};
const key_=x=>x.pos??Date.parse(x.created_at||0)/1000;
const load8=doLoad;doLoad=async()=>{await load8();
 const c=me&&cfg.roles?.[me.role];if(c){me.custom=me.role;me.role=c.base}
 items.sort((a,b)=>key_(a)-key_(b));all.sort((a,b)=>key_(a)-key_(b))};
const pcard8=pcard;pcard=(p,extra)=>pcard8(p.custom?{...p,role:p.custom}:p,extra);
// ---------- перетаскивание ----------
const handle=(kind,id)=>`<button type="button" class="drag" data-drag="${kind}:${id}" title="Перетащи, чтобы переставить">⠿</button>`;
const card8=card;card=x=>{const h=card8(x);return boss()&&!x.pending?h.replace('<div class="posterwrap">',()=>'<div class="posterwrap">'+handle('card',x.id)):h};
const act8=action;action=async(name,arg)=>{
 if(name==='site')return role()==='god'&&siteMenu();
 await act8(name,arg);
 if(name==='list'&&boss())$('modal').querySelectorAll('.plrow').forEach((r,n)=>r.insertAdjacentHTML('afterbegin',handle('pl',arg+'.'+n)))};
async function moveCard(id,target){const grid=target.closest('.grid'),ids=[...grid.querySelectorAll('[data-drag^="card:"]')].map(b=>b.dataset.drag.slice(5)),to=ids.indexOf(target.querySelector('[data-drag]')?.dataset.drag.slice(5)),from=ids.indexOf(id);
 if(to<0||from<0||to===from)return;const l=ids.filter(i=>i!==id).map(i=>items.find(x=>x.id===i));
 const a=l[to-1],b=l[to],pos=a&&b?(key_(a)+key_(b))/2:a?key_(a)+1:key_(b)-1;
 await q(sb.from('items').update({pos}).eq('id',id));await load();await route()}
async function moveVideo(arg,target){const[id,from]=arg.split('.'),to=[...target.parentElement.children].indexOf(target),x=items.find(v=>v.id===id);if(!x||to<0||to===+from)return;
 const l=[...x.list];l.splice(to,0,...l.splice(+from,1));await q(sb.from('items').update({list:l}).eq('id',id));await load();await route();await action('list',id)}
document.addEventListener('pointerdown',e=>{const h=e.target.closest('[data-drag]');if(!h||!boss())return;e.preventDefault();
 const[kind,arg]=h.dataset.drag.split(':'),sel=kind==='card'?'.card':'.plrow',src=h.closest(sel);let over=null;src.classList.add('dragging');
 const move=ev=>{const t=document.elementFromPoint(ev.clientX,ev.clientY)?.closest(sel);over?.classList.remove('dropon');over=t&&t!==src?t:null;over?.classList.add('dropon');
  const box=src.closest('.pllist')||document.scrollingElement,edge=ev.clientY<90?-18:ev.clientY>innerHeight-90?18:0;box.scrollTop+=edge};
 const up=async()=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);src.classList.remove('dragging');over?.classList.remove('dropon');
  if(over)await(kind==='card'?moveCard(arg,over):moveVideo(arg,over))};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
document.addEventListener('click',e=>{if(e.target.closest('[data-drag]')){e.preventDefault();e.stopPropagation()}},true);
// ---------- настройки сайта ----------
async function put(key,value){await q(sb.from('settings').upsert({key,value}));cfg[key]=value;await load();await route()}
function siteMenu(tab='statuses'){const st=(cfg.statuses?.length?cfg.statuses:STAT0),roles=cfg.roles||{};
 const rows={statuses:()=>st.map(([t,c],i)=>`<div class="notice row">${glow(t,c)}<button class="btn" data-s="up.${i}">↑</button><button class="btn danger" data-s="del.${i}">✕</button></div>`).join(''),
  roles:()=>Object.entries(roles).map(([k,v])=>`<div class="notice row">${badge(k)}<span class="muted">права: ${ROLES[v.base]?.[0]}</span><button class="btn" data-s="edit.${k}">✎</button><button class="btn danger" data-s="del.${k}">✕</button></div>`).join('')||'<p class="muted">Своих ролей пока нет. Выдаются в «Управление».</p>',
  archives:()=>Object.entries(ARCH).map(([k,v])=>`<div class="notice row"><b>${esc(v.name)}</b><span class="muted">каналов: ${v.yt.length}</span><button class="btn" data-s="edit.${k}">✎</button>${BUILTIN[k]?'':`<button class="btn danger" data-s="del.${k}">✕</button>`}</div>`).join('')};
 modal(`<h2>🛠 Настройки сайта</h2><div class="row">${[['statuses','Статусы'],['roles','Роли'],['archives','Архивы']].map(([k,n])=>`<button class="btn ${k===tab?'primary':''}" data-t="${k}">${n}</button>`).join('')}<button class="btn" data-s="new.">＋ Добавить</button></div>${rows[tab]()}`);
 $('modal').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>siteMenu(b.dataset.t));
 $('modal').querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{const[op,id]=b.dataset.s.split('.');
  if(tab==='statuses'){const l=st.map(s=>[...s]);
   if(op==='new')return form('Новый статус',inp('t','Название','','required maxlength="30"')+inp('c','Цвет','#ffd166','type="color"'),async d=>put('statuses',[...l,[d.t,d.c]]));
   if(op==='del'){if(!await ask('Убрать статус из списка?'))return;l.splice(+id,1)}else if(+id>0)l.splice(+id-1,0,...l.splice(+id,1));await put('statuses',l);return siteMenu(tab)}
  if(tab==='roles'){if(op==='del'){if(!await ask('Удалить роль? Её владельцы станут гостями, пока не выдашь другую.'))return;const r={...roles};delete r[id];await put('roles',r);return siteMenu(tab)}
   const v=roles[id]||{};return form('Роль',inp('name','Название',v.name,'required maxlength="20"')+sel('base','Права как у…',{hunterio:'Хантерио: всё, кроме аккаунтов',mudon:'Мудона: редактор',bread:'Хлеба: пользователь',leps:'Лепса: только смотреть и советовать'},v.base||'bread')+'<label class="label">Мини-иконка<input type="file" name="file" accept="image/*"></label>',async d=>put('roles',{...roles,[id||'r'+Date.now()]:{name:d.name,base:d.base,icon:await picture(d.file,64)||v.icon||''}}))}
  const saved=cfg.archives||{};
  if(op==='del'){if(!await ask('Убрать архив? Его карточки останутся в базе.'))return;const a={...saved};delete a[id];await put('archives',a);return siteMenu(tab)}
  const v=ARCH[id]||{yt:[]};return form(id?'Архив':'Новый архив',inp('name','Название',v.name,'required maxlength="30"')+'<label class="label">Логотип<input type="file" name="logo" accept="image/*"></label><label class="label">Иконка вкладки<input type="file" name="icon" accept="image/*"></label>'+`<label class="label">Каналы YouTube: по одному в строке (@имя или ссылка с @)<textarea name="yt" rows="4">${esc(v.yt.map(h=>'@'+h).join('\n'))}</textarea></label>`,async d=>{
   const yt=d.yt.split(/\s+/).map(s=>decodeURIComponent(s.match(/@([^/?\s]+)/)?.[1]||'')).filter(Boolean);
   await put('archives',{...saved,[id||'a'+Date.now()]:{name:d.name,yt,logo:await upload(d.logo)||v.logo||'logo',icon:await upload(d.icon)||v.icon||'site-icon'}})})})}
const route8=route;route=async()=>{await route8();
 $('profileMenu').insertAdjacentHTML('beforeend',(ARCH[arch]?.yt||[]).map(h=>`<a href="https://www.youtube.com/@${encodeURIComponent(h)}" target="_blank" rel="noopener">📺 @${esc(h)}</a>`).join('')+(role()==='god'?btn('🛠 Настройки сайта','site'):''))};
load().then(()=>route());

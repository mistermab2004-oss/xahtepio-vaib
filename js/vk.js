// Альбомы VK и добавление ссылок пачкой
BUILTIN.hunter.vk=['ttptgwithxahtep'];BUILTIN.mab.vk=['club221760884'];ARCH.hunter.vk??=BUILTIN.hunter.vk;ARCH.mab.vk??=BUILTIN.mab.vk;
let albums=[],alb=0,photos=[],shot=0;const pcache={};
const loadAlbums=async()=>{if(!sb)return;const{data}=await sb.from('albums').select().order('id');albums=data||[]};
const load11=doLoad;doLoad=async()=>{await load11();await loadAlbums()};
async function getPhotos(a){if(pcache[a.id])return pcache[a.id];const{data,error}=await sb.functions.invoke('vk',{body:{id:a.id}});if(error)throw Error('Функция vk не отвечает');if(data.error)throw Error(data.error);return pcache[a.id]=data.photos}
PAGES.albums=async()=>{const god=role()==='god',list=albums.filter(a=>a.arch===arch),a=list.find(v=>v.id===alb)||list[0];
 let body='<div class="empty">Альбомов пока нет</div>';photos=[];
 if(a){try{photos=await getPhotos(a);body=photos.length?`<div class="photos">${photos.map((p,n)=>`<button data-a="photo:${n}"><img src="${url(p.small)}" loading="lazy"></button>`).join('')}</div>`:'<div class="empty">Альбом пуст</div>'}catch(e){body=`<div class="empty">${esc(e.message)}</div>`}}
 return['🖼 Альбомы VK',`<div class="row">${(ARCH[arch].vk||[]).map(g=>`<a class="btn" href="https://vk.com/${encodeURIComponent(g)}" target="_blank" rel="noopener">Группа VK: ${esc(g)}</a>`).join('')}${god?btn('＋ Альбом','albnew','primary'):''}</div><div class="tabsrow">${list.map(v=>`<button class="subtab ${v===a?'active':''}" data-a="alb:${v.id}">${v.hidden?'🔒 ':''}${esc(v.title)}</button>`).join('')}</div>${god&&a?`<div class="row">${btn('✎ Кто видит','albedit:'+a.id)}${btn('Убрать альбом','albdel:'+a.id,'danger')}</div>`:''}${body}`]};
async function albumForm(a){const users=await q(sb.from('profiles').select('id,name')),box=(n,on,l)=>`<label class="row"><input type="checkbox" class="chk" name="${n}" ${on?'checked':''}>${l}</label>`,roles=Object.keys(ROLES).filter(r=>!['god','demon'].includes(r));
 form(a?'Альбом':'Новый альбом VK',inp('title','Название',a?.title,'required maxlength="60"')+(a?'':inp('link','Ссылка на альбом','','required placeholder="https://vk.ru/album-1_2"'))+box('hidden',a?a.hidden:true,'Скрытый (видят только Бог и отмеченные)')+'<h4>Роли</h4>'+roles.map(r=>box('r_'+r,a?.roles.includes(r),ROLES[r][0])).join('')+'<h4>Люди</h4>'+users.filter(u=>u.id!==me.id).map(u=>box('u_'+u.id,a?.viewers.includes(u.id),esc(u.name))).join(''),async d=>{
  const row={title:d.title,hidden:'hidden'in d,roles:roles.filter(r=>'r_'+r in d),viewers:users.map(u=>u.id).filter(i=>'u_'+i in d)};
  if(a)await q(sb.from('albums').update(row).eq('id',a.id));
  else{const m=d.link.match(/album(-?\d+)_(\d+)/);if(!m)return toast('Это не ссылка на альбом VK');await q(sb.from('albums').insert({...row,arch,owner:+m[1],album:{0:'profile','00':'wall','000':'saved'}[m[2]]||m[2]}))}
  await loadAlbums()})}
function viewer(n){if(!photos[n])return;shot=n;let v=$('viewer');if(!v){document.body.insertAdjacentHTML('beforeend','<div id="viewer"></div>');v=$('viewer')}
 const p=photos[n],page='https://vk.com/photo'+p.id;v.hidden=false;
 v.innerHTML=`<img src="${url(p.big)}"><p>${esc(p.text)}</p><div class="row">${btn('⬅','photo:'+(n-1))}<span>${n+1} / ${photos.length}</span>${btn('➡','photo:'+(n+1))}<a class="btn primary" href="https://vk.com/share.php?url=${encodeURIComponent(page)}" target="_blank" rel="noopener">📤 Отправить в VK</a><a class="btn" href="${page}" target="_blank" rel="noopener">Открыть в VK</a>${btn('✕','photoclose','danger')}</div>`}
addEventListener('keydown',e=>{if(!$('viewer')||$('viewer').hidden)return;if(e.key==='Escape')$('viewer').hidden=true;if(e.key==='ArrowLeft')viewer(shot-1);if(e.key==='ArrowRight')viewer(shot+1)});
addEventListener('hashchange',()=>{if($('viewer'))$('viewer').hidden=true});
function bulk(cat){const to=SUBS[cat]?sub:'';form('🔗 Пачка ссылок','<label class="label">По одной в строке: ссылка | название (VK, YouTube)<textarea name="t" rows="8" required></textarea></label>',async d=>{
 const rows=d.t.split('\n').map(l=>{const[link,...t]=l.split('|');return{link:link.trim(),t:t.join('|').trim()}}).filter(r=>/^https?:\/\//.test(r.link)).map((r,n)=>({title:r.t||'Видео '+(n+1),yt:r.link,poster:thumb(r.link),arch,cat,sub:to,type:cat==='reactions'?'reaction':'game',added_name:me.name}));
 if(!rows.length)return toast('Ссылок не нашлось');await q(sb.from('items').insert(rows));await load();toast('Добавлено: '+rows.length)})}
const lib11=PAGES.lib;PAGES.lib=cat=>{const[t,h]=lib11(cat);return[t,edit()&&cat!=='recommendations'?h.replace('<div class="toolbar">',()=>'<div class="toolbar">'+btn('🔗 Пачка ссылок','bulk:'+cat)):h]};
const act11=action;action=async(name,arg)=>{
 if(name==='photo')return viewer(+arg);
 if(name==='photoclose'){$('viewer').hidden=true;return}
 if(name==='alb'){alb=+arg;return route()}
 if(name==='bulk')return edit()&&bulk(arg);
 if(['albnew','albedit','albdel'].includes(name)){if(role()!=='god')return;const a=albums.find(v=>v.id===+arg);
  if(name!=='albdel')return albumForm(a);if(!await ask('Убрать альбом с сайта? В VK он останется.'))return;await q(sb.from('albums').delete().eq('id',arg));await loadAlbums();return route()}
 return act11(name,arg)};
const route11=route;route=async()=>{await route11();if(role()==='god'||albums.some(a=>a.arch===arch))$('nav').insertAdjacentHTML('beforeend',`<a class="tab ${location.hash==='#/albums'?'active':''}" href="#/albums">🖼 Альбомы VK</a>`)};
load().then(()=>route());

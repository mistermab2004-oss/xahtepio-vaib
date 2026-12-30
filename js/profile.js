// Оформление профилей и выбор списков
const KINDS={avatar:'Аватарка',banner:'Шапка',bg:'Фон профиля',frame:'Рамка профиля',avframe:'Рамка аватарки',badge:'Бейджик'};
const pic=u=>/^(https:\/\/|user\/)/.test(u||'')?encodeURI(u).replace(/['()]/g,escape):'';
const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'';
const bgi=u=>pic(u)?`background-image:url('${pic(u)}');`:'';
function pcard(p,extra=''){const s=p.style||{},g=hex(s.glow);
 return `<div class="pcard" style="${bgi(s.bg)}"><div class="pban" style="background-color:${hex(s.color)||'#5a1020'};${bgi(s.banner)}"></div><div class="pava">${img(p.avatar||C.avatars[0],'pimg')}${pic(s.avframe)?`<img class="pframe" src="${pic(s.avframe)}">`:''}</div><div class="pbody"><h2 class="${pic(s.badge)?'plate':''}" style="${g?`color:${g};text-shadow:0 0 12px ${g};`:''}${bgi(s.badge)}">${esc(p.name)}</h2><div class="muted">@${esc(p.login)}</div>${badge(p.role)} ${glow(p.status||MOODS[p.mood]?.[0]||'В сети',MOODS[p.mood]?.[1]||'#36c98f')}${s.bio?`<p>${esc(s.bio)}</p>`:''}${extra}</div>${pic(s.frame)?`<img class="cframe" src="${pic(s.frame)}">`:''}</div>`}
async function showProfile(id){const p=await q(sb.from('profiles').select().eq('id',id).single()),ids=new Set(await q(sb.rpc('user_favs',{u:id}))),own=me?.id===id;
 const list=(t,type)=>{const l=all.filter(x=>ids.has(x.id)&&x.type===type);return `<h4>${t}</h4><div class="mini">${l.map(x=>`<a href="${url(x.yt||x.link)||'#'}" target="_blank" rel="noopener">${img(x.poster,'poster')}<span>${esc(x.title)}</span></a>`).join('')||'<span class="muted">Пусто или закрыто</span>'}</div>`};
 modal(pcard(p,own?btn('🎨 Оформление','style','primary'):'')+list('♥ Игры','game')+list('♥ Реакции','reaction'))}
async function upload(f){if(!f?.size)return '';if(f.size>5242880){toast('Файл больше 5 МБ');return ''}const path=`${me.id}/${Date.now()}-${Math.random().toString(36).slice(2,7)}.${f.type.split('/')[1]}`;
 await q(sb.storage.from('media').upload(path,f));return sb.storage.from('media').getPublicUrl(path).data.publicUrl}
const file=n=>`<input type="file" name="${n}" accept="image/png,image/jpeg,image/gif,image/webp">`;
async function editStyle(){const s=me.style||{},d=await q(sb.from('decor').select()),sets=d.filter(x=>x.kind==='set');
 form('🎨 Оформление',`${sets.length?`<label class="label">Готовый набор<select name="set" id="setsel"><option value="" selected>не менять</option>${sets.map(x=>`<option value="${x.id}">${esc(x.name)}${x.site?'':' (мой)'}</option>`).join('')}</select></label>${role()==='god'?'<button type="button" class="btn danger" id="delset">🗑️ Удалить выбранный набор</button>':''}`:''}
 <label class="label">Свет ника<input type="color" name="glow" value="${hex(s.glow)||'#ff4d8d'}"></label><label class="label">Цвет шапки<input type="color" name="color" value="${hex(s.color)||'#5a1020'}"></label>${inp('bio','О себе',s.bio,'maxlength="200"')}
 ${Object.entries(KINDS).map(([k,n])=>`<fieldset><legend>${n}</legend><select name="${k}"><option value="">оставить</option><option value="none">убрать</option>${d.filter(x=>x.kind===k).map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select>${file(k+'_f')}</fieldset>`).join('')}
 <label class="row"><input type="checkbox" class="chk" name="favOpen" ${s.favOpen?'checked':''}>Показывать другим мои любимые</label>${inp('save','Сохранить как мой набор (название)','','maxlength="40"')}`,async v=>{
  const n={...s,glow:v.glow,color:v.color,bio:v.bio,favOpen:'favOpen'in v};let avatar=me.avatar;
  Object.assign(n,sets.find(x=>x.id==v.set)?.data||{});
  for(const k in KINDS){const up=await upload(v[k+'_f']),val=up||(v[k]==='none'?'':d.find(x=>x.id==v[k])?.data.u);if(val===undefined)continue;if(k==='avatar')avatar=val||null;else n[k]=val}
  if(v.save)await q(sb.from('decor').insert({kind:'set',name:v.save,data:Object.fromEntries(['glow','color',...Object.keys(KINDS)].filter(k=>n[k]).map(k=>[k,n[k]]))}));
  await q(sb.from('profiles').update({style:n,avatar}).eq('id',me.id));await load()});
 const b=$('delset');if(b)b.onclick=async()=>{const id=$('setsel').value;if(!id)return toast('Сначала выбери набор в списке');if(!await ask('Удалить этот набор?'))return;await q(sb.from('decor').delete().eq('id',id));toast('Набор удалён');editStyle()}}
async function decorMenu(){if(role()!=='god')return;const d=await q(sb.from('decor').select().or('site.eq.true,owner.eq.'+me.id));
 modal(`<h2>🎨 Украшения сайта</h2><p class="muted">Здесь всё для всех и ваше личное.</p><form id="dec" class="formgrid">${sel('kind','Что загружаем',KINDS)}${inp('name','Название','','required maxlength="40"')}${file('f')}<button class="btn primary">Загрузить</button></form>${btn('💾 Мой текущий стиль → набор для всех','siteset')}${d.map(x=>`<div class="row notice">${x.data.u?`<img class="pbadge" src="${pic(x.data.u)}">`:''}${esc(x.name)} <span class="muted">${KINDS[x.kind]||(x.kind==='emoji'?'Эмодзи':'Набор')} · ${x.site?'для всех':'мой'}</span>${btn('✕','decdel:'+x.id,'danger')}</div>`).join('')}`);
 $('dec').onsubmit=async e=>{e.preventDefault();const f=e.target;if(f.busy)return;f.busy=true;const u=await upload(f.f.files[0]);if(u){await q(sb.from('decor').insert({kind:f.kind.value,name:f.elements.name.value,data:{u},site:true}));return decorMenu()}f.busy=false}}
const places=()=>{const l=[];tree.filter(c=>!['recommendations','inbox'].includes(c.k)).forEach(c=>{const e=Object.entries(c.s);e.length?e.forEach(([k,v])=>l.push([c.n+' › '+esc(v.n),c.k,k])):l.push([c.n,c.k,''])});return l};
const prevAction=action;action=async(name,arg)=>{
 const x=items.find(i=>i.id===arg);
 if(name==='view')return showProfile(arg);
 if(['style','decor','siteset','decdel'].includes(name)){if(!me||me.guest)return;
  if(name==='style')return editStyle();
  if(role()!=='god')return;
  if(name==='decdel')await q(sb.from('decor').delete().eq('id',arg));
  if(name==='siteset'){const t=await askText('Название набора');if(!t)return;await q(sb.from('decor').insert({kind:'set',name:t.slice(0,40),data:me.style||{},site:true}))}
  return decorMenu()}
 if(name==='approve'&&x)return choose('В какой список?',places(),(cat,sub)=>q(sb.from('items').update({cat,sub,pending:false,type:cat==='reactions'?'reaction':x.type}).eq('id',arg)));
 if(name==='send'&&x)return choose('Куда отправить?',places().filter(([,c,s])=>['passed','unpassed','party','debts'].includes(c)&&!(c===x.cat&&s===(x.sub||''))),(c,s)=>q(sb.rpc('move_item',{i:arg,c,s})));
 return prevAction(name,arg)};
const prevRoute=route;route=async()=>{await prevRoute();if(!me||me.guest)return;
 $('profileMenu').insertAdjacentHTML('afterbegin',pcard(me,btn('👤 Открыть профиль','view:'+me.id)+btn('🎨 Оформление','style'))+(role()==='god'?btn('🎨 Украшения сайта','decor'):''))};
for(const page of['users','friends']){const base=PAGES[page];PAGES[page]=async()=>{const[t,h]=await base();return[t,h.replace(/<div class="notice row">(.*?)<\/div>/g,(m,b)=>{const id=b.match(/data-a="(?:ask|accept|unfriend):([0-9a-f-]{36})"/)?.[1];return id?`<div class="notice row">${b}${btn('👤 Профиль','view:'+id)}</div>`:m})]}}

const plainProfile=PAGES.profile;PAGES.profile=async()=>{const[t,h]=await plainProfile();if(!me||me.guest)return[t,h];
 return[t,pcard(me,btn('Изменить','me')+btn('🎨 Оформление','style'))+h.slice(h.indexOf('<h3>'))]};

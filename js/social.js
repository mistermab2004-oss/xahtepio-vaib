// Комментарии, чаты и уведомления
let S={c:[],m:[],ch:[],fr:[],u:[]},openView=null;
const user=()=>me&&!me.guest;
const rules=()=>cfg.notify||{hunter:{roles:['god','hunterio'],users:[]},mab:{roles:['god'],users:[]}};
async function social(){if(!sb)return;try{
 S.c=await q(sb.from('comments').select().order('at',{ascending:false}).limit(1000));
 if(user())[S.m,S.ch,S.fr,S.u]=await Promise.all([q(sb.from('messages').select().order('at',{ascending:false}).limit(500)),q(sb.from('chats').select()),q(sb.from('friends').select().eq('to_id',me.id).eq('accepted',false)),q(sb.from('profiles').select('id,name,role'))]);
 else S={c:S.c,m:[],ch:[],fr:[],u:[]}}catch(e){console.error(e)}}
const mine=()=>S.c.filter(c=>{const r=rules()[c.arch];return user()&&c.user_id!==me.id&&!(me.muted||[]).includes(c.arch)&&r&&(r.roles.includes(me.role)||r.users.includes(me.id))});
const fresh=x=>new Date(x.at)>new Date(me.seen_at||0);
const nameOf=id=>S.u.find(u=>u.id===id)?.name||'?';
const chatName=c=>c.title||c.members.filter(i=>i!==me.id).map(nameOf).join(', ');
const when=t=>new Date(t).toLocaleString('ru');
function badges(){const n=user()?mine().filter(fresh).length+S.m.filter(m=>m.user_id!==me.id&&fresh(m)).length+S.fr.length:0;
 $('bell').textContent=n?'🔔 '+n:'🔔';$('bell').hidden=$('chatBtn').hidden=!user()}
function talk(title,list,send,extra=''){modal(`<h2>${esc(title)}</h2>${extra}<div class="talk">${list.map(m=>`<div class="notice"><b>${esc(m.name)}</b> <span class="muted">${when(m.at)}</span><div>${esc(m.body)}</div>${m.item_id&&user()&&(m.user_id===me.id||['god','hunterio'].includes(me.role))?btn('✕','cdel:'+m.id+'.'+m.item_id,'danger'):''}</div>`).join('')||'<p class="muted">Пока пусто</p>'}</div>${user()?'<form class="row" id="say"><input name="t" maxlength="1000" placeholder="Сообщение…" required><button class="btn primary">➤</button></form>':'<p>Войди, чтобы писать.</p>'}`);
 const t=$('modal').querySelector('.talk');t.scrollTop=t.scrollHeight;
 const f=$('say');if(f)f.onsubmit=async e=>{e.preventDefault();if(f.busy)return;f.busy=true;try{await send(f.t.value.trim());await social();openView()}finally{f.busy=false}}}
function showComments(id){const x=all.find(i=>i.id===id);if(!x)return;openView=()=>showComments(id);
 talk('💬 '+x.title,S.c.filter(c=>c.item_id===id).reverse(),body=>q(sb.from('comments').insert({item_id:id,arch:x.arch||'hunter',body})))}
function showChat(id){const c=S.ch.find(c=>c.id===id);if(!c)return;openView=()=>showChat(id);
 talk(chatName(c),S.m.filter(m=>m.chat_id===id).reverse(),body=>q(sb.from('messages').insert({chat_id:id,body})),btn('← Все чаты','chats')+(c.owner===me.id?btn('Удалить чат','chatdel:'+id,'danger'):''))}
function showChats(){openView=null;modal(`<h2>✉️ Чаты</h2>${btn('＋ Новый чат','newchat','primary')}<div class="formgrid">${S.ch.map(c=>btn(esc(chatName(c)),'chat:'+c.id)).join('')||'<p class="muted">Чатов пока нет</p>'}</div>`)}
const baseLoad=doLoad;doLoad=async()=>{await baseLoad();await social()};
const baseCard=card;card=x=>{const n=S.c.filter(c=>c.item_id===x.id).length;return baseCard(x).replace(/<\/div><\/article>$/,()=>btn('💬'+(n?' '+n:''),'comments:'+x.id)+'</div></article>')};
const baseRoute=route;route=async()=>{await baseRoute();badges()};
const baseAction=action;action=async(name,arg)=>{
 if(name==='comments')return showComments(arg);
 if(!['chats','chat','newchat','chatdel','cdel','bell'].includes(name)){if(['accept','unfriend'].includes(name))closeModal();return baseAction(name,arg)}
 if(!user())return;
 if(['chats','newchat','bell'].includes(name))await social();
 if(name==='chats')return showChats();
 if(name==='chat')return showChat(arg);
 if(name==='cdel'){const[cid,item]=arg.split('.');await q(sb.from('comments').delete().eq('id',cid));await social();return showComments(item)}
 if(name==='chatdel'){if(!await ask('Удалить чат для всех?'))return;await q(sb.from('chats').delete().eq('id',arg));await social();return showChats()}
 if(name==='newchat'){openView=null;modal(`<h2>Новый чат</h2><form class="formgrid" id="nc"><input name="title" maxlength="60" placeholder="Название группы (если людей несколько)">${S.u.filter(u=>u.id!==me.id&&u.role!=='demon').map(u=>`<label class="row"><input type="checkbox" class="chk" name="${u.id}">${esc(u.name)}</label>`).join('')}<button class="btn primary">Создать</button></form>`);
  $('nc').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),ids=S.u.map(u=>u.id).filter(i=>i in d);if(!ids.length)return toast('Отметь хотя бы одного');
   const old=ids.length===1&&S.ch.find(c=>!c.title&&c.members.length===2&&c.members.includes(ids[0]));if(old)return showChat(old.id);
   const c=await q(sb.from('chats').insert({title:ids.length>1?d.title||'Группа':null,members:[me.id,...ids]}).select().single());await social();showChat(c.id)};return}
 openView=null;const list=[...mine().slice(0,30).map(c=>({at:c.at,h:btn(`💬 ${esc(c.name)} → «${esc(all.find(i=>i.id===c.item_id)?.title||'карточка')}»: ${esc(short(c.body))}`,'comments:'+c.item_id)})),...S.m.filter(m=>m.user_id!==me.id).slice(0,20).map(m=>({at:m.at,h:btn(`✉️ ${esc(m.name)}: ${esc(short(m.body))}`,'chat:'+m.chat_id)}))].sort((a,b)=>new Date(b.at)-new Date(a.at));
 modal(`<h2>🔔 Уведомления</h2>${S.fr.map(f=>`<div class="notice row">🤝 <b>${esc(nameOf(f.from_id))}</b> хочет дружить ${btn('Принять','accept:'+f.from_id,'good')}${btn('Отклонить','unfriend:'+f.from_id,'danger')}</div>`).join('')}<div class="formgrid">${list.map(l=>l.h).join('')||'<p class="muted">Новостей нет</p>'}</div>`);
 me.seen_at=new Date().toISOString();await q(sb.from('profiles').update({seen_at:me.seen_at}).eq('id',me.id));badges()};
const baseSettings=PAGES.settings;PAGES.settings=()=>{const[t,h]=baseSettings();if(!user())return[t,h];const god=me.role==='god';
 const box=(n,v,label)=>`<label class="row"><input type="checkbox" class="chk" name="${n}" ${v?'checked':''}>${label}</label>`;
 setTimeout(()=>{const f=$('nf');if(f)f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f);me.muted=Object.keys(ARCH).filter(a=>d.has('mute.'+a));await q(sb.from('profiles').update({muted:me.muted}).eq('id',me.id));
  if(god){const v={};for(const a in ARCH)v[a]={roles:Object.keys(ROLES).filter(r=>d.has(`${a}.r.${r}`)),users:S.u.map(u=>u.id).filter(i=>d.has(`${a}.u.${i}`))};await q(sb.from('settings').upsert({key:'notify',value:v}));cfg.notify=v}toast('Сохранено');badges()}});
 return[t,h+`<form id="nf" class="panel"><h3>🔔 Уведомления о комментариях</h3>${Object.entries(ARCH).map(([a,v])=>{const r=rules()[a]||{roles:[],users:[]};return `<h4>${v.name}</h4>${box('mute.'+a,(me.muted||[]).includes(a),'Скрыть от меня')}${god?'<p class="muted">Кто получает (роли и люди):</p>'+Object.entries(ROLES).filter(([k])=>k!=='demon').map(([k,x])=>box(`${a}.r.${k}`,r.roles.includes(k),x[0])).join('')+'<hr>'+S.u.map(u=>box(`${a}.u.${u.id}`,r.users.includes(u.id),esc(u.name))).join(''):''}`}).join('')}<button class="btn primary">Сохранить</button></form>`]};
$('profileBtn').parentElement.insertAdjacentHTML('beforebegin','<button class="iconbtn" id="chatBtn" data-a="chats" hidden>✉️</button><button class="iconbtn" id="bell" data-a="bell" hidden>🔔</button>');
new MutationObserver(()=>{if(!$('modalBack').classList.contains('show'))openView=null}).observe($('modalBack'),{attributes:true});
let st;const ping=()=>{clearTimeout(st);st=setTimeout(async()=>{await social();badges();if(openView&&!$('say')?.t.value)openView()},500)};
if(sb){const ch=sb.channel('social');for(const table of['comments','messages','friends','chats'])ch.on('postgres_changes',{event:'*',schema:'public',table},ping);ch.subscribe()}
load().then(badges);

// Эмодзи, гифки и картинки в чатах и комментариях
const EMO='😀 😂 😍 😎 🤔 😭 😡 🥳 👍 👎 ❤️ 🔥 💀 🎮 🎬 🎉'.split(' ');
const media=u=>{try{const h=new URL(u);return h.protocol==='https:'&&(h.hostname===new URL(C.url).hostname||/(^|\.)(giphy\.com|tenor\.com)$/.test(h.hostname))&&/\.(gif|png|jpe?g|webp)$/i.test(h.pathname)}catch{return false}};
const rich=t=>String(t).split(/(\[e:https:\/\/[^\]\s]+\]|https:\/\/\S+)/).map(p=>{const e=p.match(/^\[e:(.+)\]$/),u=e?e[1]:p;return media(u)?`<img class="${e?'emo':'chatimg'}" src="${esc(u)}" loading="lazy">`:esc(p)}).join('');
const short=t=>String(t).replace(/\[e:[^\]]+\]/g,'🙂').replace(/https:\/\/\S+/g,'🖼️').slice(0,60);
const baseTalk=talk;talk=(title,list,send,extra)=>{let emojis=[];
 const prepare=t=>t.replace(/:([\wа-яё-]{2,20}):/gi,(m,n)=>{const e=emojis.find(x=>x.name===n);return e?`[e:${e.data.u}]`:m});
 baseTalk(title,list,b=>send(prepare(b)),extra);
 $('modal').querySelectorAll('.talk .notice > div').forEach(d=>d.innerHTML=rich(d.textContent));
 const box=$('modal').querySelector('.talk');box.scrollTop=box.scrollHeight;
 const f=$('say');if(!f)return;
 f.insertAdjacentHTML('afterend','<div class="row"><button class="btn" id="eb">😀</button><button class="btn" id="gb">GIF</button><label class="btn">🖼️<input type="file" id="ib" accept="image/png,image/jpeg,image/gif,image/webp" hidden></label></div><div id="pick"></div>');
 const pick=$('pick'),sendNow=async t=>{await send(t);await social();openView()};
 const loadEmo=async()=>emojis=(await q(sb.from('decor').select().eq('kind','emoji'))).sort((a,b)=>b.site-a.site);loadEmo();
 const emojiPanel=async()=>{await loadEmo();
  pick.innerHTML=`<div class="picks">${EMO.map(e=>`<button data-t="${e}">${e}</button>`).join('')}${emojis.map(x=>`<button data-t=":${esc(x.name)}:" title="${esc(x.name)}"><img class="emo" src="${pic(x.data.u)}"></button>`).join('')}</div><div class="row"><input id="en" placeholder="название нового эмодзи" maxlength="20"><input type="file" id="ef" accept="image/png,image/gif,image/webp">${role()==='god'?'<label class="row"><input type="checkbox" class="chk" id="es">для всех</label>':''}<button class="btn" id="ea">＋</button></div>`;
  pick.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{f.t.value+=b.dataset.t;f.t.focus()});
  $('ea').onclick=async()=>{const name=$('en').value.trim(),file=$('ef').files[0];if(!/^[\wа-яё-]{2,20}$/i.test(name)||!file)return toast('Название без пробелов (2–20 знаков) и файл');if(file.size>524288)return toast('Эмодзи не больше 512 КБ');
   const u=await upload(file);await q(sb.from('decor').insert({kind:'emoji',name,data:{u},site:!!$('es')?.checked}));emojiPanel()}};
 $('eb').onclick=emojiPanel;
 $('ib').onchange=async e=>{const u=await upload(e.target.files[0]);if(u)sendNow(u)};
 $('gb').onclick=()=>{const key=cfg.giphy;
  if(!key){pick.innerHTML=role()==='god'?'<div class="row"><input id="gk" placeholder="Ключ GIPHY API"><button class="btn" id="gs">Сохранить</button></div>':'<p class="muted">Поиск гифок ещё не настроен.</p>';if($('gs'))$('gs').onclick=async()=>{const v=$('gk').value.trim();if(!v)return;await q(sb.from('settings').upsert({key:'giphy',value:v}));cfg.giphy=v;$('gb').click()};return}
  pick.innerHTML='<div class="row"><input id="gq" placeholder="Найти гифку"><button class="btn" id="go">🔎</button><span class="muted">Powered by GIPHY</span></div><div class="picks" id="gr"></div>';
  $('go').onclick=async()=>{const j=await(await fetch(`https://api.giphy.com/v1/gifs/search?api_key=${encodeURIComponent(key)}&limit=18&rating=pg-13&q=${encodeURIComponent($('gq').value)}`)).json();
   $('gr').innerHTML=(j.data||[]).map(g=>`<button data-g="${esc(g.images.fixed_height.url.split('?')[0])}"><img src="${esc(g.images.fixed_height_small.url)}" height="70"></button>`).join('')||'<span class="muted">Не найдено</span>';
   $('gr').querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>sendNow(b.dataset.g))}}};

// Аватарки, подложка под ником и большое окно
KINDS.badge='Бейджик (подложка под ник)';
const P=new Map();
async function people_(ids){ids=[...new Set(ids.filter(Boolean))];if(ids.length)(await q(sb.from('profiles').select('id,avatar,style').in('id',ids))).forEach(p=>P.set(p.id,p))}
const plate=(el,s={})=>{const g=hex(s.glow);if(g){el.style.color=g;el.style.textShadow=`0 0 8px ${g}`}if(pic(s.badge)){el.classList.add('plate');el.style.backgroundImage=`url('${pic(s.badge)}')`}};
const avaBox=p=>`<div class="mava">${img(p?.avatar||C.avatars[0],'mimg')}${pic(p?.style?.avframe)?`<img class="mframe" src="${pic(p.style.avframe)}">`:''}</div>`;
new MutationObserver(()=>{if(!$('modal').querySelector(':scope > .talk'))$('modal').classList.remove('wide')}).observe($('modal'),{childList:true});
const chatTalk=talk;talk=(title,list,send,extra)=>{chatTalk(title,list,send,extra);$('modal').classList.add('wide');
 const rows=[...$('modal').querySelectorAll('.talk .notice')];
 people_(list.map(m=>m.user_id)).then(()=>{rows.forEach((n,i)=>{const p=P.get(list[i].user_id),col=document.createElement('div');col.className='mcol';col.append(...n.childNodes);n.classList.add('msg');n.innerHTML=avaBox(p);n.append(col);plate(col.querySelector('b'),p?.style)});
  const box=$('modal').querySelector('.talk');if(box)box.scrollTop=box.scrollHeight})};

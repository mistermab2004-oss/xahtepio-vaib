// Проигрыватель на сайте и поиск видео по каналам
const boss=()=>['god','hunterio'].includes(role());
const vk=u=>String(u||'').match(/(?:vk\.com|vk\.ru|vkvideo\.ru)\/.*?video(-?\d+)_(\d+)/);
const playable=u=>!!(u&&(ytid(u).v||ytid(u).list||vk(u)));
const cin={open:false,list:[],i:0,rep:false,p:null,resume:false};
document.body.insertAdjacentHTML('beforeend','<div id="cinema" hidden><div class="cinbox"><div class="cinbar"><b id="cintitle"></b><button class="btn" id="cinprev">⏮</button><button class="btn" id="cinnext">⏭</button><button class="btn" id="cinrep" title="Повторять это видео">🔁</button><button class="btn" id="cinfull">⛶</button><button class="btn danger" id="cinclose">✕</button></div><div class="cinmain"><div id="cinscreen"></div><div id="cinlist"></div></div></div></div>');
function holdMusic(){const on=ytOn?yt?.getPlayerState?.()===1:!music.paused;if(!on)return;cin.resume=true;ytOn?yt.pauseVideo():music.pause()}
function freeMusic(){if(!cin.resume)return;cin.resume=false;ytOn?yt?.playVideo():music.play().catch(()=>{})}
music.addEventListener('play',()=>{if(cin.open&&cin.playing){cin.resume=true;music.pause()}});
function ended(){if(cin.rep)return cinPlay(cin.i);if(cin.i<cin.list.length-1)return cinPlay(cin.i+1);cin.playing=false;freeMusic()}
async function cinPlay(i){cin.i=i;const v=cin.list[i],id=ytid(v.u),k=vk(v.u);cin.playing=true;holdMusic();
 $('cintitle').textContent=v.t;$('cinlist').hidden=cin.list.length<2;
 $('cinlist').innerHTML=cin.list.map((e,n)=>`<button class="cinrow ${n===i?'on':''}" data-n="${n}">${img(thumb(e.u),'plmini')}<span>${n+1}. ${esc(e.t)}</span></button>`).join('');
 $('cinlist').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>cinPlay(+b.dataset.n));
 cin.p?.destroy?.();cin.p=null;$('cinscreen').innerHTML='<div id="cinframe"></div>';
 if(k){$('cinframe').outerHTML=`<iframe src="https://vk.com/video_ext.php?oid=${k[1]}&id=${k[2]}&autoplay=1" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;return}
 await ytApi();if(!cin.open||cin.list[cin.i]!==v)return;
 cin.p=new YT.Player('cinframe',{width:'100%',height:'100%',...(id.v?{videoId:id.v}:{}),playerVars:{autoplay:1,rel:0,...(!id.v&&id.list?{listType:'playlist',list:id.list}:{})},
  events:{onStateChange:e=>{if(e.data===1){cin.playing=true;holdMusic()}if(e.data===0){const p=e.target.getPlaylist?.();if(!p||e.target.getPlaylistIndex()>=p.length-1)ended()}}}})}
function openCinema(list,i=0){if(!list.length)return;cin.list=list;cin.open=true;$('cinema').hidden=false;closeModal();cinPlay(i)}
$('cinclose').onclick=()=>{cin.open=cin.playing=false;cin.p?.destroy?.();cin.p=null;$('cinscreen').innerHTML='';$('cinema').hidden=true;if(document.fullscreenElement)document.exitFullscreen();freeMusic()};
$('cinprev').onclick=()=>cin.i>0&&cinPlay(cin.i-1);$('cinnext').onclick=()=>cin.i<cin.list.length-1&&cinPlay(cin.i+1);
$('cinrep').onclick=()=>{cin.rep=!cin.rep;$('cinrep').classList.toggle('primary',cin.rep)};
$('cinfull').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('cinema').firstElementChild.requestFullscreen?.();
const watchUrl=x=>x.yt||(playable(x.link)?x.link:'');
const card6=card;card=x=>{const h=card6(x),u=watchUrl(x);if(x.pending||!playable(u))return h;const b=btn('📺 Смотреть','watch:'+x.id,'yt');
 return /<a class="btn yt"/.test(h)?h.replace(/<a class="btn yt"[^>]*>[^<]*<\/a>/,()=>b):h.replace(/<\/div><\/article>$/,()=>b+'</div></article>')};
// ---------- поиск по каналу ----------
const cache={};
async function api(path){const key=localStorage.getItem('yt-key')||await askText('Ключ YouTube Data API v3');if(!key)throw Error('Нужен ключ YouTube');localStorage.setItem('yt-key',key);const j=await(await fetch(`https://www.googleapis.com/youtube/v3/${path}&key=${encodeURIComponent(key)}`)).json();if(j.error)throw Error(j.error.message);return j}
async function channelVideos(h){if(cache[h])return cache[h];const c=(await api('channels?part=contentDetails&forHandle='+encodeURIComponent(h))).items?.[0];if(!c)throw Error('Канал не найден: '+h);return cache[h]=await videosOf(c.contentDetails.relatedPlaylists.uploads,localStorage.getItem('yt-key'))}
function searchChannel(cat){const to=SUBS[cat]?sub:'';
 modal(`<h2>🔎 Поиск на YouTube</h2><form id="ys" class="formgrid">${sel('ch','Канал',Object.fromEntries([...ARCH[arch].yt.map(h=>[h,'@'+h]),['','другой канал']]),ARCH[arch].yt[0])}${inp('other','Другой канал: @имя или ссылка')}${inp('word','Слово в названии (пусто = все видео)')}<button class="btn primary">Искать</button></form><div id="yres"></div>`);
 $('ys').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),h=d.ch||(d.other.match(/@([^/?\s]+)/)?.[1]||d.other.trim());if(!h)return toast('Укажи канал');$('yres').textContent='Ищу…';
  let l;try{l=(await channelVideos(decodeURIComponent(h))).filter(v=>v.t.toLowerCase().includes(d.word.trim().toLowerCase()))}catch(err){$('yres').textContent=err.message;return}
  $('yres').innerHTML=l.length?`<div class="row plpick"><button type="button" class="btn" id="yall">☑ Выделить все</button><span>Найдено: ${l.length}</span></div><div class="pllist">${l.map((v,n)=>`<label class="plrow"><input type="checkbox" class="chk" value="${n}">${img(thumb(v.u),'plthumb')}<span>${esc(v.t)}</span></label>`).join('')}</div>${inp('plname','Название плейлиста',d.word,'maxlength="60"')}<div class="row"><button type="button" class="btn primary" id="ypl">📚 Сделать плейлист</button><button type="button" class="btn" id="ycards">＋ Отдельными карточками</button></div>`:'<p class="muted">Ничего не нашлось</p>';
  if(!l.length)return;const boxes=[...$('yres').querySelectorAll('.chk')],picked=()=>boxes.filter(b=>b.checked).map(b=>l[b.value]);
  $('yall').onclick=()=>{const on=!boxes.every(b=>b.checked);boxes.forEach(b=>b.checked=on)};
  const base={arch,cat,sub:to,type:cat==='reactions'?'reaction':'game',added_name:me.name};
  const add=async(e,rows)=>{if(e.target.disabled)return;e.target.disabled=true;await q(sb.from('items').insert(rows));closeModal();await load();route();toast('Добавлено')};
  $('ypl').onclick=e=>{const p=picked(),name=$('yres').querySelector('[name=plname]').value.trim();if(!p.length||!name)return toast('Отметь видео и дай название');add(e,[{...base,title:name,list:p,poster:thumb(p[0].u)}])};
  $('ycards').onclick=e=>{const have=new Set(all.map(i=>i.yt)),rows=picked().filter(v=>!have.has(v.u)).map(v=>({...base,title:v.t,yt:v.u,poster:thumb(v.u)}));if(!rows.length)return toast('Отметь новые видео');add(e,rows)}}}
const lib6=PAGES.lib;PAGES.lib=cat=>{const[t,h]=lib6(cat);return[t,boss()&&cat!=='recommendations'?h.replace('<div class="toolbar">',()=>'<div class="toolbar">'+btn('🔎 На YouTube','ysearch:'+cat)):h]};
const act6=action;action=async(name,arg)=>{const[id,i]=arg.split('.'),x=items.find(v=>v.id===id);
 if(name==='watch'){const u=x&&watchUrl(x);if(!u)return;modal(`<h2>Где смотреть?</h2><div class="formgrid">${btn('▶ Здесь','here:'+id,'primary')}<a class="btn" href="${url(u)}" target="_blank" rel="noopener">↗ На ${vk(u)?'VK':'YouTube'}</a></div>`);return}
 if(name==='here'){const u=x&&watchUrl(x);if(!u)return;const pl=!ytid(u).v&&ytid(u).list,key=localStorage.getItem('yt-key');let l=x.list?.length?x.list:null;
  if(!l&&pl&&key)l=await videosOf(pl,key).catch(()=>null);return openCinema(l?.length?l:[{t:x.title,u}])}
 if(name==='play')return x?.list&&openCinema(x.list,+i||0);
 if(name==='ysearch')return boss()&&searchChannel(arg);
 if(name==='topl'){const u=x&&(x.yt||x.link);if(!edit()||!u)return;await q(sb.from('items').update({list:[{t:x.title,u}]}).eq('id',id));await load();await route();return action('list',id)}
 await act6(name,arg);
 if(name==='list'&&x?.list){$('modal').querySelectorAll('.plrow').forEach((row,n)=>{const col=document.createElement('div');col.className='plside';const rm=row.querySelector('[data-a^="rmvid:"]');if(rm)col.append(rm);col.insertAdjacentHTML('beforeend',playable(x.list[n].u)?btn('▶','play:'+id+'.'+n):'');row.append(col)});
  $('modal').querySelector('.pllist')?.insertAdjacentHTML('beforebegin',btn('▶ Смотреть плейлист','play:'+id+'.0','primary'))}
 if(name==='edit'&&x&&!x.list?.length&&playable(x.yt||x.link))$('modal').querySelector('form')?.insertAdjacentHTML('afterbegin',btn('📚 Сделать плейлистом','topl:'+id).replace('<button','<button type="button"'))};
load().then(()=>route());

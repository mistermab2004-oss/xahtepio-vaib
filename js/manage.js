// Категории, свои кнопки, статусы и саундтрек
const STATUS_CATS=['fnf','mods','comics','reactions'],EDITORS=['god','hunterio','mudon','bread'];
const isGod=()=>role()==='god';
const SUB_DEFAULT=['films','otherActivity'];
const ruleOf=x=>{const c=tree.find(c=>c.k===x.cat),n=c?.s?.[x.sub],def=STATUS_CATS.includes(x.cat)||(arch==='hunter'&&x.cat==='other'&&SUB_DEFAULT.includes(x.sub))?EDITORS:[];
 return{who:n?.who??c?.who??def,max:n?.max??c?.max??1}};
const canStatus=x=>!x.pending&&(isGod()?ruleOf(x).who.length>0:ruleOf(x).who.includes(role()));
function statusHtml(x){const l=[...(x.status?[{t:x.status,c:x.color}]:[]),...(x.extra||[])],can=canStatus(x);
 if(!l.length&&!can)return'';return `<button class="posterbadge stack" data-a="status:${x.id}">${(l.length?l:[{t:'Статус ✎'}]).map(s=>glow(s.t,s.c)).join('')}</button>`}
const myBtns=()=>cfg['cats:btns-'+arch]||[];
const baseCats=applyCats;applyCats=()=>{baseCats();
 for(const k of['recommendations','inbox']){const i=tree.findIndex(c=>c.k===k);if(i>=0)tree.push(...tree.splice(i,1))}
 tree.forEach(c=>{if(!c.o)return;const at=k=>{const i=c.o.indexOf(k);return i<0?c.o.length:i};c.s=Object.fromEntries(Object.entries(c.s).sort((a,b)=>at(a[0])-at(b[0])));
  if(c.k!=='recommendations'&&Object.keys(c.s).length)SUBS[c.k]=Object.fromEntries(Object.entries(c.s).map(([k,v])=>[k,v.n]))});
 CATS=tree.map(c=>[c.k,c.n]);
 for(const k in BTN)if(k.startsWith('x'))delete BTN[k];myBtns().forEach(b=>BTN[b.id]=esc(b.n))};
const card0=card;card=x=>{let h=card0(x);if(x.pending||!act())return h;const c=tree.find(c=>c.k===x.cat),keys=c?.s[x.sub]?.b??c?.b??[];
 const extra=myBtns().filter(b=>keys.includes(b.id)).map(b=>btn(esc(b.n),'my:'+x.id+'.'+b.id)).join('');
 return h.replace(/<\/div><\/article>$/,()=>extra+'</div></article>')};
const save=async()=>{await q(sb.from('settings').upsert({key:'cats:'+arch,value:tree}));await load();route()};
const saveBtns=async l=>{await q(sb.from('settings').upsert({key:'cats:btns-'+arch,value:l}));await load();route()};
const shift=(a,i,d)=>{const j=i+d;if(j>=0&&j<a.length)[a[i],a[j]]=[a[j],a[i]];return a};
PAGES.cats=()=>{if(!edit())return['Категории','<div class="empty">Нет прав</div>'];const g=isGod();
 const main=tree.filter(c=>!['recommendations','inbox'].includes(c.k)).map(c=>`<div class="notice row"><b>${esc(c.n)}</b>${g?btn('↑','m:up.'+c.k)+btn('↓','m:down.'+c.k)+btn('✎ Имя','m:ren.'+c.k)+btn('⚖ Правила','m:rule.'+c.k):''}${btn('Кнопки','btns:'+c.k)}${btn('＋ Подкатегория','newsub:'+c.k)}${g?btn('✕','delcat:'+c.k,'danger'):''}</div>`+Object.entries(c.s).map(([k,v])=>`<div class="row sublist">↳ ${esc(v.n)} ${btn('↑',`m:up.${c.k}.${k}`)}${btn('↓',`m:down.${c.k}.${k}`)}${btn('✎',`m:ren.${c.k}.${k}`)}${btn('⇒ Перенести',`m:move.${c.k}.${k}`)}${btn('Кнопки',`btns:${c.k}.${k}`)}${btn('✕',`delcat:${c.k}.${k}`,'danger')}</div>`).join('')).join('');
 return['Категории — '+ARCH[arch].name,(g?btn('＋ Категория','newcat','primary'):'')+main+`<h3>Мои кнопки</h3><p class="muted">Создай кнопку, а потом включи её в нужной категории через «Кнопки».</p>${btn('＋ Кнопка','m:bnew','primary')}${myBtns().map(b=>`<div class="notice row"><b>${esc(b.n)}</b><span class="muted">списков: ${b.to.length}</span>${btn('✎','m:bedit.'+b.id)}${btn('✕','m:bdel.'+b.id,'danger')}</div>`).join('')}`]};
const box=(n,on,l)=>`<label class="row"><input type="checkbox" class="chk" name="${n}" ${on?'checked':''}>${l}</label>`;
function buttonForm(b){const l=places();form('Кнопка',inp('n','Название',b?.n,'required maxlength="20"')+'<p class="muted">Куда отправлять (если отмечено несколько, появится выбор)</p>'+l.map(([t,c,s],i)=>box('p'+i,b?.to.some(p=>p.c===c&&p.s===s),t)).join(''),async d=>{const to=l.filter((_,i)=>('p'+i)in d).map(([,c,s])=>({c,s}));if(!to.length)return toast('Отметь хотя бы один список');const n={id:b?.id||'x'+Date.now(),n:d.n,to};await saveBtns(b?myBtns().map(v=>v.id===b.id?n:v):[...myBtns(),n])})}
async function manage(arg){const[op,ck,sk]=arg.split('.'),c=tree.find(c=>c.k===ck);
 if(op==='bnew')return buttonForm();if(op==='bedit')return buttonForm(myBtns().find(b=>b.id===ck));
 if(op==='bdel'){if(await ask('Удалить кнопку?'))await saveBtns(myBtns().filter(b=>b.id!==ck));return}
 if(!c||(!sk&&!isGod()))return;
 if(op==='up'||op==='down'){const d=op==='up'?-1:1;if(sk){const e=Object.entries(c.s);c.s=Object.fromEntries(shift(e,e.findIndex(v=>v[0]===sk),d));c.o=Object.keys(c.s)}else shift(tree,tree.indexOf(c),d);return save()}
 if(op==='ren'){const t=sk?c.s[sk]:c;return form('Новое название',inp('n','Название',t.n,'required maxlength="30"'),async d=>{t.n=d.n;await save()})}
 if(op==='rule')return form('Правила: '+esc(c.n),'<p class="muted">Кто может менять статусы (никто не отмечен = статусов нет)</p>'+EDITORS.map(k=>box(k,ruleOf({cat:ck}).who.includes(k),ROLES[k][0])).join('')+sel('max','Сколько статусов на карточке',{1:'1',2:'2',3:'3'},String(c.max||1)),async d=>{c.who=EDITORS.filter(k=>k in d);c.max=+d.max;await save()});
 if(op==='move'){const l=tree.filter(t=>t!==c&&!['recommendations','inbox'].includes(t.k));return choose('Перенести вместе с карточками в…',l.map(t=>[esc(t.n),t]),async to=>{const key=to.s[sk]?'c'+Date.now():sk;
   await q(sb.from('items').update({cat:to.k,sub:key}).eq('arch',arch).eq('cat',ck).eq('sub',sk));to.s[key]=c.s[sk];delete c.s[sk];
   const b=myBtns();b.forEach(v=>v.to.forEach(p=>{if(p.c===ck&&p.s===sk){p.c=to.k;p.s=key}}));await q(sb.from('settings').upsert({key:'cats:btns-'+arch,value:b}));await q(sb.from('settings').upsert({key:'cats:'+arch,value:tree}))})}}
// ---------- саундтрек ----------
const DEFAULT_TRACK={n:'Тема сайта',u:'user/audio/hantario-vibe-theme.m4a'};
const ytid=u=>({v:u.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/)?.[1],list:u.match(/[?&]list=([\w-]+)/)?.[1]});
const isYt=u=>/youtu\.?be/.test(u);
const tracks=a=>{const m=cfg.music||{};return m[a]?.length?m[a]:m.default?.length?m.default:[DEFAULT_TRACK]};
let listArch=arch,pos=0,yt=null,ytOn=false,wantPlay=false,pending=null,busy=false;
const vol=()=>+$('volume').value/100;
const playing=()=>ytOn?yt?.getPlayerState?.()===1:!music.paused;
const label=()=>{$('play').textContent=playing()?'⏸ Пауза':'▶ Играть';$('track').textContent=tracks(listArch)[pos]?.n||''};
function ytApi(){return new Promise(res=>{if(window.YT?.Player)return res();window.onYouTubeIframeAPIReady=res;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)})}
async function startTrack(autoplay){const t=tracks(listArch)[pos=pos%tracks(listArch).length];wantPlay=autoplay;
 if(isYt(t.u)){music.pause();music.removeAttribute('src');ytOn=true;await ytApi();const{v,list}=ytid(t.u);
  if(!yt){$('ytbox').hidden=false;await new Promise(res=>yt=new YT.Player('ytplayer',{width:200,height:200,events:{onReady:res,onStateChange:e=>{if(e.data===0&&ytOn){const p=yt.getPlaylist();if(!p||yt.getPlaylistIndex()>=p.length-1)next(1)}label()}}}))}
  $('ytbox').hidden=false;yt.setVolume(vol()*100);if(list)yt[autoplay?'loadPlaylist':'cuePlaylist']({list,listType:'playlist'});else yt[autoplay?'loadVideoById':'cueVideoById'](v)}
 else{ytOn=false;yt?.stopVideo?.();$('ytbox').hidden=true;music.src=t.u;music.volume=vol();music.playbackRate=1;if(autoplay)music.play().catch(()=>{})}
 label()}
function next(d){if(pending){listArch=pending;pending=null;pos=0}else pos=(pos+d+tracks(listArch).length)%tracks(listArch).length;startTrack(true)}
async function switchTo(a){const same=JSON.stringify(tracks(a))===JSON.stringify(tracks(listArch));if(same){listArch=a;pending=null;return}
 if(!playing()){listArch=a;pending=null;pos=0;return startTrack(false)}
 const mode=cfg.music?.mode||'finish';if(mode==='finish'){pending=a;return}
 if(busy)return;busy=true;for(let i=1;i<=12;i++){const k=1-i/12;if(ytOn){yt.setVolume(vol()*k*100);if(mode==='tape')yt.setPlaybackRate(2)}else{music.volume=vol()*k;if(mode==='tape')music.playbackRate=1+i/6}await new Promise(r=>setTimeout(r,100))}
 busy=false;listArch=arch;pos=0;await startTrack(true);if(ytOn)yt.setPlaybackRate(1)}
music.loop=false;music.onended=()=>next(1);music.onplay=label;music.onpause=label;
$('play').onclick=()=>{if(ytOn)playing()?yt.pauseVideo():yt?.playVideo();else music.paused?music.play().catch(()=>{}):music.pause();setTimeout(label,300)};
$('volume').oninput=()=>{music.volume=vol();yt?.setVolume?.(vol()*100)};
$('audioPop').insertAdjacentHTML('beforeend','<div class="row"><button id="prevT">⏮</button><button id="nextT">⏭</button></div><div class="muted" id="track"></div>');
$('prevT').onclick=()=>next(-1);$('nextT').onclick=()=>next(1);
document.body.insertAdjacentHTML('beforeend','<div id="ytbox" hidden><div id="ytplayer"></div></div>');
addEventListener('pointerdown',()=>{if(ytOn&&wantPlay&&yt?.playVideo)yt.playVideo()},{once:true});
let shown='';
function soundMenu(which=arch){const m=cfg.music||{},l=m[which]||[];
 const put=async v=>{await q(sb.from('settings').upsert({key:'music',value:v}));cfg.music=v;shown='';await route();soundMenu(which)};
 modal(`<h2>🎵 Саундтрек</h2><div class="row">${[...Object.entries(ARCH).map(([k,v])=>[k,esc(v.name)]),['default','Стандартная']].map(([k,n])=>`<button class="btn ${k===which?'primary':''}" data-w="${k}">${n}</button>`).join('')}</div>${l.map((t,i)=>`<div class="notice row">${i+1}. ${esc(t.n)} <button class="btn" data-up="${i}">↑</button><button class="btn danger" data-rm="${i}">✕</button></div>`).join('')||'<p class="muted">Пусто: играет стандартная.</p>'}<form class="formgrid" id="snd">${inp('n','Название','','maxlength="60"')}${inp('u','Ссылка: YouTube или прямой аудиофайл','','type="url"')}<label class="label">или файл<input type="file" name="f" accept="audio/*"></label><button class="btn primary">Добавить</button></form>${sel('mode','Переход между архивами',{finish:'Доиграть трек, потом сменить',fade:'Плавное затухание',tape:'Ускорение, как перемотка'},m.mode||'finish')}`);
 $('modal').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>soundMenu(b.dataset.w));
 $('modal').querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>put({...m,[which]:l.filter((_,i)=>i!=b.dataset.rm)}));
 $('modal').querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>put({...m,[which]:shift([...l],+b.dataset.up,-1)}));
 $('modal').querySelector('[name=mode]').onchange=e=>put({...m,mode:e.target.value});
 $('snd').onsubmit=async e=>{e.preventDefault();const f=e.target,file=f.f.files[0];let u=f.u.value.trim();if(f.busy)return;if(file){if(file.size>20971520)return toast('Файл больше 20 МБ');f.busy=true;const path=`${me.id}/${Date.now()}.${file.name.split('.').pop().replace(/\W/g,'')}`;const{error}=await sb.storage.from('media').upload(path,file);if(error){f.busy=false;return toast(error.message)}u=sb.storage.from('media').getPublicUrl(path).data.publicUrl}
  if(!u)return toast('Дай ссылку или файл');put({...m,[which]:[...l,{n:f.elements.n.value||file?.name||'Трек '+(l.length+1),u}]})}}
const act0=action;action=async(name,arg)=>{const x=items.find(i=>i.id===arg.split('.')[0]);
 if(name==='m'){if(!edit()||window.moving)return;window.moving=true;try{return await manage(arg)}finally{window.moving=false}}
 if(name==='sound')return ['god','hunterio'].includes(role())&&soundMenu();
 if(name==='my'){const b=myBtns().find(b=>b.id===arg.split('.')[1]);if(!b||!x)return;const go=async p=>{await q(sb.rpc('move_item',{i:x.id,c:p.c,s:p.s}));await load();route()};
  const l=places().filter(([,c,s])=>b.to.some(p=>p.c===c&&p.s===s));if(!l.length)return toast('Списков этой кнопки больше нет');if(l.length===1)return go({c:l[0][1],s:l[0][2]});return choose(esc(b.n),l.map(([t,c,s])=>[t,{c,s}]),p=>q(sb.rpc('move_item',{i:x.id,c:p.c,s:p.s})))}
 if(name==='status'){if(!x||!canStatus(x))return;const cur=[...(x.status?[{t:x.status,c:x.color}]:[]),...(x.extra||[])],n=ruleOf(x).max,opts=Object.fromEntries([['','—'],...STAT.map((s,i)=>['s'+i,s[0]])]);
  return form('Статусы',Array.from({length:n},(_,i)=>sel('p'+i,'Статус '+(i+1),opts,'')+inp('t'+i,'или свой текст',cur[i]?.t,'maxlength="50"')).join(''),async d=>{const st=[];for(let i=0;i<n;i++){const p=STAT[d['p'+i].slice(1)],t=d['p'+i]?p[0]:d['t'+i].trim();if(t)st.push({t,c:d['p'+i]?p[1]:cur[i]?.t===t?cur[i].c||'':''})}await q(sb.rpc('set_statuses',{i:x.id,st}));await load()})}
 return act0(name,arg)};
const route0=route;route=async()=>{await route0();
 if(['god','hunterio'].includes(role()))$('profileMenu').insertAdjacentHTML('beforeend',btn('🎵 Саундтрек','sound'));
 const sig=arch+JSON.stringify(tracks(arch));if(sig!==shown){const first=!shown;shown=sig;
  if(first){listArch=arch;pos=0;if(tracks(arch)[0].u!==DEFAULT_TRACK.u)await startTrack(true);else label()}else await switchTo(arch)}};
load().then(()=>route());

// Плейлисты: превью и «выделить все»
const thumb=u=>{const id=ytid(u||'').v;return id?`https://i.ytimg.com/vi/${id}/mqdefault.jpg`:''};
const card1=card;card=x=>{const h=card1(x),l=x.list;if(!l?.length)return h;
 const strip=`<div class="plstrip" data-a="list:${x.id}">${l.slice(0,3).map(v=>img(thumb(v.u),'plmini')).join('')}<span>${l.length} видео</span></div>`;
 return h.replace('<article class="card">','<article class="card pl">').replace('<div class="cardbody">',()=>strip+'<div class="cardbody">')};
const act1=action;action=async(name,arg)=>{
 if(name==='list'){const x=items.find(i=>i.id===arg);if(!x)return;
  return modal(`<h2>📚 ${esc(x.title)}</h2><p class="muted">${x.list?.length||0} видео</p><div class="pllist">${(x.list||[]).map((v,i)=>`<div class="plrow"><a href="${url(v.u)}" target="_blank" rel="noopener">${img(thumb(v.u),'plthumb')}<span><b>${i+1}.</b> ${esc(v.t)}</span></a>${['god','hunterio'].includes(role())?btn('✕','rmvid:'+arg+'.'+i,'danger'):''}</div>`).join('')}</div>${edit()?btn('＋ Добавить видео','addvid:'+arg,'primary'):''}`)}
 await act1(name,arg);
 if(name==='merge'||name==='addvid'){const boxes=[...$('modal').querySelectorAll('form input[type=checkbox]')];if(!boxes.length)return;
  boxes[0].closest('label').insertAdjacentHTML('beforebegin','<div class="row plpick"><input id="plq" placeholder="Поиск по названию"><button type="button" class="btn" id="plall">☑ Выделить все</button><span class="muted" id="plcount">Выбрано: 0</span></div>');
  const shown=()=>boxes.filter(b=>!b.closest('label').hidden),count=()=>$('plcount').textContent='Выбрано: '+boxes.filter(b=>b.checked).length;
  $('plq').oninput=e=>boxes.forEach(b=>{const l=b.closest('label');l.hidden=!l.textContent.toLowerCase().includes(e.target.value.toLowerCase())});
  $('plq').onkeydown=e=>{if(e.key==='Enter')e.preventDefault()};
  $('plall').onclick=()=>{const v=shown(),on=!v.every(b=>b.checked);v.forEach(b=>b.checked=on);count()};
  boxes.forEach(b=>b.onchange=count)}};

// Мини-плеер в шапке: нажал на окошко — стал большим
$('audioBtn').parentElement.insertAdjacentHTML('beforebegin','<div id="ytslot"></div>');
$('ytslot').append($('ytbox'));
$('ytbox').insertAdjacentHTML('beforeend','<button id="ytbig" title="Увеличить">⤢</button>');
$('ytbig').onclick=()=>{const big=$('ytbox').classList.toggle('big');$('ytbig').textContent=big?'✕':'⤢';$('ytbig').title=big?'Свернуть':'Увеличить'};

// Бог: «Сделать плейлист из ссылки», включается для категории или подкатегории
const node_=(ck,sk)=>{const c=tree.find(c=>c.k===ck);return sk?c?.s[sk]:c};
const plMode=x=>node_(x.cat,x.sub)?.pl??node_(x.cat)?.pl??'off';
const PL={off:'выключено',both:'вместе с «Разобрать на видео»',replace:'вместо «Разобрать на видео»'};
const cats1=PAGES.cats;PAGES.cats=()=>{const[t,h]=cats1();if(!isGod())return[t,h];
 return[t,h.replace(/<button[^>]*data-a="btns:([^"]+)"[^>]*>[^<]*<\/button>/g,(m,id)=>m+btn('🎞 Плейлист из ссылки','plmode:'+id))]};
async function videosOf(list,key){let t='',out=[];do{const j=await(await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${list}&pageToken=${t}&key=${encodeURIComponent(key)}`)).json();if(j.error)throw Error(j.error.message);t=j.nextPageToken||'';
 out=out.concat(j.items.filter(v=>v.snippet.thumbnails.high).map(v=>({t:v.snippet.title,u:'https://www.youtube.com/watch?v='+v.snippet.resourceId.videoId})))}while(t);return uniq(out)}
const act2=action;action=async(name,arg)=>{
 if(name==='plmode'){if(!isGod())return;const[ck,sk]=arg.split('.'),n=node_(ck,sk);if(!n)return;
  return form('Плейлист из ссылки',sel('pl','Кнопка в редактировании карточки (видит только Бог)',PL,n.pl||'off'),async d=>{n.pl=d.pl;await save()})}
 if(name==='mkpl'){const x=items.find(i=>i.id===arg),list=x?.yt?.match(/[?&]list=([\w-]+)/)?.[1];if(!isGod()||!list)return;
  const key=localStorage.getItem('yt-key')||await askText('Ключ YouTube Data API v3');if(!key)return;localStorage.setItem('yt-key',key);toast('Собираю плейлист…');
  let v;try{v=await videosOf(list,key)}catch(e){return toast(e.message)}if(!v.length)return toast('В плейлисте не нашлось видео');
  const gone=new Set(cfg['cats:skip-'+arg]||[]),old=x.list||[],all_=uniq([...old,...v.filter(i=>!gone.has(i.u))]),added=all_.length-old.length;
  await q(sb.from('items').update({list:all_,poster:x.poster||thumb(v[0].u)}).eq('id',arg));closeModal();await load();toast(old.length?'Добавлено новых видео: '+added:'Плейлист готов: '+all_.length+' видео');return route()}
 await act2(name,arg);
 if(name==='edit'){const x=items.find(i=>i.id===arg),f=$('modal').querySelector('form');if(!f||!x||!isGod()||!/[?&]list=/.test(x.yt||''))return;const m=plMode(x);if(m==='off')return;
  f.insertAdjacentHTML('afterbegin',btn(x.list?.length?'🔄 Обновить плейлист из ссылки':'📚 Сделать плейлист из ссылки','mkpl:'+arg,'primary').replace('<button','<button type="button"'));
  if(m==='replace')f.querySelector('[data-a^="split:"]')?.remove()}};

// Бог: перенести YouTube-ссылки реакций из «Ссылка» в поле YouTube
const FIXABLE=['reactions','other'];
const misplaced=cat=>items.filter(x=>x.cat===cat&&/^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be)\//i.test(x.link||'')&&(!x.yt||x.yt===x.link));
const lib1=PAGES.lib;PAGES.lib=cat=>{const[t,h]=lib1(cat),n=FIXABLE.includes(cat)&&isGod()?misplaced(cat).length:0;
 return[t,n?h.replace('<div class="toolbar">',()=>'<div class="toolbar">'+btn('🔧 Починить ссылки ('+n+')','fixlinks:'+cat)):h]};
const act3=action;action=async(name,arg)=>{
 if(name!=='fixlinks')return act3(name,arg);
 if(!isGod()||window.fixing)return;if(!FIXABLE.includes(arg))return;const l=misplaced(arg);if(!l.length||!await ask('Перенести ссылки в поле YouTube у карточек: '+l.length+'?'))return;
 window.fixing=true;try{for(const x of l)await q(sb.from('items').update({yt:x.link,link:''}).eq('id',x.id));toast('Исправлено: '+l.length);await load();route()}finally{window.fixing=false}};

// Правила статусов отдельно для категории и подкатегории
const cats2=PAGES.cats;PAGES.cats=()=>{const[t,h]=cats2();if(!isGod())return[t,h];
 return[t,h.replace(/<button[^>]*data-a="btns:([^".]+\.[^"]+)"/g,(m,id)=>btn('⚖ Правила','m:rule.'+id)+m)]};
const act4=action;action=async(name,arg)=>{
 if(name!=='m'||!arg.startsWith('rule.'))return act4(name,arg);
 if(!isGod())return;const[,ck,sk]=arg.split('.'),n=node_(ck,sk);if(!n)return;
 const now=ruleOf({cat:ck,sub:sk}),own=n.who!==undefined;
 return form('Правила: '+esc(n.n),(sk?box('own',own,'Свои правила (без галочки действуют правила категории)'):'')+'<p class="muted">Кто может менять статусы (никто не отмечен = статусов нет)</p>'+EDITORS.map(k=>box(k,now.who.includes(k),ROLES[k][0])).join('')+sel('max','Сколько статусов на карточке',{1:'1',2:'2',3:'3'},String(now.max)),async d=>{
  if(sk&&!('own'in d)){delete n.who;delete n.max}else{n.who=EDITORS.filter(k=>k in d);n.max=+d.max}await save()})};

// Удалить одно видео из плейлиста
const act5=action;action=async(name,arg)=>{
 if(name!=='rmvid')return act5(name,arg);
 const[id,i]=arg.split('.'),x=items.find(v=>v.id===id),v=x?.list?.[+i];if(!['god','hunterio'].includes(role())||!v||window.removing)return;
 if(!await ask('Убрать из плейлиста: '+v.t+'?'))return;window.removing=true;
 try{const top=$('modal').querySelector('.pllist')?.scrollTop||0,rest=x.list.filter(e=>e.u!==v.u),add=async(k,u)=>q(sb.from('settings').upsert({key:k,value:[...new Set([...(cfg[k]||[]),u])]}));
  await q(sb.from('items').update({list:rest.length?rest:null}).eq('id',id));
  await add('cats:skip-'+id,v.u);await add('cats:split-'+arch,v.u);await load();await route();
  if(!rest.length){closeModal();return toast('Плейлист опустел: осталась обычная карточка')}
  await action('list',id);const l=$('modal').querySelector('.pllist');if(l)l.scrollTop=top}finally{window.removing=false}};

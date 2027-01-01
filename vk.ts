import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const cors = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type'};
const reply = (body: unknown, status = 200) => Response.json(body, {status, headers: cors});
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: cors});
  try {
    const {id} = await req.json();
    const auth = req.headers.get('Authorization');
    const db = createClient(Deno.env.get('SUPABASE_URL')!, req.headers.get('apikey')!, auth ? {global: {headers: {Authorization: auth}}} : {});
    // база сама решает, виден ли альбом этому человеку
    const {data: a} = await db.from('albums').select().eq('id', id).maybeSingle();
    if (!a) return reply({error: 'Нет доступа к альбому'});
    const p = new URLSearchParams({owner_id: a.owner, album_id: a.album, count: '1000', v: '5.199', access_token: Deno.env.get('VK_TOKEN')!});
    const j = await (await fetch('https://api.vk.com/method/photos.get', {method: 'POST', body: p})).json();
    if (j.error) return reply({error: 'VK: ' + j.error.error_msg});
    return reply({photos: j.response.items.map((x: any) => {
      const sizes = (x.sizes || []).slice().sort((m: any, n: any) => m.width - n.width);
      return {id: `${x.owner_id}_${x.id}`, text: x.text || '', small: sizes[Math.min(3, sizes.length - 1)]?.url, big: x.orig_photo?.url || sizes.at(-1)?.url};
    })});
  } catch (e) { return reply({error: String(e)}); }
});

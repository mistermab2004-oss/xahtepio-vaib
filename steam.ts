const cors = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type'};
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: cors});
  try {
    const {term} = await req.json();
    const r = await fetch('https://store.steampowered.com/api/storesearch/?l=russian&cc=kz&term=' + encodeURIComponent(String(term).slice(0, 80)));
    const j = await r.json();
    return Response.json((j.items || []).slice(0, 6).map((x) => ({id: x.id, name: x.name})), {headers: cors});
  } catch (e) {
    return Response.json({error: String(e)}, {status: 500, headers: cors});
  }
});

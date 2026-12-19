const CHESS_USER = 'kuldeep099';
const DUO_USER = 'kuldeep830144';
const UA = { 'User-Agent': 'Mozilla/5.0 (portfolio stats)' };

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/stats') return new Response('Not found', { status: 404 });

    const cache = caches.default;
    const cached = await cache.match(request);
    if (cached) return cached;

    const [chess, duo] = await Promise.allSettled([getChess(), getDuo()]);
    const ok = chess.status === 'fulfilled' || duo.status === 'fulfilled';
    const res = new Response(
       JSON.stringify({ chess: chess.value ?? null, duolingo: duo.value ?? null }),
       { headers: { 'content-type': 'application/json', 'cache-control': ok ? 'public, max-age=3600' : 'no-store' } }
    );
    if (ok) ctx.waitUntil(cache.put(request, res.clone()));
    return res;
  },
};

async function getChess() {
  const r = await fetch(`https://api.chess.com/pub/player/${CHESS_USER}/stats`, { headers: UA });
  if (!r.ok) throw new Error('chess');
  const d = await r.json();
  return {
    daily: d.chess_daily?.last?.rating,
    blitz: d.chess_blitz?.last?.rating,
    rapid: d.chess_rapid?.last?.rating,
  };
}

async function getDuo() {
  const r = await fetch(`https://www.duolingo.com/2017-06-30/users?username=${DUO_USER}`, { headers: UA });
  if (!r.ok) throw new Error('duo');
  const u = (await r.json()).users?.[0];
  return { streak: u?.streak, xp: u?.totalXp };
}

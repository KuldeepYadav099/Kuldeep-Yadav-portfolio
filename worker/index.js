const CHESS_USER = 'kuldeep099';
const DUO_USER = 'kuldeep830144';
const UA = { 'User-Agent': 'Mozilla/5.0 (portfolio stats)' };

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/stats') return new Response('Not found', { status: 404 });

    // Always fetch fresh public profile data. The browser polls this endpoint every minute.
    const [chess, duo] = await Promise.allSettled([getChess(), getDuo()]);
    const result = {
      chess: chess.status === 'fulfilled' ? chess.value : null,
      duolingo: duo.status === 'fulfilled' ? duo.value : null,
      updatedAt: new Date().toISOString(),
      errors: {
        chess: chess.status === 'rejected' ? String(chess.reason?.message || 'Chess API unavailable') : null,
        duolingo: duo.status === 'rejected' ? String(duo.reason?.message || 'Duolingo API unavailable') : null,
      },
    };
    return new Response(JSON.stringify(result), {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store, no-cache, must-revalidate, max-age=0',
      },
    });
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

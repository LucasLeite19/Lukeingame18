// Vercel Serverless Function: /api/twitch-status
// Verifica se o canal lukeingame18 está ao vivo na Twitch.
// - Se TWITCH_CLIENT_ID e TWITCH_CLIENT_SECRET estiverem configurados na Vercel, usa a API oficial Helix.
// - Caso contrário, usa verificação pública leve (decapi.me) sem precisar de chaves.

const CHANNEL = process.env.TWITCH_CHANNEL || 'lukeingame18';

async function checkViaHelix() {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;
  if (!clientId || !clientSecret) return null;

  const tokenRes = await fetch('https://id.twitch.tv/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: 'client_credentials',
    }),
  });
  if (!tokenRes.ok) return null;
  const { access_token: token } = await tokenRes.json();

  const streamRes = await fetch(
    `https://api.twitch.tv/helix/streams?user_login=${encodeURIComponent(CHANNEL)}`,
    {
      headers: {
        'Client-ID': clientId,
        Authorization: `Bearer ${token}`,
      },
    }
  );
  if (!streamRes.ok) return null;
  const data = await streamRes.json();
  const stream = Array.isArray(data.data) && data.data[0];

  if (!stream) {
    return { isLive: false, channel: CHANNEL, source: 'helix' };
  }

  return {
    isLive: true,
    channel: CHANNEL,
    title: stream.title || 'Live em andamento!',
    game: stream.game_name || 'GTA VI / Mundo Aberto',
    viewers: stream.viewer_count || 0,
    startedAt: stream.started_at || '',
    source: 'helix',
  };
}

async function checkViaPublicFallback() {
  const uptimeRes = await fetch(`https://decapi.me/twitch/uptime/${encodeURIComponent(CHANNEL)}`, {
    headers: { 'User-Agent': 'LukeInGame18Hub/1.0' },
  });
  if (!uptimeRes.ok) {
    return { isLive: false, channel: CHANNEL, source: 'fallback' };
  }
  const uptimeText = (await uptimeRes.text()).trim();
  const isOffline = /offline|not live|error/i.test(uptimeText);

  if (isOffline) {
    return { isLive: false, channel: CHANNEL, source: 'public' };
  }

  const [titleRes, gameRes, viewersRes] = await Promise.allSettled([
    fetch(`https://decapi.me/twitch/title/${encodeURIComponent(CHANNEL)}`),
    fetch(`https://decapi.me/twitch/game/${encodeURIComponent(CHANNEL)}`),
    fetch(`https://decapi.me/twitch/viewercount/${encodeURIComponent(CHANNEL)}`),
  ]);

  const title =
    titleRes.status === 'fulfilled' && titleRes.value.ok
      ? (await titleRes.value.text()).trim()
      : 'Live ao vivo agora!';
  const game =
    gameRes.status === 'fulfilled' && gameRes.value.ok
      ? (await gameRes.value.text()).trim()
      : 'GTA VI / Mundo Aberto';
  const viewersRaw =
    viewersRes.status === 'fulfilled' && viewersRes.value.ok
      ? (await viewersRes.value.text()).trim()
      : '0';
  const viewers = Number.parseInt(viewersRaw.replace(/\D/g, ''), 10) || 0;

  return {
    isLive: true,
    channel: CHANNEL,
    title,
    game,
    viewers,
    uptime: uptimeText,
    source: 'public',
  };
}

export default async function handler(req, res) {
  try {
    const status = (await checkViaHelix()) || (await checkViaPublicFallback());
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=120');
    res.status(200).json({ ...status, checkedAt: new Date().toISOString() });
  } catch (err) {
    res.status(200).json({
      isLive: false,
      channel: CHANNEL,
      error: err.message || 'Status temporariamente indisponível',
      checkedAt: new Date().toISOString(),
    });
  }
}

// Vercel Serverless Function: /api/youtube
// Busca automaticamente os últimos vídeos públicos do canal @LukeInGame18 via RSS oficial do YouTube (sem API Key).

let cachedChannelId = process.env.YOUTUBE_CHANNEL_ID || '';

async function resolveChannelId(handle) {
  if (cachedChannelId) return cachedChannelId;

  const res = await fetch(`https://www.youtube.com/@${handle}`, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
      'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8',
    },
  });

  if (!res.ok) {
    throw new Error(`Falha ao acessar canal YouTube: HTTP ${res.status}`);
  }

  const html = await res.text();
  const match =
    html.match(/"externalId":"(UC[\w-]{22})"/) ||
    html.match(/"browseId":"(UC[\w-]{22})"/) ||
    html.match(/channel\/(UC[\w-]{22})/);

  if (!match) {
    throw new Error('Channel ID não encontrado na página do canal.');
  }

  cachedChannelId = match[1];
  return cachedChannelId;
}

function decodeXml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function categorize(title, link) {
  const t = title.toLowerCase();
  if (link.includes('/shorts/') || t.includes('#shorts') || t.includes('corte') || t.includes('clipe')) {
    return { category: 'cortes', badge: 'SHORTS & CORTES' };
  }
  if (t.includes('gta') || t.includes('vice city') || t.includes('rockstar')) {
    return { category: 'gta', badge: 'GTA VI' };
  }
  return { category: 'mundo-aberto', badge: 'MUNDO ABERTO' };
}

function parseEntries(xml) {
  const entries = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match;

  while ((match = entryRegex.exec(xml)) !== null) {
    const block = match[1];
    const idMatch = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
    const titleMatch = block.match(/<title>([^<]+)<\/title>/);
    const pubMatch = block.match(/<published>([^<]+)<\/published>/);
    const linkMatch = block.match(/<link[^>]+href="([^"]+)"/);

    if (!idMatch || !titleMatch) continue;

    const videoId = idMatch[1].trim();
    const title = decodeXml(titleMatch[1].trim());
    const published = pubMatch ? pubMatch[1].trim() : '';
    const url = linkMatch ? linkMatch[1].trim() : `https://www.youtube.com/watch?v=${videoId}`;
    const { category, badge } = categorize(title, url);

    entries.push({
      youtubeId: videoId,
      title,
      published,
      url,
      category,
      badge,
      thumb: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    });
  }

  return entries.slice(0, 8);
}

export default async function handler(req, res) {
  try {
    const channelId = await resolveChannelId('LukeInGame18');
    const feedRes = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; LukeInGame18Hub/1.0)',
        },
      }
    );

    if (!feedRes.ok) {
      throw new Error(`Falha ao carregar RSS do YouTube: HTTP ${feedRes.status}`);
    }

    const xml = await feedRes.text();
    const videos = parseEntries(xml);

    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
    res.status(200).json({ channelId, count: videos.length, videos });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Erro ao buscar vídeos do YouTube.' });
  }
}

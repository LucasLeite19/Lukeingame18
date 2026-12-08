// =====================================================================
// CONFIGURAÇÃO DO HUB LUKE IN GAME 18
// Os últimos vídeos do YouTube são carregados automaticamente via /api/youtube
// quando hospedado na Vercel (com fallback elegante para abertura local).
// =====================================================================
const CHANNEL_CONFIG = {
  twitchChannel: 'lukeingame18',
  youtubeChannelUrl: 'https://www.youtube.com/@LukeInGame18',
  // Opcional: cole aqui URLs de Reels específicos do Instagram (ex: 'https://www.instagram.com/reel/CODIGO/')
  // para exibi-los em cards individuais abaixo do perfil oficial do Instagram.
  instagramReels: [],
  fallbackVideos: [
    {
      title: 'Vice City Baby — Explorando o Mapa de GTA VI',
      desc: 'Série principal do canal mergulhando nos segredos, perseguições e missões de GTA 6 em Vice City.',
      category: 'gta',
      badge: 'DESTAQUE • GTA VI',
      meta: 'YouTube • Gameplay & Exploração',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/videos',
      thumb: 'assets/hero-banner.svg',
    },
    {
      title: 'Mais um Dia em Vice City — VOD Completo',
      desc: 'Replay integral das transmissões da Twitch para assistir quando quiser.',
      category: 'gta',
      badge: 'GTA VI • LIVE VOD',
      meta: 'YouTube • Transmissão Completa',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/streams',
      thumb: 'assets/twitch-offline.svg',
    },
    {
      title: 'Melhores Momentos & Cortes Insanos',
      desc: 'Clipes curtos, jogadas épicas e momentos engraçados direto das lives.',
      category: 'cortes',
      badge: 'SHORTS & CORTES',
      meta: 'YouTube Shorts • TikTok • Reels',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/shorts',
      thumb: 'assets/hero-banner.svg',
    },
    {
      title: 'Mundo Aberto, RPG, FPS & Corrida',
      desc: 'Playlists selecionadas com as melhores séries de mundo aberto do canal.',
      category: 'mundo-aberto',
      badge: 'MUNDO ABERTO',
      meta: 'YouTube • Séries & Playlists',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/playlists',
      thumb: 'assets/twitch-offline.svg',
    },
  ],
};

let activeVideos = [...CHANNEL_CONFIG.fallbackVideos];
let currentFilter = 'all';

// Ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// =====================================================================
// MENU MOBILE
// =====================================================================
const btnMenu = document.getElementById('btn-menu');
const mobileMenu = document.getElementById('mobile-menu');

if (btnMenu && mobileMenu) {
  btnMenu.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    btnMenu.setAttribute('aria-expanded', String(!isHidden));
  });
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      btnMenu.setAttribute('aria-expanded', 'false');
    });
  });
}

// =====================================================================
// PLAYER DINÂMICO DA TWITCH (LIVE + CHAT)
// =====================================================================
const twitchStage = document.getElementById('twitch-stage');
const playerContainer = document.getElementById('twitch-player-container');
const chatPanel = document.getElementById('twitch-chat-panel');
const chatContainer = document.getElementById('twitch-chat-container');
const btnLoadTwitch = document.getElementById('btn-load-twitch');
const btnPlayOverlay = document.getElementById('btn-play-overlay');
const btnToggleChat = document.getElementById('btn-toggle-chat');
const btnCloseChat = document.getElementById('btn-close-chat');
const envHint = document.getElementById('twitch-env-hint');

let twitchLoaded = false;
let chatLoaded = false;

function getTwitchParent() {
  return window.location.hostname || 'localhost';
}

function loadTwitchPlayer() {
  if (window.location.protocol === 'file:') {
    if (envHint) {
      envHint.innerHTML =
        'Para incorporar o player ao vivo aqui, acesse a versão online na Vercel. Abrindo <strong>twitch.tv/lukeingame18</strong>...';
    }
    window.open(`https://www.twitch.tv/${CHANNEL_CONFIG.twitchChannel}`, '_blank', 'noopener');
    return;
  }

  if (twitchLoaded) return;
  const parent = encodeURIComponent(getTwitchParent());
  const src = `https://player.twitch.tv/?channel=${CHANNEL_CONFIG.twitchChannel}&parent=${parent}&muted=false`;
  playerContainer.innerHTML = `<iframe src="${src}" allowfullscreen title="Live Twitch Luke In Game 18"></iframe>`;
  twitchLoaded = true;
  btnLoadTwitch.textContent = 'Player Conectado ✓';
}

function toggleTwitchChat() {
  const isHidden = chatPanel.classList.contains('hidden');
  if (isHidden) {
    if (window.location.protocol === 'file:') {
      window.open(`https://www.twitch.tv/popout/${CHANNEL_CONFIG.twitchChannel}/chat`, '_blank', 'noopener');
      return;
    }
    chatPanel.classList.remove('hidden');
    twitchStage.classList.add('with-chat');
    btnToggleChat.textContent = 'Ocultar Chat';
    if (!chatLoaded) {
      const parent = encodeURIComponent(getTwitchParent());
      chatContainer.innerHTML = `<iframe src="https://www.twitch.tv/embed/${CHANNEL_CONFIG.twitchChannel}/chat?parent=${parent}&darkpopout" title="Chat Twitch Luke In Game 18"></iframe>`;
      chatLoaded = true;
    }
  } else {
    chatPanel.classList.add('hidden');
    twitchStage.classList.remove('with-chat');
    btnToggleChat.textContent = 'Mostrar Chat';
  }
}

btnLoadTwitch.addEventListener('click', loadTwitchPlayer);
if (btnPlayOverlay) btnPlayOverlay.addEventListener('click', loadTwitchPlayer);
btnToggleChat.addEventListener('click', toggleTwitchChat);
btnCloseChat.addEventListener('click', toggleTwitchChat);

// =====================================================================
// MODAL PLAYER DO YOUTUBE (ASSISTIR DIRETO NO SITE)
// =====================================================================
const ytModal = document.getElementById('yt-modal');
const ytModalBackdrop = document.getElementById('yt-modal-backdrop');
const ytModalClose = document.getElementById('yt-modal-close');
const ytModalTitle = document.getElementById('yt-modal-title');
const ytModalExt = document.getElementById('yt-modal-ext');
const ytModalPlayer = document.getElementById('yt-modal-player');

function openVideoModal(video) {
  ytModalTitle.textContent = video.title;
  ytModalExt.href = video.url;
  ytModalPlayer.innerHTML = `<iframe src="https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen title="${video.title}"></iframe>`;
  ytModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  ytModal.classList.add('hidden');
  ytModalPlayer.innerHTML = '';
  document.body.style.overflow = '';
}

if (ytModalClose) ytModalClose.addEventListener('click', closeVideoModal);
if (ytModalBackdrop) ytModalBackdrop.addEventListener('click', closeVideoModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && ytModal && !ytModal.classList.contains('hidden')) {
    closeVideoModal();
  }
});

// =====================================================================
// GRADE EDITORIAL DE VÍDEOS DO YOUTUBE (CARREGAMENTO AUTOMÁTICO)
// =====================================================================
const videosGrid = document.getElementById('videos-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function formatDatePt(iso) {
  if (!iso) return 'YouTube • @LukeInGame18';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'YouTube • @LukeInGame18';
  return `YouTube • ${d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}`;
}

function renderVideos(filter = 'all') {
  currentFilter = filter;
  const items =
    filter === 'all'
      ? activeVideos.slice(0, 7)
      : activeVideos.filter((v) => v.category === filter).slice(0, 6);

  const list = items.length ? items : activeVideos.slice(0, 4);

  videosGrid.innerHTML = list
    .map((v, idx) => {
      const isFeatured = filter === 'all' && idx === 0;
      const thumbUrl = v.youtubeId
        ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`
        : v.thumb;
      const targetUrl = v.youtubeId
        ? `https://www.youtube.com/watch?v=${v.youtubeId}`
        : v.url;
      const metaText = v.meta || formatDatePt(v.published);

      return `
        <a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="video-card ${isFeatured ? 'is-featured' : ''}" data-yt-id="${v.youtubeId || ''}" data-idx="${idx}">
          <div class="video-thumb">
            <img src="${thumbUrl}" alt="${v.title}" loading="lazy" />
            <span class="video-badge">${isFeatured ? 'ÚLTIMO VÍDEO • ' : ''}${v.badge}</span>
            <div class="video-play-overlay" aria-hidden="true">
              <div class="play-circle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
              </div>
            </div>
          </div>
          <div class="video-body">
            <h3>${v.title}</h3>
            ${isFeatured && v.desc ? `<p class="video-desc">${v.desc}</p>` : ''}
            <p class="video-meta">${metaText}</p>
          </div>
        </a>
      `;
    })
    .join('');

  // Se o vídeo tem youtubeId real, abre no player modal direto no site
  videosGrid.querySelectorAll('.video-card').forEach((card) => {
    const ytId = card.dataset.ytId;
    if (!ytId) return;
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const videoObj = activeVideos.find((item) => item.youtubeId === ytId);
      if (videoObj) openVideoModal(videoObj);
    });
  });
}

async function fetchLatestYouTubeVideos() {
  if (window.location.protocol === 'file:') return;
  try {
    const res = await fetch('/api/youtube');
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data.videos) && data.videos.length > 0) {
      activeVideos = data.videos.map((v, i) => ({
        ...v,
        desc:
          i === 0
            ? 'Vídeo mais recente publicado no canal @LukeInGame18. Clique para assistir agora direto aqui no hub!'
            : '',
      }));
      renderVideos(currentFilter);
    }
  } catch (err) {
    // Mantém o fallback silenciosamente
    console.warn('Feed YouTube indisponível:', err);
  }
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderVideos(btn.dataset.filter);
  });
});

renderVideos('all');
fetchLatestYouTubeVideos();

// =====================================================================
// SELETOR INTERATIVO: TIKTOK & INSTAGRAM REELS (EMBEDS OFICIAIS)
// =====================================================================
const tabTikTok = document.getElementById('tab-tiktok');
const tabInstagram = document.getElementById('tab-instagram');
const panelTikTok = document.getElementById('panel-tiktok');
const panelInstagram = document.getElementById('panel-instagram');
const igIframe = document.getElementById('ig-profile-iframe');
const igPinnedGrid = document.getElementById('ig-pinned-reels');

let tiktokScriptLoaded = false;
let igLoaded = false;

function ensureTikTokScript() {
  if (tiktokScriptLoaded) return;
  tiktokScriptLoaded = true;
  const s = document.createElement('script');
  s.src = 'https://www.tiktok.com/embed.js';
  s.async = true;
  document.body.appendChild(s);
}

function ensureInstagramLoaded() {
  if (igLoaded) return;
  igLoaded = true;
  if (igIframe && igIframe.dataset.src && !igIframe.src) {
    igIframe.src = igIframe.dataset.src;
  }
  if (igPinnedGrid && Array.isArray(CHANNEL_CONFIG.instagramReels) && CHANNEL_CONFIG.instagramReels.length > 0) {
    igPinnedGrid.classList.remove('hidden');
    igPinnedGrid.innerHTML = CHANNEL_CONFIG.instagramReels
      .map((url) => {
        const clean = url.replace(/\/+$/, '');
        return `<div class="reel-embed-card"><iframe src="${clean}/embed/" loading="lazy" allowtransparency="true" title="Instagram Reel @lukeingame18"></iframe></div>`;
      })
      .join('');
  }
}

function switchSocialTab(target) {
  const isTikTok = target === 'tiktok';
  tabTikTok.classList.toggle('active', isTikTok);
  tabTikTok.setAttribute('aria-selected', String(isTikTok));
  tabInstagram.classList.toggle('active', !isTikTok);
  tabInstagram.setAttribute('aria-selected', String(!isTikTok));

  panelTikTok.classList.toggle('hidden', !isTikTok);
  panelInstagram.classList.toggle('hidden', isTikTok);

  if (isTikTok) {
    ensureTikTokScript();
  } else {
    ensureInstagramLoaded();
  }
}

if (tabTikTok && tabInstagram) {
  tabTikTok.addEventListener('click', () => switchSocialTab('tiktok'));
  tabInstagram.addEventListener('click', () => switchSocialTab('instagram'));
  // Carrega o widget oficial do TikTok automaticamente na aba inicial
  ensureTikTokScript();
}

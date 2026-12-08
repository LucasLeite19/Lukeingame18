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
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120 && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
      btnMenu.setAttribute('aria-expanded', 'false');
    }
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
  ensureTikTokScript();
}

// =====================================================================
// FASE 1: STATUS AO VIVO EM TEMPO REAL (/api/twitch-status) + CONTAGEM
// =====================================================================
const liveAlertBar = document.getElementById('live-alert-bar');
const liveAlertTitle = document.getElementById('live-alert-title');
const liveAlertMeta = document.getElementById('live-alert-meta');
const btnJumpLive = document.getElementById('btn-jump-live');
const liveCountdownPill = document.getElementById('live-countdown-pill');
const liveCountdownText = document.getElementById('live-countdown-text');

let isCurrentlyLive = false;

function updateNextLiveCountdown() {
  if (isCurrentlyLive || !liveCountdownText) return;
  // Próxima live prevista às 20:00 (Horário de Brasília)
  const now = new Date();
  const target = new Date(now);
  target.setHours(20, 0, 0, 0);
  if (now >= target) {
    target.setDate(target.getDate() + 1);
  }
  const diff = Math.max(0, target - now);
  const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
  const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
  const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  liveCountdownText.textContent = `Próxima live prevista em ${h}h ${m}m ${s}s (20h BRT)`;
}

async function checkTwitchLiveStatus() {
  if (window.location.protocol === 'file:') return;
  try {
    const res = await fetch('/api/twitch-status');
    if (!res.ok) return;
    const data = await res.json();
    if (data.isLive) {
      isCurrentlyLive = true;
      if (liveAlertBar) liveAlertBar.classList.remove('hidden');
      if (liveAlertTitle) liveAlertTitle.textContent = data.title || 'Luke In Game 18 está ao vivo!';
      if (liveAlertMeta) {
        const viewersStr = data.viewers ? ` • ${data.viewers} assistindo` : '';
        liveAlertMeta.textContent = `${data.game || 'GTA VI'}${viewersStr}`;
      }
      if (liveCountdownPill && liveCountdownText) {
        liveCountdownPill.classList.add('is-live');
        liveCountdownText.textContent = `AO VIVO AGORA • ${data.game || 'GTA VI'}${data.viewers ? ` (${data.viewers} espectadores)` : ''}`;
      }
    }
  } catch (err) {
    console.warn('Status Twitch indisponível:', err);
  }
}

if (btnJumpLive) {
  btnJumpLive.addEventListener('click', () => {
    loadTwitchPlayer();
  });
}

updateNextLiveCountdown();
setInterval(updateNextLiveCountdown, 1000);
checkTwitchLiveStatus();

// =====================================================================
// FASE 1: DIÁRIO DE CAMPANHA & JOGOS ZERADOS
// =====================================================================
const CAMPAIGN_GAMES = [
  {
    title: 'GTA VI — Vice City',
    genre: 'Mundo Aberto • Ação',
    status: 'playing',
    statusLabel: 'JOGANDO AGORA',
    progress: 68,
    rating: '★ 9.9/10',
    note: 'Explorando cada canto de Vice City, missões principais e caos ao vivo na Twitch.',
  },
  {
    title: 'Cyberpunk 2077: Phantom Liberty',
    genre: 'RPG • Mundo Aberto • FPS',
    status: 'done',
    statusLabel: 'ZERADO ✓',
    progress: 100,
    rating: '★ 9.5/10',
    note: 'Campanha completa + Dogtown concluídos em maratona com o chat.',
  },
  {
    title: 'Red Dead Redemption 2',
    genre: 'Mundo Aberto • Aventura',
    status: 'done',
    statusLabel: 'ZERADO ✓',
    progress: 100,
    rating: '★ 10/10',
    note: 'Uma das melhores histórias já vividas no canal — VODs no YouTube.',
  },
  {
    title: 'Forza Horizon — Edição Corrida',
    genre: 'Corrida • Mundo Aberto',
    status: 'queue',
    statusLabel: 'ROTAÇÃO DO CANAL',
    progress: 82,
    rating: '★ 9.2/10',
    note: 'Desafios de velocidade, carros modificados e resenha com os inscritos.',
  },
];

const campaignGrid = document.getElementById('campaign-grid');
if (campaignGrid) {
  campaignGrid.innerHTML = CAMPAIGN_GAMES.map((g) => {
    const cls = g.status === 'playing' ? 'status-playing' : g.status === 'done' ? 'status-done' : 'status-queue';
    return `
      <article class="campaign-card">
        <div class="campaign-top">
          <span class="campaign-status ${cls}">${g.statusLabel}</span>
          <span class="campaign-rating">${g.rating}</span>
        </div>
        <div>
          <h3>${g.title}</h3>
          <p class="video-meta">${g.genre}</p>
        </div>
        <p class="campaign-note">${g.note}</p>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>Progresso no Canal</span>
            <strong>${g.progress}%</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${g.progress}%"></div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// =====================================================================
// FASE 2: VOTAÇÃO DA PRÓXIMA MARATONA + HALL DE CLIPES
// =====================================================================
const POLL_STORAGE_KEY = 'luke18_poll_v1';
const DEFAULT_POLL = {
  userVote: null,
  options: [
    { id: 'gta100', title: 'GTA VI — Caça aos 100% em Vice City', genre: 'Mundo Aberto • Foco Principal', votes: 42 },
    { id: 'elden', title: 'Elden Ring — Maratona RPG', genre: 'RPG • Mundo Aberto', votes: 24 },
    { id: 'fps', title: 'Call of Duty / FPS Competitivo com o Chat', genre: 'FPS • Ação Frenética', votes: 19 },
    { id: 'forza', title: 'Campeonato de Corrida com Inscritos', genre: 'Corrida • Comunidade', votes: 15 },
  ],
};

function loadPollState() {
  try {
    const saved = JSON.parse(localStorage.getItem(POLL_STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.options)) return saved;
  } catch (_) {}
  return JSON.parse(JSON.stringify(DEFAULT_POLL));
}

function savePollState(state) {
  try {
    localStorage.setItem(POLL_STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

let pollState = loadPollState();
const pollOptionsEl = document.getElementById('poll-options');
const pollTotalEl = document.getElementById('poll-total-votes');
const pollStatusEl = document.getElementById('poll-status-text');
const btnResetVote = document.getElementById('btn-reset-vote');

function renderPoll() {
  if (!pollOptionsEl) return;
  const total = pollState.options.reduce((acc, o) => acc + o.votes, 0) || 1;

  pollOptionsEl.innerHTML = pollState.options
    .map((opt) => {
      const pct = Math.round((opt.votes / total) * 100);
      const isSelected = pollState.userVote === opt.id;
      return `
        <button class="poll-option ${isSelected ? 'selected' : ''}" data-opt-id="${opt.id}" type="button">
          <span class="poll-bar-bg" style="width: ${pollState.userVote ? pct : 0}%"></span>
          <span class="poll-option-content">
            <span>
              <span class="poll-option-title">${isSelected ? '✓ ' : ''}${opt.title}</span>
              <span class="poll-option-genre">${opt.genre}</span>
            </span>
            <span class="poll-option-pct">${pollState.userVote ? `${pct}%` : 'Votar'}</span>
          </span>
        </button>
      `;
    })
    .join('');

  pollOptionsEl.querySelectorAll('.poll-option').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenId = btn.dataset.optId;
      if (pollState.userVote === chosenId) return;
      if (pollState.userVote) {
        const prev = pollState.options.find((o) => o.id === pollState.userVote);
        if (prev && prev.votes > 0) prev.votes -= 1;
      }
      const next = pollState.options.find((o) => o.id === chosenId);
      if (next) next.votes += 1;
      pollState.userVote = chosenId;
      savePollState(pollState);
      renderPoll();
    });
  });

  if (pollTotalEl) pollTotalEl.textContent = `${total} votos na enquete`;
  if (pollStatusEl) {
    pollStatusEl.textContent = pollState.userVote
      ? 'Voto registrado! Compartilhe no chat da Twitch ou no Discord.'
      : 'Clique na sua escolha abaixo para registrar seu voto.';
  }
  if (btnResetVote) btnResetVote.classList.toggle('hidden', !pollState.userVote);
}

if (btnResetVote) {
  btnResetVote.addEventListener('click', () => {
    if (pollState.userVote) {
      const prev = pollState.options.find((o) => o.id === pollState.userVote);
      if (prev && prev.votes > 0) prev.votes -= 1;
      pollState.userVote = null;
      savePollState(pollState);
      renderPoll();
    }
  });
}
renderPoll();

// Hall de Clipes + Formulário de Sugestão
const CLIPS_STORAGE_KEY = 'luke18_clips_v1';
const DEFAULT_CLIPS = [
  { title: 'Vice City Baby — Melhores Momentos da Live', source: 'Twitch / YouTube', url: 'https://www.twitch.tv/lukeingame18/clips' },
  { title: 'Cortes Insanos de GTA VI no TikTok', source: 'TikTok @lukeingame18', url: 'https://www.tiktok.com/@lukeingame18' },
  { title: 'Reels em Destaque no Instagram', source: 'Instagram @lukeingame18', url: 'https://www.instagram.com/lukeingame18/reels/' },
];

function loadClips() {
  try {
    const saved = JSON.parse(localStorage.getItem(CLIPS_STORAGE_KEY) || 'null');
    if (Array.isArray(saved) && saved.length) return saved;
  } catch (_) {}
  return [...DEFAULT_CLIPS];
}

let communityClips = loadClips();
const clipsListEl = document.getElementById('clips-list');
const clipForm = document.getElementById('clip-form');
const clipTitleInput = document.getElementById('clip-title');
const clipUrlInput = document.getElementById('clip-url');
const clipFeedback = document.getElementById('clip-feedback');

function renderClips() {
  if (!clipsListEl) return;
  clipsListEl.innerHTML = communityClips
    .slice(0, 5)
    .map(
      (c) => `
      <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="clip-item">
        <div>
          <strong>${c.title}</strong>
          <span>${c.source}</span>
        </div>
        <span class="clip-go">Assistir ↗</span>
      </a>
    `
    )
    .join('');
}

if (clipForm) {
  clipForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = clipTitleInput.value.trim();
    const url = clipUrlInput.value.trim();
    if (!title || !url) return;

    communityClips.unshift({ title, source: 'Enviado pela Comunidade', url });
    try {
      localStorage.setItem(CLIPS_STORAGE_KEY, JSON.stringify(communityClips.slice(0, 8)));
    } catch (_) {}
    renderClips();
    clipForm.reset();
    if (clipFeedback) {
      clipFeedback.textContent = 'Clipe adicionado ao Hall da Fama! Envie também no canal de clipes do Discord.';
      clipFeedback.classList.remove('hidden');
    }
  });
}
renderClips();

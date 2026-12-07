// =====================================================================
// CONFIGURAÇÃO DO HUB LUKE IN GAME 18
// Para adicionar vídeos específicos do YouTube com player embutido,
// basta preencher o campo `youtubeId` (ex: 'dQw4w9WgXcQ') em cada item.
// =====================================================================
const CHANNEL_CONFIG = {
  twitchChannel: 'lukeingame18',
  youtubeChannelUrl: 'https://www.youtube.com/@LukeInGame18',
  videos: [
    {
      title: 'Vice City Baby — Explorando o Mapa de GTA VI',
      category: 'gta',
      badge: 'GTA VI • DESTAQUE',
      meta: 'YouTube • Gameplay & Exploração',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/videos',
      thumb: 'assets/hero-banner.svg',
    },
    {
      title: 'Mais um Dia em Vice City — Missões e Caos',
      category: 'gta',
      badge: 'GTA VI • VOD',
      meta: 'YouTube • Transmissão Completa',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/streams',
      thumb: 'assets/twitch-offline.svg',
    },
    {
      title: 'Melhores Momentos & Cortes Insanos da Semana',
      category: 'cortes',
      badge: 'SHORTS & CORTES',
      meta: 'YouTube Shorts • TikTok • Reels',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/shorts',
      thumb: 'assets/hero-banner.svg',
    },
    {
      title: 'Mundo Aberto, RPG, FPS & Corrida — Maratona do Canal',
      category: 'mundo-aberto',
      badge: 'MUNDO ABERTO',
      meta: 'YouTube • Séries & Playlists',
      youtubeId: '',
      url: 'https://www.youtube.com/@LukeInGame18/playlists',
      thumb: 'assets/twitch-offline.svg',
    },
  ],
};

// Ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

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
    // A Twitch exige domínio HTTP/HTTPS para o iframe; abre diretamente o canal em nova aba se estiver em file://
    if (envHint) {
      envHint.innerHTML =
        'Para incorporar o player ao vivo aqui, hospede o site (ex: Netlify/Vercel/localhost). Abrindo <strong>twitch.tv/lukeingame18</strong>...';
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
// GRADE DINÂMICA DE VÍDEOS DO YOUTUBE COM FILTROS
// =====================================================================
const videosGrid = document.getElementById('videos-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderVideos(filter = 'all') {
  const items =
    filter === 'all'
      ? CHANNEL_CONFIG.videos
      : CHANNEL_CONFIG.videos.filter((v) => v.category === filter);

  videosGrid.innerHTML = items
    .map((v) => {
      const thumbUrl = v.youtubeId
        ? `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`
        : v.thumb;
      const targetUrl = v.youtubeId
        ? `https://www.youtube.com/watch?v=${v.youtubeId}`
        : v.url;

      return `
        <a href="${targetUrl}" target="_blank" rel="noopener noreferrer" class="video-card">
          <div class="video-thumb">
            <img src="${thumbUrl}" alt="${v.title}" loading="lazy" />
            <span class="video-badge">${v.badge}</span>
          </div>
          <div class="video-body">
            <h3>${v.title}</h3>
            <p class="video-meta">${v.meta}</p>
          </div>
        </a>
      `;
    })
    .join('');
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderVideos(btn.dataset.filter);
  });
});

renderVideos('all');

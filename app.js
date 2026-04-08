// ============================================================
// MUSIQ — App Controller (Enhanced)
// ============================================================

const STORAGE_KEYS = {
  PROFILE:  'musiq_profile',
  LIKED:    'musiq_liked',
  HISTORY:  'musiq_history',
  PLAYLIST: 'musiq_playlist',
};

// ── Artist emoji avatars ──────────────────────────────────
const ARTIST_EMOJI = {
  taylor_swift:'🎸', ed_sheeran:'🎸', the_weeknd:'🎤', billie_eilish:'🖤', drake:'🎤',
  ariana_grande:'💫', dua_lipa:'💎', harry_styles:'🌈', olivia_rodrigo:'🎵', post_malone:'🌟',
  arijit_singh:'🎙️', jubin_nautiyal:'🎤', shreya_ghoshal:'🌺', neha_kakkar:'❤️', pritam:'🎼',
  ar_rahman_hi:'🎹', sonu_nigam:'🎙️', atif_aslam:'🌙', kumar_sanu:'🎵', udit_narayan:'🌸',
  ar_rahman_ta:'🌟', anirudh:'🔥', yuvan:'🎶', harris_jayaraj:'🎸', sid_sriram_ta:'✨',
  karthik_ta:'🎤', gv_prakash:'🎬', d_imman:'🎼',
  ss_thaman:'⚡', dsp:'🔥', mickey_meyer:'🎵', anurag_kul:'🌿', sid_sriram_te:'✨', mangli:'🌼',
  harika_te:'🎵', ramajogaiah:'📜',
  bad_bunny:'🐰', j_balvin:'🌴', shakira:'💃', rosalia:'🌹', karol_g:'👑', maluma:'🌟',
  ozuna:'🎤', daddy_yankee:'👑', enrique:'❤️', luis_fonsi:'🎸',
  bts:'💜', blackpink:'🌸', iu:'🌟', stray_kids:'💎', aespa:'🤖', twice:'🍭',
  exo:'🌙', taeyeon:'🌙', bigbang:'🔥', nct127:'⚡',
  stromae:'🎭', aya_nakamura:'💫', indila:'🌹', angele:'🎵', zaz:'🌹', mc_solaar:'🎤',
  maitre_gims:'🎤', daft_punk:'🤖', francis_cabrel:'🎸', camille:'🎨',
  yoasobi:'🌙', ado:'⚡', kenshi_yonezu:'🎸', hige_dandism:'🎸', king_gnu:'🎵',
  fujii_kaze:'🌿', lisa_jp:'⚔️', aimer:'🌸', hikaru_utada:'💎', one_ok_rock:'🎸',
  jay_chou:'🎹', gem:'💫', eason_chan:'🎤', jj_lin:'🌸', mayday:'🏔️',
  faye_wong:'🌙', li_ronghao:'🎵', joker_xue:'🎭', tia_ray:'🌟', wang_leehom:'🎸',
  yesudas:'🕊️', sithara:'🌺', vineeth_s:'🎬', gopi_sundar:'🎹', m_jayachandran:'🎵',
  deepak_dev:'🎸', ouseppachan:'🌴', vidyasagar_ml:'🎼',
  rajesh_k:'🌻', vijay_prakash:'🎤', ananya_bhat:'💃', chandan_shetty:'🎸',
  hemanth_kumar:'🎵', armaan_kn:'⭐', haripriya_kn:'🎭', k_s_chithra_kn:'🌺',
};

// ============================================================
// STATE
// ============================================================
const State = {
  profile:  null,
  liked:    [],
  history:  [],
  playlist: [],

  currentMood: null,
  topSongs: [],
  playingSongId: null,

  load() {
    try {
      this.profile  = JSON.parse(localStorage.getItem(STORAGE_KEYS.PROFILE))  || null;
      this.liked    = JSON.parse(localStorage.getItem(STORAGE_KEYS.LIKED))    || [];
      this.history  = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY))  || [];
      this.playlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.PLAYLIST)) || [];
    } catch(e) { console.error('State load error', e); }
  },

  save() {
    localStorage.setItem(STORAGE_KEYS.PROFILE,  JSON.stringify(this.profile));
    localStorage.setItem(STORAGE_KEYS.LIKED,    JSON.stringify(this.liked));
    localStorage.setItem(STORAGE_KEYS.HISTORY,  JSON.stringify(this.history));
    localStorage.setItem(STORAGE_KEYS.PLAYLIST, JSON.stringify(this.playlist));
  },

  isSetupDone() {
    return this.profile && this.profile.setupComplete;
  },

  toggleLike(songId) {
    const idx = this.liked.indexOf(songId);
    if (idx === -1) {
      this.liked.push(songId);
      if (!this.playlist.find(p => p.songId === songId)) {
        this.playlist.push({ songId, addedAt: Date.now() });
        if (this.playlist.length > 50) this.playlist.splice(0, 1);
      }
    } else {
      this.liked.splice(idx, 1);
    }
    this.save();
    return idx === -1;
  },

  addToHistory(songId) {
    this.history.push({ songId, timestamp: Date.now() });
    if (this.history.length > 200) this.history.splice(0, this.history.length - 200);
    this.save();
  },

  addTopSongsToPlaylist(songs, count = 3) {
    const top = songs.slice(0, count);
    top.forEach(s => {
      if (!this.playlist.find(p => p.songId === s.id)) {
        this.playlist.push({ songId: s.id, addedAt: Date.now() });
      }
    });
    if (this.playlist.length > 50) this.playlist.splice(0, this.playlist.length - 50);
    this.save();
  },

  addAllTopSongsToPlaylist(songs) {
    songs.forEach(s => {
      if (!this.playlist.find(p => p.songId === s.id)) {
        this.playlist.push({ songId: s.id, addedAt: Date.now() });
      }
    });
    if (this.playlist.length > 50) this.playlist.splice(0, this.playlist.length - 50);
    this.save();
  },

  clearPlaylist() {
    this.playlist = [];
    this.save();
  },

  removeFromPlaylist(songId) {
    this.playlist = this.playlist.filter(p => p.songId !== songId);
    this.save();
  },
};

// ============================================================
// ROUTER
// ============================================================
const Router = {
  currentScreen: null,

  go(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(screenId);
    if (el) {
      el.classList.add('active');
      this.currentScreen = screenId;
      this.updateStepIndicator(screenId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },

  updateStepIndicator(screenId) {
    const indicator = document.getElementById('step-indicator');
    if (!indicator) return;
    const steps = { 'screen-language':1, 'screen-artist':2, 'screen-mood':3, 'screen-results':4 };
    const current = steps[screenId] || 0;

    if (current === 0) { indicator.style.display = 'none'; return; }
    indicator.style.display = 'flex';

    indicator.querySelectorAll('.step-dot').forEach((dot, i) => {
      dot.classList.remove('active','done');
      if (i + 1 === current) dot.classList.add('active');
      if (i + 1 < current)  dot.classList.add('done');
    });
    indicator.querySelectorAll('.step-line').forEach((line, i) => {
      line.classList.remove('done');
      if (i + 1 < current) line.classList.add('done');
    });
  },
};

// ============================================================
// PARTICLES BACKGROUND
// ============================================================
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const count = Math.min(80, Math.floor(W * H / 18000));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    r: Math.random() * 1.8 + 0.5,
  }));

  const COLORS = ['rgba(0,245,255,', 'rgba(123,47,190,', 'rgba(255,0,110,'];

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.3;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,245,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    particles.forEach((p, i) => {
      const color = COLORS[i % COLORS.length];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color + '0.7)';
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }
  draw();
}

// ============================================================
// UI HELPERS
// ============================================================
function showToast(message, icon = '✨', duration = 2800) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.querySelector('.toast-icon').textContent = icon;
  toast.querySelector('.toast-msg').textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return '🌅 Good Morning';
  if (h < 17) return '☀️ Good Afternoon';
  if (h < 21) return '🌇 Good Evening';
  return '🌙 Good Night';
}

function getSongById(id) { return SONGS.find(s => s.id === id); }
function getArtistById(id, lang) {
  const arr = ARTISTS[lang] || Object.values(ARTISTS).flat();
  return arr.find(a => a.id === id) || { name: id, genre: '' };
}
function getArtistByIdGlobal(id) {
  return Object.values(ARTISTS).flat().find(a => a.id === id) || { name: id, genre: '' };
}

// ── External music links ──────────────────────────────────
// Functions for future integration can go here

// ============================================================
// SCREEN: INTRO
// ============================================================
function setupIntroScreen() {
  const btn = document.getElementById('btn-start');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (State.isSetupDone()) {
      Router.go('screen-mood');
      renderMoodScreen();
    } else {
      Router.go('screen-language');
      renderLanguageScreen();
    }
  });
}

// ============================================================
// SCREEN: LANGUAGE
// ============================================================
let selectedLanguage = null;

function renderLanguageScreen() {
  const grid = document.getElementById('language-grid');
  if (!grid) return;
  grid.innerHTML = '';
  selectedLanguage = State.profile?.language || null;

  LANGUAGES.forEach(lang => {
    const card = document.createElement('div');
    card.className = 'language-card' + (selectedLanguage === lang.id ? ' selected' : '');
    card.style.setProperty('--card-gradient', lang.gradient);
    card.innerHTML = `
      <span class="lang-flag">${lang.flag}</span>
      <span class="lang-name">${lang.name}</span>
      <span class="lang-native">${lang.native}</span>
      <div class="lang-check">✓</div>
    `;
    card.addEventListener('click', () => {
      selectedLanguage = lang.id;
      grid.querySelectorAll('.language-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      document.getElementById('btn-lang-next').disabled = false;
    });
    grid.appendChild(card);
  });

  const btn = document.getElementById('btn-lang-next');
  btn.disabled = !selectedLanguage;
  btn.onclick = () => {
    if (!selectedLanguage) return;
    if (!State.profile) State.profile = {};
    State.profile.language = selectedLanguage;
    State.save();
    Router.go('screen-artist');
    renderArtistScreen(selectedLanguage);
  };
}

// ============================================================
// SCREEN: ARTIST (with search + select all)
// ============================================================
let selectedArtists = [];
let currentArtistLanguage = null;

function renderArtistScreen(language) {
  currentArtistLanguage = language;
  const grid = document.getElementById('artist-grid');
  const counter = document.getElementById('artist-counter');
  const langName = LANGUAGES.find(l => l.id === language)?.name || language;
  document.getElementById('artist-lang-name').textContent = langName;

  if (!grid) return;
  grid.innerHTML = '';
  selectedArtists = State.profile?.artists || [];

  const artists = ARTISTS[language] || [];

  // Render all artists
  renderArtistCards(artists, grid, counter);

  // Search
  const searchInput = document.getElementById('artist-search');
  if (searchInput) {
    searchInput.value = '';
    searchInput.oninput = () => {
      const q = searchInput.value.toLowerCase().trim();
      grid.querySelectorAll('.artist-card').forEach(card => {
        const name = card.dataset.artistName || '';
        card.style.display = name.includes(q) ? '' : 'none';
      });
    };
  }

  // Select All
  const selectAllBtn = document.getElementById('btn-select-all');
  if (selectAllBtn) {
    selectAllBtn.onclick = () => {
      const allIds = artists.map(a => a.id);
      if (selectedArtists.length === allIds.length) {
        // Deselect all
        selectedArtists = [];
        grid.querySelectorAll('.artist-card').forEach(c => c.classList.remove('selected'));
        selectAllBtn.textContent = 'Select All';
      } else {
        selectedArtists = [...allIds];
        grid.querySelectorAll('.artist-card').forEach(c => c.classList.add('selected'));
        selectAllBtn.textContent = 'Deselect All';
      }
      updateArtistCounter(counter);
      document.getElementById('btn-artist-next').disabled = selectedArtists.length < 1;
    };
  }

  updateArtistCounter(counter);
  const btn = document.getElementById('btn-artist-next');
  btn.disabled = selectedArtists.length < 1;
  btn.onclick = () => {
    State.profile.artists = selectedArtists;
    State.profile.setupComplete = true;
    State.save();
    Router.go('screen-mood');
    renderMoodScreen();
  };

  const backBtn = document.getElementById('btn-artist-back');
  if (backBtn) {
    backBtn.onclick = () => { Router.go('screen-language'); renderLanguageScreen(); };
  }
}

function renderArtistCards(artists, grid, counter) {
  artists.forEach(artist => {
    const card = document.createElement('div');
    card.className = 'artist-card' + (selectedArtists.includes(artist.id) ? ' selected' : '');
    card.dataset.artistName = artist.name.toLowerCase();
    const emoji = ARTIST_EMOJI[artist.id] || '🎵';
    card.innerHTML = `
      <div class="artist-avatar">
        <div class="artist-avatar-inner">${emoji}</div>
      </div>
      <div class="artist-name">${artist.name}</div>
      <div class="artist-genre">${artist.genre}</div>
      <div class="artist-check">✓</div>
    `;
    card.addEventListener('click', () => {
      const idx = selectedArtists.indexOf(artist.id);
      if (idx === -1) {
        selectedArtists.push(artist.id);
        card.classList.add('selected');
      } else {
        selectedArtists.splice(idx, 1);
        card.classList.remove('selected');
      }
      updateArtistCounter(counter);
      document.getElementById('btn-artist-next').disabled = selectedArtists.length < 1;
    });
    grid.appendChild(card);
  });
}

function updateArtistCounter(counter) {
  if (!counter) return;
  counter.innerHTML = selectedArtists.length === 0
    ? 'Select at least <span>1 artist</span> to continue'
    : `<span>${selectedArtists.length}</span> artist${selectedArtists.length > 1 ? 's' : ''} selected`;
}

// ============================================================
// SCREEN: MOOD
// ============================================================
function renderMoodScreen() {
  const grid = document.getElementById('mood-grid');
  const greetingEl = document.getElementById('mood-greeting');
  const submitBtn  = document.getElementById('btn-mood-submit');

  if (greetingEl) {
    greetingEl.innerHTML = `
      <div class="greeting-time">${getGreeting()}</div>
      <div class="greeting-name">How are you feeling? <strong>Pick your vibe 🎧</strong></div>
      ${State.history.length > 0 ? `<div style="font-size:0.8rem;color:var(--text-muted);margin-top:6px;">Based on your ${State.history.length} listens, we'll tune your top-10.</div>` : ''}
    `;
  }

  if (!grid) return;
  grid.innerHTML = '';
  State.currentMood = null;
  if (submitBtn) submitBtn.disabled = true;

  MOODS.forEach(mood => {
    const card = document.createElement('div');
    card.className = 'mood-card';
    card.style.setProperty('--mood-color', mood.color);
    card.style.setProperty('--mood-glow', mood.color + '55');
    card.innerHTML = `
      <span class="mood-emoji">${mood.emoji}</span>
      <span class="mood-label">${mood.label}</span>
      <span class="mood-desc">${mood.desc}</span>
    `;
    card.addEventListener('click', () => {
      State.currentMood = mood.id;
      grid.querySelectorAll('.mood-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      if (submitBtn) submitBtn.disabled = false;
    });
    grid.appendChild(card);
  });

  if (submitBtn) {
    submitBtn.onclick = () => {
      if (!State.currentMood) return;
      generateResults();
    };
  }

  const changeArtistsBtn = document.getElementById('btn-change-artists');
  if (changeArtistsBtn) {
    changeArtistsBtn.onclick = () => {
      Router.go('screen-artist');
      renderArtistScreen(State.profile.language);
    };
  }
}

// ============================================================
// GENERATE RESULTS
// ============================================================
function generateResults() {
  const topSongs = Recommender.recommend({
    songs: SONGS,
    selectedMood: State.currentMood,
    selectedArtists: State.profile.artists,
    likedSongs: State.liked,
    history: State.history,
    language: State.profile.language,
    count: 10,
  });

  State.topSongs = topSongs;
  State.addTopSongsToPlaylist(topSongs, 3);

  Router.go('screen-results');
  renderResultsScreen(topSongs);
}

// ============================================================
// SCREEN: RESULTS
// ============================================================
function renderResultsScreen(songs) {
  const moodObj = MOODS.find(m => m.id === State.currentMood);
  const langObj  = LANGUAGES.find(l => l.id === State.profile?.language);

  const moodDisplay = document.getElementById('results-mood-display');
  if (moodDisplay && moodObj) {
    moodDisplay.innerHTML = `
      <span class="mood-emoji-sm">${moodObj.emoji}</span>
      <span>${moodObj.label} vibes</span>
    `;
  }

  updateStatsRow(songs);
  renderSongList(songs);
  renderPlaylist();
  setupPlaylistActions(songs);

  // Button bindings
  const refreshBtn = document.getElementById('btn-refresh-mood');
  if (refreshBtn) {
    refreshBtn.onclick = () => {
      hideNowPlaying();
      Router.go('screen-mood');
      renderMoodScreen();
    };
  }
  const changeLangBtn = document.getElementById('btn-change-lang');
  if (changeLangBtn) {
    changeLangBtn.onclick = () => {
      hideNowPlaying();
      Router.go('screen-language');
      renderLanguageScreen();
    };
  }
}

function updateStatsRow(songs) {
  const langObj = LANGUAGES.find(l => l.id === State.profile?.language);
  const statsRow = document.getElementById('stats-row');
  if (statsRow) {
    statsRow.innerHTML = `
      <div class="stat-chip">🎵 <span class="stat-val">${(songs || State.topSongs).length}</span> songs curated</div>
      <div class="stat-chip">📻 <span class="stat-val">${langObj?.name || ''}</span> music</div>
      <div class="stat-chip">❤️ <span class="stat-val">${State.liked.length}</span> liked songs</div>
      <div class="stat-chip">⏱️ <span class="stat-val">${State.history.length}</span> total listens</div>
    `;
  }
}

function setupPlaylistActions(songs) {
  const addAllBtn = document.getElementById('btn-add-all-to-playlist');
  if (addAllBtn) {
    addAllBtn.onclick = () => {
      State.addAllTopSongsToPlaylist(songs);
      renderPlaylist();
      updateStatsRow(songs);
      showToast('All 10 songs added to playlist!', '🎉');
    };
  }

  const clearBtn = document.getElementById('btn-clear-playlist');
  if (clearBtn) {
    clearBtn.onclick = () => {
      if (State.playlist.length === 0) return;
      State.clearPlaylist();
      renderPlaylist();
      showToast('Playlist cleared', '🗑️');
    };
  }
}

function renderSongList(songs) {
  const list = document.getElementById('song-list');
  if (!list) return;
  list.innerHTML = '';

  // Get max score for normalization
  const maxScore = songs.length > 0 ? (songs[0].score || 1) : 1;

  songs.forEach((song, i) => {
    const rank = i + 1;
    const artistObj = getArtistById(song.artistId, song.language);
    const isLiked = State.liked.includes(song.id);
    const isTop3 = rank <= 3;

    const card = document.createElement('div');
    card.className = 'song-card shine-sweep';
    card.dataset.songId = song.id;

    const moodTags = (song.moods || []).slice(0, 3).map(m =>
      `<span class="song-mood-tag">${m}</span>`
    ).join('');

    const scoreWidth = Math.round(((song.score || 0) / maxScore) * 100);

    card.innerHTML = `
      <div class="song-rank ${isTop3 ? 'top-3' : ''} ${rank===1 ? 'rank-1' : ''}">${rank===1?'🏆':rank===2?'🥈':rank===3?'🥉':String(rank).padStart(2,'0')}</div>
      <button class="song-play-btn" aria-label="Play ${song.title}">▶</button>
      <div class="song-info">
        <div class="song-title">${song.title}</div>
        <div class="song-artist-label">${artistObj.name}</div>
        <div class="song-moods">${moodTags}</div>
      </div>
      <div class="song-waveform" style="display:none">
        <div class="wv-bar"></div><div class="wv-bar"></div><div class="wv-bar"></div>
        <div class="wv-bar"></div><div class="wv-bar"></div>
      </div>
      <div class="song-duration">${song.duration}</div>
      <button class="song-like-btn ${isLiked ? 'liked' : ''}" data-song-id="${song.id}" aria-label="${isLiked ? 'Unlike' : 'Like'} ${song.title}">
        ${isLiked ? '❤️' : '🤍'}
      </button>
      <div class="song-score-bar" style="width:${scoreWidth}%"></div>
    `;

    // Play button
    card.querySelector('.song-play-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay(song.id, card);
    });

    // Like button
    card.querySelector('.song-like-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      const wasLiked = State.toggleLike(song.id);
      const btn = e.currentTarget;
      btn.textContent = wasLiked ? '❤️' : '🤍';
      btn.classList.toggle('liked', wasLiked);
      showToast(wasLiked ? `Added "${song.title}" to playlist!` : `Removed from liked`, wasLiked ? '❤️' : '💔');
      updateStatsRow(State.topSongs);
      renderPlaylist();
      updateNowPlayingLike();
    });

    // Click card = animate
    card.addEventListener('click', () => {
      togglePlay(song.id, card);
    });

    list.appendChild(card);

    // Stagger animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 60);
  });
}

// ============================================================
// NOW PLAYING BAR
// ============================================================
let playTimer = null;
let progressInterval = null;
let playStartTime = 0;
let playDurationMs = 0;

function showNowPlaying(song) {
  const bar = document.getElementById('now-playing-bar');
  if (!bar || !song) return;

  const artistObj = getArtistByIdGlobal(song.artistId);
  const emoji = ARTIST_EMOJI[song.artistId] || '🎵';

  document.getElementById('np-title').textContent = song.title;
  document.getElementById('np-artist').textContent = artistObj.name;
  document.getElementById('np-disc').textContent = emoji;
  document.getElementById('np-total').textContent = song.duration;
  document.getElementById('np-elapsed').textContent = '0:00';
  document.getElementById('np-progress-fill').style.width = '0%';
  document.getElementById('np-play-pause').textContent = '⏸';
  document.getElementById('np-disc').classList.remove('paused');

  const isLiked = State.liked.includes(song.id);
  const npLike = document.getElementById('np-like');
  npLike.textContent = isLiked ? '❤️' : '🤍';
  npLike.classList.toggle('liked', isLiked);

  bar.classList.add('visible');
  document.body.classList.add('np-active');

  // Progress simulation
  const [min, sec] = (song.duration || '3:30').split(':').map(Number);
  playDurationMs = Math.min((min * 60 + sec) * 1000, 30000);
  playStartTime = Date.now();

  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    const elapsed = Date.now() - playStartTime;
    const pct = Math.min((elapsed / playDurationMs) * 100, 100);
    document.getElementById('np-progress-fill').style.width = pct + '%';

    const elapsedSec = Math.floor(elapsed / 1000);
    const m = Math.floor(elapsedSec / 60);
    const s = elapsedSec % 60;
    document.getElementById('np-elapsed').textContent = `${m}:${String(s).padStart(2, '0')}`;

    if (pct >= 100) {
      clearInterval(progressInterval);
      // Auto advance to next song
      autoPlayNext();
    }
  }, 250);
}

function hideNowPlaying() {
  const bar = document.getElementById('now-playing-bar');
  if (bar) bar.classList.remove('visible');
  document.body.classList.remove('np-active');
  clearInterval(progressInterval);
  document.getElementById('np-disc')?.classList.add('paused');
}

function updateNowPlayingLike() {
  if (!State.playingSongId) return;
  const isLiked = State.liked.includes(State.playingSongId);
  const npLike = document.getElementById('np-like');
  if (npLike) {
    npLike.textContent = isLiked ? '❤️' : '🤍';
    npLike.classList.toggle('liked', isLiked);
  }
}

function autoPlayNext() {
  if (!State.playingSongId || State.topSongs.length === 0) {
    stopCurrentSong();
    return;
  }
  const currentIdx = State.topSongs.findIndex(s => s.id === State.playingSongId);
  if (currentIdx < State.topSongs.length - 1) {
    const nextSong = State.topSongs[currentIdx + 1];
    const nextCard = document.querySelector(`[data-song-id="${nextSong.id}"]`);
    if (nextCard) {
      togglePlay(nextSong.id, nextCard);
      nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
  }
  // End of list
  stopCurrentSong();
}

function stopCurrentSong() {
  const list = document.getElementById('song-list');
  if (list) {
    list.querySelectorAll('.song-card').forEach(c => {
      c.classList.remove('playing');
      const wf = c.querySelector('.song-waveform');
      if (wf) wf.style.display = 'none';
      const pb = c.querySelector('.song-play-btn');
      if (pb) pb.textContent = '▶';
    });
  }
  State.playingSongId = null;
  clearTimeout(playTimer);
  hideNowPlaying();
}

function togglePlay(songId, cardEl) {
  const list = document.getElementById('song-list');
  if (!list) return;

  const allCards = list.querySelectorAll('.song-card');
  const song = getSongById(songId);

  if (State.playingSongId === songId) {
    // Stop
    stopCurrentSong();
    return;
  }

  // Stop previous
  allCards.forEach(c => {
    c.classList.remove('playing');
    const wf = c.querySelector('.song-waveform');
    if (wf) wf.style.display = 'none';
    const pb = c.querySelector('.song-play-btn');
    if (pb) pb.textContent = '▶';
  });

  // Play this
  State.playingSongId = songId;
  State.addToHistory(songId);
  cardEl.classList.add('playing');
  cardEl.querySelector('.song-waveform').style.display = 'flex';
  cardEl.querySelector('.song-play-btn').textContent = '⏸';

  showToast(`Now playing: ${song?.title || 'Track'}`, '🎵');
  updateStatsRow(State.topSongs);

  // Now Playing bar
  showNowPlaying(song);

  // Auto-stop timer
  clearTimeout(playTimer);
  const [min, sec] = (song?.duration || '3:30').split(':').map(Number);
  const ms = Math.min((min * 60 + sec) * 1000, 30000);
  playTimer = setTimeout(() => {
    // Handled by progress interval autoPlayNext
  }, ms + 500);
}

// ============================================================
// PLAYLIST
// ============================================================
function renderPlaylist() {
  const container = document.getElementById('playlist-songs');
  const countEl   = document.getElementById('playlist-count');
  if (!container) return;

  const items = State.playlist;
  if (countEl) countEl.textContent = `${items.length} track${items.length !== 1 ? 's' : ''}`;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="playlist-empty">
        <span class="icon">🎵</span>
        Like songs or finish sessions to build your playlist!
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  [...items].reverse().forEach((item, i) => {
    const song = getSongById(item.songId);
    if (!song) return;
    const artistObj = getArtistByIdGlobal(song.artistId);

    const el = document.createElement('div');
    el.className = 'playlist-item';
    el.innerHTML = `
      <span class="playlist-item-num">${String(items.length - i).padStart(2,'0')}</span>
      <div class="playlist-item-info">
        <div class="playlist-item-title">${song.title}</div>
        <div class="playlist-item-artist">${artistObj.name}</div>
      </div>
      <button class="playlist-item-remove" title="Remove" aria-label="Remove ${song.title}">✕</button>
    `;

    el.querySelector('.playlist-item-remove').addEventListener('click', (e) => {
      e.stopPropagation();
      State.removeFromPlaylist(item.songId);
      renderPlaylist();
      showToast(`Removed from playlist`, '🗑️');
    });

    el.addEventListener('click', () => {
      const cardEl = document.querySelector(`[data-song-id="${item.songId}"]`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        togglePlay(item.songId, cardEl);
      }
    });

    container.appendChild(el);
  });
}

// ============================================================
// SETTINGS MODAL
// ============================================================
function setupSettings() {
  const overlay = document.getElementById('settings-overlay');
  const fab = document.getElementById('fab-settings');
  const closeBtn = document.getElementById('settings-close');

  if (fab) fab.addEventListener('click', () => openSettings());
  if (closeBtn) closeBtn.addEventListener('click', () => closeSettings());
  if (overlay) overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSettings();
  });

  // Quick actions
  document.getElementById('set-change-mood')?.addEventListener('click', () => {
    closeSettings();
    if (State.isSetupDone()) { Router.go('screen-mood'); renderMoodScreen(); }
  });
  document.getElementById('set-change-artists')?.addEventListener('click', () => {
    closeSettings();
    if (State.isSetupDone()) { Router.go('screen-artist'); renderArtistScreen(State.profile.language); }
  });
  document.getElementById('set-change-lang')?.addEventListener('click', () => {
    closeSettings();
    Router.go('screen-language'); renderLanguageScreen();
  });

  // Danger
  document.getElementById('set-clear-history')?.addEventListener('click', () => {
    State.history = [];
    State.save();
    updateSettingsStats();
    showToast('Listening history cleared', '🗑️');
  });
  document.getElementById('set-clear-likes')?.addEventListener('click', () => {
    State.liked = [];
    State.save();
    updateSettingsStats();
    showToast('All likes cleared', '💔');
  });
  document.getElementById('set-reset-all')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.LIKED);
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    localStorage.removeItem(STORAGE_KEYS.PLAYLIST);
    State.profile = null;
    State.liked = [];
    State.history = [];
    State.playlist = [];
    State.currentMood = null;
    State.topSongs = [];
    State.playingSongId = null;
    closeSettings();
    hideNowPlaying();
    Router.go('screen-intro');
    showToast('Everything reset! Start fresh.', '🔄');
    // Re-render intro
    const btn = document.getElementById('btn-start');
    if (btn) btn.textContent = '🚀 Start Your Journey';
    const sub = document.getElementById('intro-subtitle');
    if (sub) sub.textContent = 'Discover top-10 songs tailored to your mood, language & taste. Every listen makes it smarter.';
  });
}

function openSettings() {
  updateSettingsStats();
  document.getElementById('settings-overlay')?.classList.add('open');
}

function closeSettings() {
  document.getElementById('settings-overlay')?.classList.remove('open');
}

function updateSettingsStats() {
  const langObj = LANGUAGES.find(l => l.id === State.profile?.language);
  const el = (id) => document.getElementById(id);
  if (el('set-lang'))     el('set-lang').textContent     = langObj?.name || '—';
  if (el('set-artists'))  el('set-artists').textContent  = State.profile?.artists?.length || 0;
  if (el('set-liked'))    el('set-liked').textContent    = State.liked.length;
  if (el('set-listens'))  el('set-listens').textContent  = State.history.length;
  if (el('set-playlist')) el('set-playlist').textContent = State.playlist.length;
}

// ============================================================
// NOW PLAYING BAR — Controls
// ============================================================
function setupNowPlayingControls() {
  const playPauseBtn = document.getElementById('np-play-pause');
  const prevBtn = document.getElementById('np-prev');
  const nextBtn = document.getElementById('np-next');
  const likeBtn = document.getElementById('np-like');

  if (playPauseBtn) {
    playPauseBtn.addEventListener('click', () => {
      if (!State.playingSongId) return;
      stopCurrentSong();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (State.topSongs.length === 0) return;
      const idx = State.topSongs.findIndex(s => s.id === State.playingSongId);
      const prevIdx = idx > 0 ? idx - 1 : State.topSongs.length - 1;
      const song = State.topSongs[prevIdx];
      const card = document.querySelector(`[data-song-id="${song.id}"]`);
      if (card) { togglePlay(song.id, card); card.scrollIntoView({ behavior:'smooth', block:'center' }); }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (State.topSongs.length === 0) return;
      const idx = State.topSongs.findIndex(s => s.id === State.playingSongId);
      const nextIdx = idx < State.topSongs.length - 1 ? idx + 1 : 0;
      const song = State.topSongs[nextIdx];
      const card = document.querySelector(`[data-song-id="${song.id}"]`);
      if (card) { togglePlay(song.id, card); card.scrollIntoView({ behavior:'smooth', block:'center' }); }
    });
  }

  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      if (!State.playingSongId) return;
      const song = getSongById(State.playingSongId);
      const wasLiked = State.toggleLike(State.playingSongId);
      likeBtn.textContent = wasLiked ? '❤️' : '🤍';
      likeBtn.classList.toggle('liked', wasLiked);
      showToast(wasLiked ? `Liked "${song?.title}"!` : 'Removed from liked', wasLiked ? '❤️' : '💔');

      // Sync like button on song card
      const songLikeBtn = document.querySelector(`.song-like-btn[data-song-id="${State.playingSongId}"]`);
      if (songLikeBtn) {
        songLikeBtn.textContent = wasLiked ? '❤️' : '🤍';
        songLikeBtn.classList.toggle('liked', wasLiked);
      }

      updateStatsRow(State.topSongs);
      renderPlaylist();
    });
  }
}

// ============================================================
// SCROLL TO TOP
// ============================================================
function setupScrollToTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================================
// KEYBOARD SHORTCUTS
// ============================================================
function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ignore when typing in input
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'Escape') {
      closeSettings();
    }
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  State.load();
  initParticles();
  setupIntroScreen();
  setupSettings();
  setupNowPlayingControls();
  setupScrollToTop();
  setupKeyboardShortcuts();

  // Returning user customization
  if (State.isSetupDone()) {
    const introBtn = document.getElementById('btn-start');
    if (introBtn) {
      introBtn.textContent = '🎧 Continue Listening →';
      const subtitle = document.getElementById('intro-subtitle');
      if (subtitle) subtitle.textContent = `Welcome back! ${State.history.length} songs listened · ${State.liked.length} liked`;
    }
  }

  // Toast setup
  const toast = document.getElementById('toast');
  if (toast) { toast.innerHTML = `<span class="toast-icon">✨</span><span class="toast-msg"></span>`; }

  // Start on intro
  Router.go('screen-intro');
});

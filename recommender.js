// ============================================================
// MUSIQ — Recommendation Engine
// ============================================================

const Recommender = (() => {

  // ── Mood similarity matrix (0–1) ──────────────────────
  const MOOD_SIMILARITY = {
    happy:        { happy:1, sad:0, chill:0.5, energetic:0.8, romantic:0.6, focus:0.3, party:0.9, melancholic:0.1, motivational:0.8, peaceful:0.4 },
    sad:          { happy:0, sad:1, chill:0.5, energetic:0.1, romantic:0.5, focus:0.4, party:0.0, melancholic:0.9, motivational:0.1, peaceful:0.5 },
    chill:        { happy:0.5, sad:0.4, chill:1, energetic:0.2, romantic:0.6, focus:0.7, party:0.2, melancholic:0.5, motivational:0.2, peaceful:0.8 },
    energetic:    { happy:0.8, sad:0.0, chill:0.1, energetic:1, romantic:0.2, focus:0.4, party:0.9, melancholic:0.0, motivational:0.9, peaceful:0.0 },
    romantic:     { happy:0.6, sad:0.5, chill:0.6, energetic:0.2, romantic:1, focus:0.3, party:0.3, melancholic:0.5, motivational:0.2, peaceful:0.6 },
    focus:        { happy:0.3, sad:0.3, chill:0.7, energetic:0.3, romantic:0.2, focus:1, party:0.0, melancholic:0.3, motivational:0.5, peaceful:0.7 },
    party:        { happy:0.9, sad:0.0, chill:0.2, energetic:0.9, romantic:0.3, focus:0.0, party:1, melancholic:0.0, motivational:0.7, peaceful:0.0 },
    melancholic:  { happy:0.1, sad:0.9, chill:0.5, energetic:0.0, romantic:0.5, focus:0.4, party:0.0, melancholic:1, motivational:0.1, peaceful:0.5 },
    motivational: { happy:0.7, sad:0.1, chill:0.2, energetic:0.9, romantic:0.1, focus:0.5, party:0.7, melancholic:0.1, motivational:1, peaceful:0.2 },
    peaceful:     { happy:0.5, sad:0.4, chill:0.8, energetic:0.0, romantic:0.6, focus:0.7, party:0.0, melancholic:0.4, motivational:0.1, peaceful:1 },
  };

  // ── Calculate mood match score ─────────────────────────
  function moodScore(songMoods, selectedMood) {
    if (!songMoods || songMoods.length === 0) return 0;
    const matrix = MOOD_SIMILARITY[selectedMood] || {};
    const scores = songMoods.map(m => matrix[m] || 0);
    return Math.max(...scores);
  }

  // ── Calculate artist preference score ─────────────────
  function artistScore(songArtistId, selectedArtists) {
    return selectedArtists.includes(songArtistId) ? 1.0 : 0.0;
  }

  // ── Like bonus ────────────────────────────────────────
  function likeScore(songId, likedSongs) {
    return likedSongs.includes(songId) ? 1.0 : 0.0;
  }

  // ── Listen history bonus ──────────────────────────────
  function historyScore(songId, history) {
    const count = history.filter(h => h.songId === songId).length;
    return Math.min(count / 5, 1.0); // cap at 5 listens = 1.0
  }

  // ── Popularity normalizer ─────────────────────────────
  function popularityScore(popularity) {
    return (popularity || 80) / 100;
  }

  // ── Diversity nudge — avoid exact same artist in top slots
  function applyDiversity(rankedSongs, maxPerArtist = 2) {
    const artistCount = {};
    const result = [];
    const overflow = [];
    for (const song of rankedSongs) {
      const c = artistCount[song.artistId] || 0;
      if (c < maxPerArtist) {
        result.push(song);
        artistCount[song.artistId] = c + 1;
      } else {
        overflow.push(song);
      }
    }
    return [...result, ...overflow];
  }

  // ── Main: get top-N recommendations ───────────────────
  function recommend({ songs, selectedMood, selectedArtists, likedSongs, history, language, count = 10 }) {
    // Filter by language
    const pool = songs.filter(s => s.language === language);

    const scored = pool.map(song => {
      const ms = moodScore(song.moods, selectedMood) * 0.50;
      const as = artistScore(song.artistId, selectedArtists) * 0.30;
      const ls = likeScore(song.id, likedSongs) * 0.10;
      const hs = historyScore(song.id, history) * 0.05;
      const ps = popularityScore(song.popularity) * 0.05;

      const total = ms + as + ls + hs + ps;
      return { ...song, score: total };
    });

    // Sort descending
    scored.sort((a, b) => b.score - a.score);

    // Apply diversity
    const diverse = applyDiversity(scored, 2);

    return diverse.slice(0, count);
  }

  // ── Add to curated playlist ───────────────────────────
  function updatePlaylist(playlist, newSongs, maxSize = 50) {
    const existing = new Set(playlist.map(p => p.songId));
    const toAdd = newSongs.filter(s => !existing.has(s.id));
    const updated = [
      ...playlist,
      ...toAdd.map(s => ({ songId: s.id, addedAt: Date.now() })),
    ];
    // Trim if over limit
    if (updated.length > maxSize) {
      updated.splice(0, updated.length - maxSize);
    }
    return updated;
  }

  return { recommend, updatePlaylist, MOOD_SIMILARITY };
})();

if (typeof module !== 'undefined') {
  module.exports = Recommender;
}

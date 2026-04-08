// ============================================================
// MUSIQ — Music Data
// Languages, Artists, Songs, Moods
// ============================================================

const MOODS = [
  { id: 'happy',       label: 'Happy',       emoji: '😊', color: '#FFD700', desc: 'Upbeat & joyful vibes' },
  { id: 'sad',         label: 'Sad',         emoji: '😢', color: '#6A9BD8', desc: 'Emotional & tearful' },
  { id: 'chill',       label: 'Chill',       emoji: '😌', color: '#7EC8A4', desc: 'Relaxed & easygoing' },
  { id: 'energetic',   label: 'Energetic',   emoji: '⚡', color: '#FF6B35', desc: 'High energy & pumped' },
  { id: 'romantic',    label: 'Romantic',    emoji: '💕', color: '#FF69B4', desc: 'Love is in the air' },
  { id: 'focus',       label: 'Focus',       emoji: '🧠', color: '#9B59B6', desc: 'Deep concentration' },
  { id: 'party',       label: 'Party',       emoji: '🎉', color: '#F39C12', desc: 'Dance & celebrate' },
  { id: 'melancholic', label: 'Melancholic', emoji: '🌧️', color: '#95A5A6', desc: 'Bittersweet memories' },
  { id: 'motivational',label: 'Motivated',   emoji: '💪', color: '#E74C3C', desc: 'Ready to conquer' },
  { id: 'peaceful',    label: 'Peaceful',    emoji: '🌿', color: '#27AE60', desc: 'Calm & serene' },
];

const LANGUAGES = [
  { id: 'english',   name: 'English',   native: 'English',   flag: '🇺🇸', color: '#4A90E2', gradient: 'linear-gradient(135deg,#4A90E2,#1a3a6b)' },
  { id: 'hindi',     name: 'Hindi',     native: 'हिन्दी',     flag: '🇮🇳', color: '#FF6B35', gradient: 'linear-gradient(135deg,#FF6B35,#8B2500)' },
  { id: 'tamil',     name: 'Tamil',     native: 'தமிழ்',     flag: '🎬', color: '#E74C3C', gradient: 'linear-gradient(135deg,#E74C3C,#7B0000)' },
  { id: 'telugu',    name: 'Telugu',    native: 'తెలుగు',    flag: '🎭', color: '#9B59B6', gradient: 'linear-gradient(135deg,#9B59B6,#4A0080)' },
  { id: 'spanish',   name: 'Spanish',   native: 'Español',   flag: '🇪🇸', color: '#F39C12', gradient: 'linear-gradient(135deg,#F39C12,#7D4E00)' },
  { id: 'korean',    name: 'Korean',    native: '한국어',     flag: '🇰🇷', color: '#FF69B4', gradient: 'linear-gradient(135deg,#FF69B4,#8B0057)' },
  { id: 'french',    name: 'French',    native: 'Français',  flag: '🇫🇷', color: '#3498DB', gradient: 'linear-gradient(135deg,#3498DB,#154360)' },
  { id: 'japanese',  name: 'Japanese',  native: '日本語',    flag: '🇯🇵', color: '#E91E63', gradient: 'linear-gradient(135deg,#E91E63,#7B0029)' },
  { id: 'chinese',   name: 'Chinese',   native: '中文',      flag: '🇨🇳', color: '#F44336', gradient: 'linear-gradient(135deg,#F44336,#7F0000)' },
  { id: 'malayalam', name: 'Malayalam', native: 'മലയാളം',  flag: '🌴', color: '#4CAF50', gradient: 'linear-gradient(135deg,#4CAF50,#1B5E20)' },
  { id: 'kannada',   name: 'Kannada',   native: 'ಕನ್ನಡ',   flag: '🌻', color: '#FFAB00', gradient: 'linear-gradient(135deg,#FFAB00,#7A4F00)' },
];

// ============================================================
// ARTISTS
// ============================================================
const ARTISTS = {
  english: [
    { id: 'taylor_swift',  name: 'Taylor Swift',    genre: 'Pop',       popularity: 99 },
    { id: 'ed_sheeran',    name: 'Ed Sheeran',       genre: 'Pop',       popularity: 97 },
    { id: 'the_weeknd',    name: 'The Weeknd',        genre: 'R&B',       popularity: 98 },
    { id: 'billie_eilish', name: 'Billie Eilish',    genre: 'Alt Pop',   popularity: 96 },
    { id: 'drake',         name: 'Drake',             genre: 'Hip-Hop',   popularity: 97 },
    { id: 'ariana_grande', name: 'Ariana Grande',    genre: 'Pop',       popularity: 96 },
    { id: 'dua_lipa',      name: 'Dua Lipa',          genre: 'Dance Pop', popularity: 95 },
    { id: 'harry_styles',  name: 'Harry Styles',     genre: 'Pop Rock',  popularity: 94 },
    { id: 'olivia_rodrigo',name: 'Olivia Rodrigo',   genre: 'Pop',       popularity: 95 },
    { id: 'post_malone',   name: 'Post Malone',       genre: 'Hip-Hop',   popularity: 94 },
  ],
  hindi: [
    { id: 'arijit_singh',  name: 'Arijit Singh',     genre: 'Bollywood', popularity: 99 },
    { id: 'jubin_nautiyal',name: 'Jubin Nautiyal',   genre: 'Bollywood', popularity: 93 },
    { id: 'shreya_ghoshal',name: 'Shreya Ghoshal',   genre: 'Bollywood', popularity: 97 },
    { id: 'neha_kakkar',   name: 'Neha Kakkar',      genre: 'Pop',       popularity: 92 },
    { id: 'pritam',        name: 'Pritam',            genre: 'Film',      popularity: 95 },
    { id: 'ar_rahman_hi',  name: 'A.R. Rahman',      genre: 'Film',      popularity: 98 },
    { id: 'sonu_nigam',    name: 'Sonu Nigam',        genre: 'Classic',   popularity: 94 },
    { id: 'atif_aslam',   name: 'Atif Aslam',        genre: 'Bollywood', popularity: 96 },
    { id: 'kumar_sanu',    name: 'Kumar Sanu',        genre: 'Classic',   popularity: 90 },
    { id: 'udit_narayan',  name: 'Udit Narayan',     genre: 'Classic',   popularity: 91 },
  ],
  tamil: [
    { id: 'ar_rahman_ta',  name: 'A.R. Rahman',      genre: 'Film',      popularity: 99 },
    { id: 'anirudh',       name: 'Anirudh Ravichander', genre: 'Film',   popularity: 97 },
    { id: 'yuvan',         name: 'Yuvan Shankar Raja', genre: 'Film',    popularity: 94 },
    { id: 'harris_jayaraj',name: 'Harris Jayaraj',   genre: 'Film',      popularity: 93 },
    { id: 'sid_sriram_ta', name: 'Sid Sriram',       genre: 'Soul',      popularity: 95 },
    { id: 'karthik_ta',    name: 'Karthik',           genre: 'Film',      popularity: 91 },
    { id: 'gv_prakash',    name: 'G.V. Prakash Kumar', genre: 'Film',    popularity: 90 },
    { id: 'd_imman',       name: 'D. Imman',          genre: 'Film',      popularity: 92 },
  ],
  telugu: [
    { id: 'ss_thaman',     name: 'S.S. Thaman',      genre: 'Film',      popularity: 95 },
    { id: 'dsp',           name: 'Devi Sri Prasad',   genre: 'Film',      popularity: 97 },
    { id: 'mickey_meyer',  name: 'Mickey J Meyer',   genre: 'Film',      popularity: 90 },
    { id: 'anurag_kul',    name: 'Anurag Kulkarni',  genre: 'Folk Pop',  popularity: 91 },
    { id: 'sid_sriram_te', name: 'Sid Sriram',       genre: 'Soul',      popularity: 93 },
    { id: 'mangli',        name: 'Mangli',            genre: 'Folk',      popularity: 88 },
    { id: 'harika_te',     name: 'Harika Narayan',   genre: 'Playback',  popularity: 87 },
    { id: 'ramajogaiah',   name: 'Ramajogaiah Sastry', genre: 'Folk',    popularity: 85 },
  ],
  spanish: [
    { id: 'bad_bunny',     name: 'Bad Bunny',         genre: 'Reggaeton', popularity: 99 },
    { id: 'j_balvin',      name: 'J Balvin',          genre: 'Reggaeton', popularity: 96 },
    { id: 'shakira',       name: 'Shakira',            genre: 'Pop',       popularity: 97 },
    { id: 'rosalia',       name: 'Rosalía',            genre: 'Flamenco',  popularity: 94 },
    { id: 'karol_g',       name: 'Karol G',            genre: 'Reggaeton', popularity: 95 },
    { id: 'maluma',        name: 'Maluma',             genre: 'Reggaeton', popularity: 93 },
    { id: 'ozuna',         name: 'Ozuna',              genre: 'Reggaeton', popularity: 92 },
    { id: 'daddy_yankee',  name: 'Daddy Yankee',      genre: 'Reggaeton', popularity: 96 },
    { id: 'enrique',       name: 'Enrique Iglesias',  genre: 'Pop',       popularity: 94 },
    { id: 'luis_fonsi',    name: 'Luis Fonsi',         genre: 'Pop',       popularity: 93 },
  ],
  korean: [
    { id: 'bts',           name: 'BTS',                genre: 'K-Pop',     popularity: 99 },
    { id: 'blackpink',     name: 'BLACKPINK',          genre: 'K-Pop',     popularity: 98 },
    { id: 'iu',            name: 'IU',                 genre: 'K-Pop',     popularity: 97 },
    { id: 'stray_kids',    name: 'Stray Kids',         genre: 'K-Pop',     popularity: 96 },
    { id: 'aespa',         name: 'aespa',              genre: 'K-Pop',     popularity: 94 },
    { id: 'twice',         name: 'TWICE',              genre: 'K-Pop',     popularity: 95 },
    { id: 'exo',           name: 'EXO',                genre: 'K-Pop',     popularity: 93 },
    { id: 'taeyeon',       name: 'Taeyeon',            genre: 'K-Pop',     popularity: 92 },
    { id: 'bigbang',       name: 'BIGBANG',            genre: 'K-Pop',     popularity: 93 },
    { id: 'nct127',        name: 'NCT 127',            genre: 'K-Pop',     popularity: 91 },
  ],
  french: [
    { id: 'stromae',       name: 'Stromae',            genre: 'Electronic', popularity: 95 },
    { id: 'aya_nakamura',  name: 'Aya Nakamura',      genre: 'Afropop',   popularity: 93 },
    { id: 'indila',        name: 'Indila',             genre: 'Pop',       popularity: 90 },
    { id: 'angele',        name: 'Angèle',             genre: 'Pop',       popularity: 91 },
    { id: 'zaz',           name: 'ZAZ',                genre: 'Jazz Pop',  popularity: 89 },
    { id: 'mc_solaar',     name: 'MC Solaar',          genre: 'Hip-Hop',  popularity: 88 },
    { id: 'maitre_gims',   name: 'Maître Gims',       genre: 'R&B',       popularity: 90 },
    { id: 'daft_punk',     name: 'Daft Punk',          genre: 'Electronic', popularity: 96 },
    { id: 'francis_cabrel',name: 'Francis Cabrel',    genre: 'Rock',      popularity: 87 },
    { id: 'camille',       name: 'Camille',            genre: 'Art Pop',   popularity: 85 },
  ],
  japanese: [
    { id: 'yoasobi',       name: 'YOASOBI',            genre: 'J-Pop',     popularity: 97 },
    { id: 'ado',           name: 'Ado',                gender: 'J-Pop',    popularity: 95 },
    { id: 'kenshi_yonezu', name: 'Kenshi Yonezu',     genre: 'J-Pop',     popularity: 96 },
    { id: 'hige_dandism',  name: 'Official HIGE DANdism', genre: 'Pop',  popularity: 93 },
    { id: 'king_gnu',      name: 'King Gnu',           genre: 'J-Rock',    popularity: 92 },
    { id: 'fujii_kaze',    name: 'Fujii Kaze',         genre: 'J-Pop',     popularity: 91 },
    { id: 'lisa_jp',       name: 'LiSA',               genre: 'Anime',     popularity: 92 },
    { id: 'aimer',         name: 'Aimer',              genre: 'J-Pop',     popularity: 90 },
    { id: 'hikaru_utada',  name: 'Hikaru Utada',      genre: 'J-Pop',     popularity: 94 },
    { id: 'one_ok_rock',   name: 'ONE OK ROCK',        genre: 'Rock',      popularity: 89 },
  ],
  chinese: [
    { id: 'jay_chou',      name: 'Jay Chou (周杰倫)',  genre: 'C-Pop',     popularity: 99 },
    { id: 'gem',           name: 'G.E.M. (邓紫棋)',    genre: 'C-Pop',     popularity: 95 },
    { id: 'eason_chan',    name: 'Eason Chan (陳奕迅)', genre: 'Cantopop', popularity: 97 },
    { id: 'jj_lin',        name: 'JJ Lin (林俊傑)',    genre: 'C-Pop',     popularity: 96 },
    { id: 'mayday',        name: 'Mayday (五月天)',     genre: 'Rock',      popularity: 94 },
    { id: 'faye_wong',     name: 'Faye Wong (王菲)',   genre: 'C-Pop',     popularity: 93 },
    { id: 'li_ronghao',    name: 'Li Ronghao (李榮浩)', genre: 'C-Pop',   popularity: 91 },
    { id: 'joker_xue',     name: 'Joker Xue (薛之謙)', genre: 'C-Pop',   popularity: 92 },
    { id: 'tia_ray',       name: 'Tia Ray (袁婭維)',   genre: 'R&B',       popularity: 89 },
    { id: 'wang_leehom',   name: 'Leehom Wang (王力宏)', genre: 'C-Pop',  popularity: 90 },
  ],
  malayalam: [
    { id: 'yesudas',       name: 'K.J. Yesudas',      genre: 'Classical', popularity: 99 },
    { id: 'sithara',       name: 'Sithara Krishnakumar', genre: 'Film',  popularity: 93 },
    { id: 'vineeth_s',     name: 'Vineeth Sreenivasan', genre: 'Film',   popularity: 94 },
    { id: 'gopi_sundar',   name: 'Gopi Sundar',        genre: 'Film',     popularity: 92 },
    { id: 'm_jayachandran',name: 'M. Jayachandran',   genre: 'Film',      popularity: 91 },
    { id: 'deepak_dev',    name: 'Deepak Dev',         genre: 'Film',      popularity: 90 },
    { id: 'ouseppachan',   name: 'Ouseppachan',        genre: 'Film',      popularity: 88 },
    { id: 'vidyasagar_ml', name: 'Vidyasagar',         genre: 'Film',      popularity: 87 },
  ],
  kannada: [
    { id: 'rajesh_k',      name: 'Rajesh Krishnan',   genre: 'Film',      popularity: 94 },
    { id: 'vijay_prakash', name: 'Vijay Prakash',     genre: 'Film',      popularity: 93 },
    { id: 'ananya_bhat',   name: 'Ananya Bhat',       genre: 'Pop',       popularity: 90 },
    { id: 'chandan_shetty',name: 'Chandan Shetty',   genre: 'Pop',       popularity: 88 },
    { id: 'hemanth_kumar', name: 'Hemanth Kumar',    genre: 'Film',      popularity: 87 },
    { id: 'armaan_kn',     name: 'Armaan Malik (KN)', genre: 'Film',     popularity: 89 },
    { id: 'haripriya_kn',  name: 'Haripriya',         genre: 'Film',      popularity: 86 },
    { id: 'k_s_chithra_kn',name: 'K.S. Chithra (KN)', genre: 'Classical', popularity: 91 },
  ],
};

// ============================================================
// SONGS
// moods: array from ['happy','sad','chill','energetic','romantic','focus','party','melancholic','motivational','peaceful']
// energy: 1-10
// ============================================================
const SONGS = [

  // ─── ENGLISH — Taylor Swift ───────────────────────────
  { id:'ts001', title:'Anti-Hero',         artistId:'taylor_swift',  language:'english', duration:'3:20', moods:['sad','melancholic','chill'],           energy:5, popularity:99 },
  { id:'ts002', title:'Shake It Off',      artistId:'taylor_swift',  language:'english', duration:'3:39', moods:['happy','party','energetic'],           energy:9, popularity:97 },
  { id:'ts003', title:'Blank Space',       artistId:'taylor_swift',  language:'english', duration:'3:51', moods:['melancholic','sad','chill'],           energy:6, popularity:96 },
  { id:'ts004', title:'Cruel Summer',      artistId:'taylor_swift',  language:'english', duration:'2:58', moods:['happy','romantic','energetic'],        energy:8, popularity:98 },
  { id:'ts005', title:'Love Story',        artistId:'taylor_swift',  language:'english', duration:'3:56', moods:['romantic','happy'],                    energy:7, popularity:95 },
  { id:'ts006', title:'All Too Well',      artistId:'taylor_swift',  language:'english', duration:'5:29', moods:['sad','melancholic'],                   energy:4, popularity:96 },

  // ─── ENGLISH — Ed Sheeran ─────────────────────────────
  { id:'es001', title:'Shape of You',      artistId:'ed_sheeran',    language:'english', duration:'3:54', moods:['happy','party','energetic','romantic'], energy:8, popularity:99 },
  { id:'es002', title:'Perfect',           artistId:'ed_sheeran',    language:'english', duration:'4:23', moods:['romantic','peaceful'],                 energy:4, popularity:98 },
  { id:'es003', title:'Thinking Out Loud', artistId:'ed_sheeran',    language:'english', duration:'4:41', moods:['romantic','chill'],                    energy:4, popularity:96 },
  { id:'es004', title:'Bad Habits',        artistId:'ed_sheeran',    language:'english', duration:'3:51', moods:['party','energetic','happy'],            energy:9, popularity:95 },
  { id:'es005', title:'Photograph',        artistId:'ed_sheeran',    language:'english', duration:'4:18', moods:['romantic','sad','melancholic'],         energy:4, popularity:94 },
  { id:'es006', title:'Castle on the Hill',artistId:'ed_sheeran',    language:'english', duration:'4:21', moods:['motivational','happy','melancholic'],   energy:7, popularity:92 },

  // ─── ENGLISH — The Weeknd ─────────────────────────────
  { id:'tw001', title:'Blinding Lights',   artistId:'the_weeknd',    language:'english', duration:'3:20', moods:['energetic','party','happy'],            energy:9, popularity:99 },
  { id:'tw002', title:'Save Your Tears',   artistId:'the_weeknd',    language:'english', duration:'3:36', moods:['sad','melancholic','chill'],            energy:6, popularity:96 },
  { id:'tw003', title:'Starboy',           artistId:'the_weeknd',    language:'english', duration:'3:50', moods:['party','energetic','focus'],            energy:8, popularity:97 },
  { id:'tw004', title:"Can't Feel My Face",artistId:'the_weeknd',    language:'english', duration:'3:35', moods:['party','happy','energetic'],            energy:9, popularity:95 },
  { id:'tw005', title:'After Hours',       artistId:'the_weeknd',    language:'english', duration:'6:01', moods:['melancholic','sad','chill'],            energy:4, popularity:93 },
  { id:'tw006', title:'The Hills',         artistId:'the_weeknd',    language:'english', duration:'4:02', moods:['focus','melancholic','energetic'],      energy:7, popularity:92 },

  // ─── ENGLISH — Billie Eilish ──────────────────────────
  { id:'be001', title:'Bad Guy',           artistId:'billie_eilish', language:'english', duration:'3:14', moods:['party','energetic','happy'],            energy:8, popularity:98 },
  { id:'be002', title:'Happier Than Ever', artistId:'billie_eilish', language:'english', duration:'4:58', moods:['sad','melancholic'],                   energy:4, popularity:95 },
  { id:'be003', title:'Ocean Eyes',        artistId:'billie_eilish', language:'english', duration:'3:20', moods:['romantic','chill','peaceful'],          energy:3, popularity:94 },
  { id:'be004', title:"When the Party's Over",artistId:'billie_eilish',language:'english',duration:'3:16',moods:['sad','melancholic','peaceful'],         energy:2, popularity:93 },
  { id:'be005', title:'Therefore I Am',    artistId:'billie_eilish', language:'english', duration:'2:54', moods:['motivational','energetic'],             energy:7, popularity:91 },
  { id:'be006', title:'Lovely',            artistId:'billie_eilish', language:'english', duration:'3:21', moods:['sad','melancholic','peaceful'],         energy:2, popularity:90 },

  // ─── ENGLISH — Drake ──────────────────────────────────
  { id:'dr001', title:"God's Plan",        artistId:'drake',         language:'english', duration:'3:19', moods:['motivational','happy'],                energy:6, popularity:98 },
  { id:'dr002', title:'Hotline Bling',     artistId:'drake',         language:'english', duration:'4:27', moods:['chill','sad','melancholic'],            energy:5, popularity:96 },
  { id:'dr003', title:'One Dance',         artistId:'drake',         language:'english', duration:'2:53', moods:['party','happy','romantic'],             energy:8, popularity:95 },
  { id:'dr004', title:'In My Feelings',    artistId:'drake',         language:'english', duration:'3:37', moods:['happy','party','energetic'],            energy:8, popularity:94 },
  { id:'dr005', title:'Started From the Bottom',artistId:'drake',    language:'english', duration:'3:44', moods:['motivational','happy','energetic'],     energy:7, popularity:92 },

  // ─── ENGLISH — Ariana Grande ──────────────────────────
  { id:'ag001', title:'Thank U Next',      artistId:'ariana_grande', language:'english', duration:'3:27', moods:['happy','motivational','party'],         energy:7, popularity:98 },
  { id:'ag002', title:'7 Rings',           artistId:'ariana_grande', language:'english', duration:'2:58', moods:['happy','party','energetic'],            energy:9, popularity:97 },
  { id:'ag003', title:'Into You',          artistId:'ariana_grande', language:'english', duration:'4:04', moods:['romantic','party','energetic'],         energy:8, popularity:95 },
  { id:'ag004', title:'God is a Woman',    artistId:'ariana_grande', language:'english', duration:'3:17', moods:['motivational','romantic','energetic'],  energy:8, popularity:94 },
  { id:'ag005', title:'Positions',         artistId:'ariana_grande', language:'english', duration:'2:52', moods:['romantic','chill'],                    energy:5, popularity:93 },

  // ─── ENGLISH — Dua Lipa ───────────────────────────────
  { id:'dl001', title:'Levitating',        artistId:'dua_lipa',      language:'english', duration:'3:24', moods:['happy','party','energetic'],            energy:9, popularity:98 },
  { id:'dl002', title:"Don't Start Now",   artistId:'dua_lipa',      language:'english', duration:'3:03', moods:['happy','party','energetic'],            energy:9, popularity:97 },
  { id:'dl003', title:'New Rules',         artistId:'dua_lipa',      language:'english', duration:'3:29', moods:['motivational','happy','energetic'],     energy:8, popularity:96 },
  { id:'dl004', title:'Physical',          artistId:'dua_lipa',      language:'english', duration:'3:13', moods:['energetic','party','motivational'],     energy:9, popularity:93 },
  { id:'dl005', title:'Break My Heart',    artistId:'dua_lipa',      language:'english', duration:'3:41', moods:['sad','melancholic','chill'],            energy:6, popularity:91 },

  // ─── ENGLISH — Harry Styles ───────────────────────────
  { id:'hs001', title:'As It Was',         artistId:'harry_styles',  language:'english', duration:'2:37', moods:['happy','sad','chill'],                 energy:7, popularity:98 },
  { id:'hs002', title:'Watermelon Sugar',  artistId:'harry_styles',  language:'english', duration:'2:54', moods:['happy','chill','party'],               energy:7, popularity:96 },
  { id:'hs003', title:'Adore You',         artistId:'harry_styles',  language:'english', duration:'3:27', moods:['romantic','happy'],                    energy:6, popularity:94 },
  { id:'hs004', title:'Golden',            artistId:'harry_styles',  language:'english', duration:'3:28', moods:['happy','chill','peaceful'],             energy:5, popularity:92 },

  // ─── ENGLISH — Olivia Rodrigo ─────────────────────────
  { id:'or001', title:'drivers license',   artistId:'olivia_rodrigo',language:'english', duration:'4:02', moods:['sad','melancholic','romantic'],         energy:4, popularity:98 },
  { id:'or002', title:'good 4 u',          artistId:'olivia_rodrigo',language:'english', duration:'2:58', moods:['happy','energetic','party'],            energy:9, popularity:97 },
  { id:'or003', title:'brutal',            artistId:'olivia_rodrigo',language:'english', duration:'2:17', moods:['energetic','motivational'],             energy:9, popularity:93 },
  { id:'or004', title:'traitor',           artistId:'olivia_rodrigo',language:'english', duration:'3:49', moods:['sad','melancholic','romantic'],         energy:4, popularity:94 },
  { id:'or005', title:'deja vu',           artistId:'olivia_rodrigo',language:'english', duration:'3:35', moods:['sad','chill','melancholic'],            energy:5, popularity:92 },

  // ─── ENGLISH — Post Malone ────────────────────────────
  { id:'pm001', title:'Circles',           artistId:'post_malone',   language:'english', duration:'3:35', moods:['sad','chill','melancholic'],            energy:5, popularity:96 },
  { id:'pm002', title:'Sunflower',         artistId:'post_malone',   language:'english', duration:'2:38', moods:['happy','chill','peaceful'],             energy:6, popularity:97 },
  { id:'pm003', title:'Rockstar',          artistId:'post_malone',   language:'english', duration:'3:41', moods:['party','energetic'],                   energy:9, popularity:95 },
  { id:'pm004', title:'Better Now',        artistId:'post_malone',   language:'english', duration:'3:50', moods:['sad','melancholic','chill'],            energy:5, popularity:93 },
  { id:'pm005', title:'Congratulations',   artistId:'post_malone',   language:'english', duration:'3:40', moods:['motivational','happy'],                energy:6, popularity:92 },

  // ─── HINDI — Arijit Singh ─────────────────────────────
  { id:'as001', title:'Tum Hi Ho',         artistId:'arijit_singh',  language:'hindi', duration:'4:32', moods:['romantic','sad','melancholic'],           energy:3, popularity:99 },
  { id:'as002', title:'Ae Dil Hai Mushkil',artistId:'arijit_singh',  language:'hindi', duration:'5:28', moods:['sad','melancholic','romantic'],           energy:4, popularity:97 },
  { id:'as003', title:'Channa Mereya',     artistId:'arijit_singh',  language:'hindi', duration:'5:51', moods:['sad','melancholic'],                     energy:3, popularity:98 },
  { id:'as004', title:'Phir Bhi Tumko Chaahunga',artistId:'arijit_singh',language:'hindi',duration:'4:01',moods:['romantic','sad'],                     energy:4, popularity:95 },
  { id:'as005', title:'Teri Mitti',        artistId:'arijit_singh',  language:'hindi', duration:'4:17', moods:['motivational','peaceful','melancholic'],  energy:4, popularity:97 },
  { id:'as006', title:'Soulmate',          artistId:'arijit_singh',  language:'hindi', duration:'3:58', moods:['romantic','chill','happy'],              energy:5, popularity:94 },

  // ─── HINDI — Jubin Nautiyal ───────────────────────────
  { id:'jn001', title:'Lut Gaye',          artistId:'jubin_nautiyal',language:'hindi', duration:'4:02', moods:['romantic','happy','chill'],              energy:5, popularity:95 },
  { id:'jn002', title:'Raataan Lambiyan',  artistId:'jubin_nautiyal',language:'hindi', duration:'4:25', moods:['romantic','chill','peaceful'],           energy:4, popularity:97 },
  { id:'jn003', title:'Kya Loge Tum',      artistId:'jubin_nautiyal',language:'hindi', duration:'3:54', moods:['romantic','sad'],                        energy:3, popularity:93 },
  { id:'jn004', title:'Taaron Ka Chamakta',artistId:'jubin_nautiyal',language:'hindi', duration:'4:07', moods:['romantic','happy'],                     energy:5, popularity:91 },

  // ─── HINDI — Shreya Ghoshal ───────────────────────────
  { id:'sg001', title:'Sun Raha Hai Na Tu',artistId:'shreya_ghoshal',language:'hindi', duration:'4:45', moods:['sad','melancholic','romantic'],          energy:3, popularity:96 },
  { id:'sg002', title:'Lag Ja Gale',       artistId:'shreya_ghoshal',language:'hindi', duration:'4:01', moods:['romantic','peaceful','melancholic'],     energy:3, popularity:94 },
  { id:'sg003', title:'Aaj Bhi',           artistId:'shreya_ghoshal',language:'hindi', duration:'3:42', moods:['sad','melancholic'],                    energy:3, popularity:92 },
  { id:'sg004', title:'Hum Mar Jayenge',   artistId:'shreya_ghoshal',language:'hindi', duration:'4:56', moods:['romantic','sad','melancholic'],          energy:3, popularity:91 },

  // ─── HINDI — Neha Kakkar ─────────────────────────────
  { id:'nk001', title:'O Humsafar',        artistId:'neha_kakkar',   language:'hindi', duration:'3:42', moods:['romantic','happy','chill'],              energy:6, popularity:93 },
  { id:'nk002', title:'Aankh Marey',       artistId:'neha_kakkar',   language:'hindi', duration:'3:56', moods:['happy','party','energetic'],             energy:8, popularity:92 },
  { id:'nk003', title:'Dilbar',            artistId:'neha_kakkar',   language:'hindi', duration:'3:32', moods:['party','energetic','romantic'],          energy:9, popularity:94 },
  { id:'nk004', title:'Mahi Mahi',         artistId:'neha_kakkar',   language:'hindi', duration:'3:15', moods:['happy','chill','romantic'],              energy:6, popularity:89 },

  // ─── HINDI — Pritam ───────────────────────────────────
  { id:'pr001', title:'Kabira',            artistId:'pritam',        language:'hindi', duration:'4:16', moods:['romantic','melancholic','peaceful'],     energy:3, popularity:95 },
  { id:'pr002', title:'Iktara',            artistId:'pritam',        language:'hindi', duration:'4:40', moods:['peaceful','chill','melancholic'],        energy:2, popularity:93 },
  { id:'pr003', title:'Safarnama',         artistId:'pritam',        language:'hindi', duration:'4:07', moods:['motivational','happy','energetic'],      energy:7, popularity:91 },
  { id:'pr004', title:'Shayad',            artistId:'pritam',        language:'hindi', duration:'4:22', moods:['romantic','chill','peaceful'],           energy:4, popularity:92 },

  // ─── HINDI — A.R. Rahman ─────────────────────────────
  { id:'ar_hi001', title:'Jai Ho',         artistId:'ar_rahman_hi',  language:'hindi', duration:'5:43', moods:['motivational','happy','energetic'],      energy:8, popularity:97 },
  { id:'ar_hi002', title:'Kun Faya Kun',   artistId:'ar_rahman_hi',  language:'hindi', duration:'7:50', moods:['peaceful','focus','melancholic'],        energy:2, popularity:96 },
  { id:'ar_hi003', title:'Chaiyya Chaiyya',artistId:'ar_rahman_hi',  language:'hindi', duration:'7:47', moods:['energetic','happy','party'],             energy:8, popularity:95 },
  { id:'ar_hi004', title:'Dil Se Re',      artistId:'ar_rahman_hi',  language:'hindi', duration:'5:31', moods:['romantic','energetic'],                  energy:7, popularity:93 },

  // ─── HINDI — Sonu Nigam ───────────────────────────────
  { id:'sn001', title:'Abhi Mujh Mein Kahin',artistId:'sonu_nigam', language:'hindi', duration:'5:10', moods:['sad','melancholic','romantic'],           energy:3, popularity:94 },
  { id:'sn002', title:'Kal Ho Na Ho',      artistId:'sonu_nigam',    language:'hindi', duration:'5:56', moods:['sad','motivational','melancholic'],      energy:4, popularity:95 },
  { id:'sn003', title:'Yeh Dil Deewana',   artistId:'sonu_nigam',    language:'hindi', duration:'5:12', moods:['romantic','happy'],                     energy:5, popularity:91 },

  // ─── HINDI — Atif Aslam ───────────────────────────────
  { id:'aa001', title:'Tu Jaane Na',       artistId:'atif_aslam',    language:'hindi', duration:'4:10', moods:['sad','romantic','melancholic'],          energy:4, popularity:95 },
  { id:'aa002', title:'Woh Lamhe',         artistId:'atif_aslam',    language:'hindi', duration:'5:24', moods:['sad','melancholic','chill'],             energy:3, popularity:93 },
  { id:'aa003', title:'Doori',             artistId:'atif_aslam',    language:'hindi', duration:'5:17', moods:['sad','melancholic'],                    energy:3, popularity:91 },
  { id:'aa004', title:'Jeena Jeena',       artistId:'atif_aslam',    language:'hindi', duration:'3:38', moods:['happy','romantic','chill'],              energy:5, popularity:92 },

  // ─── TAMIL — A.R. Rahman ─────────────────────────────
  { id:'ar_ta001', title:'Nenjukkul Peidhidum',artistId:'ar_rahman_ta',language:'tamil',duration:'5:02',moods:['romantic','peaceful','chill'],          energy:3, popularity:97 },
  { id:'ar_ta002', title:'Munbe Vaa',      artistId:'ar_rahman_ta',  language:'tamil', duration:'5:09', moods:['romantic','peaceful'],                  energy:3, popularity:96 },
  { id:'ar_ta003', title:'Roja Jaaneman',  artistId:'ar_rahman_ta',  language:'tamil', duration:'5:14', moods:['romantic','happy'],                     energy:5, popularity:95 },
  { id:'ar_ta004', title:'Kaatru Veliyidai',artistId:'ar_rahman_ta', language:'tamil', duration:'4:50', moods:['romantic','melancholic','peaceful'],     energy:3, popularity:94 },
  { id:'ar_ta005', title:'Vande Mataram',  artistId:'ar_rahman_ta',  language:'tamil', duration:'5:37', moods:['motivational','energetic','happy'],      energy:8, popularity:93 },

  // ─── TAMIL — Anirudh ─────────────────────────────────
  { id:'ani001', title:'Marana Mass',      artistId:'anirudh',       language:'tamil', duration:'4:50', moods:['energetic','party','motivational'],      energy:10, popularity:97 },
  { id:'ani002', title:'Kannaana Kanney',  artistId:'anirudh',       language:'tamil', duration:'4:21', moods:['peaceful','happy','romantic'],           energy:4, popularity:95 },
  { id:'ani003', title:'Why This Kolaveri Di',artistId:'anirudh',    language:'tamil', duration:'4:01', moods:['happy','party','chill'],                 energy:7, popularity:96 },
  { id:'ani004', title:'Naan Row',         artistId:'anirudh',       language:'tamil', duration:'3:42', moods:['energetic','party'],                     energy:9, popularity:93 },
  { id:'ani005', title:'Ilamai Thirumbuthe',artistId:'anirudh',      language:'tamil', duration:'4:33', moods:['happy','romantic','chill'],              energy:6, popularity:91 },

  // ─── TAMIL — Yuvan Shankar Raja ───────────────────────
  { id:'yu001', title:'Nenjam Marappathillai',artistId:'yuvan',      language:'tamil', duration:'5:20', moods:['romantic','sad','melancholic'],          energy:3, popularity:93 },
  { id:'yu002', title:'Usure Pogudhey',    artistId:'yuvan',         language:'tamil', duration:'4:45', moods:['sad','melancholic'],                    energy:3, popularity:91 },
  { id:'yu003', title:'Unnale Unnale',     artistId:'yuvan',         language:'tamil', duration:'5:01', moods:['romantic','chill'],                     energy:4, popularity:92 },
  { id:'yu004', title:'Mudhal Mudhalai',   artistId:'yuvan',         language:'tamil', duration:'5:30', moods:['romantic','happy','chill'],              energy:5, popularity:90 },

  // ─── TAMIL — Sid Sriram ───────────────────────────────
  { id:'ss_ta001', title:'Thalli Pogathey',artistId:'sid_sriram_ta', language:'tamil', duration:'4:52', moods:['sad','melancholic','romantic'],          energy:3, popularity:96 },
  { id:'ss_ta002', title:'Kanave Kanave',  artistId:'sid_sriram_ta', language:'tamil', duration:'5:10', moods:['romantic','peaceful','melancholic'],     energy:3, popularity:94 },
  { id:'ss_ta003', title:'Uyire Uyire',    artistId:'sid_sriram_ta', language:'tamil', duration:'4:30', moods:['romantic','happy'],                     energy:5, popularity:92 },

  // ─── TAMIL — Harris Jayaraj ───────────────────────────
  { id:'hj001', title:'Venmathi Venmathi', artistId:'harris_jayaraj',language:'tamil', duration:'4:56', moods:['romantic','peaceful','chill'],           energy:3, popularity:93 },
  { id:'hj002', title:'Poi Solla Villai',  artistId:'harris_jayaraj',language:'tamil', duration:'5:12', moods:['sad','melancholic'],                    energy:3, popularity:91 },
  { id:'hj003', title:'Ayyo',              artistId:'harris_jayaraj',language:'tamil', duration:'4:45', moods:['melancholic','chill'],                  energy:4, popularity:89 },

  // ─── TELUGU — DSP ─────────────────────────────────────
  { id:'dsp001', title:'Naatu Naatu',      artistId:'dsp',           language:'telugu',duration:'3:35', moods:['happy','energetic','party','motivational'],energy:10, popularity:99 },
  { id:'dsp002', title:'Pushpa Pushpa',    artistId:'dsp',           language:'telugu',duration:'4:20', moods:['party','energetic','happy'],             energy:9, popularity:96 },
  { id:'dsp003', title:'Srivalli',         artistId:'dsp',           language:'telugu',duration:'3:42', moods:['romantic','happy','chill'],              energy:6, popularity:97 },
  { id:'dsp004', title:'Oo Bolega Ya Oo Antava',artistId:'dsp',      language:'telugu',duration:'3:15', moods:['party','energetic'],                     energy:9, popularity:95 },
  { id:'dsp005', title:'Saami Saami',      artistId:'dsp',           language:'telugu',duration:'3:44', moods:['party','happy','energetic'],             energy:9, popularity:94 },

  // ─── TELUGU — SS Thaman ───────────────────────────────
  { id:'sst001', title:'Butta Bomma',      artistId:'ss_thaman',     language:'telugu',duration:'3:52', moods:['romantic','happy','chill'],              energy:5, popularity:97 },
  { id:'sst002', title:'Samajavaragamana', artistId:'ss_thaman',     language:'telugu',duration:'4:30', moods:['romantic','peaceful'],                  energy:3, popularity:96 },
  { id:'sst003', title:'Ninnu Kori',       artistId:'ss_thaman',     language:'telugu',duration:'4:10', moods:['romantic','chill'],                     energy:4, popularity:92 },
  { id:'sst004', title:'Oo Antava',        artistId:'ss_thaman',     language:'telugu',duration:'3:30', moods:['party','energetic'],                     energy:9, popularity:95 },

  // ─── TELUGU — Anurag Kulkarni ─────────────────────────
  { id:'ak001', title:'Kalyana Vaibhogame',artistId:'anurag_kul',    language:'telugu',duration:'4:45', moods:['romantic','happy','peaceful'],           energy:5, popularity:93 },
  { id:'ak002', title:'Vacchinde',         artistId:'anurag_kul',    language:'telugu',duration:'3:50', moods:['romantic','chill'],                     energy:4, popularity:91 },
  { id:'ak003', title:'Ee Raat',           artistId:'anurag_kul',    language:'telugu',duration:'4:00', moods:['romantic','chill','peaceful'],           energy:3, popularity:90 },

  // ─── TELUGU — Sid Sriram ──────────────────────────────
  { id:'ss_te001', title:'Manasuna Manasai',artistId:'sid_sriram_te',language:'telugu',duration:'4:52', moods:['romantic','sad','melancholic'],          energy:3, popularity:94 },
  { id:'ss_te002', title:'Choostunte Sakkagunnave',artistId:'sid_sriram_te',language:'telugu',duration:'3:42',moods:['romantic','happy'],               energy:5, popularity:92 },

  // ─── SPANISH — Bad Bunny ──────────────────────────────
  { id:'bb001', title:'Tití Me Preguntó',  artistId:'bad_bunny',     language:'spanish',duration:'4:03', moods:['happy','party','energetic'],            energy:9, popularity:99 },
  { id:'bb002', title:'Me Porto Bonito',   artistId:'bad_bunny',     language:'spanish',duration:'3:18', moods:['happy','party','romantic'],             energy:8, popularity:97 },
  { id:'bb003', title:'Callaita',          artistId:'bad_bunny',     language:'spanish',duration:'4:56', moods:['chill','romantic','sad'],               energy:5, popularity:95 },
  { id:'bb004', title:'Ojitos Lindos',     artistId:'bad_bunny',     language:'spanish',duration:'4:15', moods:['romantic','chill'],                    energy:4, popularity:96 },
  { id:'bb005', title:'La Noche de Anoche',artistId:'bad_bunny',     language:'spanish',duration:'2:54', moods:['chill','romantic','party'],             energy:6, popularity:93 },

  // ─── SPANISH — Shakira ────────────────────────────────
  { id:'sh001', title:"Hips Don't Lie",    artistId:'shakira',       language:'spanish',duration:'3:38', moods:['happy','party','energetic'],            energy:10, popularity:98 },
  { id:'sh002', title:'Waka Waka',         artistId:'shakira',       language:'spanish',duration:'3:31', moods:['happy','party','motivational'],         energy:9, popularity:97 },
  { id:'sh003', title:'La Bicicleta',      artistId:'shakira',       language:'spanish',duration:'3:20', moods:['happy','chill'],                        energy:7, popularity:93 },
  { id:'sh004', title:'She Wolf',          artistId:'shakira',       language:'spanish',duration:'3:28', moods:['energetic','party'],                    energy:9, popularity:91 },

  // ─── SPANISH — Karol G ────────────────────────────────
  { id:'kg001', title:'BICHOTA',           artistId:'karol_g',       language:'spanish',duration:'2:55', moods:['motivational','energetic','party'],     energy:10, popularity:97 },
  { id:'kg002', title:'Tusa',              artistId:'karol_g',       language:'spanish',duration:'3:26', moods:['sad','party','energetic'],              energy:8, popularity:96 },
  { id:'kg003', title:'Provenza',          artistId:'karol_g',       language:'spanish',duration:'3:56', moods:['chill','happy','romantic'],             energy:5, popularity:95 },
  { id:'kg004', title:'Mañana Será Bonito',artistId:'karol_g',       language:'spanish',duration:'3:10', moods:['happy','motivational','peaceful'],      energy:6, popularity:96 },

  // ─── SPANISH — Daddy Yankee ───────────────────────────
  { id:'dy001', title:'Gasolina',          artistId:'daddy_yankee',  language:'spanish',duration:'3:19', moods:['party','energetic'],                    energy:10, popularity:98 },
  { id:'dy002', title:'Dura',              artistId:'daddy_yankee',  language:'spanish',duration:'3:04', moods:['party','energetic','happy'],            energy:9, popularity:95 },
  { id:'dy003', title:'Con Calma',         artistId:'daddy_yankee',  language:'spanish',duration:'3:20', moods:['happy','chill','party'],                energy:7, popularity:94 },

  // ─── SPANISH — Luis Fonsi ─────────────────────────────
  { id:'lf001', title:'Despacito',         artistId:'luis_fonsi',    language:'spanish',duration:'3:49', moods:['romantic','happy','party'],             energy:8, popularity:99 },
  { id:'lf002', title:'Échame La Culpa',   artistId:'luis_fonsi',    language:'spanish',duration:'3:00', moods:['happy','party','chill'],                energy:7, popularity:93 },

  // ─── KOREAN — BTS ─────────────────────────────────────
  { id:'bts001', title:'Dynamite',         artistId:'bts',           language:'korean', duration:'3:19', moods:['happy','party','energetic'],            energy:9, popularity:99 },
  { id:'bts002', title:'Butter',           artistId:'bts',           language:'korean', duration:'2:44', moods:['happy','party','energetic'],            energy:9, popularity:98 },
  { id:'bts003', title:'Spring Day',       artistId:'bts',           language:'korean', duration:'4:32', moods:['sad','melancholic','peaceful'],         energy:3, popularity:97 },
  { id:'bts004', title:'Boy With Luv',     artistId:'bts',           language:'korean', duration:'3:49', moods:['happy','romantic','energetic'],         energy:8, popularity:97 },
  { id:'bts005', title:'Life Goes On',     artistId:'bts',           language:'korean', duration:'3:25', moods:['peaceful','chill','sad'],              energy:3, popularity:95 },
  { id:'bts006', title:'Fake Love',        artistId:'bts',           language:'korean', duration:'4:01', moods:['sad','melancholic','energetic'],        energy:7, popularity:95 },

  // ─── KOREAN — BLACKPINK ───────────────────────────────
  { id:'bp001', title:'How You Like That', artistId:'blackpink',     language:'korean', duration:'3:18', moods:['energetic','party','motivational'],     energy:10, popularity:99 },
  { id:'bp002', title:'DDU-DU DDU-DU',     artistId:'blackpink',     language:'korean', duration:'3:24', moods:['energetic','party','motivational'],     energy:10, popularity:98 },
  { id:'bp003', title:'Lovesick Girls',    artistId:'blackpink',     language:'korean', duration:'3:25', moods:['sad','romantic','melancholic'],         energy:6, popularity:96 },
  { id:'bp004', title:'Pink Venom',        artistId:'blackpink',     language:'korean', duration:'3:04', moods:['energetic','party','motivational'],     energy:10, popularity:97 },
  { id:'bp005', title:'Kill This Love',    artistId:'blackpink',     language:'korean', duration:'3:12', moods:['energetic','motivational','party'],     energy:9, popularity:95 },

  // ─── KOREAN — IU ──────────────────────────────────────
  { id:'iu001', title:'Good Day',          artistId:'iu',            language:'korean', duration:'4:02', moods:['happy','energetic','romantic'],         energy:8, popularity:97 },
  { id:'iu002', title:'Celebrity',         artistId:'iu',            language:'korean', duration:'3:15', moods:['happy','romantic','chill'],             energy:6, popularity:96 },
  { id:'iu003', title:'LILAC',             artistId:'iu',            language:'korean', duration:'3:22', moods:['happy','chill','melancholic'],          energy:6, popularity:95 },
  { id:'iu004', title:'Love Poem',         artistId:'iu',            language:'korean', duration:'4:12', moods:['romantic','peaceful','sad'],            energy:3, popularity:94 },
  { id:'iu005', title:'Palette',           artistId:'iu',            language:'korean', duration:'3:44', moods:['chill','peaceful','happy'],             energy:4, popularity:93 },

  // ─── KOREAN — Stray Kids ─────────────────────────────
  { id:'sk001', title:'God\'s Menu',       artistId:'stray_kids',    language:'korean', duration:'3:26', moods:['party','energetic','motivational'],     energy:10, popularity:96 },
  { id:'sk002', title:'Miroh',             artistId:'stray_kids',    language:'korean', duration:'3:44', moods:['motivational','energetic'],             energy:9, popularity:95 },
  { id:'sk003', title:'MANIAC',            artistId:'stray_kids',    language:'korean', duration:'3:26', moods:['energetic','party'],                   energy:10, popularity:94 },
  { id:'sk004', title:'Back Door',         artistId:'stray_kids',    language:'korean', duration:'3:14', moods:['party','energetic'],                   energy:9, popularity:93 },

  // ─── KOREAN — aespa ───────────────────────────────────
  { id:'ae001', title:'Next Level',        artistId:'aespa',         language:'korean', duration:'4:13', moods:['energetic','party','motivational'],     energy:10, popularity:96 },
  { id:'ae002', title:'Black Mamba',       artistId:'aespa',         language:'korean', duration:'3:29', moods:['energetic','party'],                   energy:9, popularity:95 },
  { id:'ae003', title:'Savage',            artistId:'aespa',         language:'korean', duration:'3:56', moods:['energetic','motivational','party'],     energy:9, popularity:94 },

  // ─── KOREAN — TWICE ───────────────────────────────────
  { id:'tw_k001', title:'Feel Special',    artistId:'twice',         language:'korean', duration:'3:36', moods:['happy','romantic','motivational'],      energy:7, popularity:94 },
  { id:'tw_k002', title:'TT',              artistId:'twice',         language:'korean', duration:'3:26', moods:['sad','happy','melancholic'],            energy:6, popularity:93 },
  { id:'tw_k003', title:'Cheer Up',        artistId:'twice',         language:'korean', duration:'3:34', moods:['happy','energetic'],                   energy:8, popularity:92 },

  // ─── FRENCH — Stromae ─────────────────────────────────
  { id:'str001', title:'Alors on Danse',   artistId:'stromae',       language:'french', duration:'3:54', moods:['melancholic','party','sad'],            energy:7, popularity:97 },
  { id:'str002', title:'Formidable',       artistId:'stromae',       language:'french', duration:'4:11', moods:['sad','melancholic'],                   energy:4, popularity:95 },
  { id:'str003', title:'Papaoutai',        artistId:'stromae',       language:'french', duration:'4:22', moods:['sad','melancholic','chill'],            energy:5, popularity:96 },
  { id:'str004', title:'Ta Fête',          artistId:'stromae',       language:'french', duration:'3:58', moods:['party','happy','energetic'],            energy:9, popularity:93 },

  // ─── FRENCH — Aya Nakamura ────────────────────────────
  { id:'an001', title:'Djadja',            artistId:'aya_nakamura',  language:'french', duration:'3:01', moods:['party','happy','romantic'],             energy:8, popularity:95 },
  { id:'an002', title:'Pookie',            artistId:'aya_nakamura',  language:'french', duration:'2:47', moods:['romantic','chill','happy'],             energy:6, popularity:92 },
  { id:'an003', title:'Comportement',      artistId:'aya_nakamura',  language:'french', duration:'3:10', moods:['sad','melancholic'],                   energy:5, popularity:91 },

  // ─── FRENCH — Indila ─────────────────────────────────
  { id:'in001', title:'Dernière Danse',    artistId:'indila',        language:'french', duration:'3:44', moods:['sad','melancholic','romantic'],         energy:4, popularity:93 },
  { id:'in002', title:'Run Run',           artistId:'indila',        language:'french', duration:'3:52', moods:['sad','melancholic','peaceful'],         energy:4, popularity:91 },
  { id:'in003', title:'Mini World',        artistId:'indila',        language:'french', duration:'3:52', moods:['peaceful','chill','sad'],              energy:3, popularity:90 },

  // ─── FRENCH — Daft Punk ───────────────────────────────
  { id:'dp001', title:'Get Lucky',         artistId:'daft_punk',     language:'french', duration:'6:09', moods:['happy','party','energetic'],            energy:9, popularity:97 },
  { id:'dp002', title:'Around the World',  artistId:'daft_punk',     language:'french', duration:'7:09', moods:['party','energetic','focus'],            energy:8, popularity:94 },
  { id:'dp003', title:'One More Time',     artistId:'daft_punk',     language:'french', duration:'5:20', moods:['party','happy','energetic'],            energy:9, popularity:96 },
  { id:'dp004', title:'Harder Better Faster Stronger',artistId:'daft_punk',language:'french',duration:'3:45',moods:['motivational','energetic','focus'],energy:9, popularity:95 },

  // ─── FRENCH — Angèle ─────────────────────────────────
  { id:'ang001', title:'Balance Ton Quoi', artistId:'angele',        language:'french', duration:'3:16', moods:['motivational','happy','energetic'],     energy:7, popularity:91 },
  { id:'ang002', title:'Tout Oublier',     artistId:'angele',        language:'french', duration:'3:22', moods:['happy','romantic','chill'],             energy:6, popularity:89 },

  // ─── JAPANESE — YOASOBI ───────────────────────────────
  { id:'yo001', title:'Idol',              artistId:'yoasobi',       language:'japanese',duration:'3:39', moods:['energetic','happy','party'],           energy:9, popularity:99 },
  { id:'yo002', title:'Yoru ni Kakeru',    artistId:'yoasobi',       language:'japanese',duration:'4:18', moods:['romantic','sad','energetic'],         energy:7, popularity:97 },
  { id:'yo003', title:'Haruka',            artistId:'yoasobi',       language:'japanese',duration:'4:09', moods:['romantic','sad','melancholic'],       energy:5, popularity:95 },
  { id:'yo004', title:'Tabun',             artistId:'yoasobi',       language:'japanese',duration:'4:05', moods:['romantic','melancholic','chill'],     energy:4, popularity:93 },

  // ─── JAPANESE — Ado ───────────────────────────────────
  { id:'ado001', title:'Usseewa',          artistId:'ado',           language:'japanese',duration:'3:12', moods:['motivational','energetic','sad'],     energy:10, popularity:98 },
  { id:'ado002', title:'Odo',              artistId:'ado',           language:'japanese',duration:'3:08', moods:['energetic','party'],                  energy:9, popularity:95 },
  { id:'ado003', title:'New Genesis',      artistId:'ado',           language:'japanese',duration:'4:04', moods:['motivational','energetic'],           energy:9, popularity:97 },
  { id:'ado004', title:'Shinjuku Monstah', artistId:'ado',           language:'japanese',duration:'3:24', moods:['party','energetic','happy'],          energy:9, popularity:93 },

  // ─── JAPANESE — Kenshi Yonezu ─────────────────────────
  { id:'ky001', title:'Lemon',             artistId:'kenshi_yonezu', language:'japanese',duration:'4:18', moods:['sad','melancholic','peaceful'],        energy:4, popularity:98 },
  { id:'ky002', title:'Paprika',           artistId:'kenshi_yonezu', language:'japanese',duration:'3:35', moods:['happy','peaceful','motivational'],    energy:6, popularity:96 },
  { id:'ky003', title:'Kick Back',         artistId:'kenshi_yonezu', language:'japanese',duration:'3:38', moods:['energetic','party','motivational'],   energy:9, popularity:97 },
  { id:'ky004', title:'Pale Blue',         artistId:'kenshi_yonezu', language:'japanese',duration:'5:56', moods:['sad','melancholic','romantic'],       energy:4, popularity:94 },

  // ─── JAPANESE — Official HIGE DANdism ─────────────────
  { id:'hd001', title:'Pretender',         artistId:'hige_dandism',  language:'japanese',duration:'5:19', moods:['romantic','sad','melancholic'],       energy:5, popularity:96 },
  { id:'hd002', title:'Cry Baby',          artistId:'hige_dandism',  language:'japanese',duration:'4:04', moods:['sad','energetic','melancholic'],      energy:7, popularity:94 },
  { id:'hd003', title:'I LOVE...',         artistId:'hige_dandism',  language:'japanese',duration:'4:50', moods:['romantic','sad'],                     energy:4, popularity:93 },

  // ─── JAPANESE — Fujii Kaze ────────────────────────────
  { id:'fk001', title:'Matsuri',           artistId:'fujii_kaze',    language:'japanese',duration:'4:07', moods:['sad','melancholic','peaceful'],        energy:4, popularity:94 },
  { id:'fk002', title:'Damn',              artistId:'fujii_kaze',    language:'japanese',duration:'4:01', moods:['chill','peaceful','sad'],              energy:3, popularity:92 },
  { id:'fk003', title:'Kimagure Romantic', artistId:'fujii_kaze',    language:'japanese',duration:'3:08', moods:['romantic','happy','chill'],           energy:6, popularity:91 },

  // ─── JAPANESE — LiSA ─────────────────────────────────
  { id:'lisa001', title:'Gurenge',         artistId:'lisa_jp',       language:'japanese',duration:'3:50', moods:['motivational','energetic','sad'],     energy:9, popularity:97 },
  { id:'lisa002', title:'homura',          artistId:'lisa_jp',       language:'japanese',duration:'4:57', moods:['motivational','sad','energetic'],     energy:8, popularity:95 },
  { id:'lisa003', title:'Brave Shine',     artistId:'lisa_jp',       language:'japanese',duration:'4:14', moods:['motivational','energetic'],           energy:8, popularity:93 },

  // ─── CHINESE — Jay Chou ───────────────────────────────
  { id:'jc001', title:'Qilixiang',         artistId:'jay_chou',      language:'chinese', duration:'4:59', moods:['romantic','chill','happy'],            energy:5, popularity:99 },
  { id:'jc002', title:'Mojito',            artistId:'jay_chou',      language:'chinese', duration:'3:58', moods:['chill','romantic','happy'],            energy:5, popularity:97 },
  { id:'jc003', title:'Nocturne (夜曲)',   artistId:'jay_chou',      language:'chinese', duration:'4:15', moods:['sad','melancholic','romantic'],        energy:4, popularity:96 },
  { id:'jc004', title:'Sunny Day (晴天)',  artistId:'jay_chou',      language:'chinese', duration:'4:29', moods:['happy','chill','romantic'],            energy:5, popularity:98 },
  { id:'jc005', title:'Simple Love (简单爱)',artistId:'jay_chou',    language:'chinese', duration:'4:15', moods:['romantic','happy'],                    energy:6, popularity:95 },

  // ─── CHINESE — G.E.M. ─────────────────────────────────
  { id:'gem001', title:'Light Years Away', artistId:'gem',           language:'chinese', duration:'4:30', moods:['romantic','sad','melancholic'],        energy:5, popularity:96 },
  { id:'gem002', title:'Ni Hao Bu Hao',    artistId:'gem',           language:'chinese', duration:'4:14', moods:['sad','melancholic'],                  energy:4, popularity:94 },
  { id:'gem003', title:'Hold On',          artistId:'gem',           language:'chinese', duration:'3:57', moods:['motivational','sad'],                 energy:6, popularity:93 },
  { id:'gem004', title:'Lucky Strike',     artistId:'gem',           language:'chinese', duration:'3:36', moods:['happy','energetic'],                  energy:8, popularity:91 },

  // ─── CHINESE — Eason Chan ─────────────────────────────
  { id:'ec001', title:'富士山下',          artistId:'eason_chan',    language:'chinese', duration:'4:50', moods:['sad','romantic','melancholic'],        energy:4, popularity:97 },
  { id:'ec002', title:'浮夸',              artistId:'eason_chan',    language:'chinese', duration:'5:02', moods:['sad','energetic','melancholic'],       energy:7, popularity:95 },
  { id:'ec003', title:'K歌之王',           artistId:'eason_chan',    language:'chinese', duration:'5:33', moods:['party','happy'],                      energy:7, popularity:93 },

  // ─── CHINESE — JJ Lin ─────────────────────────────────
  { id:'jjl001', title:'江南',             artistId:'jj_lin',        language:'chinese', duration:'4:28', moods:['romantic','peaceful','chill'],         energy:4, popularity:96 },
  { id:'jjl002', title:'她说',             artistId:'jj_lin',        language:'chinese', duration:'4:46', moods:['romantic','peaceful'],                energy:3, popularity:94 },
  { id:'jjl003', title:'修炼爱情',         artistId:'jj_lin',        language:'chinese', duration:'4:54', moods:['sad','romantic','melancholic'],        energy:4, popularity:93 },
  { id:'jjl004', title:'不为谁而作的歌',   artistId:'jj_lin',        language:'chinese', duration:'4:38', moods:['chill','peaceful','melancholic'],      energy:3, popularity:91 },

  // ─── CHINESE — Mayday ─────────────────────────────────
  { id:'my001', title:'温柔',              artistId:'mayday',        language:'chinese', duration:'4:09', moods:['romantic','peaceful','chill'],         energy:4, popularity:95 },
  { id:'my002', title:'知足',              artistId:'mayday',        language:'chinese', duration:'4:37', moods:['peaceful','motivational','happy'],     energy:5, popularity:94 },
  { id:'my003', title:'突然好想你',        artistId:'mayday',        language:'chinese', duration:'4:59', moods:['melancholic','romantic','sad'],        energy:4, popularity:95 },
  { id:'my004', title:'倔强',              artistId:'mayday',        language:'chinese', duration:'4:40', moods:['motivational','energetic'],            energy:8, popularity:93 },

  // ─── MALAYALAM — K.J. Yesudas ────────────────────────
  { id:'kj001', title:'Manikya Malaraya Poovi',artistId:'yesudas',   language:'malayalam',duration:'5:02',moods:['romantic','peaceful','happy'],         energy:4, popularity:99 },
  { id:'kj002', title:'Sundari Neeyum',     artistId:'yesudas',      language:'malayalam',duration:'4:45',moods:['romantic','happy','peaceful'],         energy:4, popularity:95 },
  { id:'kj003', title:'Kannin Mani Aval',   artistId:'yesudas',      language:'malayalam',duration:'4:30',moods:['romantic','peaceful'],                energy:3, popularity:93 },
  { id:'kj004', title:'Nilaave Vaa',        artistId:'yesudas',      language:'malayalam',duration:'5:10',moods:['romantic','peaceful','melancholic'],   energy:3, popularity:91 },

  // ─── MALAYALAM — Sithara Krishnakumar ────────────────
  { id:'sk_ml001', title:'Enthentharo',     artistId:'sithara',      language:'malayalam',duration:'4:55',moods:['romantic','peaceful','happy'],         energy:4, popularity:94 },
  { id:'sk_ml002', title:'Ennum Eppolum',   artistId:'sithara',      language:'malayalam',duration:'4:20',moods:['romantic','sad'],                     energy:3, popularity:92 },
  { id:'sk_ml003', title:'Karikku Koottam',  artistId:'sithara',     language:'malayalam',duration:'3:50',moods:['happy','chill','party'],              energy:7, popularity:91 },

  // ─── MALAYALAM — Vineeth Sreenivasan ─────────────────
  { id:'vs001', title:'Malare',             artistId:'vineeth_s',    language:'malayalam',duration:'4:42',moods:['romantic','sad','melancholic'],        energy:3, popularity:96 },
  { id:'vs002', title:'Thira',              artistId:'vineeth_s',    language:'malayalam',duration:'4:15',moods:['happy','romantic','chill'],            energy:5, popularity:92 },
  { id:'vs003', title:'Oru Adaar Love',     artistId:'vineeth_s',    language:'malayalam',duration:'3:30',moods:['happy','romantic','party'],            energy:7, popularity:94 },
  { id:'vs004', title:'Nenjinile',          artistId:'vineeth_s',    language:'malayalam',duration:'4:00',moods:['romantic','peaceful'],                energy:3, popularity:90 },

  // ─── MALAYALAM — Gopi Sundar ─────────────────────────
  { id:'gs001', title:'Thumbilikkatte',     artistId:'gopi_sundar',  language:'malayalam',duration:'3:45',moods:['happy','chill'],                     energy:5, popularity:91 },
  { id:'gs002', title:'Ennanu Njan',        artistId:'gopi_sundar',  language:'malayalam',duration:'4:10',moods:['sad','melancholic','romantic'],        energy:3, popularity:92 },
  { id:'gs003', title:'Mazhappeyyum Munpe', artistId:'gopi_sundar',  language:'malayalam',duration:'4:30',moods:['romantic','peaceful','chill'],         energy:3, popularity:90 },

  // ─── MALAYALAM — M. Jayachandran ─────────────────────
  { id:'mj001', title:'Nenjil Oru Aalayam', artistId:'m_jayachandran',language:'malayalam',duration:'5:00',moods:['romantic','peaceful'],               energy:3, popularity:90 },
  { id:'mj002', title:'Ponnambili',         artistId:'m_jayachandran',language:'malayalam',duration:'4:35',moods:['happy','romantic'],                  energy:5, popularity:88 },
  { id:'mj003', title:'Krishnakripasagaram',artistId:'m_jayachandran',language:'malayalam',duration:'5:20',moods:['peaceful','focus'],                  energy:2, popularity:87 },

  // ─── KANNADA — Rajesh Krishnan ───────────────────────
  { id:'rk001', title:'Ee Bhoomi',          artistId:'rajesh_k',     language:'kannada', duration:'5:10', moods:['happy','motivational'],              energy:6, popularity:94 },
  { id:'rk002', title:'Preethiyinda',        artistId:'rajesh_k',     language:'kannada', duration:'4:30', moods:['romantic','happy'],                  energy:5, popularity:92 },
  { id:'rk003', title:'Naanu Nanna Kanasali',artistId:'rajesh_k',    language:'kannada', duration:'4:50', moods:['romantic','peaceful'],               energy:3, popularity:90 },

  // ─── KANNADA — Vijay Prakash ─────────────────────────
  { id:'vp001', title:'Neene Neene',         artistId:'vijay_prakash',language:'kannada', duration:'4:45', moods:['romantic','chill','happy'],          energy:5, popularity:93 },
  { id:'vp002', title:'Singaara Siriye',     artistId:'vijay_prakash',language:'kannada', duration:'4:20', moods:['happy','party','energetic'],         energy:8, popularity:91 },
  { id:'vp003', title:'Tere Mere Milan',     artistId:'vijay_prakash',language:'kannada', duration:'5:00', moods:['romantic','peaceful'],               energy:4, popularity:89 },

  // ─── KANNADA — Ananya Bhat ───────────────────────────
  { id:'ab001', title:'Hudugaru',            artistId:'ananya_bhat',  language:'kannada', duration:'3:40', moods:['happy','party','energetic'],         energy:8, popularity:91 },
  { id:'ab002', title:'Love Mocktail',       artistId:'ananya_bhat',  language:'kannada', duration:'3:55', moods:['romantic','chill','happy'],          energy:6, popularity:92 },
  { id:'ab003', title:'Neenu Irabaaradu',    artistId:'ananya_bhat',  language:'kannada', duration:'4:10', moods:['sad','romantic','melancholic'],      energy:3, popularity:89 },

  // ─── KANNADA — Chandan Shetty ────────────────────────
  { id:'cs001', title:'One Two Three',       artistId:'chandan_shetty',language:'kannada',duration:'3:30', moods:['happy','party','energetic'],         energy:9, popularity:90 },
  { id:'cs002', title:'Yaarendu Yaarendu',   artistId:'chandan_shetty',language:'kannada',duration:'4:05', moods:['romantic','sad','melancholic'],      energy:4, popularity:88 },
  { id:'cs003', title:'Alva Nu Preethisona', artistId:'chandan_shetty',language:'kannada',duration:'4:25', moods:['romantic','happy','chill'],          energy:5, popularity:87 },

  // ─── KANNADA — Hemanth Kumar ─────────────────────────
  { id:'hk001', title:'Preethi Ninna Hrudayada',artistId:'hemanth_kumar',language:'kannada',duration:'4:40',moods:['romantic','peaceful'],              energy:3, popularity:88 },
  { id:'hk002', title:'Cheluve Cheluve',     artistId:'hemanth_kumar',language:'kannada', duration:'4:15', moods:['romantic','happy'],                  energy:5, popularity:86 },
];

// Export for module use
if (typeof module !== 'undefined') {
  module.exports = { MOODS, LANGUAGES, ARTISTS, SONGS };
}

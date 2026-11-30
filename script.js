/* =========================================================
   DONNÉES ÉDITORIALES (CHRONIQUES, PLAYLISTS, AGENDA)
   ========================================================= */
const articlesData = [
  {
    id: 0,
    category: "ambient",
    categoryLabel: "AMBIENT & FIELD RECORDING",
    artist: "KLEIN / VEDOVATI",
    title: "Études pour Béton & Mer",
    subtitle: "Enregistrements de terrain sur la digue du port de Nice et nappes analogiques.",
    label: "AUTO-ÉDITION / SILLON",
    year: "2026",
    readTime: "8 MIN",
    freq: [110, 164.81, 220, 329.63],
    gradient: "linear-gradient(135deg, #1b1d24 0%, #8c2310 55%, #e84c2b 100%)",
    content: [
      "Enregistrer la Méditerranée la nuit demande d'accepter l'imperfection du vent et le grondement sourd des ferries au loin. Plutôt que de filtrer ces fréquences parasites, ce disque en fait sa matière première.",
      "À l'aide d'un enregistreur portable et d'un synthétiseur semi-modulaire, chaque pièce cartographie un lieu précis du littoral : le ressac contre les galets, la résonance métallique d'une passerelle désaffectée, le silence électrique d'un port à trois heures du matin.",
      "Loin de l'ambient décoratif conçu pour l'endormissement, ces quatre mouvements revendiquent une écoute active, presque architecturale, où le paysage sonore devient un espace politique partagé."
    ]
  },
  {
    id: 1,
    category: "post-punk",
    categoryLabel: "POST-PUNK & COLDWAVE",
    artist: "BÉTON BRUT",
    title: "Lignes de Fuite",
    subtitle: "Boîtes à rythmes froides et textes parlés depuis les friches industrielles.",
    label: "DISQUES DU SOUS-SOL",
    year: "2026",
    readTime: "5 MIN",
    freq: [98, 146.83, 196, 293.66],
    gradient: "linear-gradient(135deg, #111113 0%, #3a3a40 60%, #7d7970 100%)",
    content: [
      "Depuis trois ans, une scène post-punk francophone s'affranchit des codes anglo-saxons pour renouer avec une poésie urbaine sèche et frontale.",
      "Sur Lignes de Fuite, la basse saturée porte des récits du quotidien : la précarité étudiante, la gentrification des centres-villes et le besoin urgent de lieux autogérés.",
      "Pressé à 500 exemplaires sur vinyle recyclé, l'album prouve que l'urgence politique et l'exigence formelle trouvent encore leur meilleur refuge dans l'indépendance totale."
    ]
  },
  {
    id: 2,
    category: "jazz",
    categoryLabel: "JAZZ MODAL & SPIRITUEL",
    artist: "QUARTET HORIZON",
    title: "Mémoires d'Évreux à Gênes",
    subtitle: "Contrebasse acoustique, saxophone ténor et improvisations libres.",
    label: "ARCHIVE LIBRE",
    year: "2025",
    readTime: "6 MIN",
    freq: [130.81, 196, 246.94, 329.63],
    gradient: "linear-gradient(135deg, #1f2421 0%, #3c5a47 55%, #b89f6d 100%)",
    content: [
      "Enregistré en prise directe dans une ancienne chapelle désaffectée, ce premier album du Quartet Horizon privilégie le souffle et l'espace entre les notes.",
      "Chaque morceau s'étire sur plus de dix minutes, laissant aux thèmes modaux le temps de se déployer sans jamais céder à la démonstration technique.",
      "Un disque qui dialogue autant avec le catalogue historique du label ECM qu'avec les musiques populaires méditerranéennes."
    ]
  },
  {
    id: 3,
    category: "dub",
    categoryLabel: "ÉLECTRONIQUE & DUB",
    artist: "SUB-LITTORAL",
    title: "Basses Fréquences",
    subtitle: "Culture sound-system et chambres d'écho analogiques.",
    label: "KILOHERTZ RECORDS",
    year: "2026",
    readTime: "4 MIN",
    freq: [82.41, 123.47, 164.81, 246.94],
    gradient: "linear-gradient(135deg, #0d1321 0%, #1d2d44 55%, #e84c2b 100%)",
    content: [
      "Le dub n'est pas un genre figé dans la Jamaïque des années 1970 : c'est une méthode de déconstruction du son par l'espace et la réverbération.",
      "Sub-Littoral applique cette grammaire aux musiques électroniques contemporaines, sculptant des infra-basses physiques pensées pour l'écoute collective."
    ]
  },
  {
    id: 4,
    category: "ambient",
    categoryLabel: "AMBIENT & ARCHIVES",
    artist: "CLARA VANCE",
    title: "Bandes Magnétiques 1984",
    subtitle: "Restauration d'archives sonores inédites enregistrées sur magnétophone quatre pistes.",
    label: "ARCHIVES SONORES",
    year: "2025",
    readTime: "7 MIN",
    freq: [146.83, 220, 261.63, 392],
    gradient: "linear-gradient(135deg, #2b2118 0%, #6f4e37 55%, #d9b99b 100%)",
    content: [
      "Retrouvées dans un grenier normand, ces cassettes enregistrées au milieu des années 1980 révèlent une expérimentatrice solitaire fascinée par les boucles de bande.",
      "Le souffle du ruban magnétique fait partie intégrante de la composition, offrant une chaleur organique impossible à reproduire numériquement."
    ]
  },
  {
    id: 5,
    category: "post-punk",
    categoryLabel: "POST-PUNK & EXPÉRIMENTAL",
    artist: "NOUVELLE VAGUE NOIRE",
    title: "Signal Faible",
    subtitle: "Guitare préparée, synthétiseurs FM et tension rythmique.",
    label: "INDÉPENDANT",
    year: "2026",
    readTime: "5 MIN",
    freq: [110, 130.81, 164.81, 220],
    gradient: "linear-gradient(135deg, #18181a 0%, #4a1c1c 60%, #c93b2b 100%)",
    content: [
      "Un manifeste sonore minimaliste où chaque instrument occupe une bande de fréquence chirurgicale.",
      "Signal Faible confirme la vitalité des micro-labels européens qui publient hors des circuits commerciaux traditionnels."
    ]
  }
];

const playlistsData = [
  {
    num: "MIX 01",
    title: "Insomnie Méditerranéenne",
    desc: "60 minutes d'ambient, de field recording nocturne et de piano préparé.",
    duration: "58:14",
    articleIndex: 0
  },
  {
    num: "MIX 02",
    title: "Usines & Béton Froid",
    desc: "Sélection post-punk, coldwave européenne et boîtes à rythmes analogiques.",
    duration: "44:30",
    articleIndex: 1
  },
  {
    num: "MIX 03",
    title: "Souffle & Bois",
    desc: "Jazz modal contemporain, improvisations acoustiques et musiques spirituelles.",
    duration: "63:05",
    articleIndex: 2
  }
];

const agendaData = [
  { date: "12 DÉC. 2026", event: "Écoute collective & débat : L'espace sonore urbain", venue: "Villa Arson — Nice", city: "Nice", status: "ENTRÉE LIBRE" },
  { date: "19 DÉC. 2026", event: "Béton Brut + Signal Faible (Live)", venue: "Le Stockfish — Nice", city: "Nice", status: "8€ / ÉTUDIANT 5€" },
  { date: "14 JAN. 2027", event: "Nuit Ambient & Archives Magnétiques", venue: "La Station — Gare des Mines", city: "Paris", status: "COMPLET" },
  { date: "28 JAN. 2027", event: "Sub-Littoral Sound System", venue: "Friche la Belle de Mai", city: "Marseille", status: "PRÉVENTES" }
];

/* =========================================================
   GESTION DU THÈME (MODE NUIT / MODE PAPIER)
   ========================================================= */
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  const next = current === "dark" ? "paper" : "dark";
  html.setAttribute("data-theme", next);
  themeLabel.textContent = next === "dark" ? "MODE PAPIER" : "MODE NUIT";
});

/* =========================================================
   SYNTHÉTISEUR AMBIENT (WEB AUDIO API) & LECTEUR
   ========================================================= */
let audioCtx = null;
let activeOscillators = [];
let isPlaying = false;
let currentTrackIndex = 0;
let progressInterval = null;
let progressSeconds = 0;
const totalDurationSeconds = 222;

const vinylContainer = document.getElementById("vinylContainer");
const visualizerBar = document.getElementById("visualizerBar");
const heroPlayBtn = document.getElementById("heroPlayBtn");
const heroPlayIcon = document.getElementById("heroPlayIcon");
const heroPlayText = document.getElementById("heroPlayText");
const dockPlayBtn = document.getElementById("dockPlayBtn");
const dockDisc = document.getElementById("dockDisc");
const dockTitle = document.getElementById("dockTitle");
const dockCategory = document.getElementById("dockCategory");
const progressFill = document.getElementById("progressFill");
const currentTimeEl = document.getElementById("currentTime");

function startAmbientSynth(freqs) {
  stopAmbientSynth();
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 1.5);
  masterGain.connect(audioCtx.destination);

  freqs.forEach((f, idx) => {
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = idx % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(f, audioCtx.currentTime);
    oscGain.gain.setValueAtTime(0.25 / (idx + 1), audioCtx.currentTime);
    osc.connect(oscGain);
    oscGain.connect(masterGain);
    osc.start();
    activeOscillators.push({ osc, masterGain });
  });
}

function stopAmbientSynth() {
  activeOscillators.forEach(({ osc, masterGain }) => {
    try {
      masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
      setTimeout(() => osc.stop(), 420);
    } catch (e) {}
  });
  activeOscillators = [];
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function playTrack(index) {
  currentTrackIndex = index;
  const track = articlesData[index];
  isPlaying = true;
  progressSeconds = 0;

  dockCategory.textContent = track.categoryLabel;
  dockTitle.textContent = `${track.title} — ${track.artist}`;
  dockPlayBtn.textContent = "❚❚";
  dockDisc.classList.add("spinning");

  vinylContainer.classList.add("playing");
  visualizerBar.classList.add("active");
  heroPlayIcon.textContent = "❚❚";
  heroPlayText.textContent = "Pause (Synthèse sonore active)";

  startAmbientSynth(track.freq);

  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    if (!isPlaying) return;
    progressSeconds = (progressSeconds + 1) % totalDurationSeconds;
    currentTimeEl.textContent = formatTime(progressSeconds);
    progressFill.style.width = `${(progressSeconds / totalDurationSeconds) * 100}%`;
  }, 1000);
}

function togglePlay() {
  if (isPlaying) {
    isPlaying = false;
    stopAmbientSynth();
    dockPlayBtn.textContent = "▶";
    dockDisc.classList.remove("spinning");
    vinylContainer.classList.remove("playing");
    visualizerBar.classList.remove("active");
    heroPlayIcon.textContent = "▶";
    heroPlayText.textContent = "Écouter la capsule sonore (Ambient)";
  } else {
    playTrack(currentTrackIndex);
  }
}

vinylContainer.addEventListener("click", togglePlay);
heroPlayBtn.addEventListener("click", togglePlay);
dockPlayBtn.addEventListener("click", togglePlay);

document.getElementById("prevTrackBtn").addEventListener("click", () => {
  const prev = (currentTrackIndex - 1 + articlesData.length) % articlesData.length;
  playTrack(prev);
});

document.getElementById("nextTrackBtn").addEventListener("click", () => {
  const next = (currentTrackIndex + 1) % articlesData.length;
  playTrack(next);
});

document.getElementById("progressBar").addEventListener("click", (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  progressSeconds = Math.floor(ratio * totalDurationSeconds);
  currentTimeEl.textContent = formatTime(progressSeconds);
  progressFill.style.width = `${ratio * 100}%`;
});

/* =========================================================
   RENDU DES CHRONIQUES & FILTRES
   ========================================================= */
const articlesGrid = document.getElementById("articlesGrid");

function renderArticles(filter = "all") {
  const filtered = filter === "all"
    ? articlesData
    : articlesData.filter(a => a.category === filter);

  articlesGrid.innerHTML = filtered.map(article => `
    <article class="article-card">
      <div class="card-cover" style="background: ${article.gradient};">
        <span class="card-badge">${article.categoryLabel}</span>
        <button class="card-play-overlay" onclick="playTrack(${article.id})" title="Écouter l'ambiance sonore">▶</button>
      </div>
      <div class="card-body">
        <p class="card-meta">${article.artist} • ${article.label} (${article.year})</p>
        <h3 class="card-title">${article.title}</h3>
        <p class="card-excerpt">${article.subtitle}</p>
        <div class="card-footer">
          <span>LECTURE : ${article.readTime}</span>
          <button class="read-link" onclick="openArticleModal(${article.id})">Lire la chronique ↗</button>
        </div>
      </div>
    </article>
  `).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderArticles(btn.dataset.filter);
  });
});

/* =========================================================
   RENDU DES PLAYLISTS & AGENDA
   ========================================================= */
function renderPlaylists() {
  const grid = document.getElementById("playlistsGrid");
  grid.innerHTML = playlistsData.map(pl => `
    <div class="playlist-card">
      <div>
        <span class="playlist-num">${pl.num} — DURÉE ${pl.duration}</span>
        <h3 class="playlist-title">${pl.title}</h3>
        <p class="playlist-desc">${pl.desc}</p>
      </div>
      <button class="btn-secondary" onclick="playTrack(${pl.articleIndex})">
        ▶ Lancer la sélection
      </button>
    </div>
  `).join("");
}

function renderAgenda(city = "all") {
  const list = document.getElementById("agendaList");
  const filtered = city === "all"
    ? agendaData
    : agendaData.filter(item => item.city === city);

  list.innerHTML = filtered.map(item => `
    <div class="agenda-row">
      <span class="agenda-date">${item.date}</span>
      <div class="agenda-event">
        <strong>${item.event}</strong>
        <span>${item.city}</span>
      </div>
      <span class="agenda-venue">${item.venue}</span>
      <span class="agenda-status">${item.status}</span>
    </div>
  `).join("");
}

document.querySelectorAll(".city-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".city-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderAgenda(btn.dataset.city);
  });
});

/* =========================================================
   MODALE DE LECTURE D'ARTICLE
   ========================================================= */
const articleModal = document.getElementById("articleModal");
let modalArticleIndex = 0;

function openArticleModal(index) {
  modalArticleIndex = index;
  const article = articlesData[index];

  document.getElementById("modalCat").textContent = article.categoryLabel;
  document.getElementById("modalCover").style.background = article.gradient;
  document.getElementById("modalTitle").textContent = `${article.artist} — ${article.title}`;
  document.getElementById("modalSubtitle").textContent = article.subtitle;
  document.getElementById("modalMeta").textContent = `LABEL : ${article.label} • ANNÉE : ${article.year} • TEMPS DE LECTURE : ${article.readTime}`;
  document.getElementById("modalContent").innerHTML = article.content.map(p => `<p>${p}</p>`).join("");

  articleModal.classList.add("open");
  articleModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeArticleModal() {
  articleModal.classList.remove("open");
  articleModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("closeModalBtn").addEventListener("click", closeArticleModal);

articleModal.addEventListener("click", (e) => {
  if (e.target === articleModal) closeArticleModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && articleModal.classList.contains("open")) {
    closeArticleModal();
  }
});

document.getElementById("modalPlayArticle").addEventListener("click", () => {
  playTrack(modalArticleIndex);
});

document.getElementById("modalPrevArticle").addEventListener("click", () => {
  const prev = (modalArticleIndex - 1 + articlesData.length) % articlesData.length;
  openArticleModal(prev);
});

document.getElementById("modalNextArticle").addEventListener("click", () => {
  const next = (modalArticleIndex + 1) % articlesData.length;
  openArticleModal(next);
});

/* =========================================================
   INITIALISATION
   ========================================================= */
renderArticles();
renderPlaylists();
renderAgenda();

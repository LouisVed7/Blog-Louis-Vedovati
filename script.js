/* =========================================================
   DONNÉES DES CHRONIQUES & PLAYLISTS
   ========================================================= */
const articlesData = [
  {
    id: 0,
    category: "ambient",
    categoryLabel: "AMBIENT & FIELD RECORDING",
    artist: "KLEIN / VEDOVATI",
    title: "Études pour Béton & Mer",
    subtitle: "Enregistrements de terrain sur le littoral et nappes analogiques.",
    label: "AUTO-ÉDITION / SILLON",
    year: "2026",
    readTime: "8 MIN",
    freq: [110, 164.81, 220, 329.63],
    gradient: "linear-gradient(135deg, #1b1d24 0%, #8c2310 55%, #e84c2b 100%)",
    content: [
      "Enregistrer la côte la nuit demande d'accepter l'imperfection du vent, le clapotis contre les rochers et le bourdonnement lointain des moteurs. Plutôt que de lisser ces bruits, ce projet en fait le socle même de la composition.",
      "À l'aide d'un micro de terrain et d'un synthétiseur analogique, chaque pièce met en relation un lieu précis et une texture harmonique lente.",
      "L'écoute devient alors une façon d'habiter autrement l'espace urbain et maritime, en prêtant attention à ce qui passe d'ordinaire inaperçu."
    ]
  },
  {
    id: 1,
    category: "post-punk",
    categoryLabel: "POST-PUNK & COLDWAVE",
    artist: "BÉTON BRUT",
    title: "Lignes de Fuite",
    subtitle: "Boîtes à rythmes sèches et textes parlés au ras du réel.",
    label: "DISQUES DU SOUS-SOL",
    year: "2026",
    readTime: "5 MIN",
    freq: [98, 146.83, 196, 293.66],
    gradient: "linear-gradient(135deg, #111113 0%, #3a3a40 60%, #7d7970 100%)",
    content: [
      "Une nouvelle vague de projets indépendants revendique une esthétique post-punk directe, sans fioritures, portée par des lignes de basse tendues et une parole poétique.",
      "L'album capte les tensions de la vie étudiante et urbaine, tout en affirmant l'importance des espaces culturels accessibles et indépendants."
    ]
  },
  {
    id: 2,
    category: "jazz",
    categoryLabel: "JAZZ MODAL & SPIRITUEL",
    artist: "QUARTET HORIZON",
    title: "Mémoires d'Évreux à Gênes",
    subtitle: "Contrebasse, cuivres et improvisations ouvertes.",
    label: "ARCHIVE LIBRE",
    year: "2025",
    readTime: "6 MIN",
    freq: [130.81, 196, 246.94, 329.63],
    gradient: "linear-gradient(135deg, #1f2421 0%, #3c5a47 55%, #b89f6d 100%)",
    content: [
      "Enregistré dans une salle à l'acoustique vivante, ce disque laisse respirer chaque silence entre deux phrases musicales.",
      "Entre filiation jazz modal et échos méditerranéens, l'ensemble privilégie l'écoute collective plutôt que la virtuosité."
    ]
  },
  {
    id: 3,
    category: "dub",
    categoryLabel: "ÉLECTRONIQUE & DUB",
    artist: "SUB-LITTORAL",
    title: "Basses Fréquences",
    subtitle: "Réverbérations analogiques et basses profondes.",
    label: "KILOHERTZ RECORDS",
    year: "2026",
    readTime: "4 MIN",
    freq: [82.41, 123.47, 164.81, 246.94],
    gradient: "linear-gradient(135deg, #0d1321 0%, #1d2d44 55%, #e84c2b 100%)",
    content: [
      "Le dub offre une leçon durable sur la profondeur de champ : ce qui compte n'est pas seulement la note jouée, mais la façon dont elle résonne dans l'espace.",
      "Sub-Littoral transpose cette approche à l'électronique contemporaine avec un sens aigu des timbres graves."
    ]
  },
  {
    id: 4,
    category: "ambient",
    categoryLabel: "AMBIENT & ARCHIVES",
    artist: "CLARA VANCE",
    title: "Bandes Magnétiques 1984",
    subtitle: "Boucles de cassettes et chaleur de bande.",
    label: "ARCHIVES SONORES",
    year: "2025",
    readTime: "7 MIN",
    freq: [146.83, 220, 261.63, 392],
    gradient: "linear-gradient(135deg, #2b2118 0%, #6f4e37 55%, #d9b99b 100%)",
    content: [
      "Les enregistrements sur bande gardent la trace physique du temps et de la manipulation manuelle.",
      "Ces pièces retrouvées rappellent la richesse des expérimentations réalisées hors des studios commerciaux."
    ]
  },
  {
    id: 5,
    category: "dub",
    categoryLabel: "JAZZ-FUNK & AFROBEAT",
    artist: "ELECTRIC CIRCUS",
    title: "Rites",
    subtitle: "Jazz-funk cinématique, claviers seventies et échos dub : le deuxième album du quintet turinois.",
    label: "KILLER GROOVE RECORDS",
    year: "2026",
    readTime: "4 MIN",
    freq: [98, 146.83, 196, 261.63],
    gradient: "linear-gradient(135deg, #161418 0%, #7a2819 55%, #d99b26 100%)",
    content: [
      "Avec Rites, le quintet turinois Electric Circus livre une sortie de fin d'année qui tombe exactement dans l'axe de SILLON : un disque indépendant, pensé comme une traversée instrumentale plutôt que comme une suite de singles calibrés.",
      "Publié le 27 novembre 2026 chez Killer Groove Records, ce deuxième album prolonge l'histoire du groupe — déjà marquée par Canicola (2018) et des explorations liées aux musiques d'Afrique de l'Ouest — en assumant pleinement une écriture cinématographique.",
      "De Smasher à High Fever ou Ogres, la tension repose sur l'équilibre entre la matière brute et le cadre : claviers tournoyants, pulsations jazz-funk seventies, afrobeat et échos dub qui creusent la profondeur de champ.",
      "Sur Peter comme sur le final avec Azazel, Rites mise sur la circulation entre textures organiques et synthés vintage, offrant une écoute continue qui tient autant du disque de salon que de la bande originale imaginaire."
    ]
  }
];

const playlistsData = [
  { num: "MIX 01", title: "Insomnie Méditerranéenne", desc: "Ambient, paysages sonores et nappes lentes.", duration: "58:14", articleIndex: 0 },
  { num: "MIX 02", title: "Usines & Béton Froid", desc: "Post-punk, tensions rythmiques et guitares sèches.", duration: "44:30", articleIndex: 1 },
  { num: "MIX 03", title: "Souffle & Bois", desc: "Improvisations acoustiques et jazz modal.", duration: "63:05", articleIndex: 2 }
];

/* =========================================================
   THÈME (MODE NUIT / MODE JOUR)
   ========================================================= */
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("sillon-theme", theme);
  if (themeLabel) {
    themeLabel.textContent = theme === "dark" ? "MODE JOUR" : "MODE NUIT";
  }
}

const savedTheme = localStorage.getItem("sillon-theme") || "dark";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "paper" : "dark");
  });
}

/* =========================================================
   LECTEUR AUDIO & SYNTHÉTISEUR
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
  masterGain.gain.exponentialRampToValueAtTime(0.07, audioCtx.currentTime + 1.4);
  masterGain.connect(audioCtx.destination);

  freqs.forEach((f, idx) => {
    const osc = audioCtx.createOscillator();
    const oscGain = audioCtx.createGain();
    osc.type = idx % 2 === 0 ? "sine" : "triangle";
    osc.frequency.setValueAtTime(f, audioCtx.currentTime);
    oscGain.gain.setValueAtTime(0.22 / (idx + 1), audioCtx.currentTime);
    osc.connect(oscGain);
    oscGain.connect(masterGain);
    osc.start();
    activeOscillators.push({ osc, masterGain });
  });
}

function stopAmbientSynth() {
  activeOscillators.forEach(({ osc, masterGain }) => {
    try {
      if (audioCtx) {
        masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
      }
      setTimeout(() => osc.stop(), 380);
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

  if (dockCategory) dockCategory.textContent = track.categoryLabel;
  if (dockTitle) dockTitle.textContent = `${track.title} — ${track.artist}`;
  if (dockPlayBtn) dockPlayBtn.textContent = "❚❚";
  if (dockDisc) dockDisc.classList.add("spinning");

  if (vinylContainer) vinylContainer.classList.add("playing");
  if (visualizerBar) visualizerBar.classList.add("active");
  if (heroPlayIcon) heroPlayIcon.textContent = "❚❚";
  if (heroPlayText) heroPlayText.textContent = "Pause (Lecture active)";

  startAmbientSynth(track.freq);

  clearInterval(progressInterval);
  progressInterval = setInterval(() => {
    if (!isPlaying) return;
    progressSeconds = (progressSeconds + 1) % totalDurationSeconds;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(progressSeconds);
    if (progressFill) progressFill.style.width = `${(progressSeconds / totalDurationSeconds) * 100}%`;
  }, 1000);
}

function togglePlay() {
  if (isPlaying) {
    isPlaying = false;
    stopAmbientSynth();
    if (dockPlayBtn) dockPlayBtn.textContent = "▶";
    if (dockDisc) dockDisc.classList.remove("spinning");
    if (vinylContainer) vinylContainer.classList.remove("playing");
    if (visualizerBar) visualizerBar.classList.remove("active");
    if (heroPlayIcon) heroPlayIcon.textContent = "▶";
    if (heroPlayText) heroPlayText.textContent = "Écouter la nappe sonore";
  } else {
    playTrack(currentTrackIndex);
  }
}

if (vinylContainer) vinylContainer.addEventListener("click", togglePlay);
if (heroPlayBtn) heroPlayBtn.addEventListener("click", togglePlay);
if (dockPlayBtn) dockPlayBtn.addEventListener("click", togglePlay);

const prevTrackBtn = document.getElementById("prevTrackBtn");
const nextTrackBtn = document.getElementById("nextTrackBtn");
const progressBar = document.getElementById("progressBar");

if (prevTrackBtn) {
  prevTrackBtn.addEventListener("click", () => {
    playTrack((currentTrackIndex - 1 + articlesData.length) % articlesData.length);
  });
}

if (nextTrackBtn) {
  nextTrackBtn.addEventListener("click", () => {
    playTrack((currentTrackIndex + 1) % articlesData.length);
  });
}

if (progressBar) {
  progressBar.addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    progressSeconds = Math.floor(ratio * totalDurationSeconds);
    if (currentTimeEl) currentTimeEl.textContent = formatTime(progressSeconds);
    if (progressFill) progressFill.style.width = `${ratio * 100}%`;
  });
}

/* =========================================================
   RENDU SUR INDEX.HTML (CHRONIQUES & PLAYLISTS)
   ========================================================= */
const articlesGrid = document.getElementById("articlesGrid");

function renderArticles(filter = "all") {
  if (!articlesGrid) return;
  const filtered = filter === "all"
    ? articlesData
    : articlesData.filter(a => a.category === filter);

  articlesGrid.innerHTML = filtered.map(article => `
    <article class="article-card">
      <div class="card-cover" style="background: ${article.gradient};">
        <span class="card-badge">${article.categoryLabel}</span>
        <button class="card-play-overlay" onclick="playTrack(${article.id})" title="Écouter l'extrait">▶</button>
      </div>
      <div class="card-body">
        <p class="card-meta">${article.artist} • ${article.label} (${article.year})</p>
        <h3 class="card-title">${article.title}</h3>
        <p class="card-excerpt">${article.subtitle}</p>
        <div class="card-footer">
          <span>LECTURE : ${article.readTime}</span>
          <a href="chronique.html?id=${article.id}" class="read-page-link">Lire la page →</a>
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

function renderPlaylists() {
  const grid = document.getElementById("playlistsGrid");
  if (!grid) return;
  grid.innerHTML = playlistsData.map(pl => `
    <div class="playlist-card">
      <div>
        <span class="playlist-num">${pl.num} — DURÉE ${pl.duration}</span>
        <h3 class="playlist-title">${pl.title}</h3>
        <p class="playlist-desc">${pl.desc}</p>
      </div>
      <button class="btn-secondary" onclick="playTrack(${pl.articleIndex})">▶ Lancer l'écoute</button>
    </div>
  `).join("");
}

/* =========================================================
   ONGLETS & SOUS-ONGLETS DE LA SECTION "À PROPOS"
   ========================================================= */
document.querySelectorAll(".about-tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".about-tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".about-panel").forEach(p => p.classList.remove("active"));

    btn.classList.add("active");
    const targetPanel = document.getElementById(`tab-${btn.dataset.mainTab}`);
    if (targetPanel) targetPanel.classList.add("active");

    if (btn.dataset.mainTab === "qui-se-cache") {
      const hasActiveSub = document.querySelector(".subtab-btn.active");
      if (!hasActiveSub) {
        const firstSubBtn = document.querySelector('.subtab-btn[data-subtab="presentation"]');
        const firstSubContent = document.getElementById("subtab-presentation");
        if (firstSubBtn) {
          firstSubBtn.classList.add("active");
          firstSubBtn.setAttribute("aria-selected", "true");
        }
        if (firstSubContent) firstSubContent.classList.add("active");
      }
    }
  });
});

document.querySelectorAll(".subtab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".subtab-btn").forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".subtab-content").forEach(c => c.classList.remove("active"));

    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const targetSub = document.getElementById(`subtab-${btn.dataset.subtab}`);
    if (targetSub) targetSub.classList.add("active");
  });
});

/* =========================================================
   FORMULAIRE NEWSLETTER
   ========================================================= */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");

if (newsletterForm && newsletterEmail && newsletterFeedback) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterEmail.value.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValidEmail) {
      newsletterFeedback.textContent = "Merci de saisir une adresse e-mail valide.";
      newsletterEmail.focus();
      return;
    }

    localStorage.setItem("sillon-newsletter-email", email);
    newsletterFeedback.textContent = `Inscription enregistrée pour ${email}.`;
    newsletterEmail.value = "";
  });
}

/* =========================================================
   RENDU SUR CHRONIQUE.HTML (PAGE DÉDIÉE À UN ARTICLE)
   ========================================================= */
function initSingleArticlePage() {
  const titleEl = document.getElementById("singleTitle");
  if (!titleEl) return;

  const params = new URLSearchParams(window.location.search);
  let id = parseInt(params.get("id"), 10);
  if (isNaN(id) || id < 0 || id >= articlesData.length) id = 0;

  const article = articlesData[id];
  document.title = `${article.title} — SILLON`;

  document.getElementById("singleCat").textContent = article.categoryLabel;
  titleEl.textContent = `${article.artist} — ${article.title}`;
  document.getElementById("singleSubtitle").textContent = article.subtitle;
  document.getElementById("singleMeta").textContent =
    `LABEL : ${article.label} • ANNÉE : ${article.year} • LECTURE : ${article.readTime}`;
  document.getElementById("singleCover").style.background = article.gradient;
  document.getElementById("singleBody").innerHTML =
    article.content.map(p => `<p>${p}</p>`).join("");

  const prevId = (id - 1 + articlesData.length) % articlesData.length;
  const nextId = (id + 1) % articlesData.length;

  const prevLink = document.getElementById("prevArticleLink");
  const nextLink = document.getElementById("nextArticleLink");
  if (prevLink) {
    prevLink.href = `chronique.html?id=${prevId}`;
    prevLink.textContent = `← ${articlesData[prevId].title}`;
  }
  if (nextLink) {
    nextLink.href = `chronique.html?id=${nextId}`;
    nextLink.textContent = `${articlesData[nextId].title} →`;
  }

  const singlePlayBtn = document.getElementById("singlePlayBtn");
  if (singlePlayBtn) {
    singlePlayBtn.addEventListener("click", () => playTrack(id));
  }
}

/* =========================================================
   INTERACTIONS : 3D, CURSEUR, SCROLL & CARTE SONORE
   ========================================================= */
document.addEventListener("mousemove", (e) => {
  const cover = e.target.closest(".card-cover");
  if (!cover) return;

  const rect = cover.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;

  cover.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
});

document.addEventListener("mouseout", (e) => {
  const cover = e.target.closest(".card-cover");
  if (cover) cover.style.transform = "perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)";
});

const cursorEl = document.getElementById("sillonCursor");

if (cursorEl) {
  document.addEventListener("mousemove", (e) => {
    cursorEl.style.left = `${e.clientX}px`;
    cursorEl.style.top = `${e.clientY}px`;

    if (e.target.closest("#vinylContainer")) {
      cursorEl.textContent = isPlaying ? "PAUSE" : "ÉCOUTER";
      cursorEl.classList.add("visible");
    } else if (e.target.closest(".article-card")) {
      cursorEl.textContent = "LIRE →";
      cursorEl.classList.add("visible");
    } else {
      cursorEl.classList.remove("visible");
    }
  });
}

const readProgress = document.getElementById("readProgress");
if (readProgress) {
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop;
    const total = doc.scrollHeight - doc.clientHeight;
    readProgress.style.width = total > 0 ? `${(scrolled / total) * 100}%` : "0%";
  });
}

const stationButtons = document.querySelectorAll(".station-btn");
const soundmapMeta = document.getElementById("soundmapMeta");
const soundmapTitle = document.getElementById("soundmapTitle");
const soundmapDesc = document.getElementById("soundmapDesc");
const soundmapPlayBtn = document.getElementById("soundmapPlayBtn");

let selectedStationIndex = 0;

function updateSoundmapPanel(index) {
  const article = articlesData[index];
  if (!article) return;
  selectedStationIndex = index;

  if (soundmapMeta) {
    soundmapMeta.textContent = `${article.categoryLabel} • ${article.artist} (${article.year})`;
  }
  if (soundmapTitle) soundmapTitle.textContent = article.title;
  if (soundmapDesc) soundmapDesc.textContent = article.subtitle;
}

stationButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    stationButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const idx = parseInt(btn.dataset.station, 10);
    updateSoundmapPanel(idx);
    playTrack(idx);
  });
});

if (soundmapPlayBtn) {
  soundmapPlayBtn.addEventListener("click", () => {
    playTrack(selectedStationIndex);
  });
}

updateSoundmapPanel(0);

/* =========================================================
   INITIALISATION
   ========================================================= */
renderArticles();
renderPlaylists();
initSingleArticlePage();

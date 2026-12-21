/* =========================================================
   DONNÉES DES CHRONIQUES & FAVORIS D'ALBUMS
   ========================================================= */
const YOUTUBE_RITES_PLAYLIST =
  "https://youtube.com/playlist?list=OLAK5uy_mGVKiF-fSEZ9DANdsX2dAzQdQLd1kjSOk&si=oft8Pw0M7p_fmc2z";

const BANDCAMP_RITES_URL = "https://electriccircus3.bandcamp.com/album/rites";

const articlesData = [
  {
    id: 5,
    categories: ["jazz", "funk"],
    categoryLabel: "JAZZ & FUNK",
    artist: "ELECTRIC CIRCUS",
    title: "Rites",
    subtitle: "Jazz-funk cinématique, claviers seventies et échos dub : le deuxième album du quintet turinois.",
    label: "KILLER GROOVE RECORDS",
    year: "2026",
    readTime: "4 MIN",
    freq: [98, 146.83, 196, 261.63],
    coverImage: "images/circus.jpg",
    bannerImage: "images/bandeau_electric_circus_rites_v2.jpg",
    gradient: "linear-gradient(135deg, #161418 0%, #7a2819 55%, #d99b26 100%)",
    youtubeUrl: YOUTUBE_RITES_PLAYLIST,
    content: [
      "Avec Rites, le quintet turinois Electric Circus livre une sortie de fin d'année qui tombe exactement dans l'axe de SILLON : un disque indépendant, pensé comme une traversée instrumentale plutôt que comme une suite de singles calibrés.",
      "Publié le 27 novembre 2026 chez Killer Groove Records, ce deuxième album prolonge l'histoire du groupe — déjà marquée par Canicola (2018) et des explorations liées aux musiques d'Afrique de l'Ouest — en assumant pleinement une écriture cinématographique.",
      "De Smasher à High Fever ou Ogres, la tension repose sur l'équilibre entre la matière brute et le cadre : claviers tournoyants, pulsations jazz-funk seventies, afrobeat et échos dub qui creusent la profondeur de champ.",
      `Sur Peter comme sur le final avec Azazel, Rites mise sur la circulation entre textures organiques et synthés vintage, offrant une écoute continue qui tient autant du disque de salon que de la bande originale imaginaire. L'album est disponible sur <a href="${BANDCAMP_RITES_URL}" target="_blank" rel="noopener noreferrer">Bandcamp</a>.`
    ]
  }
];

const favoriteTracksData = [
  {
    num: "ALBUM RITES",
    title: "Butter Chicken",
    desc: "Electric Circus — morceau favori extrait de Rites.",
    duration: "03:45",
    cover: "images/circus.jpg",
    youtubeUrl: "https://youtu.be/Pt7_6qMivCU?si=g_XS0mqtS7F_GO8z"
  }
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

const visualizerBar = document.getElementById("visualizerBar");
const heroPlayBtn = document.getElementById("heroPlayBtn");
const heroPlayIcon = document.getElementById("heroPlayIcon");
const heroPlayText = document.getElementById("heroPlayText");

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

function playTrack(index) {
  const foundIdx = articlesData.findIndex(a => a.id === index);
  currentTrackIndex = foundIdx >= 0 ? foundIdx : 0;
  const track = articlesData[currentTrackIndex];
  if (!track) return;
  isPlaying = true;

  if (visualizerBar) visualizerBar.classList.add("active");
  if (heroPlayIcon) heroPlayIcon.textContent = "❚❚";
  if (heroPlayText) heroPlayText.textContent = "Pause (Lecture active)";

  startAmbientSynth(track.freq);
}

function togglePlay() {
  if (isPlaying) {
    isPlaying = false;
    stopAmbientSynth();
    if (visualizerBar) visualizerBar.classList.remove("active");
    if (heroPlayIcon) heroPlayIcon.textContent = "▶";
    if (heroPlayText) heroPlayText.textContent = "Écouter la nappe sonore";
  } else {
    playTrack(articlesData[currentTrackIndex]?.id ?? 5);
  }
}

if (heroPlayBtn) heroPlayBtn.addEventListener("click", togglePlay);

/* =========================================================
   RENDU SUR INDEX.HTML (CHRONIQUES & FAVORIS D'ALBUMS)
   ========================================================= */
const articlesGrid = document.getElementById("articlesGrid");
let activeFilter = "all";

function articleMatchesFilter(article, filter) {
  if (filter === "all") return true;
  const cats = Array.isArray(article.categories) ? article.categories : [article.category];
  return cats.includes(filter);
}

function updateFilterCounts() {
  const labels = {
    all: "Tout",
    "post-punk": "Post-Punk",
    jazz: "Jazz",
    funk: "Funk"
  };

  document.querySelectorAll(".filter-btn").forEach(btn => {
    const filter = btn.dataset.filter;
    const count = articlesData.filter(a => articleMatchesFilter(a, filter)).length;
    if (labels[filter]) {
      btn.textContent = `${labels[filter]} (${count})`;
    }
  });
}

function renderArticles(filter = activeFilter) {
  activeFilter = filter;
  updateFilterCounts();
  if (!articlesGrid) return;

  const filtered = articlesData.filter(a => articleMatchesFilter(a, filter));
  articlesGrid.innerHTML = filtered.map(article => `
    <article class="article-card">
      <div class="card-cover" style="background: ${article.gradient};">
        <span class="card-badge">${article.categoryLabel}</span>
        <button class="card-play-overlay" type="button" aria-label="Écouter la nappe de ${article.title}" onclick="playTrack(${article.id})">▶</button>
      </div>
      <div class="card-body">
        <div class="card-meta">${article.artist} • ${article.label} (${article.year})</div>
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
  grid.innerHTML = favoriteTracksData.map(track => `
    <div class="playlist-card">
      <div>
        <img src="${track.cover}" alt="Pochette de ${track.title}" class="playlist-cover">
        <span class="playlist-num">${track.num} — DURÉE ${track.duration}</span>
        <h3 class="playlist-title">${track.title}</h3>
        <p class="playlist-desc">${track.desc}</p>
      </div>
      <a href="${track.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">▶ Lancer l'écoute</a>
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
  const requestedId = parseInt(params.get("id"), 10);
  let idx = articlesData.findIndex(a => a.id === requestedId);
  if (idx < 0) idx = 0;

  const article = articlesData[idx];
  document.title = `${article.title} — SILLON`;

  document.getElementById("singleCat").textContent = article.categoryLabel;
  titleEl.textContent = `${article.artist} — ${article.title}`;
  document.getElementById("singleSubtitle").textContent = article.subtitle;
  document.getElementById("singleMeta").textContent =
    `LABEL : ${article.label} • ANNÉE : ${article.year} • LECTURE : ${article.readTime}`;

  const coverEl = document.getElementById("singleCover");
  if (coverEl) {
    if (article.bannerImage) {
      coverEl.style.background = "none";
      coverEl.innerHTML = `<img src="${article.bannerImage}" alt="Bandeau de ${article.title} par ${article.artist}" class="single-cover-img">`;
    } else {
      coverEl.innerHTML = "";
      coverEl.style.background = article.gradient;
    }
  }

  document.getElementById("singleBody").innerHTML =
    article.content.map(p => `<p>${p}</p>`).join("");

  const prevIdx = (idx - 1 + articlesData.length) % articlesData.length;
  const nextIdx = (idx + 1) % articlesData.length;

  const prevLink = document.getElementById("prevArticleLink");
  const nextLink = document.getElementById("nextArticleLink");
  if (prevLink) {
    prevLink.href = `chronique.html?id=${articlesData[prevIdx].id}`;
    prevLink.textContent = `← ${articlesData[prevIdx].title}`;
  }
  if (nextLink) {
    nextLink.href = `chronique.html?id=${articlesData[nextIdx].id}`;
    nextLink.textContent = `${articlesData[nextIdx].title} →`;
  }

  const singlePlayLink = document.getElementById("singlePlayLink");
  if (singlePlayLink) {
    if (article.youtubeUrl) {
      singlePlayLink.href = article.youtubeUrl;
      singlePlayLink.onclick = null;
    } else {
      singlePlayLink.removeAttribute("target");
      singlePlayLink.href = "#";
      singlePlayLink.onclick = (e) => {
        e.preventDefault();
        playTrack(article.id);
      };
    }
  }
}

/* =========================================================
   SCROLL & NAVIGATION
   ========================================================= */
const readProgress = document.getElementById("readProgress");
if (readProgress) {
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop;
    const total = doc.scrollHeight - doc.clientHeight;
    readProgress.style.width = total > 0 ? `${(scrolled / total) * 100}%` : "0%";
  });
}

const navLinks = document.querySelectorAll(".main-nav .nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("#")) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
});

/* =========================================================
   INITIALISATION
   ========================================================= */
renderArticles();
renderPlaylists();
initSingleArticlePage();

const ARTICLES = [
  {
    id: 5,
    title: "Rites",
    subtitle: "Deuxième album du quintet turinois Electric Circus",
    artist: "Electric Circus",
    label: "Killer Groove Records",
    year: 2026,
    category: "jazz",
    tags: ["jazz", "funk"],
    badge: "JAZZ & FUNK",
    readTime: 4,
    date: "19 décembre 2026",
    coverImage: "images/bandeau_rites_860x412@2x.jpg",
    detailImage: "images/bandeau_rites_860x412@2x.jpg",
    playUrl: "https://youtube.com/playlist?list=OLAK5uy_mGVKiF-fSEZ9DANdsX2dAzQdQLd1kjSOk&si=oft8Pw0M7p_fmc2z",
    bandcampUrl: "https://electriccircus.bandcamp.com",
    excerpt: "Jazz-funk cinématique, claviers seventies et échos dub : le deuxième album du quintet turinois.",
    body: [
      "Avec Rites, Electric Circus prolonge une écriture collective où les cuivres et les claviers analogiques dialoguent avec une rythmique sèche, taillée pour l’écoute attentive.",
      "Plutôt que de multiplier les effets de rupture, le disque travaille la tension du sillon : motifs répétitifs, respirations dub et un sens du cadre cinématographique qui donne à chaque morceau une vraie présence spatiale."
    ]
  }
];

const PLAYLISTS = [
  {
    num: "01",
    title: "Mutual Convenience",
    artist: "Electric Circus",
    album: "Rites",
    duration: "04:31",
    cover: "images/circus.jpg",
    desc: "Electric Circus — morceau favori extrait de Rites.",
    url: "https://youtu.be/VHgGfr_US8s?si=SRzj4Wciqacov0XH"
  }
];

/* Thème */
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(theme) {
  const mode = theme === "paper" ? "paper" : "dark";
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("sillon-theme", mode);
  if (themeLabel) {
    themeLabel.textContent = mode === "dark" ? "MODE JOUR" : "MODE NUIT";
  }
}

applyTheme(localStorage.getItem("sillon-theme") || document.documentElement.getAttribute("data-theme") || "dark");

themeToggle?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "paper" : "dark");
});

/* Nappe sonore (Web Audio API) */
let audioCtx = null;
let isSynthPlaying = false;
const heroPlayBtn = document.getElementById("heroPlayBtn");
const heroPlayIcon = document.getElementById("heroPlayIcon");
const heroPlayText = document.getElementById("heroPlayText");
const vinylContainer = document.getElementById("vinylContainer");
const visualizerBar = document.getElementById("visualizerBar");

function toggleSynth() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = 110;
    gain.gain.value = 0.03;
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    isSynthPlaying = true;
  } else if (isSynthPlaying) {
    audioCtx.suspend();
    isSynthPlaying = false;
  } else {
    audioCtx.resume();
    isSynthPlaying = true;
  }

  if (heroPlayIcon) heroPlayIcon.textContent = isSynthPlaying ? "❚❚" : "▶";
  if (heroPlayText) heroPlayText.textContent = isSynthPlaying ? "Couper la nappe sonore" : "Écouter la nappe sonore";
  vinylContainer?.classList.toggle("playing", isSynthPlaying);
  visualizerBar?.classList.toggle("active", isSynthPlaying);
}

heroPlayBtn?.addEventListener("click", toggleSynth);

/* Chroniques & Filtres (index.html) */
const articlesGrid = document.getElementById("articlesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
let activeFilter = "all";

function updateFilterCounts() {
  const counts = {
    all: ARTICLES.length,
    jazz: ARTICLES.filter((a) => a.tags.includes("jazz")).length,
    funk: ARTICLES.filter((a) => a.tags.includes("funk")).length
  };
  const labels = {
    all: "Tout",
    jazz: "Jazz",
    funk: "Funk"
  };
  filterButtons.forEach((btn) => {
    const key = btn.dataset.filter;
    if (key && key in counts) {
      btn.textContent = `${labels[key]} (${counts[key]})`;
    }
  });
}

function renderArticles() {
  if (!articlesGrid) return;
  const list = activeFilter === "all"
    ? ARTICLES
    : ARTICLES.filter((a) => a.tags.includes(activeFilter));

  articlesGrid.innerHTML = list.map((article) => `
    <article class="article-card">
      <div class="card-cover">
        <span class="card-badge">${article.badge}</span>
        <img src="${article.coverImage}" alt="${article.title} — ${article.artist}" class="card-cover-img">
        <a href="${article.playUrl}" target="_blank" rel="noopener noreferrer" class="card-play-overlay" aria-label="Écouter ${article.title}">▶</a>
      </div>
      <div class="card-body">
        <p class="card-meta">${article.artist} · ${article.label} (${article.year})</p>
        <h3 class="card-title">${article.title}</h3>
        <p class="card-excerpt">${article.excerpt}</p>
        <div class="card-footer">
          <span>LECTURE : ${article.readTime} MIN · AJOUT : ${article.date.toUpperCase()}</span>
          <a href="chronique.html?id=${article.id}" class="read-page-link">Lire la page →</a>
        </div>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    renderArticles();
  });
});

updateFilterCounts();
renderArticles();

/* Sélections (index.html) */
const playlistsGrid = document.getElementById("playlistsGrid");
if (playlistsGrid) {
  playlistsGrid.innerHTML = PLAYLISTS.map((item) => `
    <article class="playlist-card">
      <div>
        <img src="${item.cover}" alt="${item.title} — ${item.artist}" class="playlist-cover">
        <span class="playlist-num">ALBUM ${item.album.toUpperCase()} · DURÉE ${item.duration}</span>
        <h3 class="playlist-title">${item.title}</h3>
        <p class="playlist-desc">${item.desc}</p>
      </div>
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary">▶ Lancer l’écoute</a>
    </article>
  `).join("");
}

/* Onglets & sous-onglets À propos */
document.querySelectorAll(".about-tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.mainTab;
    document.querySelectorAll(".about-tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".about-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${target}`);
    });
  });
});

document.querySelectorAll(".subtab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.subtab;
    document.querySelectorAll(".subtab-btn").forEach((b) => {
      const isSelected = b === btn;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", String(isSelected));
    });
    document.querySelectorAll(".subtab-content").forEach((content) => {
      content.classList.toggle("active", content.id === `subtab-${target}`);
    });
  });
});

/* Newsletter locale */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterFeedback = document.getElementById("newsletterFeedback");

newsletterForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = newsletterEmail?.value.trim() || "";
  if (!email) return;
  localStorage.setItem("sillon-newsletter-email", email);
  if (newsletterFeedback) {
    newsletterFeedback.textContent = `Inscription enregistrée localement pour ${email}.`;
  }
  newsletterForm.reset();
});

/* Page chronique.html */
const singleTitle = document.getElementById("singleTitle");
if (singleTitle) {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 5;
  const article = ARTICLES.find((a) => a.id === id) || ARTICLES[0];

  document.title = `${article.title} — SILLON`;
  const catEl = document.getElementById("singleCat");
  const subEl = document.getElementById("singleSubtitle");
  const metaEl = document.getElementById("singleMeta");
  const coverEl = document.getElementById("singleCover");
  const bodyEl = document.getElementById("singleBody");
  const playLinkEl = document.getElementById("singlePlayLink");
  const bandcampEl = document.getElementById("singleBandcampLink");

  if (catEl) catEl.textContent = article.badge;
  singleTitle.textContent = `${article.artist} — ${article.title}`;
  if (subEl) subEl.textContent = article.subtitle;
  if (metaEl) metaEl.textContent = `${article.label} (${article.year}) · LECTURE : ${article.readTime} MIN · AJOUT : ${article.date.toUpperCase()}`;
  if (coverEl) {
    coverEl.classList.add("single-article-banner");
    coverEl.innerHTML = `<img src="${article.detailImage}" alt="Bandeau ${article.artist} — ${article.title}">`;
  }
  if (playLinkEl) playLinkEl.href = article.playUrl;
  if (bandcampEl) bandcampEl.href = article.bandcampUrl;
  if (bodyEl) bodyEl.innerHTML = article.body.map((p) => `<p>${p}</p>`).join("");
}

/* Barre de progression de lecture */
const readProgress = document.getElementById("readProgress");
if (readProgress) {
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    readProgress.style.width = `${pct}%`;
  }, { passive: true });
}

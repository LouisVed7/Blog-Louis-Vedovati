const RITES_YOUTUBE_URL =
  "https://youtube.com/playlist?list=OLAK5uy_mGVKiF-fSEZ9DANdsX2dAzQdQLd1kjSOk&si=lXFDBxASHCju_qRn";

const ABOUT_SUBTABS = {
  presentation: {
    role: "Chercheur en médias, écriture musicale & aménagements d'usage.",
    text: "À la croisée des sciences de l'information, de la culture indépendante et de l'observation des territoires, je conçois SILLON comme un carnet de travail ouvert."
  },
  pro: {
    role: "Parcours professionnel",
    text: "Médiation culturelle, édition, écriture et projets autour des musiques indépendantes."
  },
  academic: {
    role: "Parcours académique",
    text: "Sciences de l'information et de la communication, analyse des usages et des médias."
  },
  hobbies: {
    role: "Hobbies",
    text: "Chine de vinyles, écoutes longues, archives et photographie."
  }
};

const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = isDark ? "light" : "dark";
    themeToggle.textContent = isDark ? "Mode nuit" : "Mode jour";
  });
}

const filterButtons = document.querySelectorAll(".filters button");
const ritesCard = document.getElementById("chronicleRites");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const filter = btn.dataset.filter;
    const tags = (ritesCard?.dataset.tags || "").split(" ");
    if (ritesCard) {
      ritesCard.style.display = (filter === "all" || tags.includes(filter)) ? "" : "none";
    }
  });
});

const aboutPanel = document.getElementById("aboutPanel");
const teamTemplate = document.getElementById("teamTabTemplate");

function bindSubtabs() {
  const subtabs = aboutPanel?.querySelectorAll(".subtabs button") || [];
  subtabs.forEach((sub) => {
    sub.addEventListener("click", () => {
      subtabs.forEach((b) => b.classList.remove("is-active"));
      sub.classList.add("is-active");
      const entry = ABOUT_SUBTABS[sub.dataset.subtab];
      if (!entry) return;
      const roleEl = document.getElementById("aboutRole");
      const textEl = document.getElementById("aboutText");
      if (roleEl) roleEl.textContent = entry.role;
      if (textEl) textEl.textContent = entry.text;
    });
  });
}

document.querySelectorAll(".tabs button").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    if (!aboutPanel) return;

    if (tab.dataset.tab === "manifesto") {
      aboutPanel.innerHTML = `<p><strong>SILLON</strong> défend une critique musicale lente, attentive aux contextes géographiques, aux pressages indépendants et aux frictions entre archives et création contemporaine.</p><p class="about-muted">Chaque chronique s'accompagne d'une proposition d'écoute synthétique pour penser la texture, l'espace et la durée plutôt que la simple consommation.</p>`;
    } else if (teamTemplate) {
      aboutPanel.replaceChildren(teamTemplate.content.cloneNode(true));
      bindSubtabs();
    }
  });
});

const dialog = document.getElementById("ritesDialog");
const openDialog = () => dialog?.showModal();
document.getElementById("vinylRig")?.addEventListener("click", openDialog);
document.getElementById("ritesBannerTrigger")?.addEventListener("click", openDialog);
document.getElementById("openRitesLink")?.addEventListener("click", (e) => {
  e.preventDefault();
  openDialog();
});
document.getElementById("closeDialog")?.addEventListener("click", () => dialog?.close());

const playBtn = document.getElementById("ritesYoutubePlay");
if (playBtn) {
  playBtn.href = RITES_YOUTUBE_URL;
  playBtn.addEventListener("click", (e) => e.stopPropagation());
}

document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Inscription enregistrée localement pour cette maquette.");
  e.target.reset();
});

const stage = document.getElementById("waveStage");
const canvas = document.getElementById("waveCanvas");
let isPlaying = false;

if (stage && canvas) {
  const ctx = canvas.getContext("2d");
  let pointer = { x: 0.5, y: 0.5, active: false };
  let t = 0;

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener("resize", resize);
  resize();

  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    pointer = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, active: true };
  });
  stage.addEventListener("pointerleave", () => { pointer.active = false; });

  function draw() {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    ctx.clearRect(0, 0, w, h);

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue("--accent").trim() || "#d94324";
    const line = styles.getPropertyValue("--border").trim() || "#c8beae";

    const bars = Math.max(48, Math.floor(w / 14));
    const focusX = pointer.x * w;
    const ampBase = (0.35 + (1 - pointer.y) * 0.65) * (isPlaying ? 1.35 : 1);

    for (let i = 0; i < bars; i++) {
      const x = (i / (bars - 1)) * w;
      const dist = Math.abs(x - focusX) / Math.max(180, w * 0.25);
      const boost = pointer.active ? Math.max(0, 1 - dist) * 1.4 : 0;
      const wave = Math.sin(t * 1.6 + i * 0.22) * 0.5 + 0.5;
      const barH = (16 + wave * 96 * ampBase) * (1 + boost);

      ctx.fillStyle = boost > 0.35 ? accent : line;
      ctx.globalAlpha = boost > 0.35 ? 0.85 : 0.55;
      ctx.fillRect(x - 2, h / 2 - barH / 2, 4, barH);
    }

    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const nx = x / w;
      const y = h / 2 + Math.sin(nx * Math.PI * 4 + t * 2.1) * (18 + (1 - pointer.y) * 34);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    t += 0.025;
    requestAnimationFrame(draw);
  }
  draw();
}

let audioCtx = null;
const synthBtn = document.getElementById("synthToggle");
if (synthBtn) {
  synthBtn.addEventListener("click", () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = 110;
      gain.gain.value = 0.03;
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      isPlaying = true;
      synthBtn.textContent = "❚❚ Couper la nappe sonore";
      return;
    }
    if (isPlaying) {
      audioCtx.suspend();
      isPlaying = false;
      synthBtn.textContent = "▶ Écouter la nappe sonore";
    } else {
      audioCtx.resume();
      isPlaying = true;
      synthBtn.textContent = "❚❚ Couper la nappe sonore";
    }
  });
}

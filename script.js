/* =========================================================
   DONNÉES ÉDITORIALES
   ========================================================= */
const MONTHS_FR = {
  janvier: 0,
  fevrier: 1,
  février: 1,
  mars: 2,
  avril: 3,
  mai: 4,
  juin: 5,
  juillet: 6,
  aout: 7,
  août: 7,
  septembre: 8,
  octobre: 9,
  novembre: 10,
  decembre: 11,
  décembre: 11
};

function parseFrenchDate(dateStr) {
  if (!dateStr) return 0;
  const match = String(dateStr)
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2})\s+([a-zéûô]+)\s+(\d{4})$/);
  if (!match) return 0;
  const day = Number(match[1]);
  const month = MONTHS_FR[match[2]];
  const year = Number(match[3]);
  if (month === undefined) return 0;
  return new Date(year, month, day).getTime();
}

const ARTICLES = [
  {
    id: 1,
    title: "Scandale au Paradis",
    subtitle: "Le 23 octobre 2026, Anaïs Rosso publiait Scandale au Paradis, son premier EP, chez NØ FØRMAT!. Sept titres, une vingtaine de minutes à peine, et une question qui traverse le disque : que faire quand la réalité ne suffit pas ?",
    artist: "Anaïs Rosso",
    label: "NØ FØRMAT!",
    year: 2026,
    category: "pop-alternative",
    tags: ["pop-alternative"],
    badge: "POP ALTERNATIVE",
    readTime: 4,
    date: "24 octobre 2026",
    releaseDate: "23 octobre 2026",
    coverImage: "images/rosso_860x412_2x.jpg",
    sleeveImage: "images/scandaleauparadis.jpeg",
    detailImage: "images/rosso_1500x500.jpg",
    playUrl: "https://youtube.com/playlist?list=OLAK5uy_n5b_uWBvyeSpZsdwMW952Vk_BnYQ2xNCY&si=Vs5br6d_MnKlvlF3",
    externalUrl: "https://www.instagram.com/anais__rosso/",
    externalLabel: "Instagram Anaïs Rosso",
    excerpt: "Sept titres, une vingtaine de minutes chez NØ FØRMAT! : Anaïs Rosso bouscule les paradis factices entre Belleville, héritage et imaginaire.",
    body: [
      "Le 23 octobre 2026, Anaïs Rosso publiait Scandale au Paradis, son premier EP, chez NØ FØRMAT!. Sept titres, une vingtaine de minutes à peine, et une question qui traverse le disque : que faire quand la réalité ne suffit pas ?",
      "Les Colombes, un attachement immédiat — Tout commence avec « Les Colombes ». Dévoilé dès le mois de mars, le morceau ouvre aujourd’hui l’EP et s’impose comme son grand coup de cœur. En quatre minutes, le plus long temps accordé à une chanson sur le disque, on entre dans l’univers d’une artiste qui ne contourne pas les sujets lourds. L’héritage colonial et le déracinement culturel s’invitent dans son écriture, ici comme dans « Oyoki mon appel ? », le titre qui lui succède. Ce choix d’ouverture n’a rien d’anodin. Avant de parler de paradis, Anaïs Rosso rappelle d’où l’on parle, et ce que l’on transporte avec soi quand on cherche sa place.",
      "Un refuge sur les hauteurs de Belleville — Chanteuse, guitariste et performeuse, Anaïs Rosso a pris goût à la scène et à l’imprévu dans les jams parisiennes. Elle a ensuite installé son studio sur les hauteurs de Belleville, refuge suspendu au-dessus de la ville, où est né ce premier disque, produit avec Sutus et Clément Petit. Blues, chanson française, hip-hop, indie, électronique et rythmes afro contemporains s’y croisent sans hiérarchie, portés par un timbre singulier. Une liberté qui trouve logiquement sa place chez NØ FØRMAT!, label indépendant attaché aux voix difficiles à classer. L’artiste raconte d’ailleurs l’avoir repéré il y a des années, bien avant de se lancer dans la musique.",
      "Un paradis à déranger — Le paradis dont il est question promet la paix, l’amour et l’ordre, à une condition : ne rien bousculer. Le scandale, ici, c’est justement d’oser être soi dans ces espaces supposés parfaits. Être présente sans se contenter de faire joli, refuser la voix décorative, mettre le feu aux paradis factices. De « Confidence » à « Asphyxie », puis de « Ziguay » à « Ovni », les titres dessinent une mythologie intime, jusqu’à l’« Interlude au paradis » qui referme le voyage. Un interlude placé à la fin, comme si l’histoire n’était pas terminée.",
      "L’imaginaire comme liberté — Chez Anaïs Rosso, imaginer n’est pas fuir : c’est un acte de liberté. Le paradis n’est plus un décor que l’on reçoit tout fait, mais un lieu que l’on interroge, que l’on abîme un peu et que l’on reconstruit à sa mesure. On referme Scandale au Paradis avec l’envie de revenir à la première piste, et d’attendre la suite. Elle se dessine déjà : après des concerts au Brésil qui ont, selon ses mots, changé la direction de sa vie, l’artiste prévoit d’y enregistrer son premier album, attendu en 2027."
    ]
  },
  {
    id: 2,
    title: "Calla, ou l’art de revenir sans se répéter",
    subtitle: "Le 9 octobre 2026, Calla publiait De Facto, son sixième album, chez Nuevo Leon Recordings, le label de son chanteur et guitariste Aurelio Valle. Dix-neuf ans après Strength In Numbers, le groupe new-yorkais reprend le fil avec une question en toile de fond : comment revenir sans simplement rejouer le passé ?",
    artist: "Calla",
    label: "Nuevo Leon Recordings",
    year: 2026,
    category: "indie-rock",
    tags: ["indie-rock", "slowcore"],
    badge: "INDIE ROCK · SLOWCORE",
    readTime: 3,
    date: "25 novembre 2026",
    releaseDate: "9 octobre 2026",
    coverImage: "images/calla_860x412_2x.jpg",
    sleeveImage: "images/calla.jpg",
    detailImage: "images/calla_1500x500.jpg",
    playUrl: "https://youtube.com/playlist?list=OLAK5uy_kSe39Ku7bkrKNDwijDlhFPEdmRuLPeS1I&si=yT6HCsdJI-qnr2Js",
    externalUrl: "https://callamusic.com/",
    externalLabel: "Site officiel Calla",
    excerpt: "Dix-neuf ans après « Strength In Numbers », Calla signe un retour sombre et théâtral entre glam, americana et reprises audacieuses.",
    body: [
      "Le 9 octobre 2026, Calla publiait De Facto, son sixième album, chez Nuevo Leon Recordings, le label de son chanteur et guitariste Aurelio Valle. Dix-neuf ans après Strength In Numbers, le groupe new-yorkais reprend le fil avec une question en toile de fond : comment revenir sans simplement rejouer le passé ?",
      "Pick Your Battles, le premier signe de réveil — Tout commence avec « Pick Your Battles ». Le morceau, apparu en 2024, ouvre aujourd’hui le disque. Avant l’album, il y a donc eu ce premier signal, suivi de plusieurs titres dévoilés au fil des mois. Calla ne réapparaît pas d’un seul coup : le groupe se rapproche peu à peu, comme une silhouette que l’on reconnaît avant même de distinguer son visage.",
      "Pour celles et ceux qui le suivaient déjà, ces retrouvailles ont un goût particulier. Pour les autres, elles offrent une porte d’entrée vers un univers né bien avant ce nouveau chapitre.",
      "De New York au long silence — Formé à New York en 1997, Calla s’est fait connaître par un rock atmosphérique, avant de se mettre en retrait à partir de 2007. De Facto reste fidèle à cet esprit sombre et enveloppant, mais ne s’y enferme pas. La palette s’élargit vers des touches de glam et d’americana.",
      "Le retour prend ainsi la forme d’un déplacement. L’identité du groupe demeure, tandis que de nouvelles couleurs viennent en modifier les contours.",
      "Des reprises et un pont entre deux époques — Calla s’autorise aussi deux reprises audacieuses. Le groupe s’empare de « Killer On The Rampage » d’Eddy Grant, puis de « Sinnerman », dans une version inspirée par Nina Simone. Deux chansons venues d’ailleurs, qui trouvent leur place dans ce nouveau récit.",
      "Avec « Paralyzed », c’est vers sa propre histoire que la formation se tourne. Le titre est une relecture de « Stand Paralyzed », présent sur l’album de 2007. Ce qui ressemblait à une page refermée redevient une matière à travailler, comme un pont jeté entre les deux époques.",
      "Regarder en arrière, avancer quand même — La pochette installe d’emblée un climat étrange et un peu théâtral. Sur un toit, une photographie en noir et blanc montre un personnage penché vers l’objectif, les mains ouvertes et le regard fixe. Au-dessus de lui, le nom du groupe s’étale en grandes lettres saumon. Le contraste entre l’image ancienne et cette couleur franche attire immédiatement l’œil.",
      "De Facto n’est ni un simple exercice de nostalgie ni une rupture totale. Calla revient avec son identité intacte et l’envie de la déplacer. Ces dix-neuf années ne sont pas effacées : elles donnent du poids à chaque retrouvaille. Une fois le disque terminé, on peut choisir de remonter vers les anciens albums, ou de relancer « Pick Your Battles » pour suivre à nouveau le chemin du retour."
    ]
  },
  {
    id: 3,
    title: "Tonique & Man, le temps de faire le point sans quitter la piste",
    subtitle: "Le 20 novembre 2026, Tonique & Man publiaient Where We’re At, leur deuxième album, chez Tonique Records. Douze titres, un duo français et une question qui traverse le disque : où en est-on, quand la vie change et que l’envie de créer reste là ?",
    artist: "Tonique & Man",
    label: "Tonique Records",
    year: 2026,
    category: "indie-pop",
    tags: ["indie-pop", "soul", "disco"],
    badge: "INDIE POP · SOUL · DISCO",
    readTime: 4,
    date: "27 novembre 2026",
    releaseDate: "20 novembre 2026",
    coverImage: "images/bandeau_tonique_860x412_2x.jpg",
    sleeveImage: "images/WWAT.jpg",
    detailImage: "images/bandeau_tonique_1500x500.jpg",
    playUrl: "https://youtube.com/playlist?list=OLAK5uy_lB0kLJMJnT7BIf2ZJ4inWGjDDqx_PLF8Q&si=Z6VJW-NtsEqMMz1M",
    externalUrl: "https://toniqueandman.com/",
    externalLabel: "Site officiel Tonique & Man",
    excerpt: "Deuxième album chaleureux entre indie pop, soul et soft disco, enregistré au Studio Ferber avec Girl Ultra et Rejjie Snow.",
    body: [
      "Le 20 novembre 2026, Tonique & Man publiaient Where We’re At, leur deuxième album, chez Tonique Records. Douze titres, un duo français et une question qui traverse le disque : où en est-on, quand la vie change et que l’envie de créer reste là ?",
      "Le groove, un terrain familier — Jean Tonique et Mi Man ne tournent pas le dos à ce qui a fait leur signature. L’indie pop, la soul et une disco tout en douceur se croisent dans un album chaleureux, où le groove reste le point de ralliement. On retrouve un duo qui sait faire bouger, mais qui choisit aussi de se raconter un peu plus.",
      "Car Where We’re At laisse place à une écriture plus mûre et plus personnelle. L’efficacité pop n’efface pas les confidences : elle leur offre au contraire un cadre accueillant.",
      "Un tournant dans la vie, un tournant dans l’écriture — Ce mouvement tient aussi à la vie des deux musiciens, tous deux récemment devenus pères. De quoi regarder autrement le chemin parcouru, ce qu’ils ont construit et ce qui les pousse encore à faire de la musique.",
      "Le titre de l’album prend alors tout son sens. Il ne s’agit ni de dresser un bilan définitif ni de tout recommencer, mais de s’arrêter un instant pour dire où l’on se trouve.",
      "Au Studio Ferber, entre claviers et complices — Le disque a été enregistré au mythique Studio Ferber, à Paris. La pochette nous fait entrer dans les coulisses : les deux complices y posent micros ouverts, entourés d’une guitare, de racks de machines et de claviers vintage, parmi lesquels un Juno-60 et un DX7. Une image qui met à l’honneur le plaisir de jouer et de fabriquer les morceaux.",
      "Le duo ouvre aussi sa porte. La chanteuse mexicaine Girl Ultra prête sa voix à « Sometimes », tandis que le rappeur irlandais Rejjie Snow intervient sur « Alien ». Deux rencontres qui apportent de nouvelles textures à l’ensemble. Jean Tonique signe le mixage, et Alex Gopher le mastering.",
      "Danser, et se dire les choses — Annoncé par les singles « All The Feels » et « Your Lovin’ », l’album réunit également « Miracle », « Letting You Go », « FOMO » et « Come And Get It », chargé de refermer le voyage. En un peu moins de quarante minutes, Tonique & Man composent le portrait d’un moment de vie.",
      "Where We’re At ressemble ainsi à un point d’étape : celui d’un duo qui accepte de grandir sans renoncer à la légèreté. La paternité, le chemin parcouru et l’envie de continuer trouvent leur place à côté du groove. Une manière de rappeler que l’on peut se confier et danser en même temps, puis relancer le disque pour prolonger la conversation."
    ]
  },
  {
    id: 4,
    title: "Electric Circus, ou l’art de faire danser les images",
    subtitle: "Le 27 novembre 2026, Electric Circus publiait Rites, son deuxième album, chez Killer Groove Records. Neuf titres, un groupe turinois et une question qui traverse le disque : jusqu’où le groove peut-il nous emmener quand il se met à raconter des histoires ?",
    artist: "Electric Circus",
    label: "Killer Groove Records",
    year: 2026,
    category: "jazz",
    tags: ["jazz", "funk"],
    badge: "JAZZ · FUNK",
    readTime: 4,
    date: "29 novembre 2026",
    releaseDate: "27 novembre 2026",
    coverImage: "images/bandeau_rites_860x412@2x.jpg",
    sleeveImage: "images/circus.jpg",
    detailImage: "images/bandeau_orange_rites_1500x500.jpg",
    playUrl: "https://youtube.com/playlist?list=OLAK5uy_mGVKiF-fSEZ9DANdsX2dAzQdQLd1kjSOk&si=aNr1FizznaxiJgdL",
    externalUrl: "https://www.electriccircus.it/",
    externalLabel: "Site officiel Electric Circus",
    excerpt: "Jazz-funk cinématique, claviers seventies et échos dub : le deuxième album du quintet turinois.",
    body: [
      "Le 27 novembre 2026, Electric Circus publiait Rites, son deuxième album, chez Killer Groove Records. Neuf titres, un groupe turinois et une question qui traverse le disque : jusqu’où le groove peut-il nous emmener quand il se met à raconter des histoires ?",
      "Smasher, une entrée dans la nuit — Tout commence avec « Smasher ». Le morceau ouvre l’album comme une lente virée nocturne, où un groove épais croise des textures de vocodeur. Pas de départ en fanfare : Electric Circus prend le temps d’installer un décor, puis nous invite à y entrer.",
      "Ce goût pour les atmosphères de cinéma donne sa couleur au disque. Les morceaux se présentent comme des scènes, avec leur lumière, leur tension et leurs changements de rythme. On n’écoute pas seulement une formation jouer : on la suit d’un lieu à un autre.",
      "Des jams nocturnes au studio — Avant Rites, il y a eu un premier album, Canicola, une tournée aux États-Unis et l’EP On est ensemble, conçu avec le duo malien Sahel Roots. Autant d’étapes et de rencontres avant de rassembler ici les influences du groupe.",
      "Le nouveau disque est né de jams nocturnes, puis a été enregistré entre Riva del Garda et Turin. L’ossature des morceaux a d’abord été jouée en direct, avant d’être enrichie de synthés, de cuivres et d’arrangements. Une méthode qui laisse deux dimensions cohabiter : l’élan collectif et le soin du détail.",
      "Un voyage sans frontières de genre — Jazz-funk des années 70, afrobeat, psychédélisme : Rites circule entre ces univers sans choisir son camp. « Mutual Convenience » s’ouvre sur une introduction rêveuse avant de basculer dans un afrobeat porté par les cuivres. « High Fever » fait ensuite monter la température, avec un funk inspiré des Meters et teinté d’échos dub.",
      "Pianos électriques vintage, guitares funk, saxophones, percussions et section rythmique solide composent une matière dense, mais toujours tournée vers le mouvement. En clôture, « Azazel » accueille Tom Newton et prolonge cette envie d’ouvrir le cercle à d’autres voix.",
      "Le rite comme expérience collective — Chez Electric Circus, le groove ne sert pas seulement à faire danser. Il relie les musiciens, les influences et les paysages. La pochette semble d’ailleurs le dire à sa manière : des silhouettes serrées les unes contre les autres, traversées de couleurs vives et de lettres qui paraissent danser avec elles.",
      "Avec Rites, le groupe affirme son identité sans s’enfermer dans un genre. Les amateurs de Calibro 35, de BADBADNOTGOOD ou des Heliocentrics devraient y trouver leur compte, comme toutes celles et ceux qui aiment qu’un disque les fasse voyager. Une fois « Azazel » terminé, la tentation est grande de relancer « Smasher » et de repartir dans la nuit."
    ]
  }
];

const ALBUM_FAVORITES = [
  {
    num: "01",
    title: "Mutual Convenience",
    artist: "Electric Circus",
    album: "Rites",
    duration: "04:31",
    cover: "images/circus.jpg",
    desc: "Mutual Convenience, la musique sélection de Rites.",
    url: "https://youtu.be/VHgGfr_US8s?si=dnLyviBbAwBVP_Zn"
  },
  {
    num: "02",
    title: "Can't Stop",
    artist: "Tonique & Man",
    album: "Where We're At",
    duration: "03:17",
    cover: "images/WWAT.jpg",
    desc: "Can't Stop, la musique sélection de Where We're At.",
    url: "https://youtu.be/NYZOIDylznA?si=RLq6Am23rILpSZUz"
  },
  {
    num: "03",
    title: "Midnight Ride",
    artist: "Calla",
    album: "De Facto",
    duration: "03:43",
    cover: "images/calla.jpg",
    desc: "Midnight Ride, la musique sélection de Calla.",
    url: "https://youtu.be/Fj7ptrtSDDw?si=n_7-5EeQZElqcLAP"
  },
  {
    num: "04",
    title: "Les Colombes",
    artist: "Anaïs Rosso",
    album: "Scandale au Paradis",
    duration: "04:00",
    cover: "images/scandaleauparadis.jpeg",
    desc: "Les Colombes, la musique sélection de Scandale au Paradis.",
    url: "https://youtu.be/B_vAjcyMv-E?si=rN6Fe19pugXt37qJ"
  }
];

function getSortedArticlesByPublication() {
  return [...ARTICLES].sort(
    (a, b) =>
      parseFrenchDate(b.date) - parseFrenchDate(a.date) ||
      parseFrenchDate(b.releaseDate) - parseFrenchDate(a.releaseDate) ||
      Number(b.id) - Number(a.id)
  );
}

function getLatestArticle() {
  const ordered = getSortedArticlesByPublication();
  return ordered[0];
}

function getArticlePageUrl(id) {
  const path = window.location.pathname || "";
  const base = path.includes("article.html") ? "article.html" : "chronique.html";
  return `${base}?id=${encodeURIComponent(id)}`;
}

/* =========================================================
   THÈME & COOKIES
   ========================================================= */
function initTheme() {
  const saved = localStorage.getItem("sillon_theme");
  const btn = document.getElementById("themeToggle");
  const label = document.getElementById("themeLabel");

  function applyTheme(theme) {
    if (theme === "paper") {
      document.documentElement.setAttribute("data-theme", "paper");
      if (label) label.textContent = "MODE NUIT";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (label) label.textContent = "MODE JOUR";
    }
    localStorage.setItem("sillon_theme", theme);
  }

  applyTheme(saved === "paper" ? "paper" : "dark");

  btn?.addEventListener("click", () => {
    const isPaper = document.documentElement.getAttribute("data-theme") === "paper";
    applyTheme(isPaper ? "dark" : "paper");
  });
}

function initCookieBanner() {
  const banner = document.getElementById("cookieBanner");
  if (!banner) return;
  const choice = localStorage.getItem("sillon_cookies");
  if (!choice) banner.hidden = false;

  document.getElementById("cookieAccept")?.addEventListener("click", () => {
    localStorage.setItem("sillon_cookies", "accepted");
    banner.hidden = true;
  });

  document.getElementById("cookieDecline")?.addEventListener("click", () => {
    localStorage.setItem("sillon_cookies", "declined");
    banner.hidden = true;
  });
}

/* =========================================================
   BARRE DE LECTURE & SCROLLSPY
   ========================================================= */
function initReadProgress() {
  const bar = document.getElementById("readProgress");
  if (!bar) return;

  window.addEventListener(
    "scroll",
    () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0;
      bar.style.width = `${pct}%`;
    },
    { passive: true }
  );
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link[href*="#"]'));
  if (!navLinks.length) return;

  const sections = navLinks
    .map((link) => {
      const href = link.getAttribute("href") || "";
      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return null;
      const id = href.slice(hashIndex + 1);
      const el = document.getElementById(id);
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  function updateActiveLink() {
    const header = document.querySelector(".site-header");
    const offset = (header ? header.offsetHeight : 68) + 24;
    const scrollPos = window.scrollY + offset;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    let current = null;

    if (atBottom) {
      current = sections[sections.length - 1];
    } else {
      for (const item of sections) {
        if (item.el.offsetTop <= scrollPos) {
          current = item;
        }
      }
    }

    navLinks.forEach((link) => link.classList.remove("active"));
    if (current) {
      current.link.classList.add("active");
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  window.addEventListener("resize", updateActiveLink, { passive: true });
  updateActiveLink();
}

/* =========================================================
   BANDEAU ONDE SONORE INTERACTIF
   ========================================================= */
function initWaveBanner() {
  const waveStage = document.getElementById("waveStage");
  const waveCanvas = document.getElementById("waveCanvas");
  if (!waveStage || !waveCanvas) return;

  const ctx = waveCanvas.getContext("2d");
  if (!ctx) return;

  let pointer = { x: 0.5, y: 0.5, active: false };
  let smoothX = 0.5;
  let smoothY = 0.5;
  let t = 0;

  const resize = () => {
    const rect = waveStage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    waveCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    waveCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener("resize", resize);
  resize();

  waveStage.addEventListener("pointermove", (e) => {
    const r = waveStage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    pointer = {
      x: Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
      y: Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)),
      active: true,
    };
  });
  waveStage.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  function drawWave() {
    const w = waveStage.clientWidth;
    const h = waveStage.clientHeight;
    ctx.clearRect(0, 0, w, h);

    smoothX += (pointer.x - smoothX) * 0.18;
    smoothY += (pointer.y - smoothY) * 0.18;

    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue("--accent").trim() || "#E84C2B";
    const line = styles.getPropertyValue("--border").trim() || "rgba(242,239,233,0.18)";

    const padY = 0;
    const usableH = Math.max(1, h - padY * 2);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.clip();

    const bars = Math.max(40, Math.floor(w / 12));
    const focusX = smoothX * w;
    const heightGain = 0.35 + (1 - smoothY) * 0.65;

    for (let i = 0; i < bars; i++) {
      const x = bars > 1 ? (i / (bars - 1)) * w : w / 2;
      const dist = Math.abs(x - focusX) / Math.max(160, w * 0.25);
      const boost = pointer.active ? Math.max(0, 1 - dist) : 0;

      const wave = Math.sin(t * 1.6 + i * 0.22) * 0.5 + 0.5;
      const rawRatio = (0.2 + wave * 0.58) * heightGain + boost * (0.3 + (1 - smoothY) * 0.35);
      const ratio = Math.min(1, rawRatio);
      const barH = Math.min(usableH, usableH * ratio);
      const barTop = Math.max(padY, h / 2 - barH / 2);

      const isAccent = boost > 0.32;
      ctx.fillStyle = isAccent ? accent : line;
      ctx.globalAlpha = isAccent ? 0.88 : 0.52;
      ctx.fillRect(x - 2, barTop, 4, Math.min(barH, h - padY - barTop));
    }

    ctx.globalAlpha = 0.72;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    const maxWaveAmp = Math.max(0, usableH / 2 - 2);
    const waveAmp = Math.min(maxWaveAmp, usableH * (0.04 + (1 - smoothY) * 0.1));
    for (let x = 0; x <= w; x += 8) {
      const nx = w > 0 ? x / w : 0;
      const rawY = h / 2 + Math.sin(nx * Math.PI * 4 + t * 2.1) * waveAmp;
      const y = Math.max(padY, Math.min(h - padY, rawY));
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    t += 0.020;
    requestAnimationFrame(drawWave);
  }
  drawWave();
}

/* =========================================================
   HERO VINYLE (DERNIER ARTICLE SORTI)
   ========================================================= */
function initHeroVinyl() {
  const featured = getLatestArticle();
  if (!featured) return;

  const sleeveImg = document.getElementById("heroSleeveImage");
  const container = document.getElementById("vinylContainer");
  const viz = document.getElementById("visualizerBar");

  if (sleeveImg && featured.sleeveImage) {
    sleeveImg.src = featured.sleeveImage;
    sleeveImg.alt = `Pochette de ${featured.title} — ${featured.artist}`;
  }
  if (container) {
    container.href = getArticlePageUrl(featured.id);
    container.setAttribute(
      "aria-label",
      `Lire la chronique de ${featured.title} — ${featured.artist}`
    );
  }
  const setText = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };
  setText("vinylLabelTitle", featured.title.toUpperCase());
  setText("vinylLabelSub", featured.artist.toUpperCase());
  setText("vinylCaption", `${featured.artist} — ${featured.title} (${featured.year})`);

  let isSynthPlaying = false;
  const syncVinylState = () => {
    container?.classList.toggle("playing", isSynthPlaying);
    viz?.classList.toggle("active", isSynthPlaying);
  };
  syncVinylState();

  container?.addEventListener("click", (e) => {
    if (!e || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const href = container.getAttribute("href");
    if (!href) return;

    e.preventDefault();
    isSynthPlaying = true;
    syncVinylState();

    window.setTimeout(() => {
      window.location.href = href;
    }, 180);
  });
}

/* =========================================================
   ARTICLES, FILTRES & DÉFILEMENT HORIZONTAL
   ========================================================= */
function enableArticlesWheelScroll() {
  const grid = document.getElementById("articlesGrid");
  if (!grid) return;

  grid.addEventListener(
    "wheel",
    (e) => {
      if (grid.scrollWidth <= grid.clientWidth) return;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        grid.scrollLeft += e.deltaY;
      }
    },
    { passive: false }
  );

  const parent = grid.parentElement;
  if (!parent || parent.querySelector(".articles-nav-arrows")) return;

  const wrapper = document.createElement("div");
  wrapper.className = "articles-carousel-wrap";
  parent.insertBefore(wrapper, grid);
  wrapper.appendChild(grid);

  const nav = document.createElement("div");
  nav.className = "articles-nav-arrows";
  nav.innerHTML = `
    <button type="button" class="btn-secondary articles-prev" aria-label="Articles précédents">←</button>
    <button type="button" class="btn-secondary articles-next" aria-label="Articles suivants">→</button>
  `;
  wrapper.insertBefore(nav, grid);

  const prevBtn = nav.querySelector(".articles-prev");
  const nextBtn = nav.querySelector(".articles-next");
  const step = () => Math.max(360, grid.clientWidth * 0.9);

  const syncArrows = () => {
    const maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
    const hasOverflow = maxScroll > 4;
    if (prevBtn) prevBtn.hidden = !hasOverflow || grid.scrollLeft <= 2;
    if (nextBtn) nextBtn.hidden = !hasOverflow || grid.scrollLeft >= maxScroll - 2;
  };

  prevBtn?.addEventListener("click", () => {
    grid.scrollBy({ left: -step(), behavior: "smooth" });
  });
  nextBtn?.addEventListener("click", () => {
    grid.scrollBy({ left: step(), behavior: "smooth" });
  });

  grid.addEventListener("scroll", syncArrows, { passive: true });
  window.addEventListener("resize", syncArrows, { passive: true });

  const observer = new MutationObserver(syncArrows);
  observer.observe(grid, { childList: true });
  syncArrows();
}

function renderArticles(filter = "all") {
  const grid = document.getElementById("articlesGrid");
  const countEl = document.getElementById("articlesCount");
  if (!grid) return;

  const ordered = getSortedArticlesByPublication();
  const filtered =
    filter === "all"
      ? ordered
      : ordered.filter((a) => a.category === filter || (a.tags && a.tags.includes(filter)));

  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length > 1 ? "articles" : "article"}`;
  }

  grid.classList.toggle("single-result", filtered.length === 1);

  grid.innerHTML = filtered
    .map((article) => {
      const articleUrl = getArticlePageUrl(article.id);
      return `
        <article class="article-card">
          <div class="card-cover">
            <img src="${article.coverImage}" alt="${article.artist} — ${article.title}" loading="lazy" onerror="this.style.opacity='0.15'">
            <span class="card-badge">${article.badge}</span>
            <a class="card-play-overlay" href="${article.playUrl}" target="_blank" rel="noopener noreferrer" aria-label="Écouter ${article.title}">▶</a>
          </div>
          <div class="card-body">
            <div class="card-meta">${article.artist} · ${article.label} (${article.year})</div>
            <h3 class="card-title">${article.title}</h3>
            <p class="card-excerpt">${article.excerpt}</p>
            <div class="card-footer">
              <span>LECTURE · ${article.readTime} MIN · AJOUT · ${article.date.toUpperCase()}</span>
              <a class="read-page-link" href="${articleUrl}">Lire l'article →</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.scrollLeft = 0;
}

function syncFilterBar() {
  const bar = document.getElementById("filterBar");
  if (!bar) return;

  const filters = [
    { key: "all", label: "Tout" },
    { key: "pop-alternative", label: "Pop alternative" },
    { key: "indie-rock", label: "Indie Rock" },
    { key: "slowcore", label: "Slowcore" },
    { key: "indie-pop", label: "Indie Pop" },
    { key: "soul", label: "Soul" },
    { key: "disco", label: "Disco" },
    { key: "jazz", label: "Jazz" },
    { key: "funk", label: "Funk" }
  ];

  const activeFilter = bar.querySelector(".filter-btn.active")?.dataset.filter || "all";

  bar.innerHTML = filters
    .map(({ key, label }) => {
      const total =
        key === "all"
          ? ARTICLES.length
          : ARTICLES.filter((a) => a.category === key || (a.tags && a.tags.includes(key))).length;
      const isActive = key === activeFilter ? " active" : "";
      return `<button type="button" class="filter-btn${isActive}" data-filter="${key}">${label} (${total})</button>`;
    })
    .join("");
}

function initArticleFilters() {
  const bar = document.getElementById("filterBar");
  if (!bar) return;

  syncFilterBar();

  const buttons = bar.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    const filter = (btn.dataset.filter || btn.getAttribute("data-filter") || "all").trim();
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderArticles(filter);
    });
  });
}

/* =========================================================
   SÉLECTIONS / FAVORIS
   ========================================================= */
function renderFavorites() {
  const grid = document.getElementById("playlistsGrid");
  if (!grid) return;

  grid.innerHTML = ALBUM_FAVORITES.map(
    (item) => `
      <article class="playlist-card">
        <div>
          <img class="playlist-cover" src="${item.cover}" alt="${item.title} — ${item.artist}" loading="lazy" onerror="this.style.opacity='0.15'">
          <span class="playlist-num">ALBUM ${item.album.toUpperCase()} · DURÉE ${item.duration}</span>
          <h3 class="playlist-title">${item.title}</h3>
          <p class="playlist-desc">${item.desc}</p>
        </div>
        <a class="btn-secondary" href="${item.url}" target="_blank" rel="noopener noreferrer">▶ Lancer l’écoute</a>
      </article>
    `
  ).join("");
}

/* =========================================================
   À PROPOS & ONGLETS
   ========================================================= */
function initAboutTabs() {
  const tabBtns = document.querySelectorAll(".about-tab-btn");
  const panels = document.querySelectorAll(".about-panel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.aboutTab;
      tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      panels.forEach((p) => p.classList.toggle("active", p.id === `panel-${target}`));
    });
  });

  const subBtns = document.querySelectorAll(".subtab-btn");
  const subContents = document.querySelectorAll(".subtab-content");

  subBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.subtab;
      subBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      subContents.forEach((c) => c.classList.toggle("active", c.id === `subtab-${target}`));
    });
  });
}

/* =========================================================
   NEWSLETTER
   ========================================================= */
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const feedback = document.getElementById("newsletterFeedback");
  if (!form || !emailInput || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;
    feedback.textContent = `Inscription enregistrée pour ${email}.`;
    emailInput.value = "";
  });
}

/* =========================================================
   PAGE CHRONIQUE / ARTICLE INDIVIDUEL
   ========================================================= */
function initSingleArticlePage() {
  const titleEl = document.getElementById("singleArticleTitle");
  if (!titleEl) return;

  const params = new URLSearchParams(window.location.search);
  let rawId = params.get("id");

  if (!rawId && window.location.hash) {
    const hashMatch = window.location.hash.match(/id=(\d+)/);
    if (hashMatch) rawId = hashMatch[1];
  }

  const id = Number(rawId);
  const article =
    Number.isInteger(id) && id > 0
      ? ARTICLES.find((a) => Number(a.id) === id)
      : null;

  if (!article) return;

  document.title = `${article.title} — ${article.artist} | SILLON.`;
  titleEl.textContent = article.title;

  const setText = (idSel, text) => {
    const el = document.getElementById(idSel);
    if (el) el.textContent = text;
  };

  setText("articleCatTag", article.badge);
  setText("singleArticleSubtitle", article.subtitle);
  setText(
    "singleArticleMeta",
    `${article.artist} · ${article.label} (${article.year}) · Ajout · ${article.date} · ${article.readTime} min de lecture`
  );

  const coverWrap = document.getElementById("singleArticleCover");
  if (coverWrap) {
    const imgSrc = article.detailImage || article.coverImage;
    coverWrap.className = `single-article-cover article-cover-${article.id}`;
    coverWrap.innerHTML = `<img src="${imgSrc}" alt="${article.artist} — ${article.title}">`;
  }

  const actionsWrap = document.getElementById("singleArticleActions");
  if (actionsWrap) {
    actionsWrap.innerHTML = `
      <a class="btn-primary" href="${article.playUrl}" target="_blank" rel="noopener noreferrer">▶ Écouter l’EP</a>
      ${
        article.externalUrl
          ? `<a class="btn-secondary" href="${article.externalUrl}" target="_blank" rel="noopener noreferrer">${article.externalLabel || "Lien externe"}</a>`
          : ""
      }
    `;
  }

  const bodyEl = document.getElementById("singleArticleBody");
  if (bodyEl && Array.isArray(article.body)) {
    const paragraphs = article.body.filter((p, idx) => !(idx === 0 && p === article.subtitle));
    bodyEl.innerHTML = paragraphs
      .map((p) => {
        const match = String(p).match(/^([^—]+?)\s+—\s+(.+)$/);
        if (match) {
          return `<h3 class="article-subheading">${match[1].trim()}</h3><p>${match[2].trim()}</p>`;
        }
        return `<p>${p}</p>`;
      })
      .join("");
  }

  const pagerEl = document.getElementById("articlePager");
  if (pagerEl) {
    const ordered = getSortedArticlesByPublication();
    const idx = ordered.findIndex((a) => Number(a.id) === Number(article.id));
    const prev = idx > 0 ? ordered[idx - 1] : null;
    const next = idx < ordered.length - 1 ? ordered[idx + 1] : null;

    pagerEl.innerHTML = `
      <div class="pager-left">
        ${prev ? `<a class="btn-secondary" href="${getArticlePageUrl(prev.id)}">← Article précédent</a>` : `<span></span>`}
      </div>
      <a class="btn-secondary" href="index.html#chroniques">Tous les articles</a>
      <div class="pager-right">
        ${next ? `<a class="btn-secondary" href="${getArticlePageUrl(next.id)}">Article suivant →</a>` : `<span></span>`}
      </div>
    `;
  }
}

/* =========================================================
   INITIALISATION
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initCookieBanner();
  initReadProgress();
  initScrollSpy();
  initWaveBanner();
  initHeroVinyl();
  renderArticles("all");
  enableArticlesWheelScroll();
  initArticleFilters();
  renderFavorites();
  initAboutTabs();
  initNewsletter();
  initSingleArticlePage();
});

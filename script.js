/* Projects shown in the showcase + project.html?id=SLUG
   Flagship projects (Planorwise & SyncroByt) sit first with `featured: true`.
   previewGroups = tabs on the project page, each with its own screenshots. */
const PROJECTS = {
  "planorwise": {
    title: "Planorwise",
    type: "linked",
    featured: true,
    accent: "#a78bfa",
    rgb: "139, 92, 246",
    badge: "Main Developer · Flagship",
    role: "Creator & Main Developer",
    category: "Desktop App · Windows",
    domain: "planorwise.vercel.app",
    tagline: "Flagship Windows study & focus desktop application — floating timer widget, connected flashcard maps, planner grids, real-time study rooms, and deep statistics.",
    languages: ["Electron", "JavaScript", "Node.js", "HTML & CSS", "WebSockets", "Windows Desktop", "Bilingual RTL"],
    image: "planorwise-home.jpg",
    link: "https://planorwise.vercel.app",
    code: "https://github.com/harzhe3n/planorwise",
    body: [
      "Planorwise is my flagship Windows desktop application built for students who want everything they need to plan, focus, and study in one ad-free workspace. As the creator and main developer, I designed, engineered, packaged, and shipped the full desktop suite — from its floating transparent focus timer widget (supporting target stopwatch, countdown, and Pomodoro across 13 customizable themes) to its local-first study architecture where your data stays on your PC.",
      "Inside the app, students organize subjects and upload PDF, Word, and PowerPoint lectures with five-color highlights and inline notes, build spaced-repetition flashcards linked together on an interactive visual card map, track goals cell-by-cell in planner grids that auto-fill from focus time, and join live collaborative study rooms with friends running on a custom-hosted server. Planorwise ships in both English and Kurdish (Sorani) with native right-to-left layout, Excel export, a six-month heatmap, and both installer and portable Windows builds."
    ],
    features: [
      "Flagship Windows 10/11 desktop app (installer & portable builds) built end-to-end as Main Developer",
      "Floating see-through desktop focus timer — target stopwatch, countdown, Pomodoro, and compact mode",
      "13 customizable desktop themes (Violet, Glass, Ocean, Sunset, Neon, Paper and more) in dark & light modes",
      "Subjects & lecture reader for PDF, Word, and PowerPoint with progress rings and per-lecture study time",
      "Five-color highlighting, side-by-side notes, and one-click quoting straight from lecture slides",
      "Spaced-repetition flashcards with an interactive visual Card Map linking related ideas together",
      "Cell-by-cell Planner Grids for courses, habits, and exams — manual fill or auto-filled by focus timer",
      "Live collaborative Study Rooms with friends — real-time shared card maps, notes, plans, focus status & chat",
      "Deep statistics dashboard with daily/weekly/monthly comparisons, streaks, 6-month heatmap, and Excel export",
      "Full English & Kurdish (Sorani) interface with native RTL layout and Pro license key activation"
    ],
    previewGroups: [
      {
        label: "Desktop App",
        items: [
          { image: "planorwise-home.jpg", desc: "Home dashboard — live focus timer, daily task ring, weekly bars, planner and flashcards at a glance." },
          { image: "planorwise-subject.jpg", desc: "Subjects & Lectures — progress rings, PDF/Word/PowerPoint tracking, and instant Continue." },
          { image: "planorwise-cardmap.jpg", desc: "Flashcards & Card Map — drag, flip, and connect flashcards with labelled links on a visual canvas." },
          { image: "planorwise-planner.jpg", desc: "Planner Grids — break exams, courses, and habits into cells filled manually or by your timer." },
          { image: "planorwise-rooms.jpg", desc: "Live Study Rooms — collaborate with friends in real time on shared card maps, notes, plans, and chat." },
          { image: "planorwise-stats.jpg", desc: "Statistics — compare days, weeks, and months by task with streaks, best hours, and a 6-month heatmap." }
        ]
      },
      {
        label: "Floating Widgets",
        items: [
          { image: "planorwise-widget-violet.png", desc: "Violet theme — floating always-on-top desktop focus widget." },
          { image: "planorwise-widget-ocean.png", desc: "Ocean theme — match your desktop with 13 dark and light widget styles." },
          { image: "planorwise-widget-neon.png", desc: "Neon theme — crisp high-contrast timer with adjustable size and transparency." }
        ]
      }
    ]
  },
  "syncrobyt": {
    title: "SyncroByt",
    type: "linked",
    featured: true,
    accent: "#fb7185",
    rgb: "225, 29, 72",
    badge: "Main Developer · Flagship",
    role: "Main Developer",
    category: "Desktop App · Windows & macOS",
    domain: "syncrobyt.com",
    tagline: "Live, click-through synchronized lyrics overlay for Spotify & Apple Music — 19 kinetic & themed styles running natively at ~2% GPU.",
    languages: ["JavaScript", "React", "Desktop Overlay", "Windows & macOS", "Live Audio Sync", "Licensing API"],
    image: "syncrobyt-cover.jpg",
    link: "https://syncrobyt.com",
    code: "",
    body: [
      "SyncroByt is a native live-lyrics desktop overlay application built between VAYNO and AICE in Erbil, Kurdistan — where I served as Main Developer. It automatically hooks into Spotify (Free & Premium) and Apple Music to render synchronized, real-time lyrics floating directly over your desktop, apps, and games without ever blocking mouse clicks.",
      "Engineered for ultra-smooth performance at ~2% GPU usage (auto-pausing when music stops) with a quick Ctrl+Alt+L layer toggle, SyncroByt packs 19 customizable visual styles across Kinetic, Scene, Phone, and Classic categories — complete with native English, Kurdish (کوردی), and Arabic (عربي) typography, full size/font/color/position controls, and a one-time lifetime licensing system with local FIB and Super Qi payment flows."
    ],
    features: [
      "Main Developer — built the desktop overlay, lyric synchronization engine, and web licensing platform",
      "Real-time auto-sync with Spotify (Free & Premium) and Apple Music",
      "100% click-through overlay that never blocks apps or games, with instant Ctrl+Alt+L layer toggle",
      "Ultra-lightweight native performance (~2% GPU) that automatically pauses when music stops",
      "19 customizable visual styles: Kinetic (Depth Zoom, Kinetic Drift, Poster Grid, Lens Pulse), Scenes (Constellation, Code Flow, Luminous Vine, Metro Line, Pixel Run), Phone (Text Thread), and Classic Subtitles",
      "Full customization of size, look, animation timing, fonts, colors, and screen position",
      "Multilingual lyrics and UI support with built-in English, Kurdish (Sorani), and Arabic fonts",
      "One-time lifetime license architecture with account dashboard and FIB / Super Qi payment verification"
    ],
    previewGroups: [
      {
        label: "App Overview",
        items: [
          { image: "syncrobyt-cover.jpg", desc: "SyncroByt desktop control panel — switch between 19 live styles and customize fonts, colors, size, and position." },
          { image: "syncrobyt-constellation.jpg", desc: "Constellation scene — animated starfield lyrics synced live to your track." },
          { image: "syncrobyt-kinetic-drift.jpg", desc: "Kinetic Drift — dynamic typographic motion floating cleanly over your screen." },
          { image: "syncrobyt-code-flow.jpg", desc: "Code Flow — developer-inspired terminal lyric stream overlay." }
        ]
      },
      {
        label: "More Lyric Styles",
        items: [
          { image: "syncrobyt-luminous-vine.jpg", desc: "Luminous Vine — glowing organic animated scene style." },
          { image: "syncrobyt-depth-zoom.jpg", desc: "Depth Zoom — 3D kinetic typography zoom synced to each line." },
          { image: "syncrobyt-poster-grid.jpg", desc: "Poster Grid — editorial grid-based kinetic lyric display." },
          { image: "syncrobyt-movie-subtitle.jpg", desc: "Movie Subtitle — clean cinema-grade subtitle overlay." },
          { image: "syncrobyt-glow.jpg", desc: "Glow — soft luminous classic floating lyrics." }
        ]
      }
    ]
  },
  "shax-store": {
    title: "Shax Store",
    type: "linked",
    accent: "#e2e8f0",
    rgb: "203, 213, 225",
    badge: "Founder · Vayno",
    role: "Founder & Lead Developer",
    category: "E-commerce · Full-Stack",
    domain: "shaxstore.fit",
    tagline: "Complete gym-wear e-commerce platform founded and built end-to-end — multilingual storefront, full admin system, and Telegram order automation.",
    languages: ["MySQL", "HTML", "CSS", "JavaScript", "Server Hosting", "Telegram Bot"],
    image: "Screenshot 2026-09-01 124259.png",
    link: "https://shaxstore.fit",
    code: "",
    body: [
      "Shax Store is my own gym-wear brand and e-commerce platform built for Kurdistan at shaxstore.fit. Shoppers browse categories, pick colors, compare prices and reviews, switch between light and dark themes, and order as guests or registered users in Kurdish, Arabic, or English.",
      "Behind the storefront runs a complete admin system I built and host: products, categories and brand filters, order management with staff assignment, low-stock alerts, a storage module tracking incoming shipments per size with costs and expected profit, per-admin profit analytics, targeted customer notifications, and a Telegram bot that delivers every new order and status update with product photos straight to the team."
    ],
    features: [
      "Founded and led the product end-to-end — vision, hosting, full-stack build, and launch",
      "Responsive storefront with light & dark themes in Kurdish, Arabic, and English",
      "Product search, color swatches, star ratings, reviews, and sorting/brand filters",
      "Admin dashboard with live revenue, profit, cost, customer counts, and stock alerts",
      "Order workflow (pending → processing → shipped → delivered) with staff assignment",
      "Storage module tracking incoming shipments per size, delivery fees, and expected profit",
      "Telegram bot sending every new order and status update automatically with product photos",
      "Targeted customer, sponsor, and admin notifications with live preview",
      "Role-based admin accounts tracking per-admin product additions and profit analytics"
    ],
    previewGroups: [
      {
        label: "Storefront",
        items: [
          { image: "Screenshot 2026-09-01 124259.png", desc: "Home — the live storefront at shaxstore.fit." },
          { image: "shax-store-categories.png", desc: "Shop by category, then browse all products." },
          { image: "shax-store-products.png", desc: "Product grid with colors, prices and sale prices." }
        ]
      },
      {
        label: "Admin Panel",
        items: [
          { image: "shax-dashboard.png", desc: "Dashboard — revenue, profit, cost, orders and stock alerts at a glance." },
          { image: "shax-orders.png", desc: "Orders — filter by status, assign to staff and update in one click." },
          { image: "shax-products.png", desc: "Products — price, stock status and who added each item." },
          { image: "shax-storage.png", desc: "Storage — shipments with cost, delivery and expected profit." },
          { image: "shax-categories.png", desc: "Categories — names in English, Kurdish and Arabic." },
          { image: "shax-filters.png", desc: "Filters — group products cleanly across categories and brands." },
          { image: "shax-notifications.png", desc: "Notifications — send messages to customers, sponsors and admins." },
          { image: "shax-settings.png", desc: "Settings — Telegram bot that delivers every order to the team." }
        ]
      }
    ]
  },
  "xbarber": {
    title: "X Barber",
    type: "linked",
    accent: "#34d399",
    rgb: "16, 185, 129",
    badge: "Founder · Vayno",
    role: "Founder & Lead Developer",
    category: "Booking System · Web & Desktop",
    domain: "xoshawi.com",
    tagline: "Live barbershop booking platform & staff cashier system at xoshawi.com — real-time slots, multi-barber cashier, expenses, and offline Windows app.",
    languages: ["JavaScript", "Node.js", "Electron", "SQLite", "HTML & CSS", "Server Hosting"],
    image: "xbarber-home.png",
    link: "https://xoshawi.com",
    code: "",
    body: [
      "X Barber is a complete booking and shop management system built through Vayno and running live for Xoshawi Studio at xoshawi.com. Customers pick a barber and grab an open time slot in seconds — no account or password required — seeing live open/closed status and each barber's next free time.",
      "Inside the shop, staff manage the day from a unified cashier screen where every barber gets their own live column of time slots, walk-in support, service/product billing, printable history, owner-only expense tracking, backups, and earnings analytics. It works seamlessly in Kurdish, Arabic, and English and also ships as an offline Windows desktop app built with Electron and SQLite."
    ],
    features: [
      "Live online booking website (xoshawi.com) — pick a barber and open slot with zero sign-up friction",
      "Real-time availability synced directly from the shop so taken slots can never be double-booked",
      "Multi-barber Cashier screen with dedicated time-slot columns, walk-ins, and live queue status",
      "Owner dashboard tracking total revenue, earnings per barber, and top services",
      "Printable client & earnings history per barber",
      "Owner-only expenses tracker and automated database backups",
      "Services & products catalog with photos and pricing",
      "Individual barber accounts, working hours, buffer time, and closed-day rules",
      "Kurdish, Arabic, and English support — plus an offline Windows desktop version (Electron + SQLite)"
    ],
    previewGroups: [
      {
        label: "Booking Website",
        items: [
          { image: "xbarber-home.png", desc: "Home — pick your barber and see their next free time." },
          { image: "xbarber-booking.png", desc: "Booking — choose a day and a free slot in seconds." }
        ]
      },
      {
        label: "Staff Panel",
        items: [
          { image: "xbarber-dashboard.png", desc: "Dashboard — total money, money by barber and most popular services." },
          { image: "xbarber-cashier.png", desc: "Cashier — every barber has their own column of time slots." },
          { image: "xbarber-history.png", desc: "History — money earned and clients finished, per barber." },
          { image: "xbarber-expenses.png", desc: "Expenses — what the shop paid, visible only to the owner." },
          { image: "xbarber-catalog.png", desc: "Catalog — services and products with prices." },
          { image: "xbarber-barbers.png", desc: "Barbers — add barbers and give each one a sign-in." },
          { image: "xbarber-settings.png", desc: "Settings — language, shop details, working hours, backups and booking rules." }
        ]
      }
    ]
  },
  "marya-design": {
    title: "Marya Design",
    type: "linked",
    accent: "#818cf8",
    rgb: "99, 102, 241",
    badge: "Vayno Agency",
    role: "Lead Developer · Vayno",
    category: "Online Store · Catalogue",
    domain: "maryadesgin.vercel.app",
    tagline: "Bespoke embroidered-hoodie store with interactive 3D front/back flip viewer, needle-and-thread scroll craft, and one-tap Instagram ordering.",
    languages: ["HTML", "CSS", "JavaScript", "SVG Animation", "Canvas", "Bilingual RTL"],
    image: "marya-og.jpg",
    link: "https://maryadesgin.vercel.app",
    code: "",
    body: [
      "Marya Design is a custom interactive online store and product catalogue crafted at Vayno Agency for an embroidered hoodie brand. Every visual detail celebrates needlework — from a scrolling thread-and-needle progress header to a scroll-driven hoodie showcase that flips smoothly from chest to back embroidery.",
      "Shoppers explore every design with an interactive 3D front/back flip stage, drag gestures, color and size selectors, local wishlist saving, and color filters — then tap once to copy a pre-formatted order message and jump straight into @maryadesign6 on Instagram. Built natively in Kurdish (Sorani, RTL) and English."
    ],
    features: [
      "Interactive 3D front/back hoodie flip viewer with touch swipe and click-to-turn controls",
      "Custom embroidery-hoop SVG stitch loader and live scroll-driven needle progress bar",
      "Scroll-pinned showcase that rotates a featured hoodie from front to back as you scroll",
      "Size & color selectors, saved favorites stored locally, and color/saved catalogue filters",
      "One-tap Instagram order flow that prepares and copies the exact hoodie, size, and color message",
      "Seamless bilingual Kurdish (Sorani RTL) & English experience with animated curtain transition",
      "Ultra-fast vanilla HTML/CSS/JS build deployed live on Vercel"
    ],
    previewGroups: [
      {
        label: "Brand & Catalogue",
        items: [
          { image: "marya-og.jpg", desc: "Marya Design brand mark — custom calligraphic needle-and-thread identity." },
          { image: "marya-aerial-black-back.webp", desc: "Spiderman & Gwen hoodie — full back embroidery shown in the 3D flip viewer." },
          { image: "marya-aerial-black-front.webp", desc: "Matching minimalist chest embroidery view." },
          { image: "marya-folk-white-front.webp", desc: "Folk Motif hoodie — traditional cross-stitch inspired design on white." },
          { image: "marya-folk-white-back.webp", desc: "Full diamond-framed Folk Motif embroidery on the back." }
        ]
      },
      {
        label: "Embroidery Close-Ups",
        items: [
          { image: "marya-detail-stitch.webp", desc: "Close-up red and black cross-stitch texture strip." },
          { image: "marya-detail-aerial.webp", desc: "Fine thread detailing on black fleece." },
          { image: "marya-detail-flag.webp", desc: "Kurdistan flag portrait embroidery close-up." },
          { image: "marya-detail-sunrise.webp", desc: "Minimalist black-line mountain sunrise stitch work." }
        ]
      }
    ]
  }
};

const LEGACY_PROJECT_IDS = {
  "1": "planorwise",
  "2": "syncrobyt",
  "3": "shax-store",
  "4": "xbarber",
  "5": "marya-design"
};

function initImageFallbacks() {
  document.querySelectorAll("#avatar, .thumb img, .detail-thumb img").forEach((img) => {
    const applyFallback = () => {
      if (img.id === "avatar") {
        const fallback = document.createElement("div");
        fallback.className = "avatar-fallback";
        fallback.textContent = "H";
        img.replaceWith(fallback);
      } else {
        const parent = img.closest(".thumb, .detail-thumb");
        if (parent) {
          parent.style.background = "linear-gradient(135deg, #121216 0%, #070709 100%)";
          img.remove();
        }
      }
    };

    if (img.complete && img.naturalWidth === 0) applyFallback();
    else img.addEventListener("error", applyFallback);
  });
}

/* Dynamic skin backdrop switcher (shared by index.html skin changer + project.html) */
let activeBgSlot = "a";
let starfieldSkinPulse = null;

function applyProjectTheme(data, imageOverride, triggerWarp = false) {
  if (!data) return;
  const accent = data.accent || "#a78bfa";
  const rgb = data.rgb || "139, 92, 246";
  document.documentElement.style.setProperty("--skin-accent", accent);
  document.documentElement.style.setProperty("--skin-rgb", rgb);

  const bgA = document.getElementById("skin-bg-a");
  const bgB = document.getElementById("skin-bg-b");
  const bgUrl = imageOverride || data.image;
  if (bgA && bgB && bgUrl) {
    const incoming = activeBgSlot === "a" ? bgB : bgA;
    const outgoing = activeBgSlot === "a" ? bgA : bgB;
    activeBgSlot = activeBgSlot === "a" ? "b" : "a";
    incoming.style.backgroundImage = `url("${encodeURI(bgUrl)}")`;
    incoming.classList.add("is-active");
    outgoing.classList.remove("is-active");
  }

  if (typeof starfieldSkinPulse === "function") {
    const nums = rgb.split(",").map((n) => parseInt(n.trim(), 10));
    starfieldSkinPulse(nums.length === 3 ? nums : null, triggerWarp);
  }
}

/* In-Game Skin Changer / Project Armory Selector (index.html) */
function initSkinSelector() {
  const rail = document.getElementById("skin-rail");
  if (!rail) return;

  const keys = Object.keys(PROJECTS);
  const total = String(keys.length).padStart(2, "0");
  let currentIndex = 0;
  let switchTimer = null;

  const codeEl = document.getElementById("skin-code");
  const badgeEl = document.getElementById("skin-badge");
  const imgEl = document.getElementById("skin-img");
  const mediaWrap = imgEl ? imgEl.closest(".skin-media") : null;
  const shotsWrap = document.getElementById("skin-shots");
  const infoWrap = document.getElementById("skin-info");
  const catEl = document.getElementById("skin-cat");
  const titleEl = document.getElementById("skin-title");
  const roleEl = document.getElementById("skin-role");
  const descEl = document.getElementById("skin-desc");
  const tagsEl = document.getElementById("skin-tags");
  const caseBtn = document.getElementById("skin-case-btn");
  const liveBtn = document.getElementById("skin-live-btn");
  const liveLbl = document.getElementById("skin-live-lbl");

  const slots = [];

  keys.forEach((id, idx) => {
    const p = PROJECTS[id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "skin-slot";
    btn.setAttribute("role", "option");
    btn.style.setProperty("--slot-accent", p.accent || "#d4d8e2");
    btn.style.setProperty("--slot-rgb", p.rgb || "212, 216, 226");

    const thumb = document.createElement("div");
    thumb.className = "slot-thumb";
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.title;
    thumb.appendChild(img);

    const meta = document.createElement("div");
    meta.className = "slot-meta";
    const num = document.createElement("span");
    num.textContent = String(idx + 1).padStart(2, "0");
    meta.appendChild(num);
    if (p.featured) {
      const fl = document.createElement("span");
      fl.className = "slot-flag";
      fl.textContent = "FLAGSHIP";
      meta.appendChild(fl);
    }

    const name = document.createElement("strong");
    name.className = "slot-name";
    name.textContent = p.title;

    const sub = document.createElement("span");
    sub.className = "slot-sub";
    sub.textContent = p.domain || p.category || "";

    btn.appendChild(thumb);
    btn.appendChild(meta);
    btn.appendChild(name);
    btn.appendChild(sub);
    btn.addEventListener("click", () => select(idx, true));
    rail.appendChild(btn);
    slots.push(btn);
  });

  function collectShots(p) {
    const out = [];
    const seen = new Set();
    const push = (src, label) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      out.push({ image: src, desc: label || p.title });
    };
    push(p.image, p.title);
    (p.previewGroups || []).forEach((g) => {
      (g.items || []).forEach((it) => push(it.image, it.desc));
    });
    return out.slice(0, 6);
  }

  function select(idx, animate = true) {
    currentIndex = (idx + keys.length) % keys.length;
    const id = keys[currentIndex];
    const data = PROJECTS[id];

    slots.forEach((s, i) => {
      const active = i === currentIndex;
      s.classList.toggle("is-selected", active);
      s.setAttribute("aria-selected", String(active));
    });

    // Shift the full dynamic background & Star Wars cosmic tint immediately
    applyProjectTheme(data, data.image, animate);

    const paintDetails = () => {
      if (codeEl) codeEl.textContent = `LOADOUT // ${String(currentIndex + 1).padStart(2, "0")} OF ${total}`;
      if (badgeEl) badgeEl.textContent = data.badge || data.role || "";
      if (catEl) catEl.textContent = data.category || "";
      if (titleEl) titleEl.textContent = data.title;
      if (roleEl) roleEl.textContent = data.role || "";
      if (descEl) descEl.textContent = data.tagline || "";

      if (imgEl) {
        imgEl.src = data.image;
        imgEl.alt = `${data.title} preview`;
      }

      if (tagsEl) {
        tagsEl.innerHTML = "";
        (data.languages || []).forEach((lang) => {
          const span = document.createElement("span");
          span.textContent = lang;
          tagsEl.appendChild(span);
        });
      }

      if (caseBtn) caseBtn.href = `project.html?id=${id}`;
      if (liveBtn) {
        if (data.type === "linked" && data.link) {
          liveBtn.href = data.link;
          liveBtn.style.display = "";
          if (liveLbl) liveLbl.textContent = data.domain || "Live Site";
        } else {
          liveBtn.style.display = "none";
        }
      }

      // Render quick sub-shots inside the skin viewer
      if (shotsWrap) {
        shotsWrap.innerHTML = "";
        const shots = collectShots(data);
        shots.forEach((shot, si) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = `skin-shot-btn${si === 0 ? " is-active" : ""}`;
          b.title = shot.desc;
          const im = document.createElement("img");
          im.src = shot.image;
          im.alt = shot.desc;
          b.appendChild(im);
          b.addEventListener("click", () => {
            shotsWrap.querySelectorAll(".skin-shot-btn").forEach((x) => x.classList.remove("is-active"));
            b.classList.add("is-active");
            if (imgEl) {
              imgEl.src = shot.image;
              imgEl.alt = shot.desc;
            }
            applyProjectTheme(data, shot.image, false);
          });
          shotsWrap.appendChild(b);
        });
      }
    };

    if (!animate) {
      paintDetails();
      return;
    }

    clearTimeout(switchTimer);
    if (mediaWrap) mediaWrap.classList.add("is-switching");
    if (infoWrap) infoWrap.classList.add("is-switching");
    switchTimer = setTimeout(() => {
      paintDetails();
      requestAnimationFrame(() => {
        if (mediaWrap) mediaWrap.classList.remove("is-switching");
        if (infoWrap) infoWrap.classList.remove("is-switching");
      });
    }, 170);
  }

  const prevBtn = document.getElementById("skin-prev");
  const nextBtn = document.getElementById("skin-next");
  if (prevBtn) prevBtn.addEventListener("click", () => select(currentIndex - 1, true));
  if (nextBtn) nextBtn.addEventListener("click", () => select(currentIndex + 1, true));

  document.addEventListener("keydown", (e) => {
    const panel = document.getElementById("panel-projects");
    if (!panel || !panel.classList.contains("active")) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const isRtl = document.documentElement.dir === "rtl";
    if (e.key === "ArrowRight") select(currentIndex + (isRtl ? -1 : 1), true);
    else if (e.key === "ArrowLeft") select(currentIndex + (isRtl ? 1 : -1), true);
  });

  select(0, false);
}

function renderProject() {
  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id") || "planorwise";
  const resolvedId = PROJECTS[rawId] ? rawId : (LEGACY_PROJECT_IDS[rawId] || "planorwise");
  const data = PROJECTS[resolvedId] || PROJECTS.planorwise;
  const allKeys = Object.keys(PROJECTS);
  const curIdx = allKeys.indexOf(resolvedId);

  document.title = `${data.title} | Harzheen Hawzheen`;
  applyProjectTheme(data, data.image, false);

  const idxEl = document.getElementById("project-index");
  if (idxEl) {
    idxEl.textContent = `${String(curIdx + 1).padStart(2, "0")} / ${String(allKeys.length).padStart(2, "0")}`;
  }

  const title = document.getElementById("project-title");
  const tagline = document.getElementById("project-tagline");
  const image = document.getElementById("project-image");
  const tags = document.getElementById("project-tags");
  const body = document.getElementById("project-body");
  const features = document.getElementById("project-features");
  const link = document.getElementById("project-link");
  const code = document.getElementById("project-code");

  if (title) title.textContent = data.title;
  if (tagline) tagline.textContent = data.tagline || "";

  const meta = document.getElementById("project-meta");
  if (meta) {
    const rows = [
      ["Role", data.role],
      ["Category", data.category],
      ["Status", data.type === "linked" && data.link ? "Live" : "Case study"],
      ["Stack", (data.languages || []).length ? `${data.languages.length} technologies` : ""]
    ];
    rows.forEach(([label, value]) => {
      if (!value) return;
      const item = document.createElement("div");
      item.className = "meta-item";
      const l = document.createElement("span");
      l.className = "meta-label";
      l.textContent = label;
      const v = document.createElement("strong");
      v.textContent = value;
      item.appendChild(l);
      item.appendChild(v);
      meta.appendChild(item);
    });
  }

  if (image) {
    image.src = data.image;
    image.alt = `${data.title} preview`;
  }

  if (tags) {
    (data.languages || []).forEach((lang) => {
      const el = document.createElement("span");
      el.className = "tag";
      el.textContent = lang;
      tags.appendChild(el);
    });
  }

  if (body) {
    (data.body || []).forEach((paragraph) => {
      const p = document.createElement("p");
      p.textContent = paragraph;
      body.appendChild(p);
    });
  }

  if (features) {
    if ((data.features || []).length > 0) {
      const heading = document.createElement("h2");
      heading.className = "features-title";
      heading.textContent = "Key Capabilities";
      features.appendChild(heading);

      const list = document.createElement("ul");
      list.className = "feature-list";
      data.features.forEach((feature) => {
        const li = document.createElement("li");
        li.textContent = feature;
        list.appendChild(li);
      });
      features.appendChild(list);
    } else {
      features.remove();
    }
  }

  const previewsWrap = document.getElementById("project-previews");
  if (previewsWrap) {
    const previewSection = document.getElementById("preview-section");
    const groups = Array.isArray(data.previewGroups)
      ? data.previewGroups
      : [{ label: "Overview", items: data.previews }];
    const views = groups
      .map((g, i) => [`g${i}`, g.label, g.items])
      .filter(([, , list]) => Array.isArray(list) && list.length);

    if (!views.length) {
      if (previewSection) previewSection.style.display = "none";
    } else {
      const toggle = document.createElement("div");
      toggle.className = "preview-toggle";
      const grids = {};
      const buttons = {};

      const show = (key) => {
        Object.keys(grids).forEach((k) => {
          grids[k].hidden = k !== key;
          buttons[k].classList.toggle("active", k === key);
        });
      };

      const prune = (key) => {
        if (!grids[key] || grids[key].children.length) return;
        grids[key].remove();
        buttons[key].remove();
        delete grids[key];
        delete buttons[key];
        const left = Object.keys(grids);
        if (!left.length) {
          if (previewSection) previewSection.style.display = "none";
          return;
        }
        if (!left.some((k) => buttons[k].classList.contains("active"))) show(left[0]);
        toggle.hidden = left.length < 2;
      };

      views.forEach(([key, label, list]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preview-btn";
        btn.textContent = label;
        btn.addEventListener("click", () => show(key));
        toggle.appendChild(btn);
        buttons[key] = btn;

        const grid = document.createElement("div");
        grid.className = "preview-grid";
        list.forEach((pv, index) => {
          const card = document.createElement("figure");
          card.className = "preview-card";
          const img = document.createElement("img");
          img.src = pv.image || "";
          img.alt = pv.desc || `${data.title} preview ${index + 1}`;
          img.addEventListener("error", () => { card.remove(); prune(key); });
          const caption = document.createElement("figcaption");
          caption.textContent = pv.desc || "";
          card.appendChild(img);
          card.appendChild(caption);
          card.addEventListener("click", () => openLightbox(img.src, caption.textContent));
          grid.appendChild(card);
        });
        grids[key] = grid;
      });

      toggle.hidden = views.length < 2;
      previewsWrap.appendChild(toggle);
      Object.values(grids).forEach((g) => previewsWrap.appendChild(g));
      show(views[0][0]);
    }
  }

  if (link) {
    if (data.type === "linked" && data.link) {
      link.href = data.link;
      link.target = "_blank";
      link.rel = "noopener";
    } else {
      link.style.display = "none";
    }
  }

  if (code) {
    if (data.code) {
      code.href = data.code;
      code.target = "_blank";
      code.rel = "noopener";
    } else {
      code.style.display = "none";
    }
  }

  const pager = document.getElementById("project-pager");
  if (pager && allKeys.length > 1) {
    const prevKey = allKeys[(curIdx - 1 + allKeys.length) % allKeys.length];
    const nextKey = allKeys[(curIdx + 1) % allKeys.length];
    const buildLink = (k, dirLabel, arrow) => {
      const a = document.createElement("a");
      a.className = "pager-card lux-surface";
      a.href = `project.html?id=${k}`;
      const small = document.createElement("span");
      small.className = "pager-dir";
      small.textContent = dirLabel;
      const strong = document.createElement("strong");
      strong.textContent = `${PROJECTS[k].title} ${arrow}`;
      a.appendChild(small);
      a.appendChild(strong);
      return a;
    };
    pager.appendChild(buildLink(prevKey, "Previous", "←"));
    pager.appendChild(buildLink(nextKey, "Next Project", "→"));
  }
}

/* Lightbox for inspecting project previews at full size */
function openLightbox(src, caption) {
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  const cap = document.getElementById("lightbox-cap");
  if (!lb || !img) return;
  img.src = src;
  img.alt = caption || "";
  if (cap) cap.textContent = caption || "";
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  if (!lb) return;
  const close = () => {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
  };
  if (closeBtn) closeBtn.addEventListener("click", close);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* Link store (useful.html / links.html) */
const LINK_STORE = {
  adobe: {
    name: "Adobe",
    tagline: "Official Adobe apps and downloads.",
    logo: "OIP.webp",
    items: [
      { name: "Photoshop", url: "https://t.me/+UOVYAqBxOCUyMDFi", desc: "Image editing and digital art.", logo: "Screenshot 2026-08-24 032135.png" },
      { name: "AutoCad", url: "https://t.me/+UOVYAqBxOCUyMDFi", desc: "CAD drafting and precision design.", logo: "Screenshot 2026-08-24 032634.png" },
      { name: "Premiere Pro", url: "https://t.me/+UOVYAqBxOCUyMDFi", desc: "Professional video editing.", logo: "Screenshot 2026-08-24 032129.png" },
      { name: "After Effects", url: "https://t.me/+UOVYAqBxOCUyMDFi", desc: "Motion graphics and visual effects.", logo: "Screenshot 2026-08-24 032125.png" }
    ]
  },
  microsoft: {
    name: "Microsoft Office",
    tagline: "Essential Microsoft software.",
    logo: "Screenshot 2026-08-24 033224.png",
    items: [
      { name: "Microsoft Office", url: "https://drive.google.com/file/d/1G4Mtc84n_sx5e5xZs-rzcy2w-5HnLVOC/view", desc: "Official Windows 11 downloads.", logo: "Screenshot 2026-08-24 033224.png" }
    ]
  },
  blackops: {
    name: "Black Ops",
    tagline: "Call of Duty Black Ops links.",
    logo: "Screenshot 2026-08-24 032859.png",
    items: [
      { name: "Black Ops 1", url: "https://web.archive.org/web/20220607040514/https://plutonium.pw/t5_dlcs.torrent", desc: "Official game page.", logo: "Screenshot 2026-08-24 032248.png" },
      { name: "Black Ops 2", url: "https://web.archive.org/web/20220607040615/https://plutonium.pw/t6_dlcs.torrent", desc: "Official game page.", logo: "Screenshot 2026-08-24 032309.png" },
      { name: "Black Ops 3", url: "https://cbservers.xyz", desc: "Official game page.", logo: "Screenshot 2026-08-24 035610.png" },
      { name: "Plutonium", url: "https://plutonium.pw", desc: "Official game page.", logo: "Screenshot 2026-08-24 032337.png" }
    ]
  },
  torrent: {
    name: "Torrent",
    tagline: "Everything you need to download torrents.",
    logo: "Screenshot 2026-08-24 034507.png",
    items: [
      { name: "qBittorrent", url: "https://www.qbittorrent.org", desc: "Free torrent client — opens the torrents above." }
    ]
  },
  steamtools: {
    name: "Steam Tools",
    tagline: "Prices, sales and stats for Steam games.",
    logo: "Screenshot 2026-08-24 035032.png",
    items: [
      { name: "SteamDB", url: "https://steamdb.info", desc: "Track prices, sales and player counts.", logo: "Screenshot 2026-08-24 035032.png" }
    ]
  },
  topaz: {
    name: "Topaz AI",
    tagline: "AI photo and video enhancement.",
    logo: "Screenshot 2026-08-24 032201.png",
    items: [
      { name: "Topaz Video Upscaler AI", url: "https://t.me/+UOVYAqBxOCUyMDFi", desc: "AI video upscaling.", logo: "Screenshot 2026-08-24 032201.png" }
    ]
  }
};

function buildLogoTile(logoPath, label, className) {
  const tile = document.createElement("span");
  tile.className = className;
  if (logoPath) {
    const img = document.createElement("img");
    img.src = logoPath;
    img.alt = `${label} logo`;
    img.addEventListener("error", () => {
      img.remove();
      tile.classList.add("logo-fallback");
      tile.textContent = label.charAt(0).toUpperCase();
    });
    tile.appendChild(img);
  } else {
    tile.classList.add("logo-fallback");
    tile.textContent = label.charAt(0).toUpperCase();
  }
  return tile;
}

function renderStoreButtons() {
  const grid = document.getElementById("link-store");
  if (!grid) return;

  Object.keys(LINK_STORE).forEach((key) => {
    const cat = LINK_STORE[key];

    const btn = document.createElement("a");
    btn.className = "store-btn lux-surface";
    btn.href = `links.html?cat=${key}`;
    btn.target = "_blank";
    btn.rel = "noopener";

    btn.appendChild(buildLogoTile(cat.logo, cat.name, "store-logo"));

    const text = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = cat.name;
    const count = document.createElement("p");
    count.className = "store-count";
    count.textContent = `${cat.items.length} links`;
    text.appendChild(h3);
    text.appendChild(count);

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = "&#8599;";

    btn.appendChild(text);
    btn.appendChild(arrow);
    grid.appendChild(btn);
  });
}

function renderLinksPage() {
  const list = document.getElementById("links-list");
  if (!list) return;

  const keys = Object.keys(LINK_STORE);
  const key = new URLSearchParams(window.location.search).get("cat") || keys[0];
  const cat = LINK_STORE[key] || LINK_STORE[keys[0]];

  document.title = `${cat.name} Links | Harzheen Hawzheen`;

  const logoSlot = document.getElementById("category-logo");
  const nameEl = document.getElementById("category-name");
  const taglineEl = document.getElementById("category-tagline");

  if (logoSlot) logoSlot.replaceWith(buildLogoTile(cat.logo, cat.name, "cat-logo"));
  if (nameEl) nameEl.textContent = `${cat.name} Links`;
  if (taglineEl) taglineEl.textContent = cat.tagline || "";

  cat.items.forEach((item) => {
    const card = document.createElement("a");
    card.className = "link-card lux-surface";
    card.href = item.url;
    card.target = "_blank";
    card.rel = "noopener";

    card.appendChild(buildLogoTile(item.logo, item.name, "card-logo"));

    const text = document.createElement("div");
    text.className = "card-text";
    const h3 = document.createElement("h3");
    h3.textContent = item.name;
    const p = document.createElement("p");
    p.textContent = item.desc || "";
    text.appendChild(h3);
    text.appendChild(p);

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = "&#8599;";

    card.appendChild(text);
    card.appendChild(arrow);
    list.appendChild(card);
  });
}

/* Experience ledger — newest first */
const EXPERIENCE = [
  {
    period: "2025 — Present",
    tag: "CEO · Agency",
    title: "CEO & Founder",
    place: "Vayno Agency · vayno.dev",
    desc: "CEO and co-founder of Vayno, an independent creative and digital agency rooted in Kurdistan. Leading technical direction, client delivery, and product architecture across websites, online stores, desktop applications, and brands — including Planorwise, SyncroByt, Shax Store, X Barber, and Marya Design.",
    ku: {
      tag: "بەڕێوەبەری گشتی · ئاژانس",
      title: "بەڕێوەبەری گشتی و دامەزرێنەر",
      place: "ئاژانسی Vayno · vayno.dev",
      desc: "بەڕێوەبەری گشتی و هاودامەزرێنەری Vayno، ئاژانسێکی داهێنان و دیجیتاڵی سەربەخۆ لە کوردستان. سەرپەرشتی لایەنی تەکنیکی و دروستکردنی ماڵپەڕ، فرۆشگای ئۆنلاین، بەرنامەی دێسکتۆپ و براند دەکەم — لەوانە Planorwise، SyncroByt، Shax Store، X Barber و Marya Design."
    }
  },
  {
    period: "2025 — Present",
    tag: "Company · Dev",
    title: "Software Developer",
    place: "Aice.tech",
    desc: "Working as a developer for Aice.tech — building production software, modern desktop and web interfaces, server backends, and AI-integrated digital products alongside the Aice team.",
    ku: {
      tag: "کۆمپانیا · گەشەپێدان",
      title: "گەشەپێدەری سۆفتوێر",
      place: "کۆمپانیای Aice.tech",
      desc: "کارکردن وەک گەشەپێدەر لە کۆمپانیای Aice.tech — دروستکردنی سۆفتوێر، ڕووکاری مۆدێرنی وێب و دێسکتۆپ، سیستەمی باکئێند و بەرهەمی دیجیتاڵی بە یارمەتی AI لەگەڵ تیمی Aice."
    }
  },
  {
    period: "2025 — Present",
    tag: "Main Developer",
    title: "Creator & Main Developer",
    place: "Planorwise & SyncroByt",
    desc: "Main developer of Planorwise (flagship Windows study & focus desktop suite with real-time study rooms, card maps, and 13 widget themes) and SyncroByt (click-through live lyrics overlay for Spotify & Apple Music with 19 styles at ~2% GPU).",
    ku: {
      tag: "گەشەپێدەری سەرەکی",
      title: "دروستکەر و گەشەپێدەری سەرەکی",
      place: "Planorwise و SyncroByt",
      desc: "گەشەپێدەری سەرەکیی Planorwise (بەرنامەی خوێندن و سەرنج بۆ ویندۆز بە ژووری خوێندنی زیندوو، نەخشەی کارت و ١٣ ڕووکار) و SyncroByt (پیشاندانی زیندووی تێکستی گۆرانی بۆ Spotify و Apple Music بە ١٩ شێواز)."
    }
  },
  {
    period: "2025 — Present",
    tag: "Founder",
    title: "Founder & Lead Developer",
    place: "Shax Store · shaxstore.fit",
    desc: "Founded and lead Shax Store — owning brand vision, server hosting, multilingual storefront, complete admin dashboard, shipment/storage tracking, and Telegram order bot end-to-end.",
    ku: {
      tag: "دامەزرێنەر",
      title: "دامەزرێنەر و گەشەپێدەری سەرەکی",
      place: "Shax Store · shaxstore.fit",
      desc: "دامەزرێنەر و گەشەپێدەری سەرەکیی Shax Store — لە بیرۆکە و هۆستینگی سێرڤەرەوە تا فرۆشگای سێ زمانە، پانێڵی ئەدمینی تەواو، بەشی کۆگا و بۆتی تێلێگرامی داواکاری."
    }
  },
  {
    period: "2024 — Present",
    tag: "Infra · AI · Design",
    title: "Server Host, AI Professional & Graphic Designer",
    place: "Independent · Freelance",
    desc: "Deploying and managing live Linux/VPS & cloud servers, building AI workflows and automation systems, and delivering graphic design, brand visuals, and motion video with Figma, Photoshop, Premiere Pro, and After Effects.",
    ku: {
      tag: "سێرڤەر · AI · دیزاین",
      title: "سێرڤەر و هۆستینگ، پسپۆڕی AI و دیزاینەری گرافیک",
      place: "سەربەخۆ · ئازاد",
      desc: "بەڕێوەبردنی سێرڤەری Linux/VPS و کڵاود، دروستکردنی سیستەم و بۆتی AI، هەروەها دیزاینی گرافیک و ناسنامەی بینراو و مۆنتاژی ڤیدیۆ بە Figma و Photoshop و Premiere Pro و After Effects."
    }
  },
  {
    period: "2025 — Present",
    tag: "Education",
    title: "Software Engineering",
    place: "Salahaddin University · College of Engineering",
    desc: "Formal engineering studies alongside leading Vayno and shipping production software — data structures, databases, and secure system architecture.",
    ku: {
      tag: "خوێندن",
      title: "ئەندازیاری سۆفتوێر",
      place: "زانکۆی صلاحالدین · کۆلێژی ئەندازیاری",
      desc: "خوێندنی ئەندازیاری سۆفتوێر لە پاڵ بەڕێوەبردنی Vayno و دروستکردنی پرۆژە کاراکان — داتا ستراکچەر، داتابەیس و پێکهاتەی سۆفتوێری پارێزراو."
    }
  }
];

/* Capabilities matrix */
const ROLES = [
  {
    icon: "rocket",
    title: "CEO of Vayno Agency",
    desc: "Leading Vayno (vayno.dev) from strategic direction to shipped products — guiding architecture, brand systems, and delivery across client and internal ventures.",
    points: ["CEO & Founder", "Product Roadmap", "End-to-End Delivery"],
    ku: {
      title: "بەڕێوەبەری گشتی ئاژانسی Vayno",
      desc: "سەرپەرشتی ئاژانسی Vayno (vayno.dev) دەکەم لە پلاندانان و ستراتیژییەوە تا تەواوکردن و بڵاوکردنەوەی پرۆژەکانی کڕیاران و بەرهەمەکانی خۆمان.",
      points: ["بەڕێوەبەری گشتی و دامەزرێنەر", "پلانی بەرهەم", "بەڕێوەبردنی تەواو"]
    }
  },
  {
    icon: "apps",
    title: "Application Creator & Developer",
    desc: "Main developer behind Planorwise and SyncroByt, and software developer at Aice.tech — building fast native desktop, mobile, and full-stack web applications.",
    points: ["Desktop & Web Apps", "Developer at Aice.tech", "Planorwise & SyncroByt"],
    ku: {
      title: "دروستکردنی بەرنامە و سۆفتوێر",
      desc: "گەشەپێدەری سەرەکیی Planorwise و SyncroByt، هەروەها گەشەپێدەر لە Aice.tech — بەرنامەی دێسکتۆپ و مۆبایل و ماڵپەڕی فول-ستاک بە خێرایی و کوالیتی بەرز دروست دەکەم.",
      points: ["بەرنامەی دێسکتۆپ و وێب", "گەشەپێدەر لە Aice.tech", "Planorwise و SyncroByt"]
    }
  },
  {
    icon: "server",
    title: "Server Hosting & Infrastructure",
    desc: "Configuring, securing, and running production servers — VPS deployments, custom WebSocket backends, databases, domains, SSL, and reliable uptime.",
    points: ["Linux, VPS & Cloud", "Databases & Backends", "Security & Uptime"],
    ku: {
      title: "سێرڤەر و هۆستینگ",
      desc: "دامەزراندن و پاراستن و بەڕێوەبردنی سێرڤەرە کاراکان — VPS و کڵاود، باکئێندی WebSocket، داتابەیس، دۆمەین و SSL بە سەقامگیری بەرز.",
      points: ["Linux و VPS و کڵاود", "داتابەیس و باکئێند", "پاراستن و سەقامگیری"]
    }
  },
  {
    icon: "spark",
    title: "AI Professional",
    desc: "Designing production AI workflows, prompt architectures, intelligent automation, and custom bots that elevate software quality and shipping velocity.",
    points: ["AI Systems & Prompts", "Automation & Bots", "AI-Powered Shipping"],
    ku: {
      title: "پسپۆڕی زیرەکی دەستکرد (AI)",
      desc: "بەکارهێنان و داڕشتنی سیستەمەکانی AI، پرۆمپتی ورد، ئۆتۆمەیشن و بۆتی تایبەت بۆ خێراترکردنی کارەکان و بەدەستهێنانی ئەنجامی باشتر.",
      points: ["سیستەم و پرۆمپتی AI", "ئۆتۆمەیشن و بۆت", "گەشەپێدان بە AI"]
    }
  },
  {
    icon: "design",
    title: "Graphic Design & Visual Craft",
    desc: "Shaping refined brand identities, UI systems, campaign graphics, and motion visuals so every product carries unmistakable polish.",
    points: ["Graphic & Brand Design", "UI/UX Interfaces", "Motion & Video"],
    ku: {
      title: "دیزاینی گرافیک و کاری بینراو",
      desc: "دروستکردنی ناسنامەی براند، ڕووکاری UI/UX، دیزاینی گرافیک و مۆشن ڤیدیۆ بۆ ئەوەی هەموو پرۆژەیەک دیمەنێکی ڕێکوپێک و سەرنجڕاکێشی هەبێت.",
      points: ["دیزاینی گرافیک و براند", "ڕووکاری UI/UX", "مۆشن و ڤیدیۆ"]
    }
  },
  {
    icon: "puzzle",
    title: "Full-Stack Problem Solving",
    desc: "Turning complex business and technical requirements into fast, secure, multilingual (English, Kurdish & Arabic) software built to last in production.",
    points: ["Clean Architecture", "Multilingual RTL UX", "Fast Execution"],
    ku: {
      title: "چارەسەری کێشە و وێبی فول-ستاک",
      desc: "کێشە تەکنیکی و بازرگانییەکان دەگۆڕم بۆ سۆفتوێرێکی خێرا، پارێزراو و فرەزمان (کوردی، ئینگلیزی و عەرەبی) کە بە سادەیی کار بکات.",
      points: ["پێکهاتەی پاک", "پشتگیری فرەزمان و RTL", "جێبەجێکردنی خێرا"]
    }
  }
];

const ROLE_ICONS = {
  rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  apps: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><path d="M17.25 13.5v7.5M13.5 17.25h7.5"/>',
  server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><circle cx="6.5" cy="6.5" r="1"/><circle cx="6.5" cy="17.5" r="1"/><path d="M11 6.5h6M11 17.5h6"/>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  design: '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  puzzle: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3h7z"/>'
};

/* Execution methodology */
const PROCESS = [
  {
    title: "Understand",
    desc: "Clarify the core problem, the audience, and the commercial goal before writing a single line of code.",
    ku: { title: "تێگەیشتن", desc: "پێش نووسینی کۆد، بە تەواوی لە کێشەکە و پێداویستیی بەکارهێنەر و ئامانجی پرۆژەکە تێدەگەم." }
  },
  {
    title: "Design & Architect",
    desc: "Define the visual language, interface system, data model, and server topology so every layer aligns.",
    ku: { title: "دیزاین و نەخشەسازی", desc: "ڕووکار و شێوەی بینراو و داتابەیس و پێکهاتەی سێرڤەر ڕێک دەخەم تا هەموو بەشەکان بە جوانی پێکەوە ببەسترێنەوە." }
  },
  {
    title: "Build at AI Speed",
    desc: "Develop desktop apps, web platforms, and APIs with AI-assisted workflows — fast, clean, and secure.",
    ku: { title: "دروستکردن بە خێرایی AI", desc: "بەرنامەی دێسکتۆپ و ماڵپەڕ و API بە یارمەتی سیستەمەکانی AI دروست دەکەم — خێرا، پاک و پارێزراو." }
  },
  {
    title: "Host, Launch & Scale",
    desc: "Deploy to production servers, monitor reliability, refine from real usage, and evolve the product continuously.",
    ku: { title: "هۆستینگ و بڵاوکردنەوە", desc: "پرۆژەکە لەسەر سێرڤەری کارا بڵاو دەکەمەوە، چاودێریی دەکەم و بەپێی پێویستی بەردەوام باشتر و فراوانتری دەکەم." }
  }
];

/* ============================================================
   LANGUAGE ENGINE (EN / Kurdish-Sorani RTL)
   ============================================================ */
const langState = { lang: "en" };
try {
  const saved = localStorage.getItem("hh-lang");
  if (saved === "ku" || saved === "en") langState.lang = saved;
} catch (e) { /* private mode */ }

const I18N = {
  en: {
    navWork: "Work",
    navExpertise: "Expertise",
    navExperience: "Experience",
    navContact: "Contact",
    badge: "CEO & Founder of Vayno // Available for Select Work",
    heroName: "Harzheen Hawzheen",
    heroRole: "Software Developer, Creator & Founder.",
    bio: "CEO & Founder of Vayno Agency and Main Developer behind Planorwise and SyncroByt. I build complete desktop, web, and mobile applications, configure and host live servers, create graphic design and visual identities, and develop practical AI workflows and automation — leading every project from the first idea to a finished, running product.",
    discApps: "Application Creator",
    discHosting: "Server Hosting",
    discAI: "AI Professional",
    discDesign: "Graphic Design",
    discWeb: "Full-Stack Web",
    ctaWork: "Selected Work",
    ctaTalk: "Get in Touch",
    statCeoVal: "CEO",
    statCeoLbl: "Vayno Agency ↗",
    statMainDevVal: "Main Dev",
    statMainDevLbl: "Planorwise & SyncroByt",
    statProducts: "Live Products",
    statYears: "Years Experience",
    portraitName: "Harzheen Hawzheen",
    portraitSub: "CEO, Vayno · Erbil",
    showcaseEyebrow: "01 // Project Armory",
    showcaseTitleA: "Flagship",
    showcaseTitleB: "Products & Craft",
    showcaseSub: "Select any project below to preview it live and shift the stage atmosphere — featuring Planorwise and SyncroByt as flagship builds.",
    stackLabel: "STACK // MODULES",
    inspectProject: "Inspect Full Project",
    selectLoadout: "SELECT PROJECT // EQUIP VIEW",
    keyHint: "← → KEYS OR CLICK",
    coreSkillsTitle: "CORE DISCIPLINES & LANGUAGES",
    tabProjects: "Projects",
    tabStack: "Tech Stack",
    tabCerts: "Credentials",
    previewsTitle: "Project Previews",
    openProject: "Open Project",
    viewCode: "View Code",
    aboutEyebrow: "02 // Capabilities",
    aboutTitleA: "Engineering, Infrastructure",
    aboutTitleB: "& Visual Direction",
    aboutSub: "From agency leadership at Vayno to software engineering at Aice.tech, every layer is built with precision and intent.",
    processEyebrow: "03 // Methodology",
    processTitleA: "How Products",
    processTitleB: "Come to Life",
    processSub: "A disciplined approach from architecture to live deployment — turning ideas into reliable production software.",
    stepLbl: "Phase",
    expEyebrow: "04 // Experience",
    expTitleA: "Leadership &",
    expTitleB: "Career Ledger",
    expSub: "Leading Vayno Agency, developing at Aice.tech, and architecting flagship desktop and web products.",
    expYears: "Years of Experience",
    contactEyebrow: "05 // Inquiries",
    contactTitleA: "Let's build something",
    contactTitleB: "worth remembering.",
    contactSub: "Have a desktop application, web platform, server infrastructure, or AI system to build? Reach out directly or through Vayno Agency.",
    vaynoBannerTitle: "Vayno Agency — vayno.dev",
    vaynoBannerSub: "CEO & Founder · Websites, software, apps & brands",
    ulTitle: "Useful Links & Tools",
    ulSub: "My tools, resources and link store",
    tiktokProfile: "TikTok Profile",
    sayHello: "Say hello",
    footerRole: "CEO of Vayno · Software Developer · Application Creator · AI Professional",
    backToTop: "Top ↑",
    copyright: "© 2026 Harzheen Hawzheen — All rights reserved.",
    certTag: "Certificate",
    langTag: "Language",
    certEnglishName: "English Language Certificate",
    certEnglishDesc: "Certified English language proficiency.",
    certHtmlName: "HTML Certification",
    certHtmlDesc: "Certified in HTML fundamentals.",
    certCssName: "CSS Certification",
    certCssDesc: "Certified in CSS fundamentals.",
    certJavaName: "Java",
    certJavaDesc: "Advancing in core Java — OOP, architecture and real applications.",
    certJsName: "JavaScript",
    certJsDesc: "Deepening modern JavaScript — DOM, ES6+ and interactive web apps.",
    certPremiereName: "Adobe Premiere Pro",
    certPremiereDesc: "Professional video editing — cutting, color and sound.",
    certAeName: "After Effects",
    certAeDesc: "Motion graphics and visual effects.",
    certProgress: "In Progress",
    langKurdishName: "Kurdish — Native Speaker",
    langKurdishDesc: "Mother tongue — fully fluent.",
    toolsTitle: "Tools & Infrastructure",
    toolAI: "AI Systems & LLMs",
    chipAppCreator: "Application Creator",
    chipHosting: "Server Hosting & Deployment",
    chipAIPro: "AI Professional",
    chipGraphicDesign: "Graphic Design",
    chipFullstack: "Full-Stack Web Development",
    chipPrompt: "Prompt Engineering",
    chipBots: "AI Automation & Bots",
    chipVps: "Linux, VPS & Cloud Servers",
    chipKurdish: "Kurdish",
    backHome: "Home",
    backUseful: "Useful Content",
    usefulTitle: "Useful Content",
    usefulSub: "resources · tools · links worth sharing",
    linkStore: "Link Store",
    resources: "Resources",
    mdnDesc: "The best reference for HTML, CSS and JavaScript.",
    mcDesc: "Minecraft website — download, play and build."
  },
  ku: {
    navWork: "پرۆژەکان",
    navExpertise: "تواناکان",
    navExperience: "ئەزموون",
    navContact: "پەیوەندی",
    badge: "بەڕێوەبەری گشتی و دامەزرێنەری Vayno · ئامادەم بۆ پرۆژە",
    heroName: "هەرژین هاوژین",
    heroRole: "گەشەپێدەری سۆفتوێر و دامەزرێنەر.",
    bio: "بەڕێوەبەری گشتی و دامەزرێنەری ئاژانسی Vayno و گەشەپێدەری سەرەکیی Planorwise و SyncroByt. بەرنامەی دێسکتۆپ و وێب و مۆبایل دروست دەکەم، سێرڤەر و هۆستینگ بەڕێوە دەبەم، کاری دیزاینی گرافیک و ناسنامەی بینراو دەکەم و سیستەم و ئۆتۆمەیشنی AI دادەڕێژم — هەموو پرۆژەیەک لە سەرەتاوە تا کاتی بڵاوکردنەوە و کارپێکردن بەڕێوە دەبەم.",
    discApps: "دروستکردنی بەرنامە",
    discHosting: "سێرڤەر و هۆستینگ",
    discAI: "پسپۆڕی AI",
    discDesign: "دیزاینی گرافیک",
    discWeb: "وێبی فول-ستاک",
    ctaWork: "پرۆژە هەڵبژێردراوەکان",
    ctaTalk: "پەیوەندی بکە",
    statCeoVal: "CEO",
    statCeoLbl: "ئاژانسی Vayno ↗",
    statMainDevVal: "گەشەپێدەری سەرەکی",
    statMainDevLbl: "Planorwise و SyncroByt",
    statProducts: "پرۆژەی کارا",
    statYears: "ساڵ ئەزموون",
    portraitName: "هەرژین هاوژین",
    portraitSub: "بەڕێوەبەری Vayno · هەولێر",
    showcaseEyebrow: "٠١ // پێشانگای پرۆژەکان",
    showcaseTitleA: "پرۆژە سەرەکییەکان",
    showcaseTitleB: "و کارەکانی Vayno",
    showcaseSub: "هەر پرۆژەیەک لە خوارەوە هەڵبژێرە تا ڕووکار و پاشبنەما بە زیندوویی لەگەڵیدا بگۆڕێت — بە تایبەت Planorwise و SyncroByt.",
    stackLabel: "تەکنەلۆژیا و بەشەکان",
    inspectProject: "بینینی وردەکاری پرۆژە",
    selectLoadout: "پرۆژەیەک هەڵبژێرە بۆ پێشاندان",
    keyHint: "کرتە بکە یان کلیلی ← →",
    coreSkillsTitle: "بوارە سەرەکییەکان و زمانەکان",
    tabProjects: "پرۆژەکان",
    tabStack: "تەکنەلۆژیا",
    tabCerts: "بڕوانامەکان",
    previewsTitle: "وێنە و تایبەتمەندییەکان",
    openProject: "سەردانی پرۆژە",
    viewCode: "بینینی کۆد",
    aboutEyebrow: "٠٢ / بوارەکانی کارکردن",
    aboutTitleA: "گەشەپێدان، سێرڤەر",
    aboutTitleB: "و دیزاینی بینراو",
    aboutSub: "لە بەڕێوەبردنی ئاژانسی Vayno تا دروستکردنی بەرنامە و هۆستینگ و دیزاین، هەموو وردەکارییەکان بە کوالیتی بەرز جێبەجێ دەکەم.",
    processEyebrow: "٠٣ / شێوازی کارکردن",
    processTitleA: "چۆن پرۆژەیەک",
    processTitleB: "تەواو دەکەم",
    processSub: "ڕێبازێکی ڕێکوپێک لە تێگەیشتن و دیزاینەوە تا بڵاوکردنەوە لەسەر سێرڤەر — بۆ ئەوەی بیرۆکە ببێتە پرۆژەیەکی کارا.",
    stepLbl: "هەنگاو",
    expEyebrow: "٠٤ / ئەزموون",
    expTitleA: "ئەزموون و",
    expTitleB: "ڕێڕەوی کارکردن",
    expSub: "بەڕێوەبردنی ئاژانسی Vayno، کارکردن لە Aice.tech و گەشەپێدانی بەرنامە سەرەکییەکانی دێسکتۆپ و وێب.",
    expYears: "ساڵ ئەزموون",
    contactEyebrow: "٠٥ / پەیوەندی",
    contactTitleA: "با پرۆژەیەکی تایبەت",
    contactTitleB: "پێکەوە دروست بکەین.",
    contactSub: "پێویستت بە بەرنامەی دێسکتۆپ، ماڵپەڕ، سێرڤەر و هۆستینگ یان سیستەمێکی AI هەیە؟ ڕاستەوخۆ یان لە ڕێگەی ئاژانسی Vayno پەیوەندیم پێوە بکە.",
    vaynoBannerTitle: "ئاژانسی Vayno — vayno.dev",
    vaynoBannerSub: "بەڕێوەبەری گشتی و دامەزرێنەر · ماڵپەڕ، بەرنامە، سۆفتوێر و براند",
    ulTitle: "لینک و ئامرازە بەسوودەکانم",
    ulSub: "ئامراز و سەرچاوە و فرۆشگای لینکەکەم",
    tiktokProfile: "پرۆفایلی تیکتۆک",
    sayHello: "سڵاوێک بکە",
    footerRole: "بەڕێوەبەری گشتی Vayno · گەشەپێدەری سۆفتوێر · دروستکردنی بەرنامە · پسپۆڕی AI",
    backToTop: "سەرەوە ↑",
    copyright: "© ٢٠٢٦ هەرژین هاوژین — هەموو مافەکان پارێزراون.",
    certTag: "بڕوانامە",
    langTag: "زمان",
    certEnglishName: "بڕوانامەی زمانی ئینگلیزی",
    certEnglishDesc: "شارەزایی زمانی ئینگلیزی.",
    certHtmlName: "بڕوانامەی HTML",
    certHtmlDesc: "شارەزا لە بنەماکانی HTML.",
    certCssName: "بڕوانامەی CSS",
    certCssDesc: "شارەزا لە بنەماکانی CSS.",
    certJavaName: "جاڤا",
    certJavaDesc: "پێشکەوتن لە جاڤا — OOP و پێکهاتە و دروستکردنی بەرنامەی ڕاستەقینە.",
    certJsName: "JavaScript",
    certJsDesc: "قووڵکردنەوەی JavaScript — DOM و ES6 و بەرنامەی وێبی کارلێکدار.",
    certPremiereName: "ئەدۆبی پریمێر پرۆ",
    certPremiereDesc: "مۆنتاژی پرۆفیشناڵ — بڕین و ڕەنگ و دەنگ.",
    certAeName: "ئەفتر ئیفێکتس",
    certAeDesc: "مۆشن گرافیک و ئیفێکتی بینراو.",
    certProgress: "لە بەرەوپێشچووندایە",
    langKurdishName: "کوردی — زمانی دایک",
    langKurdishDesc: "زمانی دایکە — تەواو شارەزا.",
    toolsTitle: "ئامراز و سێرڤەرەکان",
    toolAI: "سیستەمەکانی AI و LLM",
    chipAppCreator: "دروستکردنی بەرنامە",
    chipHosting: "سێرڤەر و هۆستینگ",
    chipAIPro: "پسپۆڕی AI",
    chipGraphicDesign: "دیزاینی گرافیک",
    chipFullstack: "گەشەپێدانی وێبی فول-ستاک",
    chipPrompt: "ئەندازیاری پرۆمپت",
    chipBots: "ئۆتۆمەیشن و بۆتی AI",
    chipVps: "سێرڤەری Linux و VPS و کڵاود",
    chipKurdish: "کوردی",
    backHome: "سەرەتا",
    backUseful: "ناوەڕۆکی بەسوود",
    usefulTitle: "ناوەڕۆکی بەسوود",
    usefulSub: "سەرچاوە · ئامراز · لینکی بەسوود",
    linkStore: "فرۆشگای لینک",
    resources: "سەرچاوەکان",
    mdnDesc: "باشترین سەرچاوە بۆ HTML و CSS و JavaScript.",
    mcDesc: "ماڵپەڕی ماینکرافت — داگرتن و یاریکردن و بیناسازی."
  }
};

const FLAG_SVG = {
  en: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 36" aria-hidden="true"><rect width="60" height="36" fill="#012169"/><path d="M0 0L60 36M60 0L0 36" stroke="#fff" stroke-width="7"/><path d="M0 0L60 36M60 0L0 36" stroke="#C8102E" stroke-width="4"/><path d="M30 0V36M0 18H60" stroke="#fff" stroke-width="12"/><path d="M30 0V36M0 18H60" stroke="#C8102E" stroke-width="7"/></svg>',
  ku: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 14" aria-hidden="true"><rect width="21" height="14" fill="#fff"/><rect width="21" height="4.67" fill="#EB2E2E"/><rect y="9.33" width="21" height="4.67" fill="#278E43"/><circle cx="10.5" cy="7" r="3.05" fill="none" stroke="#F9C916" stroke-width=".8" stroke-dasharray=".5 .762"/><circle cx="10.5" cy="7" r="2.05" fill="#F9C916"/></svg>'
};

function applyLang(lang) {
  langState.lang = lang;
  try { localStorage.setItem("hh-lang", lang); } catch (e) { /* ignore */ }

  const dict = I18N[lang];
  document.documentElement.lang = lang === "ku" ? "ckb" : "en";
  document.documentElement.dir = lang === "ku" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value != null) el.textContent = value;
  });

  const other = lang === "ku" ? "en" : "ku";
  const flag = document.getElementById("lang-flag");
  const code = document.getElementById("lang-code");
  if (flag) flag.innerHTML = FLAG_SVG[other];
  if (code) code.textContent = other.toUpperCase();
}

function restartDynamic() {
  ["timeline", "role-grid", "steps"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = "";
      el.classList.remove("in");
    }
  });
  renderExperience();
  renderRoles();
  renderProcess();
  initReveal();
}

function renderRoles() {
  const grid = document.getElementById("role-grid");
  if (!grid) return;

  ROLES.forEach((entry, i) => {
    const role = langState.lang === "ku" && entry.ku ? entry.ku : entry;
    const row = document.createElement("article");
    row.className = "cap-row";

    const num = document.createElement("span");
    num.className = "cap-num";
    num.textContent = String(i + 1).padStart(2, "0");

    const h3 = document.createElement("h3");
    h3.className = "cap-title";
    h3.textContent = role.title;

    const p = document.createElement("p");
    p.className = "cap-desc";
    p.textContent = role.desc;

    const ul = document.createElement("ul");
    ul.className = "cap-points";
    (role.points || []).forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });

    row.appendChild(num);
    row.appendChild(h3);
    row.appendChild(p);
    row.appendChild(ul);
    grid.appendChild(row);
  });
}

function renderProcess() {
  const list = document.getElementById("steps");
  if (!list) return;
  const stepLbl = I18N[langState.lang].stepLbl;

  PROCESS.forEach((entry, i) => {
    const step = langState.lang === "ku" && entry.ku ? entry.ku : entry;
    const li = document.createElement("li");
    li.className = "step-card lux-surface";

    const num = document.createElement("span");
    num.className = "step-num";
    num.textContent = `${stepLbl} ${String(i + 1).padStart(2, "0")}`;
    const h3 = document.createElement("h3");
    h3.textContent = step.title;
    const p = document.createElement("p");
    p.textContent = step.desc;

    li.appendChild(num);
    li.appendChild(h3);
    li.appendChild(p);
    list.appendChild(li);
  });
}

function renderExperience() {
  const container = document.getElementById("timeline");
  if (!container) return;

  EXPERIENCE.forEach((entry) => {
    const job = langState.lang === "ku" && entry.ku ? entry.ku : entry;
    const item = document.createElement("article");
    item.className = "t-item";

    const meta = document.createElement("div");
    meta.className = "t-meta";
    const period = document.createElement("p");
    period.className = "t-period";
    period.textContent = entry.period;
    meta.appendChild(period);
    if (job.tag) {
      const tag = document.createElement("span");
      tag.className = "t-tag";
      tag.textContent = job.tag;
      meta.appendChild(tag);
    }

    const roleCol = document.createElement("div");
    roleCol.className = "t-role";
    const title = document.createElement("h3");
    title.textContent = job.title;
    roleCol.appendChild(title);
    if (job.place) {
      const place = document.createElement("span");
      place.className = "t-place";
      place.textContent = job.place;
      roleCol.appendChild(place);
    }

    const desc = document.createElement("p");
    desc.className = "t-desc";
    desc.textContent = job.desc || "";

    item.appendChild(meta);
    item.appendChild(roleCol);
    item.appendChild(desc);
    container.appendChild(item);
  });
}

function initLangToggle() {
  const btn = document.getElementById("lang-btn");
  applyLang(langState.lang);
  if (!btn) return;
  btn.addEventListener("click", () => {
    applyLang(langState.lang === "ku" ? "en" : "ku");
    restartDynamic();
  });
}

/* ============================================================
   CALM, REFINED INTERACTIONS
   ============================================================ */

/* 1. Slide & Pop-Up reveal choreographer on scroll */
function initReveal() {
  const SELECTOR = ".reveal, .reveal-stagger, .pop-stagger, .slide-stagger, .slide-ledger, .reveal-slide-start, .reveal-slide-end, .draw-rule";
  const els = document.querySelectorAll(SELECTOR);
  if (!els.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  els.forEach((el) => {
    if (!el.classList.contains("in")) observer.observe(el);
  });
}

/* 1b. Dynamic Multi-Size Star Wars 3D Starfield + Hyperspace Warp + Shooting Stars + Cursor Gravity */
function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let width = 0;
  let height = 0;
  let cx = 0;
  let cy = 0;
  let fov = 460;
  let stars = [];
  let meteors = [];
  let pulses = [];
  let running = false;
  let rafId = null;
  let nextMeteorAt = performance.now() + 1400;

  // Responsive camera steering + live cursor coordinates + scroll hyperspace warp
  let camX = 0;
  let camY = 0;
  let targetCamX = 0;
  let targetCamY = 0;
  const pointer = { x: -9999, y: -9999, active: false };
  let lastScrollY = window.scrollY;
  // Opening hyperspace arrival glide into deep-space flight
  let warpBoost = reduced ? 0 : 0.018;

  // Natural cosmic starlight color temperatures (crisp silver, ice-blue, diamond white, pale ivory)
  const TINTS = [
    [255, 255, 255],
    [224, 234, 255],
    [186, 212, 255],
    [244, 240, 230],
    [206, 220, 246]
  ];

  // 4 distinct size tiers for dramatic multi-size starfield depth:
  // tier 0: tiny distant dust | tier 1: medium cruisers | tier 2: bright foreground | tier 3: giant radiant hero stars w/ 4-point flare
  function spawnStar(initial = false) {
    const spread = Math.max(width, height) * 1.3;
    const z = initial ? (0.06 + Math.random() * 0.94) : (0.85 + Math.random() * 0.15);
    const roll = Math.random();
    let tier = 0;
    let baseSize = 0.65;
    let speedMul = 0.72;

    if (roll > 0.93) {
      tier = 3; // Giant hero stars with 4-point optical diffraction spikes
      baseSize = 3.2 + Math.random() * 1.9;
      speedMul = 1.45;
    } else if (roll > 0.76) {
      tier = 2; // Large luminous foreground stars with corona halo
      baseSize = 2.0 + Math.random() * 1.25;
      speedMul = 1.18;
    } else if (roll > 0.44) {
      tier = 1; // Medium cruising stars
      baseSize = 1.1 + Math.random() * 0.85;
      speedMul = 0.95;
    } else {
      tier = 0; // Fine distant galaxy dust
      baseSize = 0.45 + Math.random() * 0.5;
      speedMul = 0.62;
    }

    const tint = TINTS[Math.floor(Math.random() * TINTS.length)];
    return {
      x: (Math.random() - 0.5) * spread,
      y: (Math.random() - 0.5) * spread,
      z,
      pz: z,
      tier,
      baseSize,
      speedMul,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.02 + Math.random() * 0.045,
      tint
    };
  }

  function spawnMeteor() {
    const fromLeft = Math.random() > 0.5;
    const startX = fromLeft ? Math.random() * width * 0.65 : width * (0.35 + Math.random() * 0.65);
    const startY = Math.random() * height * 0.42;
    const angle = fromLeft ? (0.35 + Math.random() * 0.4) : (Math.PI - 0.35 - Math.random() * 0.4);
    const speed = 13 + Math.random() * 11;
    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 75 + Math.random() * 95,
      life: 0,
      maxLife: 34 + Math.random() * 24,
      width: 1.2 + Math.random() * 1.1
    });
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    cx = width * 0.5;
    cy = height * 0.5;
    fov = Math.min(width, height) * 0.62;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Responsive star count scaled by viewport area (silky 60fps on mobile through 4K)
    const count = Math.max(170, Math.min(420, Math.floor((width * height) / 3600)));
    stars = Array.from({ length: count }, () => spawnStar(true));
    if (reduced) drawStatic();
  }

  function drawFlare(x, y, radius, alpha, tint) {
    const [cr, cg, cb] = tint;
    // Soft radial corona
    const corona = ctx.createRadialGradient(x, y, 0, x, y, radius * 4.2);
    corona.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * 0.55).toFixed(3)})`);
    corona.addColorStop(0.35, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * 0.16).toFixed(3)})`);
    corona.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(x, y, radius * 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Crisp 4-point optical diffraction cross spikes
    const arm = radius * 5.2;
    const drawSpike = (x1, y1, x2, y2) => {
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      g.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 0)`);
      g.addColorStop(0.5, `rgba(255, 255, 255, ${(alpha * 0.72).toFixed(3)})`);
      g.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
      ctx.strokeStyle = g;
      ctx.lineWidth = Math.max(0.75, radius * 0.34);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    drawSpike(x - arm, y, x + arm, y);
    drawSpike(x, y - arm, x, y + arm);
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);
    const scale = fov / 420;
    for (const s of stars) {
      const sx = cx + (s.x / s.z) * scale;
      const sy = cy + (s.y / s.z) * scale;
      if (sx < 0 || sx > width || sy < 0 || sy > height) continue;
      const depth = 1 - s.z;
      const r = Math.max(0.45, (0.35 + depth * 1.15) * s.baseSize);
      const alpha = Math.min(0.95, 0.22 + depth * 0.72);
      if (s.tier === 3 && depth > 0.35) drawFlare(sx, sy, r, alpha, s.tint);
      const [cr, cg, cb] = s.tint;
      ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(now) {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    // Smooth responsive cockpit camera steering & hyperspace velocity decay
    camX += (targetCamX - camX) * 0.055;
    camY += (targetCamY - camY) * 0.055;
    warpBoost *= 0.925;
    if (warpBoost < 0.0002) warpBoost = 0;

    const baseSpeed = 0.0022;
    const vcx = cx + camX;
    const vcy = cy + camY;
    const scale = fov / 420;

    // Update & render click hyperspace pulse waves
    for (let p = pulses.length - 1; p >= 0; p--) {
      const wave = pulses[p];
      wave.r += 16;
      wave.alpha *= 0.92;
      if (wave.alpha < 0.015 || wave.r > Math.max(width, height)) {
        pulses.splice(p, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(218, 228, 250, ${wave.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(wave.x, wave.y, wave.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Collect bright stars near cursor for subtle responsive constellation glints
    const nearCursor = [];

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.pz = s.z;
      const stepSpeed = (baseSpeed * s.speedMul) + warpBoost * (0.75 + s.speedMul * 0.45);
      s.z -= stepSpeed * (0.55 + (1 - s.z) * 1.45);
      s.twinklePhase += s.twinkleSpeed;

      if (s.z <= 0.025) {
        stars[i] = spawnStar(false);
        continue;
      }

      let sx = vcx + (s.x / s.z) * scale;
      let sy = vcy + (s.y / s.z) * scale;

      if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
        stars[i] = spawnStar(false);
        continue;
      }

      // Responsive gravitational interaction near pointer
      let proximity = 0;
      if (pointer.active) {
        const mdx = sx - pointer.x;
        const mdy = sy - pointer.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 185 && mdist > 0.1) {
          proximity = 1 - mdist / 185;
          const push = proximity * proximity * (8 + s.tier * 5);
          sx += (mdx / mdist) * push;
          sy += (mdy / mdist) * push;
        }
      }

      // Check click shockwave glint boost
      let waveBoost = 0;
      for (const wave of pulses) {
        const wd = Math.abs(Math.hypot(sx - wave.x, sy - wave.y) - wave.r);
        if (wd < 42) waveBoost = Math.max(waveBoost, (1 - wd / 42) * wave.alpha * 3.5);
      }

      // Hyperspace trail tail length scales dynamically with depth + scroll warp
      const trailZ = Math.min(1, s.pz + warpBoost * (2.8 + s.tier * 0.65) + 0.0025 * s.speedMul);
      const px = vcx + (s.x / trailZ) * scale;
      const py = vcy + (s.y / trailZ) * scale;

      const depth = Math.max(0, Math.min(1, 1 - s.z));
      const twinkle = 0.72 + 0.28 * Math.sin(s.twinklePhase);
      const alpha = Math.min(1, (0.24 + depth * 0.76) * twinkle + proximity * 0.35 + waveBoost * 0.5);
      const radius = Math.max(0.45, (0.32 + depth * 1.28) * s.baseSize * (1 + proximity * 0.45 + waveBoost * 0.5));
      const [cr, cg, cb] = s.tint;

      if (proximity > 0.22 && s.tier >= 1 && nearCursor.length < 18) {
        nearCursor.push({ x: sx, y: sy, p: proximity });
      }

      // Draw Star Wars radial streak tail
      const dist = Math.hypot(sx - px, sy - py);
      if (dist > 0.8) {
        const grad = ctx.createLinearGradient(px, py, sx, sy);
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        grad.addColorStop(0.65, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * 0.42).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255, 255, 255, ${(alpha * 0.92).toFixed(3)})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(0.6, radius * (warpBoost > 0.004 ? 0.92 : 0.72));
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      // Radiant flare / halo on large foreground & giant hero stars
      if (s.tier === 3 && depth > 0.22) {
        drawFlare(sx, sy, radius, alpha, s.tint);
      } else if ((s.tier === 2 && depth > 0.35) || proximity > 0.4) {
        const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 3.2);
        halo.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${(alpha * 0.35).toFixed(3)})`);
        halo.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(sx, sy, radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crisp luminous star core
      ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle responsive starlight filaments right around the active pointer
    if (nearCursor.length > 1) {
      for (let i = 0; i < nearCursor.length; i++) {
        for (let j = i + 1; j < nearCursor.length; j++) {
          const a = nearCursor[i];
          const b = nearCursor[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            const lineAlpha = (1 - d / 135) * Math.min(a.p, b.p) * 0.34;
            ctx.strokeStyle = `rgba(216, 228, 250, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    // Periodic sleek shooting stars / comets across deep space
    if (now >= nextMeteorAt) {
      spawnMeteor();
      nextMeteorAt = now + 2400 + Math.random() * 3200;
    }
    for (let m = meteors.length - 1; m >= 0; m--) {
      const met = meteors[m];
      met.x += met.vx;
      met.y += met.vy;
      met.life += 1;
      const p = met.life / met.maxLife;
      if (p >= 1) {
        meteors.splice(m, 1);
        continue;
      }
      const fade = Math.sin(p * Math.PI);
      const speedMag = Math.hypot(met.vx, met.vy) || 1;
      const tx = met.x - (met.vx / speedMag) * met.len;
      const ty = met.y - (met.vy / speedMag) * met.len;
      const mg = ctx.createLinearGradient(tx, ty, met.x, met.y);
      mg.addColorStop(0, "rgba(210, 226, 255, 0)");
      mg.addColorStop(0.75, `rgba(220, 232, 255, ${(fade * 0.45).toFixed(3)})`);
      mg.addColorStop(1, `rgba(255, 255, 255, ${(fade * 0.95).toFixed(3)})`);
      ctx.strokeStyle = mg;
      ctx.lineWidth = met.width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(met.x, met.y);
      ctx.stroke();

      ctx.fillStyle = `rgba(255, 255, 255, ${(fade * 0.95).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(met.x, met.y, met.width * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (reduced || running) return;
    running = true;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  window.addEventListener("resize", resize, { passive: true });

  window.addEventListener("pointermove", (e) => {
    if (reduced) return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    targetCamX = ((e.clientX / Math.max(1, width)) - 0.5) * -125;
    targetCamY = ((e.clientY / Math.max(1, height)) - 0.5) * -80;
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
    targetCamX = 0;
    targetCamY = 0;
  });

  window.addEventListener("pointerdown", (e) => {
    if (reduced) return;
    pulses.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.34 });
    warpBoost = Math.min(0.032, warpBoost + 0.009);
  }, { passive: true });

  window.addEventListener("scroll", () => {
    if (reduced) return;
    const nowY = window.scrollY;
    const delta = Math.abs(nowY - lastScrollY);
    lastScrollY = nowY;
    // Scroll launches dramatic Star Wars hyperspace streak surge
    warpBoost = Math.min(0.034, warpBoost + delta * 0.00022);
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  // Dynamic theme tint injected when switching project skins
  let skinTint = [186, 212, 255];
  starfieldSkinPulse = (rgbArr, triggerWarp) => {
    if (Array.isArray(rgbArr) && rgbArr.length === 3) {
      // Blend toward diamond-white so stars stay crisp & radiant
      skinTint = [
        Math.round(rgbArr[0] * 0.55 + 255 * 0.45),
        Math.round(rgbArr[1] * 0.55 + 255 * 0.45),
        Math.round(rgbArr[2] * 0.55 + 255 * 0.45)
      ];
      // Retint hero & foreground stars dynamically
      stars.forEach((st) => {
        if (st.tier >= 2 && Math.random() > 0.35) st.tint = skinTint;
      });
    }
    if (triggerWarp && !reduced) {
      warpBoost = Math.min(0.032, warpBoost + 0.015);
      pulses.push({ x: cx, y: cy, r: 14, alpha: 0.28 });
    }
  };

  resize();
  start();
}

/* 2. Quiet scroll progress filament & header scroll state + nav spy */
function initScrollUI() {
  const bar = document.getElementById("scroll-progress");
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".header-nav a[href^='#']"));
  const portraitImg = document.querySelector(".portrait-media img");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sections = navLinks
    .map((a) => ({ link: a, el: document.querySelector(a.getAttribute("href")) }))
    .filter((s) => s.el);

  let ticking = false;
  const paint = () => {
    const y = window.scrollY;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);

    if (bar) {
      const ratio = Math.min(1, Math.max(0, y / max));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
    }
    if (portraitImg && !reduced && y < window.innerHeight * 1.2) {
      const offset = Math.min(14, Math.max(-14, y * 0.025));
      portraitImg.style.setProperty("--portrait-y", `${offset.toFixed(1)}px`);
    }
    if (sections.length) {
      const mark = y + window.innerHeight * 0.35;
      let current = null;
      for (const s of sections) {
        if (s.el.offsetTop <= mark) current = s.link;
      }
      navLinks.forEach((l) => l.classList.toggle("is-active", l === current));
    }
    ticking = false;
  };

  const queue = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(paint);
    }
  };

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue, { passive: true });
  paint();
}

/* 3. Whisper-subtle brushed obsidian ambient sheen (no wobbling tilt) */
function initSurfaceLight() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;

  document.addEventListener("pointermove", (e) => {
    const surface = e.target instanceof Element ? e.target.closest(".lux-surface") : null;
    if (!surface) return;
    const rect = surface.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    surface.style.setProperty("--mx", `${px.toFixed(1)}%`);
    surface.style.setProperty("--my", `${py.toFixed(1)}%`);
  }, { passive: true });
}

/* 4. Showcase tabs */
function initTabs() {
  const tabs = document.querySelectorAll(".tab");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
      const panel = document.getElementById(`panel-${tab.dataset.tab}`);
      if (panel) {
        panel.classList.add("active");
        // Replay pop-up / slide animations smoothly inside the newly activated tab
        const animated = panel.querySelectorAll(".pop-stagger, .slide-stagger, .reveal, .reveal-slide-start, .reveal-slide-end");
        animated.forEach((el) => el.classList.remove("in"));
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            animated.forEach((el) => el.classList.add("in"));
          });
        });
      }
    });
  });
}

/* 5. Auto-load any Google Font named in :root --font-* vars */
function initFontLoader() {
  const LOCAL =
    /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-sans-serif|ui-serif|ui-monospace|arial|helvetica|georgia|times new roman|courier new|verdana|tahoma|trebuchet ms|impact)$/i;
  const styles = getComputedStyle(document.documentElement);
  const loaded = new Set();
  ["--font-body", "--font-heading", "--font-mono", "--font-display", "--font-code"].forEach((variable) => {
    const name = styles
      .getPropertyValue(variable)
      .split(",")[0]
      .replace(/["']/g, "")
      .trim();
    if (!name || LOCAL.test(name) || loaded.has(name)) return;
    loaded.add(name);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=" +
      name.replace(/ /g, "+") +
      ":wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  });
}

// --- boot (kept at the bottom so all data consts above are initialized first) ---
initLangToggle();
initStarfield();
initSkinSelector();
renderExperience();
renderRoles();
renderProcess();
if (document.getElementById("project-title")) {
  renderProject();
  initLightbox();
}
renderStoreButtons();
if (document.getElementById("links-list")) {
  renderLinksPage();
}

initImageFallbacks();
initFontLoader();
initReveal();
initScrollUI();
initSurfaceLight();
initTabs();

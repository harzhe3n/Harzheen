/* Projects shown in the showcase + project.html?id=SLUG
   Flagship projects (Planorwise & SyncroByt) sit first with `featured: true`.
   previewGroups = tabs on the project page, each with its own screenshots.
   (Admin screenshots have customer names, emails, phones and usernames blurred.) */
const PROJECTS = {
  "planorwise": {
    title: "Planorwise",
    type: "linked",
    featured: true,
    badge: "Main Developer · Featured",
    role: "Creator & Main Developer",
    category: "Desktop App · Windows",
    tagline: "My flagship Windows study & focus desktop app — floating timer widget, connected flashcard maps, planner grids, real-time study rooms, and deep statistics.",
    languages: ["Electron", "JavaScript", "Node.js", "HTML & CSS", "WebSockets", "Windows Desktop", "Bilingual RTL"],
    image: "planorwise-home.jpg",
    link: "https://planorwise.vercel.app",
    code: "https://github.com/harzhe3n/planorwise",
    body: [
      "Planorwise is my flagship Windows desktop application built for students who want everything they need to plan, focus, and study in one ad-free place. As the creator and main developer, I designed, engineered, packaged, and shipped the full desktop suite — from its floating transparent focus timer widget (supporting target stopwatch, countdown, and Pomodoro across 13 customizable themes) to its local-first study workspace where your data stays on your PC.",
      "Inside the app, students organize subjects and upload PDF, Word, and PowerPoint lectures with five-color highlights and inline notes, build spaced-repetition flashcards linked together on an interactive visual card map, track goals cell-by-cell in planner grids that auto-fill from focus time, and join live collaborative study rooms with friends running on a custom-hosted server. Planorwise ships in both English and Kurdish (Sorani) with full right-to-left layout, Excel stats export, a six-month heatmap, and both installer and portable Windows builds."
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
    badge: "Main Developer · Featured",
    role: "Main Developer",
    category: "Desktop App · Windows & macOS",
    tagline: "Live, click-through synchronized lyrics overlay for Spotify & Apple Music — 19 kinetic & themed styles running natively at ~2% GPU.",
    languages: ["JavaScript", "React", "Desktop Overlay", "Windows & macOS", "Live Audio Sync", "Licensing API"],
    image: "syncrobyt-cover.jpg",
    link: "https://syncrobyt.com",
    code: "",
    body: [
      "SyncroByt is a native live-lyrics desktop overlay application engineered between VAYNO and AICE in Erbil, Kurdistan — where I served as Main Developer. It automatically hooks into Spotify (Free & Premium) and Apple Music to render synchronized, real-time lyrics floating directly over your desktop, apps, and games without ever blocking mouse clicks.",
      "Built for ultra-smooth performance at ~2% GPU usage (auto-pausing when music stops) with a quick Ctrl+Alt+L layer toggle, SyncroByt packs 19 customizable visual styles across Kinetic, Scene, Phone, and Classic categories — complete with native English, Kurdish (کوردی), and Arabic (عربي) typography, full size/font/color/position controls, and a one-time lifetime licensing system with local FIB and Super Qi payment flows."
    ],
    features: [
      "Main Developer — engineered the desktop overlay, lyric synchronization engine, and web licensing platform",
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
    badge: "Founder · Vayno",
    role: "Founder & Lead Developer",
    category: "E-commerce · Full-Stack Web",
    tagline: "A complete gym-wear e-commerce platform I founded and built end-to-end — multilingual storefront, full admin system, and Telegram order automation.",
    languages: ["MySQL", "HTML", "CSS", "JavaScript", "Server Hosting", "Telegram Bot"],
    image: "Screenshot 2026-09-01 124259.png",
    link: "https://shaxstore.fit",
    code: "",
    body: [
      "Shax Store is my own gym-wear brand and e-commerce platform built for Kurdistan at shaxstore.fit. Shoppers browse categories, pick colors, compare prices and reviews, switch between light and dark themes, and order as guests or registered users in Kurdish, Arabic, or English.",
      "Behind the storefront runs a complete admin system I engineered and host: products, categories and brand filters, order management with staff assignment, low-stock alerts, a storage module tracking incoming shipments per size with costs and expected profit, per-admin profit analytics, targeted customer notifications, and a Telegram bot that delivers every new order and status update with product photos straight to the team."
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
    badge: "Founder · Vayno",
    role: "Founder & Lead Developer",
    category: "Booking System · Web & Desktop",
    tagline: "Live barbershop booking platform & staff cashier system (live at xoshawi.com) — real-time slots, multi-barber cashier, expenses, and offline Windows app.",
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
    badge: "Vayno Agency",
    role: "Lead Developer · Vayno",
    category: "Online Store · Interactive Catalogue",
    tagline: "Bespoke embroidered-hoodie store with interactive 3D front/back flip viewer, needle-and-thread scroll animations, and one-tap Instagram ordering.",
    languages: ["HTML", "CSS", "JavaScript", "SVG Animation", "Canvas", "Bilingual RTL"],
    image: "marya-og.jpg",
    link: "https://maryadesgin.vercel.app",
    code: "",
    body: [
      "Marya Design is a custom interactive online store and product catalogue crafted at Vayno Agency for an embroidered hoodie brand. Every visual detail celebrates needlework — opening with an animated embroidery-hoop stitch loader, a scrolling thread-and-needle progress header, and a scroll-driven hoodie showcase that flips smoothly from chest to back embroidery as visitors scroll.",
      "Shoppers explore every design with an interactive 3D front/back flip stage, drag gestures, color and size selectors, local wishlist saving, and color filters — then tap once to copy a pre-formatted order message and jump straight into @maryadesign6 on Instagram. Built natively in Kurdish (Sorani, RTL) and English with an animated curtain language switcher."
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

/* Legacy numeric ID aliases so old ?id=1 / ?id=2 URLs never break */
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
          parent.style.background =
            "linear-gradient(135deg, #1a1c22 0%, #0d0e12 60%), repeating-linear-gradient(45deg, rgba(199,204,214,.07) 0 12px, transparent 12px 24px)";
          img.remove();
        }
      }
    };

    if (img.complete && img.naturalWidth === 0) {
      applyFallback();
    } else {
      img.addEventListener("error", applyFallback);
    }
  });
}

function renderProject() {
  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id") || "planorwise";
  const resolvedId = PROJECTS[rawId] ? rawId : (LEGACY_PROJECT_IDS[rawId] || "planorwise");
  const data = PROJECTS[resolvedId] || PROJECTS.planorwise;
  const allKeys = Object.keys(PROJECTS);
  const curIdx = allKeys.indexOf(resolvedId);

  document.title = `${data.title} | Harzheen Hawzheen`;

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

  if (title) {
    title.textContent = data.title;
    delete title.dataset.splitDone;
  }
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
      heading.textContent = "Key Features";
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

  // previews gallery — tabs per preview group.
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
    const hasLink = data.type === "linked" && !!data.link;
    if (hasLink) {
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

  // Next / Previous project navigation pager
  const pager = document.getElementById("project-pager");
  if (pager && allKeys.length > 1) {
    const prevKey = allKeys[(curIdx - 1 + allKeys.length) % allKeys.length];
    const nextKey = allKeys[(curIdx + 1) % allKeys.length];
    const buildLink = (k, dirLabel, arrow) => {
      const a = document.createElement("a");
      a.className = "pager-card";
      a.href = `project.html?id=${k}`;
      const small = document.createElement("span");
      small.className = "mono pager-dir";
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

const LINK_STORE = {
  adobe: {
    name: "Adobe",
    tagline: "Official Adobe apps and downloads.",
    logo: "OIP.webp",
    items: [
      { name: "Photoshop", url: "https://t.me/+UOVYAqBxOCUyMDFi", desc: "Image editing and digital art.", logo: "Screenshot 2026-08-24 032135.png" },
      { name: "AutoCad", url: "https://t.me/+UOVYAqBxOCUyMDFi", desc: "Image editing and digital art.", logo: "Screenshot 2026-08-24 032634.png" },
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
      { name: "Black Ops 3", url: "https://cbservers.xyz", desc: "Official game page", logo: "Screenshot 2026-08-24 035610.png" },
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
    btn.className = "store-btn";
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
    card.className = "link-card";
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

function initPointerEffects() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;

  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);

  let tx = window.innerWidth / 2;
  let ty = window.innerHeight / 3;
  let x = tx;
  let y = ty;
  let running = true;

  window.addEventListener("pointermove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(loop);
  });

  function loop() {
    if (!running) return;
    x += (tx - x) * 0.07;
    y += (ty - y) * 0.07;
    glow.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  window.addEventListener("pointerdown", (e) => {
    const ripple = document.createElement("span");
    ripple.className = "click-ripple";
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  }, { passive: true });

  // card tilt + spotlight — delegated, so cards re-rendered on language switch keep it
  const TILT = ".project, .useful-card, .link-card, .store-btn, .role-card, .step-card, .pager-card";
  let active = null;

  const release = (card) => {
    card.style.transition = "";
    card.style.transform = "";
  };

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(TILT);
    if (active && active !== card) release(active);
    active = card;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
    const rx = (0.5 - py) * 5;
    const ry = (px - 0.5) * 7;
    card.style.transition = "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease";
    card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    if (active) release(active);
    active = null;
  });
}

function renderProjectCards() {
  const container = document.getElementById("project-cards");
  if (!container) return;

  const keys = Object.keys(PROJECTS);
  const total = String(keys.length).padStart(2, "0");

  keys.forEach((id, index) => {
    const data = PROJECTS[id];

    const card = document.createElement("a");
    card.className = `project${data.featured ? " featured-project" : ""}`;
    card.href = `project.html?id=${id}`;
    card.dataset.cursorText = data.featured ? "OPEN FLAGSHIP" : "VIEW PROJECT";

    const thumb = document.createElement("div");
    thumb.className = "thumb scrub-frame";
    const img = document.createElement("img");
    img.src = data.image;
    img.alt = `${data.title} preview`;
    thumb.appendChild(img);

    if (data.badge) {
      const badge = document.createElement("span");
      badge.className = `project-badge mono${data.featured ? " is-featured" : ""}`;
      badge.textContent = data.badge;
      thumb.appendChild(badge);
    }

    const num = document.createElement("span");
    num.className = "project-num mono";
    num.textContent = `${String(index + 1).padStart(2, "0")} / ${total}`;
    thumb.appendChild(num);

    const text = document.createElement("div");
    text.className = "meta-copy";
    const h3 = document.createElement("h3");
    h3.textContent = data.title;
    const p = document.createElement("p");
    p.textContent = data.tagline || "";
    text.appendChild(h3);
    text.appendChild(p);

    if (Array.isArray(data.languages) && data.languages.length) {
      const chips = document.createElement("div");
      chips.className = "card-tags";
      data.languages.slice(0, data.featured ? 4 : 3).forEach((t) => {
        const span = document.createElement("span");
        span.className = "mono";
        span.textContent = t;
        chips.appendChild(span);
      });
      text.appendChild(chips);
    }

    const arrow = document.createElement("span");
    arrow.className = "arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.innerHTML = "&#8599;";

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.appendChild(text);
    meta.appendChild(arrow);

    card.appendChild(thumb);
    card.appendChild(meta);
    container.appendChild(card);
  });
}

/* Experience timeline — newest first. `tag` = small label on the card.
   `ku` holds the Kurdish version (period stays the same). */
const EXPERIENCE = [
  {
    period: "2025 — Present",
    tag: "CEO · Agency",
    title: "CEO & Founder",
    place: "Vayno Agency · vayno.dev",
    desc: "CEO and co-founder of Vayno, an independent creative and digital agency rooted in Kurdistan. I lead technical strategy, client delivery, and product architecture across websites, online stores, desktop applications, and brand systems — including Planorwise, SyncroByt, Shax Store, X Barber, and Marya Design.",
    ku: {
      tag: "بەڕێوەبەری گشتی · ئاژانس",
      title: "بەڕێوەبەری گشتی و دامەزرێنەر",
      place: "ئاژانسی Vayno · vayno.dev",
      desc: "بەڕێوەبەری گشتی و دامەزرێنەری Vayno، ئاژانسێکی داهێنان و دیجیتاڵی سەربەخۆ لە کوردستان. سەرپەرشتی ستراتیژیی تەکنیکی و گەشەپێدانی ماڵپەڕ و فرۆشگای ئۆنلاین و بەرنامەی دێسکتۆپ و براند دەکەم — لەوانە Planorwise، SyncroByt، Shax Store، X Barber و Marya Design."
    }
  },
  {
    period: "2025 — Present",
    tag: "Company · Dev",
    title: "Software Developer",
    place: "Aice.tech",
    desc: "Working as a developer for Aice.tech — building production software, interactive web & desktop interfaces, server backends, and AI-powered digital products alongside the Aice team.",
    ku: {
      tag: "کۆمپانیا · گەشەپێدان",
      title: "گەشەپێدەری سۆفتوێر",
      place: "کۆمپانیای Aice.tech",
      desc: "کارکردن وەک گەشەپێدەر لە کۆمپانیای Aice.tech — دروستکردنی سۆفتوێری کردەیی، ڕووکاری وێب و دێسکتۆپ، سیستەمی سێرڤەر و بەرهەمی دیجیتاڵی پاڵپشتکراو بە AI لەگەڵ تیمی Aice."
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
      desc: "گەشەپێدەری سەرەکی Planorwise (بەرنامەی دێسکتۆپی خوێندن و سەرنج بۆ ویندۆز بە ژووری خوێندنی زیندوو، نەخشەی کارت و ١٣ ڕووکار) و SyncroByt (پیشاندانی زیندووی تێکستی گۆرانی بۆ Spotify و Apple Music بە ١٩ شێواز)."
    }
  },
  {
    period: "2025 — Present",
    tag: "Founder",
    title: "Founder & Lead Developer",
    place: "Shax Store · shaxstore.fit",
    desc: "Founded and lead Shax Store — owning the brand vision, server hosting, multilingual storefront, complete admin dashboard, shipment/storage tracking, and Telegram order bot end-to-end.",
    ku: {
      tag: "دامەزرێنەر",
      title: "دامەزرێنەر و گەشەپێدەری سەرەکی",
      place: "Shax Store · shaxstore.fit",
      desc: "دامەزرێنەر و بەڕێوەبەری Shax Store — بەرپرسی ئامانج، میوانداری سێرڤەر، فرۆشگای سێ زمانە، پانێڵی ئەدمینی تەواو، بەشی کۆگا و بۆتی تێلێگرامی داواکاری لە سەرەتاوە تا بڵاوکردنەوە."
    }
  },
  {
    period: "2024 — Present",
    tag: "Infra · AI · Design",
    title: "Server Host, AI Professional & Graphic Designer",
    place: "Independent · Freelance",
    desc: "Deploy and manage live Linux/VPS & cloud servers, architect AI workflows and automation systems, and craft graphic design, brand visuals, and motion video with Figma, Photoshop, Premiere Pro, and After Effects.",
    ku: {
      tag: "سێرڤەر · AI · دیزاین",
      title: "میوانداری سێرڤەر، پسپۆڕی AI و دیزاینەری گرافیک",
      place: "سەربەخۆ · ئازاد",
      desc: "بڵاوکردنەوە و بەڕێوەبردنی سێرڤەری Linux/VPS و کڵاود، بنیاتنانی سیستەمی AI و ئۆتۆمەیشن، و دروستکردنی دیزاینی گرافیک و ناسنامەی بینراو و مۆنتاژی ڤیدیۆ بە Figma و Photoshop و Premiere Pro و After Effects."
    }
  },
  {
    period: "2025 — Present",
    tag: "Education",
    title: "Software Engineering",
    place: "Salahaddin University · College of Engineering",
    desc: "Formal engineering training alongside leading Vayno and shipping production software — data structures, databases, and secure system architecture.",
    ku: {
      tag: "خوێندن",
      title: "ئەندازیاری سۆفتوێر",
      place: "زانکۆی صلاحالدین · کۆلێژی ئەندازیاری",
      desc: "خوێندنی فەرمیی ئەندازیاری لە پاڵ بەڕێوەبردنی Vayno و دروستکردنی سۆفتوێری کردەیی — داتا ستراکچەر، داتابەیس و پێکهاتەی سیستەمی پارێزراو."
    }
  }
];

/* "What I do" cards — icon = key in ROLE_ICONS */
const ROLES = [
  {
    icon: "rocket",
    title: "CEO of Vayno Agency",
    desc: "Leading Vayno (vayno.dev) from vision to shipped products — guiding strategy, design direction, and engineering for clients and our own ventures.",
    points: ["CEO & Founder", "Product roadmap", "End-to-end delivery"],
    ku: {
      title: "بەڕێوەبەری گشتی ئاژانسی Vayno",
      desc: "سەرکردایەتی ئاژانسی Vayno (vayno.dev) لە بیرۆکەوە تا بەرهەمی بڵاوکراوە — ڕێنمایی ستراتیژی، دیزاین و گەشەپێدان بۆ کڕیاران و پرۆژەکانی خۆمان.",
      points: ["بەڕێوەبەری گشتی و دامەزرێنەر", "نەخشەڕێگای بەرهەم", "تەواوکردن لە سەرەتاوە تا کۆتایی"]
    }
  },
  {
    icon: "apps",
    title: "Application Creator & Developer",
    desc: "Main developer behind Planorwise and SyncroByt, and software developer at Aice.tech — building fast native desktop, mobile, and full-stack web applications.",
    points: ["Desktop & Web Apps", "Developer at Aice.tech", "Planorwise & SyncroByt"],
    ku: {
      title: "دروستکەری بەرنامە و گەشەپێدەر",
      desc: "گەشەپێدەری سەرەکی Planorwise و SyncroByt، و گەشەپێدەر لە Aice.tech — دروستکردنی بەرنامەی خێرای دێسکتۆپ و مۆبایل و وێبی فول-ستاک.",
      points: ["بەرنامەی دێسکتۆپ و وێب", "گەشەپێدەر لە Aice.tech", "Planorwise و SyncroByt"]
    }
  },
  {
    icon: "server",
    title: "Server Hosting & Infrastructure",
    desc: "Configuring, securing, and running production servers — VPS deployments, custom WebSocket backends, databases, domains, SSL, and reliable uptime.",
    points: ["Linux, VPS & Cloud", "Databases & Backends", "Security & Uptime"],
    ku: {
      title: "میوانداری سێرڤەر و ژێرخان",
      desc: "ڕێکخستن و پاراستن و بەڕێوەبردنی سێرڤەری کارا — VPS و کڵاود، سێرڤەری WebSocket، داتابەیس، دۆمەین و SSL بە سەقامگیری بەرز.",
      points: ["Linux و VPS و کڵاود", "داتابەیس و باکئێند", "پاراستن و سەقامگیری"]
    }
  },
  {
    icon: "spark",
    title: "AI Professional",
    desc: "Designing production AI workflows, prompt architectures, intelligent automation, and custom bots that supercharge software quality and shipping speed.",
    points: ["AI Systems & Prompts", "Automation & Bots", "AI-Powered Shipping"],
    ku: {
      title: "پسپۆڕی زیرەکی دەستکرد (AI)",
      desc: "دروستکردنی سیستەم و ڕێکخستنی زیرەکی دەستکرد، پرۆمپتی ورد، ئۆتۆمەیشن و بۆتی تایبەت کە خێرایی و کوالیتی گەشەپێدان چەند هێندە دەکەن.",
      points: ["سیستەمی AI و پرۆمپت", "ئۆتۆمەیشن و بۆت", "خێرایی بەرز بە AI"]
    }
  },
  {
    icon: "design",
    title: "Graphic Design & Visual Craft",
    desc: "Shaping sharp brand visuals, UI layouts, campaign artwork, and motion graphics so every product looks as strong as the code behind it.",
    points: ["Graphic & Brand Design", "UI/UX Interfaces", "Motion & Video"],
    ku: {
      title: "دیزاینی گرافیک و هونەری بینراو",
      desc: "دروستکردنی ناسنامەی بینراوی بەهێز، ڕووکاری UI، پۆستەری ڕیکلام و مۆشن گرافیک بۆ ئەوەی هەر بەرهەمێک هێندەی کۆدەکەی جوان بێت.",
      points: ["دیزاینی گرافیک و براند", "ڕووکاری UI/UX", "مۆشن و ڤیدیۆ"]
    }
  },
  {
    icon: "puzzle",
    title: "Problem Solver & Full-Stack Builder",
    desc: "Turning complex business and engineering challenges into fast, secure, multilingual (English, Kurdish & Arabic) software that runs smoothly in production.",
    points: ["Root-cause engineering", "Multilingual RTL UX", "Fast execution"],
    ku: {
      title: "چارەسەرکەری کێشە و فول-ستاک",
      desc: "گۆڕینی کێشە ئاڵۆزەکانی تەکنەلۆژیا و بزنس بۆ سۆفتوێری خێرا و پارێزراو و فرەزمان (کوردی و ئینگلیزی و عەرەبی) کە بە باشی کار دەکات.",
      points: ["چارەسەری ڕەگی کێشە", "پشتگیری فرەزمان و RTL", "جێبەجێکردنی خێرا"]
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

/* "How I lead a project" steps */
const PROCESS = [
  {
    title: "Understand",
    desc: "Dig into the real problem, the users, and the business goal before writing a single line of code.",
    ku: { title: "تێگەیشتن", desc: "پێش نووسینی یەک دێڕ کۆد، لە کێشە ڕاستەقینەکە و بەکارهێنەران و ئامانجەکە تێدەگەم." }
  },
  {
    title: "Design & Architect",
    desc: "Craft the visual identity, interface system, database schema, and server architecture so every layer fits.",
    ku: { title: "دیزاین و پێکهاتە", desc: "ناسنامەی بینراو و ڕووکار و داتابەیس و پێکهاتەی سێرڤەر بە شێوەیەکی گونجاو دیزاین دەکەم." }
  },
  {
    title: "Build at AI Speed",
    desc: "Engineer desktop apps, web platforms, and APIs with AI-powered workflows — fast, clean, and secure.",
    ku: { title: "دروستکردن بە خێرایی AI", desc: "بەرنامەی دێسکتۆپ و وێب و API بە ڕێکخستنی پێشکەوتووی AI دروست دەکەم — خێرا، پاک و پارێزراو." }
  },
  {
    title: "Host, Launch & Scale",
    desc: "Deploy onto live servers, ship releases, listen to users, and keep leading the product forward.",
    ku: { title: "میوانداری و بڵاوکردنەوە", desc: "لەسەر سێرڤەری کارا بڵاوی دەکەمەوە، فیدباک کۆدەکەمەوە و بەردەوام بەرهەمەکە پەرە پێ دەدەم." }
  }
];

/* ============================================================
   LANGUAGE TOGGLE (EN / Kurdish-Sorani)
   - Static texts carry data-i18n="key" in the HTML files
   - Dynamic data uses `ku` sub-objects (EXPERIENCE / ROLES / PROCESS)
   - Choice is saved in localStorage ("hh-lang")
   - Kurdish switches the page to RTL automatically
   ============================================================ */
const langState = { lang: "en" };
try {
  const saved = localStorage.getItem("hh-lang");
  if (saved === "ku" || saved === "en") langState.lang = saved;
} catch (e) { /* private mode etc. */ }

const I18N = {
  en: {
    typedWords: [
      "CEO & Founder of Vayno Agency",
      "Main Developer — Planorwise & SyncroByt",
      "Software Developer at Aice.tech",
      "Application Creator & Server Host",
      "AI Professional & Graphic Designer"
    ],
    roles: [
      "CEO of Vayno Agency",
      "Developer at Aice.tech",
      "Main Developer · Planorwise",
      "Main Developer · SyncroByt",
      "Application Creator",
      "Server Hosting",
      "AI Professional",
      "Graphic Designer"
    ],
    badge: "✦ CEO of Vayno · Developer at Aice.tech",
    titleOne: "Software",
    titleTwo: "Developer",
    bio: "CEO & Founder of Vayno Agency and Software Developer at Aice.tech. Main developer behind Planorwise and SyncroByt — I build desktop & web applications, host & manage servers, craft graphic design, and engineer AI workflows from idea to live launch.",
    pillApps: "Application Creator",
    pillHosting: "Server Hosting",
    pillAI: "AI Professional",
    pillDesign: "Graphic Design",
    ctaWork: "View my work",
    ctaTalk: "Let's talk",
    statCeoVal: "CEO",
    statCeoLbl: "Vayno Agency ↗",
    statAiceVal: "Dev",
    statAiceLbl: "Aice.tech",
    statProducts: "Live Products",
    statYears: "Years Shipping",
    scrollLbl: "Scroll",
    aboutEyebrow: "01 — What I do",
    aboutTitle: "More than just code",
    aboutSub: "I combine agency leadership, full-stack & desktop engineering, server infrastructure, graphic design and AI to turn bold ideas into live products.",
    processEyebrow: "02 — Leadership",
    processTitle: "How I Lead a Project",
    processSub: "The process I follow across Vayno, Aice.tech and my own products — so ideas become real shipped software.",
    stepLbl: "Step",
    showcaseEyebrow: "03 — Selected work",
    showcaseTitle: "Portfolio Showcase",
    showcaseSub: "Flagship apps I built as Main Developer — Planorwise & SyncroByt — alongside every product shipped through Vayno Agency.",
    tabProjects: "Projects",
    tabStack: "Tech Stack",
    tabCerts: "Certificates",
    previewsTitle: "Project Previews",
    openProject: "Open Project",
    viewCode: "View Code",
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
    toolsTitle: "Tools & Platforms",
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
    expEyebrow: "04 — Experience",
    expTitle: "Experience",
    expSub: "Leading Vayno Agency, developing at Aice.tech, and shipping flagship desktop & web products.",
    expYears: "Years of Experience",
    contactEyebrow: "05 — Contact",
    contactTitle: "Let's Build Something",
    contactSub: "Have an application, website, server setup or AI product in mind? Let's build it together.",
    connectTitle: "Connect With Me",
    connectSub: "Find me on my platforms — or reach my agency Vayno directly.",
    vaynoBannerTitle: "Vayno Agency — vayno.dev",
    vaynoBannerSub: "CEO & Founder · Websites, software, apps & brands",
    ulTitle: "Useful Links & Tools",
    ulSub: "My tools, resources and link store",
    tiktokProfile: "TikTok Profile",
    sayHello: "Say hello",
    footerRole: "CEO of Vayno · Developer at Aice.tech · Application Creator · AI Professional",
    backToTop: "Back to top ↑",
    copyright: "© 2026 Harzheen Hawzheen — All rights reserved.",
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
    typedWords: [
      "بەڕێوەبەری گشتی و دامەزرێنەری Vayno",
      "گەشەپێدەری سەرەکی — Planorwise و SyncroByt",
      "گەشەپێدەری سۆفتوێر لە Aice.tech",
      "دروستکەری بەرنامە و میوانداری سێرڤەر",
      "پسپۆڕی AI و دیزاینەری گرافیک"
    ],
    roles: [
      "بەڕێوەبەری گشتی Vayno",
      "گەشەپێدەر لە Aice.tech",
      "گەشەپێدەری سەرەکی · Planorwise",
      "گەشەپێدەری سەرەکی · SyncroByt",
      "دروستکەری بەرنامە",
      "میوانداری سێرڤەر",
      "پسپۆڕی AI",
      "دیزاینەری گرافیک"
    ],
    badge: "✦ بەڕێوەبەری گشتی Vayno · گەشەپێدەر لە Aice.tech",
    titleOne: "گەشەپێدەری",
    titleTwo: "سۆفتوێر",
    bio: "بەڕێوەبەری گشتی و دامەزرێنەری ئاژانسی Vayno و گەشەپێدەری سۆفتوێر لە کۆمپانیای Aice.tech. گەشەپێدەری سەرەکی Planorwise و SyncroByt — بەرنامەی دێسکتۆپ و وێب دروست دەکەم، سێرڤەر میوانداری و بەڕێوە دەبەم، دیزاینی گرافیک و سیستەمی AI لە بیرۆکەوە تا بڵاوکردنەوە بنیات دەنێم.",
    pillApps: "دروستکەری بەرنامە",
    pillHosting: "میوانداری سێرڤەر",
    pillAI: "پسپۆڕی AI",
    pillDesign: "دیزاینی گرافیک",
    ctaWork: "سەیری کارەکانم بکە",
    ctaTalk: "با قسە بکەین",
    statCeoVal: "CEO",
    statCeoLbl: "ئاژانسی Vayno ↗",
    statAiceVal: "Dev",
    statAiceLbl: "Aice.tech",
    statProducts: "بەرهەمی کارا",
    statYears: "ساڵ دروستکردن",
    scrollLbl: "بۆ خوارەوە",
    aboutEyebrow: "٠١ — چی دەکەم",
    aboutTitle: "زیاتر لە تەنها کۆد",
    aboutSub: "سەرکردایەتی ئاژانس، گەشەپێدانی بەرنامە و وێب، میوانداری سێرڤەر، دیزاینی گرافیک و زیرەکی دەستکرد تێکەڵ دەکەم بۆ گەیاندنی بیرۆکەکان بە بەرهەمی کارا.",
    processEyebrow: "٠٢ — سەرکردایەتی",
    processTitle: "چۆن پرۆژەیەک بەڕێوە دەبەم",
    processSub: "ئەو ڕێگایەی لە Vayno و Aice.tech و بەرهەمەکانی خۆمدا پەیڕەوی دەکەم — بۆ ئەوەی بیرۆکە ببێتە سۆفتوێری ڕاستەقینە.",
    stepLbl: "هەنگاو",
    showcaseEyebrow: "٠٣ — کارە هەڵبژێردراوەکان",
    showcaseTitle: "پیشاندانی کارەکانم",
    showcaseSub: "بەرنامە سەرەکییەکانم وەک گەشەپێدەری سەرەکی — Planorwise و SyncroByt — لەگەڵ هەموو ئەو بەرهەمانەی لە ڕێگەی ئاژانسی Vayno بڵاومان کردوونەتەوە.",
    tabProjects: "پرۆژەکان",
    tabStack: "تەکنەلۆژیا",
    tabCerts: "بڕوانامەکان",
    previewsTitle: "تایبەتمەندییەکان",
    openProject: "کردنەوەی پرۆژە",
    viewCode: "سەیری کۆد",
    certTag: "بڕوانامە",
    langTag: "زمان",
    certEnglishName: "بڕوانامەی زمانی ئینگلیزی",
    certEnglishDesc: "شارەزایی زمانی ئینگلیزی.",
    certHtmlName: "بڕوانامەی HTML",
    certHtmlDesc: "شارەزا لە بنەماکانی HTML.",
    certCssName: "بڕوانامەی CSS",
    certCssDesc: "شارەزا لە بنەماکانی CSS.",
    langKurdishName: "کوردی — زمانی دایک",
    langKurdishDesc: "زمانی دایکە — تەواو شارەزا.",
    certJavaName: "جاڤا",
    certJavaDesc: "پێشکەوتن لە جاڤا — OOP و پێکهاتە و دروستکردنی بەرنامەی ڕاستەقینە.",
    certJsName: "JavaScript",
    certJsDesc: "قووڵکردنەوەی JavaScript — DOM و ES6 و بەرنامەی وێبی کارلێکدار.",
    certPremiereName: "ئەدۆبی پریمێر پرۆ",
    certPremiereDesc: "مۆنتاژی پرۆفیشناڵ — بڕین و ڕەنگ و دەنگ.",
    certAeName: "ئەفتر ئیفێکتس",
    certAeDesc: "مۆشن گرافیک و ئیفێکتی بینراو.",
    certProgress: "لە بەرەوپێشچووندایە",
    toolsTitle: "ئامراز و پلاتفۆرمەکان",
    toolAI: "سیستەمەکانی AI و LLM",
    chipAppCreator: "دروستکەری بەرنامە",
    chipHosting: "میوانداری و بەڕێوەبردنی سێرڤەر",
    chipAIPro: "پسپۆڕی زیرەکی دەستکرد (AI)",
    chipGraphicDesign: "دیزاینی گرافیک",
    chipFullstack: "گەشەپێدانی وێبی فول-ستاک",
    chipPrompt: "ئەندازیاری پرۆمپت",
    chipBots: "ئۆتۆمەیشن و بۆتی AI",
    chipVps: "سێرڤەری Linux و VPS و کڵاود",
    chipKurdish: "کوردی",
    expEyebrow: "٠٤ — ئەزموون",
    expTitle: "ئەزموون",
    expSub: "سەرکردایەتی ئاژانسی Vayno، کارکردن لە Aice.tech و دروستکردنی بەرنامە سەرەکییەکانی دێسکتۆپ و وێب.",
    expYears: "ساڵ ئەزموون",
    contactEyebrow: "٠٥ — پەیوەندی",
    contactTitle: "با شتێک پێکەوە دروست بکەین",
    contactSub: "بەرنامەیەک، وێبسایتێک، سێرڤەرێک یان پرۆژەیەکی AIـت لە مێشکدایە؟ با پێکەوە دروستی بکەین.",
    connectTitle: "پەیوەندیم پێوە بکە",
    connectSub: "پلاتفۆرمەکانم — یان ڕاستەوخۆ لە ڕێگەی ئاژانسی Vayno پەیوەندی بکە.",
    vaynoBannerTitle: "ئاژانسی Vayno — vayno.dev",
    vaynoBannerSub: "بەڕێوەبەری گشتی و دامەزرێنەر · وێبسایت، سۆفتوێر، بەرنامە و براند",
    ulTitle: "لینک و ئامرازە بەسوودەکانم",
    ulSub: "ئامراز و سەرچاوە و فرۆشگای لینکەکەم",
    tiktokProfile: "پرۆفایلی تیکتۆک",
    sayHello: "سڵاوێک بکە",
    footerRole: "بەڕێوەبەری گشتی Vayno · گەشەپێدەر لە Aice.tech · دروستکەری بەرنامە · پسپۆڕی AI",
    backToTop: "بۆ سەرەوە ↑",
    copyright: "© ٢٠٢٦ هەرژین هاوژین — هەموو مافەکان پارێزراون.",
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
    if (value != null) {
      el.textContent = value;
      delete el.dataset.splitDone;
    }
  });

  // button shows the language you would switch TO
  const other = lang === "ku" ? "en" : "ku";
  const flag = document.getElementById("lang-flag");
  const code = document.getElementById("lang-code");
  if (flag) flag.innerHTML = FLAG_SVG[other];
  if (code) code.textContent = other.toUpperCase();
}

// re-render every language-dependent block after a language switch
function restartExperience() {
  ["timeline", "role-grid", "steps", "marquee-track"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = "";
  });
  renderExperience();
  renderRoles();
  renderProcess();
  renderMarquee();
  initSplitHeadings(true);
  initReveal();
}

function renderRoles() {
  const grid = document.getElementById("role-grid");
  if (!grid) return;

  ROLES.forEach((entry, i) => {
    const role = langState.lang === "ku" && entry.ku ? entry.ku : entry;
    const card = document.createElement("article");
    card.className = `role-card reveal${i === 0 ? " featured" : ""}`;

    const top = document.createElement("div");
    top.className = "role-top";
    const icon = document.createElement("span");
    icon.className = "role-icon";
    icon.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ROLE_ICONS[entry.icon] || ""}</svg>`;
    const num = document.createElement("span");
    num.className = "role-num mono";
    num.textContent = String(i + 1).padStart(2, "0");
    top.appendChild(icon);
    top.appendChild(num);

    const h3 = document.createElement("h3");
    h3.textContent = role.title;
    const p = document.createElement("p");
    p.textContent = role.desc;

    const ul = document.createElement("ul");
    ul.className = "role-points";
    (role.points || []).forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      ul.appendChild(li);
    });

    card.appendChild(top);
    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(ul);
    grid.appendChild(card);
  });
}

function renderProcess() {
  const list = document.getElementById("steps");
  if (!list) return;
  const stepLbl = I18N[langState.lang].stepLbl;

  PROCESS.forEach((entry, i) => {
    const step = langState.lang === "ku" && entry.ku ? entry.ku : entry;
    const li = document.createElement("li");
    li.className = "step-card";

    const num = document.createElement("span");
    num.className = "step-num mono";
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

function renderMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track) return;
  const roles = I18N[langState.lang].roles || [];
  // two copies so the loop is seamless
  for (let copy = 0; copy < 2; copy++) {
    roles.forEach((role) => {
      const word = document.createElement("span");
      word.className = "m-word";
      word.textContent = role;
      const star = document.createElement("span");
      star.className = "m-star";
      star.textContent = "✦";
      track.appendChild(word);
      track.appendChild(star);
    });
  }
}

function initLangToggle() {
  const btn = document.getElementById("lang-btn");
  applyLang(langState.lang);
  if (!btn) return;
  btn.addEventListener("click", () => {
    applyLang(langState.lang === "ku" ? "en" : "ku");
    restartExperience();
    if (typeof typeRestart === "function") typeRestart();
  });
}

let typeRestart = null;

function initTypeEffect() {
  const el = document.getElementById("typed");
  if (!el) return;

  const words = () => I18N[langState.lang].typedWords;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let wordIndex = 0;
  let charCount = 0;
  let deleting = false;
  let timer = null;

  function stop() {
    if (timer) { clearTimeout(timer); timer = null; }
  }

  function tick() {
    const list = words();
    const word = list[wordIndex % list.length];
    charCount += deleting ? -1 : 1;
    el.textContent = word.slice(0, charCount);

    let delay = deleting ? 42 : 78;
    if (!deleting && charCount === word.length) {
      delay = 1800;
      deleting = true;
    } else if (deleting && charCount === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % list.length;
      delay = 340;
    }
    timer = setTimeout(tick, delay);
  }

  if (reduced) {
    el.textContent = words()[0] || "";
    typeRestart = () => { el.textContent = words()[0] || ""; };
    return;
  }

  stop();
  wordIndex = 0;
  charCount = 0;
  deleting = false;
  tick();

  typeRestart = () => {
    stop();
    wordIndex = 0;
    charCount = 0;
    deleting = false;
    tick();
  };
}

function initReveal() {
  const els = document.querySelectorAll(".reveal, .reveal-stagger, .timeline, .draw-rule, [data-split]");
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
  }, { threshold: 0.1 });

  els.forEach((el) => {
    if (!el.classList.contains("in")) observer.observe(el);
  });
}

function renderExperience() {
  const container = document.getElementById("timeline");
  if (!container) return;

  EXPERIENCE.forEach((entry) => {
    const job = langState.lang === "ku" && entry.ku ? entry.ku : entry;
    const item = document.createElement("article");
    item.className = "t-item reveal";

    const head = document.createElement("div");
    head.className = "t-head";
    const period = document.createElement("p");
    period.className = "t-period";
    period.textContent = entry.period;
    head.appendChild(period);
    if (job.tag) {
      const tag = document.createElement("span");
      tag.className = "t-tag mono";
      tag.textContent = job.tag;
      head.appendChild(tag);
    }

    const title = document.createElement("h3");
    title.textContent = job.title;

    const place = document.createElement("span");
    place.className = "t-place";
    place.textContent = job.place || "";

    const desc = document.createElement("p");
    desc.className = "t-desc";
    desc.textContent = job.desc || "";

    item.appendChild(head);
    item.appendChild(title);
    if (job.place) item.appendChild(place);
    item.appendChild(desc);
    container.appendChild(item);
  });
}

function initParallax() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) return;

  const glows = Array.from(document.querySelectorAll(".backdrop .orb"));
  if (!glows.length) return;

  const factors = [-0.05, 0.04, -0.035, 0.03];
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      glows.forEach((glow, i) => {
        glow.style.marginTop = `${y * factors[i % factors.length]}px`;
      });
      ticking = false;
    });
  }, { passive: true });
}

/* decorative hero code editor — types a snippet on loop */
function initCodeWindow() {
  const codeEl = document.getElementById("cw-code");
  if (!codeEl) return;

  const LINES = [
    [["// harzheen.js \u2014 CEO of Vayno \u00B7 Dev at Aice.tech", "cm"]],
    [["const ", "kw"], ["harzheen", "var"], [" = {", "pl"]],
    [["  ceoOf: ", "pl"], ["'Vayno Agency (vayno.dev)'", "str"], [",", "pl"]],
    [["  developerAt: ", "pl"], ["'Aice.tech'", "str"], [",", "pl"]],
    [["  mainDev: [", "pl"], ["'Planorwise'", "str"], [", ", "pl"], ["'SyncroByt'", "str"], ["],", "pl"]],
    [["  craft: [", "pl"], ["'App Creator'", "str"], [", ", "pl"], ["'Server Hosting'", "str"], [",", "pl"]],
    [["          ", "pl"], ["'AI Pro'", "str"], [", ", "pl"], ["'Graphic Design'", "str"], ["],", "pl"]],
    [["  secureByDefault: ", "pl"], ["true", "num"], [",", "pl"]],
    [["};", "pl"]],
    [["harzheen.", "pl"], ["ship", "fn"], ["(", "pl"], ["'bold ideas'", "str"], [");", "pl"]]
  ];

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function renderAll() {
    codeEl.innerHTML = "";
    LINES.forEach((tokens, lineIndex) => {
      tokens.forEach(([text, cls]) => {
        const span = document.createElement("span");
        span.className = cls;
        span.textContent = text;
        codeEl.appendChild(span);
      });
      if (lineIndex < LINES.length - 1) {
        codeEl.appendChild(document.createTextNode("\n"));
      }
    });
  }

  if (reduced) { renderAll(); return; }

  let li = 0, ti = 0, ch = 0, timer = null;

  function tick() {
    if (document.hidden) { timer = setTimeout(tick, 300); return; }

    const tokens = LINES[li];

    if (ti >= tokens.length) {
      if (li >= LINES.length - 1) {
        timer = setTimeout(() => { codeEl.innerHTML = ""; li = 0; ti = 0; ch = 0; tick(); }, 4200);
        return;
      }
      codeEl.appendChild(document.createTextNode("\n"));
      li += 1; ti = 0; ch = 0;
      timer = setTimeout(tick, 80);
      return;
    }

    const [text, cls] = tokens[ti];
    if (ch === 0) {
      const span = document.createElement("span");
      span.className = cls;
      codeEl.appendChild(span);
    }
    ch += 1;
    codeEl.lastChild.textContent = text.slice(0, ch);
    if (ch >= text.length) { ti += 1; ch = 0; }
    timer = setTimeout(tick, 16 + Math.random() * 34);
  }

  timer = setTimeout(tick, 900);
}

function initFontLoader() {
  const LOCAL =
    /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-sans-serif|ui-serif|ui-monospace|arial|helvetica|georgia|times new roman|courier new|verdana|tahoma|trebuchet ms|impact)$/i;
  const styles = getComputedStyle(document.documentElement);
  ["--font-body", "--font-heading", "--font-mono", "--font-display", "--font-code"].forEach((variable) => {
    const name = styles
      .getPropertyValue(variable)
      .split(",")[0]
      .replace(/["']/g, "")
      .trim();
    if (!name || LOCAL.test(name)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=" +
      name.replace(/ /g, "+") +
      ":wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
  });
}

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
        // Ensure staggered chips / cert cards reveal cleanly when switching tabs
        const revealables = panel.querySelectorAll(".reveal, .pop-seq");
        revealables.forEach((el) => el.classList.remove("in"));
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            revealables.forEach((el) => el.classList.add("in"));
          });
        });
      }
    });
  });
}

function initParticles() {
  const canvas = document.getElementById("particles");
  if (!canvas) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dots = [];
  let rafId = null;
  let running = false;
  let inView = true;
  const mouse = { x: -9999, y: -9999 };
  const LINK_DIST = 110;
  const MOUSE_DIST = 130;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(90, Math.max(30, Math.floor((width * height) / 16000)));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 0.6
    }));
  }

  function step() {
    if (!running) return;
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      d.x += d.vx;
      d.y += d.vy;

      const mdx = d.x - mouse.x;
      const mdy = d.y - mouse.y;
      const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mdist < MOUSE_DIST && mdist > 0.01) {
        const force = ((MOUSE_DIST - mdist) / MOUSE_DIST) * 0.4;
        d.x += (mdx / mdist) * force;
        d.y += (mdy / mdist) * force;
      }

      if (d.x < -12) d.x = width + 12;
      else if (d.x > width + 12) d.x = -12;
      if (d.y < -12) d.y = height + 12;
      else if (d.y > height + 12) d.y = -12;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(216, 218, 224, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < dots.length; j++) {
        const o = dots[j];
        const dx = d.x - o.x;
        const dy = d.y - o.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < LINK_DIST * LINK_DIST) {
          const alpha = (1 - Math.sqrt(dist2) / LINK_DIST) * 0.16;
          ctx.strokeStyle = `rgba(212, 216, 224, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(o.x, o.y);
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (!running) {
      running = true;
      rafId = requestAnimationFrame(step);
    }
  }

  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  window.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  }, { passive: true });

  window.addEventListener("resize", resize);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (inView) start();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView && !document.hidden) start();
      else stop();
    }, { threshold: 0 }).observe(canvas);
  }

  resize();
  start();
}

/* ============================================================
   NEW MOTION CHOREOGRAPHY (inspired by kinetic editorial craft,
   tuned for Harzheen's dark monochrome living-silver aesthetic)
   ============================================================ */

/* 1. Snappy monochrome opening curtain — once per session, skipped on reduced motion */
function initIntroCurtain() {
  const curtain = document.getElementById("intro-curtain");
  if (!curtain) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false;
  try { seen = sessionStorage.getItem("hh-intro-seen") === "1"; } catch (e) { /* ignore */ }

  if (reduced || seen) {
    curtain.remove();
    return;
  }

  try { sessionStorage.setItem("hh-intro-seen", "1"); } catch (e) { /* ignore */ }
  document.documentElement.classList.add("is-intro");

  requestAnimationFrame(() => curtain.classList.add("is-playing"));

  setTimeout(() => {
    curtain.classList.add("is-leaving");
    document.documentElement.classList.remove("is-intro");
    setTimeout(() => curtain.remove(), 760);
  }, 1050);
}

/* 2. Luminous silver scroll progress rail */
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  let ticking = false;
  const update = () => {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

/* 3. Kinetic Split-Character 3D Reveals + Interactive Hover Bounce
      - English (LTR): splits headings by character with per-letter 3D tilt-up + hover bounce.
      - Kurdish (RTL): splits by word so connected Arabic-script ligatures never break.
      - [data-split="lines"]: wraps statement inside a clean clip-mask upward glide. */
function initSplitHeadings(forceReplay = false) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isRtl = document.documentElement.dir === "rtl";

  // Kinetic hero title hover bounce (desktop LTR)
  document.querySelectorAll("[data-kinetic='hero']").forEach((el) => {
    if (reduced || isRtl) return;
    if (el.dataset.splitDone && !forceReplay) return;
    const text = el.textContent;
    if (!text) return;
    el.dataset.splitDone = "1";
    el.setAttribute("aria-label", text);
    el.textContent = "";
    Array.from(text).forEach((ch) => {
      const span = document.createElement("span");
      span.className = "kinetic-char";
      span.setAttribute("aria-hidden", "true");
      span.textContent = ch === " " ? "\u00A0" : ch;
      span.addEventListener("pointerenter", () => {
        span.classList.remove("is-bouncing");
        void span.offsetWidth;
        span.classList.add("is-bouncing");
      });
      span.addEventListener("animationend", () => span.classList.remove("is-bouncing"));
      el.appendChild(span);
    });
  });

  document.querySelectorAll("[data-split]").forEach((el) => {
    const mode = el.dataset.split;
    if (el.dataset.splitDone && !forceReplay) return;
    const raw = el.textContent.trim();
    if (!raw) return;

    el.dataset.splitDone = "1";
    el.setAttribute("aria-label", raw);

    if (reduced) {
      el.classList.add("in");
      return;
    }

    if (mode === "lines") {
      el.textContent = "";
      const mask = document.createElement("span");
      mask.className = "split-line-mask";
      const line = document.createElement("span");
      line.className = "split-line";
      line.setAttribute("aria-hidden", "true");
      line.textContent = raw;
      mask.appendChild(line);
      el.appendChild(mask);
      return;
    }

    // mode === "chars" — split by words in RTL (Kurdish) to preserve connected script!
    el.textContent = "";
    if (isRtl) {
      const words = raw.split(/\s+/);
      words.forEach((word, wi) => {
        const wrap = document.createElement("span");
        wrap.className = "split-word-wrap";
        wrap.setAttribute("aria-hidden", "true");
        const inner = document.createElement("span");
        inner.className = "split-word";
        inner.style.setProperty("--si", String(wi));
        inner.textContent = word;
        wrap.appendChild(inner);
        el.appendChild(wrap);
        if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
      });
    } else {
      let charIndex = 0;
      const words = raw.split(/(\s+)/);
      words.forEach((part) => {
        if (/^\s+$/.test(part)) {
          el.appendChild(document.createTextNode(" "));
          return;
        }
        const wordSpan = document.createElement("span");
        wordSpan.className = "split-word-group";
        wordSpan.setAttribute("aria-hidden", "true");
        Array.from(part).forEach((ch) => {
          const wrap = document.createElement("span");
          wrap.className = "split-char-wrap";
          const inner = document.createElement("span");
          inner.className = "split-char";
          inner.style.setProperty("--si", String(charIndex));
          charIndex += 1;
          inner.textContent = ch;
          inner.addEventListener("pointerenter", () => {
            if (!el.classList.contains("in")) return;
            inner.classList.remove("is-bouncing");
            void inner.offsetWidth;
            inner.classList.add("is-bouncing");
          });
          inner.addEventListener("animationend", () => inner.classList.remove("is-bouncing"));
          wrap.appendChild(inner);
          wordSpan.appendChild(wrap);
        });
        el.appendChild(wordSpan);
      });
    }
  });
}

/* 4. Scroll-scrubbed clip-path curtain + inner thumbnail parallax on project cards */
function initScrollScrub() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const frames = Array.from(document.querySelectorAll(".scrub-frame"));
  if (!frames.length) return;

  let ticking = false;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const paint = () => {
    const vh = window.innerHeight || 900;
    frames.forEach((frame) => {
      const rect = frame.getBoundingClientRect();
      // Reveal clip-path smoothly as top moves from 98% down to 36% of viewport
      const revealP = clamp((vh * 0.98 - rect.top) / (vh * 0.62), 0, 1);
      const eased = 1 - Math.pow(1 - revealP, 3);
      const insetV = ((1 - eased) * 7).toFixed(2);
      const insetH = ((1 - eased) * 3.5).toFixed(2);
      frame.style.clipPath = `inset(${insetV}% ${insetH}% round 14px)`;

      // Inner image subtle vertical parallax across full viewport pass
      const img = frame.querySelector("img");
      if (img) {
        const travel = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
        const shift = ((travel - 0.5) * -22).toFixed(2);
        img.style.setProperty("--py", `${shift}px`);
      }
    });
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

/* 5. Floating monochrome marquee pill cursor on project cards */
function initMarqueeCursor() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;
  if (!document.querySelector(".project")) return;

  const wrap = document.createElement("div");
  wrap.className = "marquee-cursor";
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML =
    '<div class="marquee-pill"><div class="marquee-pill-track">' +
    '<span>VIEW PROJECT</span><span>✦</span><span>EXPLORE</span><span>✦</span>' +
    '<span>VIEW PROJECT</span><span>✦</span><span>EXPLORE</span><span>✦</span>' +
    '</div></div>';
  document.body.appendChild(wrap);

  const pill = wrap.querySelector(".marquee-pill");
  const track = wrap.querySelector(".marquee-pill-track");

  let tx = -200, ty = -200, x = -200, y = -200;
  let visible = false;
  let rafId = null;
  let currentLabel = "";

  const setLabel = (label) => {
    if (label === currentLabel) return;
    currentLabel = label;
    track.innerHTML =
      `<span>${label}</span><span>✦</span><span>EXPLORE</span><span>✦</span>` +
      `<span>${label}</span><span>✦</span><span>EXPLORE</span><span>✦</span>`;
  };

  const loop = () => {
    x += (tx - x) * 0.16;
    y += (ty - y) * 0.16;
    wrap.style.transform = `translate3d(${(x + 18).toFixed(1)}px, ${(y - 18).toFixed(1)}px, 0)`;
    if (visible || Math.hypot(tx - x, ty - y) > 0.5) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = null;
    }
  };

  document.addEventListener("pointermove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
    const card = e.target instanceof Element ? e.target.closest(".project") : null;
    if (card) {
      setLabel(card.dataset.cursorText || "VIEW PROJECT");
      if (!visible) {
        visible = true;
        x = tx;
        y = ty;
        pill.classList.add("is-visible");
      }
      if (!rafId) rafId = requestAnimationFrame(loop);
    } else if (visible) {
      visible = false;
      pill.classList.remove("is-visible");
    }
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    visible = false;
    pill.classList.remove("is-visible");
  });
}

/* 6. Magnetic pull on primary buttons */
function initMagnetic() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return;

  document.querySelectorAll(".magnetic").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      el.style.transform = `translate3d(${(dx * 5.5).toFixed(2)}px, ${(dy * 4.5).toFixed(2)}px, 0)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

/* 7. Smooth stat counter animation */
function initStatCounters() {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  const animate = (el) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.max(1, Math.round(eased * target));
      el.textContent = `${val}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  els.forEach((el) => io.observe(el));
}

// --- boot (kept at the very bottom so every const above is initialized first) ---
initIntroCurtain();
initLangToggle();
renderProjectCards();
renderExperience();
renderRoles();
renderProcess();
renderMarquee();
if (document.getElementById("project-title")) {
  renderProject();
}
renderStoreButtons();
if (document.getElementById("links-list")) {
  renderLinksPage();
}

initImageFallbacks();
initPointerEffects();
initFontLoader();
initTypeEffect();
initSplitHeadings();
initReveal();
initScrollProgress();
initScrollScrub();
initMarqueeCursor();
initMagnetic();
initStatCounters();
initParallax();
initTabs();
initParticles();
initCodeWindow();

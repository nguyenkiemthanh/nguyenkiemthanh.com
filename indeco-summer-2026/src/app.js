/**
 * INDECO SUMMER 2026 - Digital Memory Gift App
 * Cô Tô – Gắn kết để vươn xa (18–20.06.2026)
 */

const STORAGE_FAVS = "indeco_summer_2026_favs";
const STORAGE_WALL = "indeco_summer_2026_wall";

const TRACKS = [
  { title: "01. Bình minh Cô Tô", src: "media/audio/01_binh_minh_co_to.mp3" },
  { title: "02. Sóng biển đồng hành", src: "media/audio/02_song_bien_dong_hanh.mp3" },
  { title: "03. Đêm Gala Tỏa Sáng", src: "media/audio/03_gala_toa_sang.mp3" },
];

const DAY_JOURNAL = {
  "2026-06-18": {
    title: "Ngày 18/06/2026 — Khởi hành & Chạm sóng Cô Tô",
    summary:
      "Buổi sáng tại cảng Vân Đồn, cả đại gia đình INDECO cùng lên tàu vượt vịnh Bái Tử Long ra đảo Cô Tô. Buổi chiều check-in Hải đăng Cô Tô và hòa mình vào làn nước mát với những ván SUP đầy ắp tiếng cười.",
  },
  "2026-06-19": {
    title: "Ngày 19/06/2026 — Sức mạnh đồng đội & Đêm Gala Tỏa Sáng",
    summary:
      "Đón bình minh sớm trên biển, khám phá Vịnh Bắc Bộ, bùng nổ tinh thần đồng đội trong sắc áo cam INDECO trên bãi cát và khép lại bằng đêm INDECO Gala Dinner 2026 ấm áp, rạng rỡ.",
  },
  "2026-06-20": {
    title: "Ngày 20/06/2026 — Gìn giữ kỷ niệm & Trở về Vân Đồn",
    summary:
      "Những khung hình lưu luyến trước giờ rời đảo, mang theo trọn vẹn tình đồng nghiệp và năng lượng gắn kết trở về cảng Vân Đồn.",
  },
};

const POSTCARD_FRAMES = [
  { id: "navy", name: "Navy Classic", bg: "#10263D", accent: "#D9AE68", text: "#F8F7F2" },
  { id: "orange", name: "INDECO Orange", bg: "#F26522", accent: "#FFFFFF", text: "#FFFFFF" },
  { id: "ocean", name: "Ocean Breeze", bg: "#167D9A", accent: "#F8F7F2", text: "#FFFFFF" },
  { id: "pearl", name: "Pearl Editorial", bg: "#F8F7F2", accent: "#10263D", text: "#10263D" },
  { id: "gala", name: "Gala Gold", bg: "#091726", accent: "#F5A623", text: "#F8F7F2" },
  { id: "sunset", name: "Hoàng hôn Cô Tô", bg: "#2B3A4A", accent: "#F5A623", text: "#F8F7F2" },
];

let CATALOG = [];
let FAVORITES = new Set(JSON.parse(localStorage.getItem(STORAGE_FAVS) || "[]"));
let activeDay = "2026-06-18";
let galleryFilterDay = "all";
let galleryFilterTopic = "all";
let galleryQuery = "";
let lightboxList = [];
let lightboxIdx = 0;

// Audio state
const audioEl = new Audio();
let trackIdx = 0;
let isPlaying = false;
let userManuallyPaused = false;

// Cinema state
let cinemaTimer = null;
let cinemaIdx = 0;
let cinemaRunning = false;

async function init() {
  try {
    const res = await fetch("src/data/media_catalog.json");
    CATALOG = await res.json();
  } catch (err) {
    console.error("Failed to load media_catalog.json:", err);
    return;
  }

  setupNav();
  setupReveal();
  setupAudio();
  renderChapter02();
  renderChapter02Scenic();
  renderChapter03();
  renderChapter04();
  renderChapter05();
  renderChapter06();
  renderChapter07();
  setupLightbox();
  setupGiftTabs();
  setupCinema();
  setupPostcard();
  setupMemoryWall();
}

function setupNav() {
  const nav = document.getElementById("topNav");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });
  toggle?.addEventListener("click", () => links.classList.toggle("open"));
  links?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );

  document.getElementById("startJourneyBtn")?.addEventListener("click", () => {
    document.getElementById("ch02")?.scrollIntoView({ behavior: "smooth" });
    if (!isPlaying) toggleAudio(true);
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("is-visible");
      });
    },
    { threshold: 0.01 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupAudio() {
  audioEl.src = TRACKS[trackIdx].src;
  audioEl.volume = 0.75;
  audioEl.loop = false;
  audioEl.addEventListener("ended", () => nextTrack(true));

  const playBtn = document.getElementById("audioPlayBtn");
  const nextBtn = document.getElementById("audioNextBtn");
  const volInput = document.getElementById("audioVol");
  if (volInput) volInput.value = "0.75";

  playBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPlaying) userManuallyPaused = true;
    else userManuallyPaused = false;
    toggleAudio();
  });
  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    userManuallyPaused = false;
    nextTrack(true);
  });
  volInput?.addEventListener("input", (e) => {
    audioEl.volume = parseFloat(e.target.value);
  });

  // Respect browser autoplay policy: try on load, or start on first user click/tap
  toggleAudio(true);
  const startOnGesture = () => {
    if (!isPlaying && !userManuallyPaused) toggleAudio(true);
    window.removeEventListener("pointerdown", startOnGesture);
    window.removeEventListener("keydown", startOnGesture);
  };
  window.addEventListener("pointerdown", startOnGesture, { once: true });
  window.addEventListener("keydown", startOnGesture, { once: true });
  updateAudioUI();
}

function toggleAudio(forcePlay = null) {
  const shouldPlay = forcePlay !== null ? forcePlay : !isPlaying;
  if (shouldPlay) {
    audioEl.play().then(() => {
      isPlaying = true;
      updateAudioUI();
    }).catch(() => {
      isPlaying = false;
      updateAudioUI();
    });
  } else {
    audioEl.pause();
    isPlaying = false;
    updateAudioUI();
  }
}

function nextTrack(autoPlay = true) {
  trackIdx = (trackIdx + 1) % TRACKS.length;
  audioEl.src = TRACKS[trackIdx].src;
  updateAudioUI();
  if (autoPlay) toggleAudio(true);
}

function updateAudioUI() {
  const playBtn = document.getElementById("audioPlayBtn");
  const titleEl = document.getElementById("audioTitle");
  if (playBtn) playBtn.textContent = isPlaying ? "⏸" : "▶";
  if (titleEl) titleEl.textContent = TRACKS[trackIdx].title;
}

function createMediaTile(item, listForLightbox) {
  const tile = document.createElement("div");
  tile.className = "media-tile";
  const isFav = FAVORITES.has(item.id);
  const badgeText = item.kind === "video" ? `▶ Video ${item.duration}s` : item.date.slice(5).split("-").reverse().join("/");

  tile.innerHTML = `
    <img src="${item.thumb}" alt="${item.caption}" loading="lazy">
    <span class="media-badge">${badgeText}</span>
    <button class="fav-btn ${isFav ? "active" : ""}" title="Yêu thích" aria-label="Yêu thích">♥</button>
  `;

  tile.querySelector(".fav-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleFavorite(item.id, e.currentTarget);
  });

  tile.addEventListener("click", () => openLightbox(listForLightbox, listForLightbox.indexOf(item)));
  return tile;
}

function toggleFavorite(id, btnEl = null) {
  if (FAVORITES.has(id)) FAVORITES.delete(id);
  else FAVORITES.add(id);
  localStorage.setItem(STORAGE_FAVS, JSON.stringify([...FAVORITES]));
  if (btnEl) btnEl.classList.toggle("active", FAVORITES.has(id));
  if (galleryFilterTopic === "fav") renderGalleryGrid();
}

function renderChapter02() {
  const ids = [15, 5];
  const items = ids.map((n) => CATALOG.find((x) => x.index === n)).filter(Boolean);
  const grid = document.getElementById("ch02Grid");
  if (!grid) return;
  const spans = ["span-6", "span-6"];
  grid.innerHTML = "";
  items.forEach((it, i) => {
    const card = document.createElement("div");
    card.className = `editorial-card ${spans[i] || "span-6"}`;
    card.innerHTML = `
      <img src="${it.full}" alt="${it.caption}" loading="lazy">
      <div class="card-caption"><strong>${it.location}</strong> — ${it.caption}</div>
    `;
    card.addEventListener("click", () => openLightbox(items, i));
    grid.appendChild(card);
  });
}

async function renderChapter02Scenic() {
  const grid = document.getElementById("ch02ScenicGrid");
  if (!grid) return;
  try {
    const res = await fetch("media/scenic_coto/scenic_meta.json");
    const scenic = await res.json();
    const spans = ["span-6", "span-6", "span-6", "span-6"];
    const lbItems = scenic.map((s) => ({
      id: s.id,
      kind: "photo",
      full: s.webp,
      jpg: s.webp,
      date: "2026-06-18",
      location: "Cô Tô – Quảng Ninh (Tư liệu minh họa)",
      caption: `${s.label} — Nguồn: ${s.source} (${s.license})`,
    }));
    grid.innerHTML = "";
    scenic.forEach((s, i) => {
      const card = document.createElement("div");
      card.className = `editorial-card ${spans[i] || "span-6"}`;
      card.innerHTML = `
        <span class="scenic-badge">Ảnh tư liệu minh họa • ${s.license}</span>
        <img src="${s.webp}" alt="${s.label}" loading="lazy">
        <div class="card-caption"><strong>${s.label}</strong> — Tư liệu du lịch Quảng Ninh</div>
      `;
      card.addEventListener("click", () => openLightbox(lbItems, i));
      grid.appendChild(card);
    });
  } catch (e) {
    console.warn("Scenic Cô Tô metadata not loaded:", e);
  }
}

function renderChapter03() {
  const tabs = document.querySelectorAll(".day-tab");
  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      activeDay = t.dataset.day;
      updateDayJournal();
    });
  });
  updateDayJournal();
}

const DAY_HIGHLIGHTS = {
  "2026-06-18": [3, 7, 43, 27],
  "2026-06-19": [31, 37, 39],
  "2026-06-20": [38, 44],
};

function updateDayJournal() {
  const info = DAY_JOURNAL[activeDay];
  const titleEl = document.getElementById("dayTitle");
  const sumEl = document.getElementById("daySummary");
  const grid = document.getElementById("dayGrid");
  if (!grid || !info) return;

  titleEl.textContent = info.title;
  sumEl.textContent = info.summary;
  const pick = DAY_HIGHLIGHTS[activeDay] || [];
  const items = pick.map((n) => CATALOG.find((x) => x.index === n)).filter(Boolean);
  grid.innerHTML = "";
  items.forEach((it) => grid.appendChild(createMediaTile(it, items)));
}

function renderChapter04() {
  const pick = [49, 46, 47, 8, 16, 22, 23, 26, 42];
  const items = pick.map((n) => CATALOG.find((x) => x.index === n)).filter(Boolean);
  const grid = document.getElementById("ch04Grid");
  if (!grid) return;
  grid.innerHTML = "";
  items.forEach((it) => grid.appendChild(createMediaTile(it, items)));
}

function renderChapter05() {
  const pick = [1, 2];
  const items = pick.map((n) => CATALOG.find((x) => x.index === n)).filter(Boolean);
  const grid = document.getElementById("ch05Grid");
  if (!grid) return;
  grid.innerHTML = "";
  items.forEach((it) => grid.appendChild(createMediaTile(it, items)));

  document.getElementById("galaSlideshowBtn")?.addEventListener("click", () => {
    const allGala = [45, 1, 2].map((n) => CATALOG.find((x) => x.index === n)).filter(Boolean);
    if (allGala.length) openLightbox(allGala, 0, true);
  });
}

function renderChapter06() {
  const pick = [4, 6, 9, 10, 11, 12, 19, 24, 30, 32, 34, 35, 36];
  const items = pick.map((n) => CATALOG.find((x) => x.index === n)).filter(Boolean);
  const grid = document.getElementById("ch06Grid");
  if (!grid) return;
  grid.innerHTML = "";
  items.forEach((it) => grid.appendChild(createMediaTile(it, items)));
}

function renderChapter07() {
  document.querySelectorAll("[data-filter-day]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter-day]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      galleryFilterDay = btn.dataset.filterDay;
      renderGalleryGrid();
    });
  });

  document.querySelectorAll("[data-filter-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-filter-topic]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      galleryFilterTopic = btn.dataset.filterTopic;
      renderGalleryGrid();
    });
  });

  document.getElementById("gallerySearch")?.addEventListener("input", (e) => {
    galleryQuery = e.target.value.trim().toLowerCase();
    renderGalleryGrid();
  });

  document.getElementById("gallerySlideshowBtn")?.addEventListener("click", () => {
    const filtered = getFilteredCatalog();
    if (filtered.length) openLightbox(filtered, 0, true);
  });

  document.getElementById("galleryExpandBtn")?.addEventListener("click", () => {
    galleryExpanded = !galleryExpanded;
    renderGalleryGrid();
  });

  renderGalleryGrid();
}

function getFilteredCatalog() {
  return CATALOG.filter((item) => {
    if (galleryFilterDay !== "all" && item.date !== galleryFilterDay) return false;
    if (galleryFilterTopic === "video" && item.kind !== "video") return false;
    if (galleryFilterTopic === "fav" && !FAVORITES.has(item.id)) return false;
    if (
      !["all", "video", "fav"].includes(galleryFilterTopic) &&
      !item.tags.includes(galleryFilterTopic)
    )
      return false;
    if (galleryQuery) {
      const hay = `${item.caption} ${item.location} ${item.tags.join(" ")} ${item.date}`.toLowerCase();
      if (!hay.includes(galleryQuery)) return false;
    }
    return true;
  });
}

let galleryExpanded = false;

function renderGalleryGrid() {
  const grid = document.getElementById("galleryGrid");
  const countEl = document.getElementById("galleryCount");
  const toggleBtn = document.getElementById("galleryExpandBtn");
  if (!grid) return;
  const list = getFilteredCatalog();
  const isFiltering = galleryFilterDay !== "all" || galleryFilterTopic !== "all" || galleryQuery.length > 0;
  const visible = galleryExpanded || isFiltering ? list : list.slice(0, 8);
  if (countEl) countEl.textContent = `Hiển thị ${visible.length} / ${list.length} khoảnh khắc`;
  if (toggleBtn) {
    toggleBtn.style.display = isFiltering || list.length <= 8 ? "none" : "inline-flex";
    toggleBtn.textContent = galleryExpanded ? "Thu gọn thư viện ↑" : `Xem toàn bộ ${list.length} khoảnh khắc ↓`;
  }
  grid.innerHTML = "";
  visible.forEach((it) => grid.appendChild(createMediaTile(it, list)));
}

/* Lightbox */
let slideshowTimer = null;

function setupLightbox() {
  document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lbPrev")?.addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lbNext")?.addEventListener("click", () => stepLightbox(1));
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox");
    if (!lb?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function openLightbox(list, index, autoSlide = false) {
  lightboxList = list;
  lightboxIdx = Math.max(0, index);
  document.getElementById("lightbox")?.classList.add("open");
  renderLightboxItem();
  if (slideshowTimer) clearInterval(slideshowTimer);
  if (autoSlide) {
    slideshowTimer = setInterval(() => stepLightbox(1), 4000);
  }
}

function closeLightbox() {
  document.getElementById("lightbox")?.classList.remove("open");
  if (slideshowTimer) clearInterval(slideshowTimer);
  const vid = document.getElementById("lbVideo");
  if (vid) vid.pause();
}

function stepLightbox(delta) {
  if (!lightboxList.length) return;
  lightboxIdx = (lightboxIdx + delta + lightboxList.length) % lightboxList.length;
  renderLightboxItem();
}

function renderLightboxItem() {
  const item = lightboxList[lightboxIdx];
  if (!item) return;
  const img = document.getElementById("lbImg");
  const vid = document.getElementById("lbVideo");
  const cap = document.getElementById("lbCaption");
  const dl = document.getElementById("lbDownload");

  if (item.kind === "video") {
    img.style.display = "none";
    vid.style.display = "block";
    vid.src = item.video;
    vid.poster = item.poster;
    dl.href = item.video;
    dl.download = `${item.id}.mp4`;
  } else {
    vid.pause();
    vid.style.display = "none";
    img.style.display = "block";
    img.src = item.full;
    dl.href = item.jpg;
    dl.download = `${item.id}.jpg`;
  }
  cap.textContent = `${item.date.split("-").reverse().join("/")} • ${item.location} — ${item.caption}`;
}

/* Gift Features Tabs */
function setupGiftTabs() {
  const btns = document.querySelectorAll("[data-gift-tab]");
  const panels = document.querySelectorAll("[data-gift-panel]");
  btns.forEach((b) => {
    b.addEventListener("click", () => {
      btns.forEach((x) => x.classList.remove("active"));
      panels.forEach((p) => (p.style.display = "none"));
      b.classList.add("active");
      const target = document.querySelector(`[data-gift-panel="${b.dataset.giftTab}"]`);
      if (target) target.style.display = "block";
    });
  });
}

/* 1. INDECO Memory Cinema */
function setupCinema() {
  const playBtn = document.getElementById("cinemaPlayBtn");
  const stopBtn = document.getElementById("cinemaStopBtn");
  const cinemaItems = CATALOG.filter((x) => x.tier === 1);

  function showSlide(i) {
    const item = cinemaItems[i % cinemaItems.length];
    const stage = document.getElementById("cinemaStage");
    if (!stage || !item) return;
    const oldMedia = stage.querySelector("img, video");
    if (oldMedia) oldMedia.remove();

    if (item.kind === "video") {
      const v = document.createElement("video");
      v.src = item.video;
      v.autoplay = true;
      v.muted = true;
      v.playsInline = true;
      stage.prepend(v);
    } else {
      const img = document.createElement("img");
      img.src = item.full;
      img.alt = item.caption;
      stage.prepend(img);
    }
    document.getElementById("cinemaSubtitle").textContent = `${item.location} — ${item.caption}`;
  }

  playBtn?.addEventListener("click", () => {
    if (cinemaRunning) return;
    cinemaRunning = true;
    if (!isPlaying) toggleAudio(true);
    showSlide(cinemaIdx);
    cinemaTimer = setInterval(() => {
      cinemaIdx = (cinemaIdx + 1) % cinemaItems.length;
      showSlide(cinemaIdx);
    }, 4500);
  });

  stopBtn?.addEventListener("click", () => {
    cinemaRunning = false;
    if (cinemaTimer) clearInterval(cinemaTimer);
  });

  if (cinemaItems.length) showSlide(0);
}

/* 2. INDECO Memory Postcard */
function setupPostcard() {
  const photoSel = document.getElementById("pcPhoto");
  const frameSel = document.getElementById("pcFrame");
  const msgInput = document.getElementById("pcMsg");
  const canvas = document.getElementById("pcCanvas");
  if (!photoSel || !frameSel || !canvas) return;

  const photos = CATALOG.filter((x) => x.kind === "photo");
  photos.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.jpg;
    opt.textContent = `#${p.index} (${p.location}) — ${p.caption.slice(0, 42)}`;
    photoSel.appendChild(opt);
  });

  POSTCARD_FRAMES.forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f.id;
    opt.textContent = f.name;
    frameSel.appendChild(opt);
  });

  const renderPostcard = () => {
    const ctx = canvas.getContext("2d");
    const frame = POSTCARD_FRAMES.find((f) => f.id === frameSel.value) || POSTCARD_FRAMES[0];
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const W = 1200, H = 840;
      canvas.width = W;
      canvas.height = H;

      ctx.fillStyle = frame.bg;
      ctx.fillRect(0, 0, W, H);

      // Decorative border
      ctx.strokeStyle = frame.accent;
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      // Photo area (cover crop)
      const px = 48, py = 48, pw = W - 96, ph = 560;
      const scale = Math.max(pw / img.width, ph / img.height);
      const dw = img.width * scale, dh = img.height * scale;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(px, py, pw, ph, 14);
      ctx.clip();
      ctx.drawImage(img, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
      ctx.restore();

      // Header badge
      ctx.fillStyle = frame.accent;
      ctx.font = "700 22px 'Be Vietnam Pro', Arial, sans-serif";
      ctx.fillText("INDECO SUMMER 2026  •  CÔ TÔ – GẮN KẾT ĐỂ VƯƠN XA", 54, 655);

      // Personal message
      ctx.fillStyle = frame.text;
      ctx.font = "italic 28px Georgia, serif";
      const text = msgInput.value.trim() || "Mở lại một hành trình – Gìn giữ một kỷ niệm.";
      wrapText(ctx, `“${text}”`, 54, 705, W - 110, 38);

      // Footer
      ctx.fillStyle = frame.accent;
      ctx.font = "600 18px 'Be Vietnam Pro', Arial, sans-serif";
      ctx.fillText("18–20.06.2026  |  Quảng Ninh", 54, 795);

      // Stamp official INDECO logo
      const logoImg = new Image();
      logoImg.onload = () => {
        const lh = 40;
        const lw = Math.round((logoImg.width / logoImg.height) * lh);
        ctx.drawImage(logoImg, W - lw - 52, 765, lw, lh);
      };
      logoImg.src = frame.id === "pearl" ? "src/assets/indeco-logo-transparent.png" : "src/assets/indeco-logo-light.png";
    };
    img.src = photoSel.value;
  };

  photoSel.addEventListener("change", renderPostcard);
  frameSel.addEventListener("change", renderPostcard);
  msgInput.addEventListener("input", renderPostcard);

  document.getElementById("pcDownloadPng")?.addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = "INDECO_SUMMER_2026_Postcard.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  });

  document.getElementById("pcDownloadJpg")?.addEventListener("click", () => {
    const a = document.createElement("a");
    a.download = "INDECO_SUMMER_2026_Postcard.jpg";
    a.href = canvas.toDataURL("image/jpeg", 0.92);
    a.click();
  });

  renderPostcard();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let cy = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line, x, cy);
      line = words[n] + " ";
      cy += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, cy);
}

/* 3. INDECO Memory Wall (LocalStorage) */
function setupMemoryWall() {
  const form = document.getElementById("wallForm");
  const listEl = document.getElementById("wallList");
  if (!form || !listEl) return;

  const loadNotes = () => JSON.parse(localStorage.getItem(STORAGE_WALL) || "[]");
  const renderNotes = () => {
    const notes = loadNotes();
    listEl.innerHTML = "";
    if (!notes.length) {
      listEl.innerHTML = `<p style="color:var(--text-muted);font-size:0.92rem;">Chưa có lời nhắn nào trên thiết bị này. Hãy là người đầu tiên lưu lại cảm xúc của mình!</p>`;
      return;
    }
    notes.forEach((n) => {
      const div = document.createElement("div");
      div.className = "wall-note";
      div.innerHTML = `
        <p style="font-size:0.95rem;margin-bottom:8px;">“${escapeHtml(n.message)}”</p>
        <div style="font-size:0.8rem;color:var(--text-muted);font-weight:600;">— ${escapeHtml(n.author)} • ${n.date}</div>
      `;
      listEl.appendChild(div);
    });
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("wallAuthor").value.trim() || "Thành viên INDECO";
    const message = document.getElementById("wallMessage").value.trim();
    if (!message) return;
    const notes = loadNotes();
    notes.unshift({
      author,
      message,
      date: new Date().toLocaleDateString("vi-VN"),
    });
    localStorage.setItem(STORAGE_WALL, JSON.stringify(notes));
    form.reset();
    renderNotes();
  });

  document.getElementById("wallExportBtn")?.addEventListener("click", () => {
    const data = localStorage.getItem(STORAGE_WALL) || "[]";
    const blob = new Blob([data], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "INDECO_Memory_Wall_Backup.json";
    a.click();
  });

  renderNotes();
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

document.addEventListener("DOMContentLoaded", init);

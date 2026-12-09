/* ==========================================================================
   Kỷ Niệm Sinh Nhật Nguyễn Kiêm Thành • 08.12.2026
   Interactive Keepsake Script
   ========================================================================== */

const PHOTOS = [
  {
    id: 'IMG_8856.JPG',
    src: 'assets/images/IMG_8856.JPG',
    category: 'friends',
    time: '08/12/2026 • 07:56',
    title: 'Nâng Ly Chúc Mừng Tuổi Mới',
    desc: 'Khoảnh khắc nâng ly rộn ràng cùng bạn bè và đồng nghiệp bên bàn tiệc với bó hoa xanh tươi thắm.'
  },
  {
    id: 'IMG_8858.JPG',
    src: 'assets/images/IMG_8858.JPG',
    category: 'family',
    time: '08/12/2026 • 07:57',
    title: 'Cái Nắm Tay Ba Anh Em',
    desc: 'Ba anh em nắm chặt tay nhau dưới ánh đèn vàng ấm áp — tình cảm ruột thịt gắn bó keo sơn.'
  },
  {
    id: 'IMG_8861.JPG',
    src: 'assets/images/IMG_8861.JPG',
    category: 'family',
    time: '08/12/2026 • 08:00',
    title: 'Niềm Vui Của Ba Anh Em',
    desc: 'Khoảnh khắc ba anh em giơ cao tay ăn mừng đầy hào hứng và rạng rỡ trong ngày sinh nhật.'
  },
  {
    id: 'IMG_3798.jpg',
    src: 'assets/images/IMG_3798.jpg',
    category: 'family',
    time: '08/12/2026 • 19:13',
    title: 'Tổ Ấm Sáu Người Sum Vầy',
    desc: 'Bức ảnh gia đình ấm áp bên bàn tiệc tối — nơi bình yên nhất sau mọi hành trình.'
  },
  {
    id: 'IMG_3805.jpg',
    src: 'assets/images/IMG_3805.jpg',
    category: 'family',
    time: '08/12/2026 • 19:15',
    title: 'Vòng Tay Của Bố & Bốn Con',
    desc: 'Bốn con quây quần ôm chặt lấy bố trong khoảnh khắc hạnh phúc giản dị mà vô giá.'
  },
  {
    id: 'IMG_3813.jpg',
    src: 'assets/images/IMG_3813.jpg',
    category: 'family',
    time: '08/12/2026 • 19:16',
    title: 'Nụ Cười Hai Bố Con',
    desc: 'Khoảnh khắc rạng rỡ bên cậu con trai út trong bữa tối sinh nhật ấm cúng.'
  },
  {
    id: 'IMG_3817.jpg',
    src: 'assets/images/IMG_3817.jpg',
    category: 'family',
    time: '08/12/2026 • 19:17',
    title: 'Đồng Đội Tuyệt Vời',
    desc: 'Hai bố con giơ ngón cái đầy tự hào — sự gắn kết nhẹ nhàng mà sâu sắc.'
  },
  {
    id: 'IMG_3823.jpg',
    src: 'assets/images/IMG_3823.jpg',
    category: 'family',
    time: '08/12/2026 • 19:18',
    title: 'Bên Con Gái Yêu',
    desc: 'Nụ cười hiền hòa của bố và cô con gái lớn trong buổi tối mừng tuổi mới.'
  },
  {
    id: 'IMG_3827.jpg',
    src: 'assets/images/IMG_3827.jpg',
    category: 'family',
    time: '08/12/2026 • 19:18',
    title: 'Khoảnh Khắc Ngọt Ngào',
    desc: 'Cái tựa đầu tình cảm của cô con gái nhỏ dành cho người bố tuyệt vời.'
  },
  {
    id: 'IMG_3834.jpg',
    src: 'assets/images/IMG_3834.jpg',
    category: 'romance',
    time: '08/12/2026 • 19:20',
    title: 'Nụ Hôn Dịu Dàng',
    desc: 'Khoảnh khắc lãng mạn của hai vợ chồng — lời chúc không cần thành tiếng nhưng trọn vẹn yêu thương.'
  },
  {
    id: 'IMG_3837.jpg',
    src: 'assets/images/IMG_3837.jpg',
    category: 'family',
    time: '08/12/2026 • 19:23',
    title: 'Cả Nhà Cùng Cụng Ly',
    desc: 'Tất cả thành viên cùng nâng ly chúc mừng sinh nhật bố Thành thật nhiều sức khỏe.'
  },
  {
    id: 'IMG_3846.jpg',
    src: 'assets/images/IMG_3846.jpg',
    category: 'cake',
    time: '08/12/2026 • 20:03',
    title: 'Chiếc Bánh Kem Đặc Biệt',
    desc: 'Cận cảnh chiếc bánh kem cam rực rỡ với dòng chữ “Chúc mừng Sinh nhật a Kiêm Thành”.'
  },
  {
    id: 'IMG_3853.jpg',
    src: 'assets/images/IMG_3853.jpg',
    category: 'cake',
    time: '08/12/2026 • 20:06',
    title: 'Ánh Nến Lung Linh',
    desc: 'Bố và bốn con quây quần bên ngọn nến sinh nhật rực sáng trước giây phút ước nguyện.'
  },
  {
    id: 'IMG_3858.jpg',
    src: 'assets/images/IMG_3858.jpg',
    category: 'cake',
    time: '08/12/2026 • 20:08',
    title: 'Cùng Nhau Cắt Bánh',
    desc: 'Những bàn tay nắm lấy nhau cùng cắt chiếc bánh sinh nhật ngọt ngào.'
  },
  {
    id: 'IMG_8985.JPG',
    src: 'assets/images/IMG_8985.JPG',
    category: 'friends',
    time: '09/12/2026 • 11:14',
    title: 'Tập Thể & Bó Hoa Xanh',
    desc: 'Bức ảnh kỷ niệm đông vui cùng anh em bạn bè và bó hoa xanh thanh lịch.'
  },
  {
    id: 'IMG_8987.JPG',
    src: 'assets/images/IMG_8987.JPG',
    category: 'family',
    time: '09/12/2026 • 11:14',
    title: 'Gia Đình Hai Em Trai Tặng Hoa',
    desc: 'Khoảnh khắc ấm áp khi gia đình hai em trai trao bó hoa xanh tươi thắm và thiệp chúc mừng sinh nhật đầy tình cảm.'
  },
  {
    id: 'hoa-vietcombank-yen-bai.jpg',
    src: 'assets/images/hoa-vietcombank-yen-bai.jpg',
    category: 'friends',
    time: '08/12/2026',
    title: 'Lẵng Hoa Vietcombank Yên Bái',
    desc: 'Lẵng hoa hồng đỏ rực rỡ cùng tấm thiệp “Vietcombank Yên Bái — Chúc mừng sinh nhật Anh!” đầy trân trọng.'
  },
  {
    id: 'anh-em-ban-be-chung-vui.jpg',
    src: 'assets/images/anh-em-ban-be-chung-vui.jpg',
    category: 'friends',
    time: '08/12/2026',
    title: 'Anh Em & Bạn Bè Chung Vui',
    desc: 'Khoảnh khắc đông đủ anh em và bạn bè nâng ly chung vui chúc mừng sinh nhật dưới ánh đèn tiệc ấm áp.'
  }
];

/* --------------------------------------------------------------------------
   1. Khúc Hát Mừng Sinh Nhật (Phan Đinh Tùng) — Audio / Web Audio Arrangement
   -------------------------------------------------------------------------- */
class BirthdayMusicPlayer {
  constructor() {
    this.ctx = null;
    this.compressor = null;
    this.ytPlayer = null;
    this.ytReady = false;
    this.ytFailed = false;
    this.pendingStart = false;
    this.isPlaying = false;
    this.timerId = null;
    this.stepIndex = 0;

    // Giai điệu dự phòng "Khúc Hát Mừng Sinh Nhật" (Phan Đinh Tùng) - Giọng Đô trưởng (C major)
    const C3 = 130.81, G2 = 98.0, A2 = 110.0, F2 = 87.31;
    const C4 = 261.63, D4 = 293.66, E4 = 329.63, G4 = 392.0, A4 = 440.0;
    const C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99;

    this.melody = [
      [E5, 0.36, C3], [E5, 0.36, null], [D5, 0.42, null], [C5, 0.65, null],
      [D5, 0.36, G2], [D5, 0.36, null], [C5, 0.36, null], [A4, 0.38, null], [G4, 0.72, null],
      [E5, 0.36, A2], [E5, 0.36, null], [D5, 0.42, null], [C5, 0.65, null],
      [D5, 0.36, F2], [D5, 0.36, null], [E5, 0.42, null], [G5, 0.75, G2],
      [E5, 0.36, C3], [D5, 0.36, null], [C5, 0.38, null], [A4, 0.38, F2], [C5, 0.85, C3],
      [E4, 0.32, C3], [G4, 0.32, null], [A4, 0.42, null], [C5, 0.45, null], [C5, 0.32, null], [D5, 0.36, G2], [C5, 0.36, null], [A4, 0.36, null], [G4, 0.68, null],
      [E4, 0.32, A2], [G4, 0.32, null], [A4, 0.42, null], [C5, 0.45, null], [C5, 0.32, null], [D5, 0.38, F2], [E5, 0.42, null], [D5, 0.38, G2], [C5, 0.72, C3],
      [E4, 0.32, C3], [G4, 0.32, null], [A4, 0.42, null], [C5, 0.45, null], [C5, 0.32, null], [D5, 0.36, G2], [C5, 0.36, null], [A4, 0.36, null], [G4, 0.68, null],
      [A4, 0.34, F2], [G4, 0.34, null], [E4, 0.36, null], [D4, 0.38, G2], [C4, 0.95, C3]
    ];
  }

  initYouTube() {
    if (this.ytPlayer || !window.YT || !window.YT.Player) return;
    try {
      this.ytPlayer = new window.YT.Player('yt-player-host', {
        height: '2',
        width: '2',
        videoId: 'Wu8NeFXaoOc',
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: 'Wu8NeFXaoOc',
          playsinline: 1,
          rel: 0
        },
        events: {
          onReady: () => {
            this.ytReady = true;
            if (this.pendingStart && this.isPlaying) {
              this.pendingStart = false;
              this.playYouTube();
            }
          },
          onError: () => {
            this.ytFailed = true;
            if (this.isPlaying && !this.timerId) {
              this.startSynth();
            }
          }
        }
      });
    } catch {
      this.ytFailed = true;
    }
  }

  playYouTube() {
    if (!this.ytPlayer || !this.ytReady) return false;
    try {
      this.ytPlayer.unMute();
      this.ytPlayer.setVolume(88);
      this.ytPlayer.playVideo();
      return true;
    } catch {
      return false;
    }
  }

  playTone(freq, duration, bassFreq = null) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (!this.compressor) {
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-14, now);
      this.compressor.ratio.setValueAtTime(4, now);
      this.compressor.connect(this.ctx.destination);
    }

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.38, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration + 0.5);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.55);
    overtone.stop(now + duration + 0.55);

    if (bassFreq) {
      const bass = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bass.type = 'triangle';
      bass.frequency.setValueAtTime(bassFreq, now);
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.exponentialRampToValueAtTime(0.16, now + 0.05);
      bassGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);
      bass.connect(bassGain);
      bassGain.connect(this.compressor);
      bass.start(now);
      bass.stop(now + 1.2);
    }
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const [freq, dur, bass] = this.melody[this.stepIndex % this.melody.length];
    this.playTone(freq, dur, bass);
    this.stepIndex += 1;
    this.timerId = window.setTimeout(() => this.scheduleNext(), dur * 880);
  }

  startSynth() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  start() {
    try {
      if (this.isPlaying) return true;
      this.isPlaying = true;
      if (!this.ytFailed) {
        if (this.ytReady && this.playYouTube()) {
          return true;
        }
        this.pendingStart = true;
        this.initYouTube();
        // Nếu YouTube chưa sẵn sàng sau 2.5s thì tự phát giai điệu dự phòng
        window.setTimeout(() => {
          if (this.isPlaying && !this.ytReady && !this.timerId) {
            this.startSynth();
          }
        }, 2500);
        return true;
      }
      return this.startSynth();
    } catch {
      return false;
    }
  }

  stop() {
    this.isPlaying = false;
    this.pendingStart = false;
    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {}
    }
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

const musicPlayer = new BirthdayMusicPlayer();
window.onYouTubeIframeAPIReady = () => {
  musicPlayer.initYouTube();
};

/* --------------------------------------------------------------------------
   2. Ambient Golden Bokeh & Celebratory Confetti
   -------------------------------------------------------------------------- */
function initBokehCanvas() {
  const canvas = document.getElementById('bokeh-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;

  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.5 + Math.random() * 3.2,
    vy: 0.00018 + Math.random() * 0.00035,
    vx: (Math.random() - 0.5) * 0.00012,
    alpha: 0.14 + Math.random() * 0.35
  }));

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y < -0.05) p.y = 1.05;
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;

      const px = p.x * width;
      const py = p.y * height;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3);
      grad.addColorStop(0, `rgba(232, 198, 141, ${p.alpha})`);
      grad.addColorStop(1, 'rgba(232, 198, 141, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(render);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(render);
}

function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#e8c68d', '#d4a359', '#e5b3a6', '#fbf0d9', '#f29e59'];
  const pieces = Array.from({ length: 110 }, () => ({
    x: canvas.width * (0.2 + Math.random() * 0.6),
    y: canvas.height * 0.52,
    vx: (Math.random() - 0.5) * 11,
    vy: -6 - Math.random() * 9,
    size: 5 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    life: 1
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    for (const p of pieces) {
      if (p.life <= 0) continue;
      alive = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.26;
      p.rot += p.vRot;
      p.life -= 0.011;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.6);
      ctx.restore();
    }

    if (alive) requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  requestAnimationFrame(frame);
}

/* --------------------------------------------------------------------------
   3. Gallery & Lightbox Controller
   -------------------------------------------------------------------------- */
let activeFilter = 'all';
let currentList = [...PHOTOS];
let lightboxIndex = 0;
let slideshowTimer = null;

function renderGallery(filter) {
  activeFilter = filter;
  currentList = filter === 'all' ? [...PHOTOS] : PHOTOS.filter((p) => p.category === filter);

  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = currentList
    .map(
      (photo, idx) => `
      <article class="gallery-card" data-idx="${idx}" tabindex="0" role="button" aria-label="Xem ảnh ${photo.title}">
        <div class="gallery-thumb">
          <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
        </div>
        <div class="gallery-card-body">
          <span class="gallery-card-time">${photo.time}</span>
          <h3 class="gallery-card-title">${photo.title}</h3>
          <p class="gallery-card-desc">${photo.desc}</p>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.gallery-card').forEach((card) => {
    const open = () => openLightbox(Number(card.dataset.idx), false);
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function updateLightboxView() {
  const photo = currentList[lightboxIndex];
  if (!photo) return;
  document.getElementById('lightbox-img').src = photo.src;
  document.getElementById('lightbox-img').alt = photo.title;
  document.getElementById('lightbox-counter').textContent = `${lightboxIndex + 1} / ${currentList.length}`;
  document.getElementById('lightbox-time').textContent = photo.time;
  document.getElementById('lightbox-title').textContent = photo.title;
  document.getElementById('lightbox-desc').textContent = photo.desc;
}

function setSlideshow(enabled) {
  const lightbox = document.getElementById('lightbox');
  const label = document.getElementById('autoplay-label');
  if (slideshowTimer) {
    clearInterval(slideshowTimer);
    slideshowTimer = null;
  }

  if (enabled) {
    lightbox.classList.add('is-slideshow');
    label.textContent = 'Trình chiếu: Bật';
    slideshowTimer = window.setInterval(() => {
      lightboxIndex = (lightboxIndex + 1) % currentList.length;
      updateLightboxView();
    }, 4500);
  } else {
    lightbox.classList.remove('is-slideshow');
    label.textContent = 'Trình chiếu: Tắt';
  }
}

function openLightbox(index, autoPlay = false) {
  lightboxIndex = Math.max(0, Math.min(index, currentList.length - 1));
  updateLightboxView();
  document.getElementById('lightbox').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setSlideshow(autoPlay);
}

function closeLightbox() {
  setSlideshow(false);
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}

/* --------------------------------------------------------------------------
   4. Guestbook (localStorage)
   -------------------------------------------------------------------------- */
const WISH_STORAGE_KEY = 'kt_birthday_wishes_2026_v1';
const DEFAULT_WISHES = [
  {
    author: 'Vợ & Bốn Con',
    time: '08/12/2026',
    message: 'Chúc mừng sinh nhật Bố Thành! Chúc bố luôn mạnh khỏe, bình an và mãi là điểm tựa vững chắc của cả nhà.'
  },
  {
    author: 'Anh Em Bằng Hữu',
    time: '08/12/2026',
    message: 'Tuổi mới thật nhiều năng lượng, vạn sự hanh thông và luôn giữ mãi tinh thần rực lửa anh Thành nhé!'
  }
];

function loadWishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(WISH_STORAGE_KEY) || '[]');
    return Array.isArray(saved) && saved.length ? saved : DEFAULT_WISHES;
  } catch {
    return DEFAULT_WISHES;
  }
}

function renderWishes() {
  const listEl = document.getElementById('wish-list');
  if (!listEl) return;
  const wishes = loadWishes();
  listEl.innerHTML = wishes
    .map(
      (w) => `
      <div class="wish-item">
        <div class="wish-item-meta">
          <strong>${escapeHtml(w.author)}</strong>
          <span>${escapeHtml(w.time)}</span>
        </div>
        <p>${escapeHtml(w.message)}</p>
      </div>
    `
    )
    .join('');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* --------------------------------------------------------------------------
   5. Bootstrapping
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initBokehCanvas();
  renderGallery('all');
  renderWishes();

  const musicBtn = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-status-text');
  const syncMusicLabel = (playing) => {
    musicLabel.textContent = playing ? 'Nhạc: Bật' : 'Nhạc: Tắt';
  };

  musicBtn.addEventListener('click', () => {
    syncMusicLabel(musicPlayer.toggle());
  });

  // Intro overlay
  const introOverlay = document.getElementById('intro-overlay');
  document.getElementById('open-keepsake-btn').addEventListener('click', () => {
    const started = musicPlayer.start();
    syncMusicLabel(started);
    introOverlay.classList.add('is-closing');
    setTimeout(() => introOverlay.classList.add('hidden'), 750);
  });

  // Timeline photo clicks open lightbox at matching photo
  document.querySelectorAll('.photo-frame[data-photo-id]').forEach((frame) => {
    frame.addEventListener('click', () => {
      renderGallery('all');
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      const idx = PHOTOS.findIndex((p) => p.id === frame.dataset.photoId);
      openLightbox(idx >= 0 ? idx : 0, false);
    });
  });

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  // Slideshow triggers
  const startSlideshow = () => openLightbox(0, true);
  document.getElementById('start-slideshow-hero').addEventListener('click', startSlideshow);
  document.getElementById('start-slideshow-gallery').addEventListener('click', startSlideshow);

  // Lightbox controls
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + currentList.length) % currentList.length;
    updateLightboxView();
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % currentList.length;
    updateLightboxView();
  });
  document.getElementById('lightbox-autoplay').addEventListener('click', () => {
    setSlideshow(!slideshowTimer);
  });

  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') {
      lightboxIndex = (lightboxIndex - 1 + currentList.length) % currentList.length;
      updateLightboxView();
    }
    if (e.key === 'ArrowRight') {
      lightboxIndex = (lightboxIndex + 1) % currentList.length;
      updateLightboxView();
    }
  });

  // Interactive Birthday Cake
  const cake = document.getElementById('interactive-cake');
  const blowBtn = document.getElementById('blow-candles-btn');
  const relightBtn = document.getElementById('relight-candles-btn');
  const wishReveal = document.getElementById('wish-reveal');

  blowBtn.addEventListener('click', () => {
    cake.classList.add('candles-out');
    blowBtn.classList.add('hidden');
    relightBtn.classList.remove('hidden');
    wishReveal.classList.remove('hidden');
    launchConfetti();
  });

  relightBtn.addEventListener('click', () => {
    cake.classList.remove('candles-out');
    relightBtn.classList.add('hidden');
    blowBtn.classList.remove('hidden');
    wishReveal.classList.add('hidden');
  });

  // Guestbook form
  document.getElementById('wish-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const authorInput = document.getElementById('wish-author');
    const msgInput = document.getElementById('wish-message');
    const author = authorInput.value.trim();
    const message = msgInput.value.trim();
    if (!author || !message) return;

    const current = loadWishes();
    const today = new Date().toLocaleDateString('vi-VN');
    const updated = [{ author, time: today, message }, ...current];
    localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(updated));
    renderWishes();
    authorInput.value = '';
    msgInput.value = '';
    launchConfetti();
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener(
    'scroll',
    () => {
      if (!progressBar) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    },
    { passive: true }
  );

  // Touch swipe in Lightbox
  let touchStartX = 0;
  const stage = document.querySelector('.lightbox-stage');
  if (stage) {
    stage.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) < 40) return;
      lightboxIndex = dx < 0
        ? (lightboxIndex + 1) % currentList.length
        : (lightboxIndex - 1 + currentList.length) % currentList.length;
      updateLightboxView();
    }, { passive: true });
  }

  // Share / Copy Link button
  const shareBtn = document.getElementById('share-site-btn');
  const toastEl = document.getElementById('toast');
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toastEl.classList.add('hidden'), 2800);
  };

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Kỷ Niệm Sinh Nhật Nguyễn Kiêm Thành • 08.12.2026',
        text: 'Mời cả nhà cùng xem lại những khoảnh khắc sinh nhật ấm áp của Nguyễn Kiêm Thành!',
        url: window.location.href
      };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
          return;
        }
        await navigator.clipboard.writeText(window.location.href);
        showToast('Đã sao chép đường link để gửi cho gia đình & bạn bè!');
      } catch {
        showToast('Hãy sao chép đường link trên thanh địa chỉ trình duyệt nhé!');
      }
    });
  }
});

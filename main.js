/* ═══════════════════════════════════════════
   法克娛樂 FUCK ENTERTAINMENT — main.js
   ═══════════════════════════════════════════

   【如何新增人員】
   每個區塊都是陣列（[]），只要複製一個 {} 區塊貼在後面就能新增。
   記得每個 {} 之間要有逗號（,）隔開。

   【顏色說明】
   accentColor 是這個人的主題色（邊框、handle、標籤顏色）
   accentRgb   是同一個顏色的 RGB 數值（給透明度用）
   例如 #ff8fd8 → 255,143,216
   可以去 https://www.color-hex.com/ 輸入顏色代碼查 RGB

   ═══════════════════════════════════════════ */


/* ──────────────────────────────────────────
   主要實況主 ROSTER
   ────────────────────────────────────────── */
const FOUNDERS = [
  {
    name:        "一韓小串文",
    handle:      "lilhanwen3377",
    photo:       "images/founder.png",
    badge:       "法克娛樂 創辦成員",
    accentColor: "#7B31DD",
    accentRgb:   "123,49,221",
    bio:         "法克娛樂的靈魂人物。一手創立了這個頻道生態圈，從零開始拉起一整個實況團隊。直播風格隨性又真實，觀眾跟他就像朋友一樣，一起笑、一起罵、一起在螢幕前度過每個深夜。",
    tags:        ["LOL", "APEX", "Valorant", "TFT"],
    twitch:      "https://www.twitch.tv/lilhanwen3377",
  },
  {
    name:        "麻辣布丁狗",
    handle:      "winsyi",
    photo:       "images/winsyi.png",
    badge:       "法克娛樂 副會長",
    accentColor: "#F0DD48",
    accentRgb:   "240,221,72",
    bio:         "帥潮",
    tags:        ["Valorant", "歐卡"],
    twitch:      "https://www.twitch.tv/winsyi",
  },
  {
    name:        "黃金酷辣雞腿排",
    handle:      "yyo277",
    photo:       "images/yyo277.png",
    badge:       "法克娛樂 最美公關",
    accentColor: "#CF7B5B",
    accentRgb:   "207,123,91",
    bio:         "美潮",
    tags:        ["LOL", "APEX", "Valorant", "TFT"],
    twitch:      "https://www.twitch.tv/yyo277",
  },

  /* 新增主要實況主：複製上面這整塊（從 { 到 },），貼在這裡 */
];


/* ──────────────────────────────────────────
   旗下實況主 STREAMERS
   ────────────────────────────────────────── */
const STREAMERS = [
  {
    name:        "4泡芙拉",
    handle:      "puffsla",
    initials:    "泡",
    photo:       "images/puffsla.png",
    accentColor: "#ff8fd8",
    accentRgb:   "255,143,216",
    tags:        ["LOL", "APEX", "Valorant"],
    twitch:      "https://www.twitch.tv/puffsla",
    bio:         "本名：歐仙堂。（煙鬼）（Ｂ寶）",
  },
  {
    name:        "我愛鄭雅賢",
    handle:      "mx_715",
    initials:    "雅",
    photo:       "images/mx_715.png",
    badge:       "法克娛樂 經紀人",
    accentColor: "#bf5fff",
    accentRgb:   "191,95,255",
    tags:        ["LOL", "APEX", "TFT"],
    twitch:      "https://www.twitch.tv/mx_715",
    bio:         "旗下成員之一。",
  },
  {
    name:        "大頭大頭大頭",
    handle:      "datou_cheng",
    initials:    "頭",
    photo:       "images/datou_cheng.png",
    accentColor: "#00f5ff",
    accentRgb:   "0,245,255",
    tags:        ["LOL", "APEX", "Valorant"],
    twitch:      "https://www.twitch.tv/datou_cheng",
    bio:         "旗下成員之一。",
  },

  /* 新增旗下實況主：複製上面這整塊（從 { 到 },），貼在這裡 */
];


/* ──────────────────────────────────────────
   亂源 VIEWERS
   ────────────────────────────────────────── */
const VIEWERS = [
  {
    name:        "泥先生",
    handle:      "kkai0000",
    initials:    "泥",
    photo:       "images/kkai0000.png",
    accentColor: "#525757",
    accentRgb:   "82,87,87",
    tags:        ["LOL", "APEX"],
    twitch:      "https://www.twitch.tv/kkai0000",
    bio:         "泥哥。",
  },
  {
    name:        "の玥",
    handle:      "yueyue_qoq",
    initials:    "玥",
    photo:       "images/yueyue_qoq.png",
    accentColor: "#E86899",
    accentRgb:   "232,104,153",
    tags:        ["Valorant超凡", "歌手", "法拉利車主"],
    twitch:      "https://www.twitch.tv/yueyue_qoq",
    bio:         "平常以歌唱作為興趣，聲線乾淨、有辨識度，習慣用音樂表達情緒。遊戲方面在《特戰英豪》中段位達到「超凡」，反應與判斷都相當到位。至於生活品味就更不用說了——身為法拉利車主，日常就是引擎轟鳴與視線焦點的代名詞，踩下油門的那一刻，連空氣都得讓路，速度與排場直接拉滿，低調對他來說只是另一種傳說。",
  },

  /* 新增亂源：複製上面這整塊（從 { 到 },），貼在這裡 */
];


/* ═══════════════════════════════════════════
   以下是程式邏輯，通常不需要修改
   ═══════════════════════════════════════════ */

/* ══════════════════════════════════════
   星空背景 STARFIELD
   ══════════════════════════════════════ */

function setupStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  /* 顏色池：星點以主題色為主 */
  const STAR_COLORS = [
    [200, 230, 255],   /* 冷白 */
    [0,   245, 255],   /* neon-cyan */
    [191,  95, 255],   /* neon-purple */
    [255,  45, 120],   /* neon-pink */
    [255, 215,   0],   /* neon-gold */
  ];

  /* 三層：遠(0) / 中(1) / 近(2) */
  const LAYERS = [
    { count: 300, sizeRange: [0.4, 1.0], speedY: 0.018, opacity: 0.35, twinkleRate: 0.003 },
    { count: 150, sizeRange: [0.8, 1.6], speedY: 0.042, opacity: 0.55, twinkleRate: 0.006 },
    { count:  60, sizeRange: [1.4, 2.6], speedY: 0.09,  opacity: 0.80, twinkleRate: 0.010 },
  ];

  let W, H, stars = [];

  function randomColor() {
    return STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
  }

  function makeStar(layerIdx, yOverride) {
    const L = LAYERS[layerIdx];
    const [r, g, b] = randomColor();
    return {
      x:          Math.random() * W,
      y:          yOverride !== undefined ? yOverride : Math.random() * H,
      size:       L.sizeRange[0] + Math.random() * (L.sizeRange[1] - L.sizeRange[0]),
      speedY:     L.speedY * (0.7 + Math.random() * 0.6),
      baseAlpha:  L.opacity * (0.5 + Math.random() * 0.5),
      alpha:      0,
      r, g, b,
      layer:      layerIdx,
      twinkle:    Math.random() * Math.PI * 2,
      twinkleSpd: L.twinkleRate * (0.5 + Math.random()),
      tail:       layerIdx === 2 && Math.random() < 0.08,
    };
  }

  function init() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    stars = [];
    LAYERS.forEach((_, li) => {
      for (let i = 0; i < LAYERS[li].count; i++) {
        stars.push(makeStar(li));
      }
    });
    canvas.classList.add('visible');
  }

  let scrollY = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, W, H);

    stars.forEach(s => {
      /* 閃爍 */
      s.twinkle += s.twinkleSpd;
      const flicker = 0.75 + 0.25 * Math.sin(s.twinkle);
      s.alpha += (s.baseAlpha * flicker - s.alpha) * 0.06;

      /* 視差偏移 */
      const parallaxFactor = [0.02, 0.06, 0.14][s.layer];
      const drawY = s.y - scrollY * parallaxFactor;

      /* 近景微跟游標 */
      let drawX = s.x;
      if (s.layer === 2 && mouseX) {
        drawX += ((mouseX - W / 2) / W) * 6;
      }

      /* 向下緩漂 */
      s.y += s.speedY;
      if (s.y > H + 4) Object.assign(s, makeStar(s.layer, -4));

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha));

      /* 流星拖尾 */
      if (s.tail) {
        const grad = ctx.createLinearGradient(drawX, drawY - s.size * 7, drawX, drawY);
        grad.addColorStop(0, `rgba(${s.r},${s.g},${s.b},0)`);
        grad.addColorStop(1, `rgba(${s.r},${s.g},${s.b},${s.alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = s.size * 0.65;
        ctx.beginPath();
        ctx.moveTo(drawX, drawY - s.size * 7);
        ctx.lineTo(drawX, drawY);
        ctx.stroke();
      }

      /* 光暈 */
      const glowR = s.size * (s.layer === 2 ? 5 : 3);
      const glow  = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, glowR);
      glow.addColorStop(0,   `rgba(${s.r},${s.g},${s.b},${s.alpha * 0.55})`);
      glow.addColorStop(0.4, `rgba(${s.r},${s.g},${s.b},${s.alpha * 0.12})`);
      glow.addColorStop(1,   `rgba(${s.r},${s.g},${s.b},0)`);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(drawX, drawY, glowR, 0, Math.PI * 2);
      ctx.fill();

      /* 核心 */
      ctx.fillStyle = `rgba(${s.r},${s.g},${s.b},1)`;
      ctx.beginPath();
      ctx.arc(drawX, drawY, s.size * 0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });

    requestAnimationFrame(draw);
  }

  init();
  requestAnimationFrame(draw);
  window.addEventListener('resize', init);
}

/* ── 自訂游標 ── */
function setupCursor() {
  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let raf;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform  = `translate(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%))`;
  });

  /* ring 跟隨滑鼠（帶延遲，更有質感） */
  function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%))`;
    raf = requestAnimationFrame(animateRing);
  }
  animateRing();

  /* hover 狀態：可點擊元素放大游標 */
  const hoverTargets = 'a, button, .streamer-card, .featured-tag, .tag-large, .modal-close';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverTargets)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  /* 游標離開視窗時隱藏 */
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '';
    ring.style.opacity = '';
  });
}

/* ── 卡片：滑鼠位置追蹤光暈 ── */
function setupCardMouseTracking() {
  document.addEventListener('mousemove', e => {
    const card = e.target.closest('.streamer-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
  });
}

/* ── 粒子特效 ── */
function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#00f5ff', '#bf5fff', '#ff2d78', '#ffd700', '#39ff14'];

  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size   = Math.random() * 3 + 1;
    const left   = Math.random() * 100;
    const delay  = Math.random() * 6;
    const dur    = Math.random() * 8 + 6;
    const drift  = (Math.random() - 0.5) * 120 + 'px';
    const color  = colors[Math.floor(Math.random() * colors.length)];

    p.style.cssText = `
      left: ${left}%;
      bottom: ${Math.random() * 20}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 ${size * 3}px ${color};
      animation-duration: ${dur}s;
      animation-delay: ${delay}s;
      --drift: ${drift};
    `;
    container.appendChild(p);
  }
}

/* ══════════════════════════════════════
   遊戲 ICON 對應表
   把 PNG 放到 images/games/ 資料夾即可
   檔名對應如下，可自由新增
   ══════════════════════════════════════ */

const GAME_ICONS = {
  'LOL':      'images/games/lol.png',
  'APEX':     'images/games/apex.png',
  'Valorant': 'images/games/valorant.png',
  'TFT':      'images/games/tft.png',
  '歐卡':     'images/games/ets2.png',
};

/* 取得遊戲 icon <img>，沒對應到就回傳空字串 */
function getGameIcon(tag) {
  for (const [key, src] of Object.entries(GAME_ICONS)) {
    if (tag.toLowerCase().includes(key.toLowerCase()) ||
        key.toLowerCase().includes(tag.toLowerCase())) {
      return `<img class="game-icon" src="${src}" alt="${key}" onerror="this.style.display='none'">`;
    }
  }
  return '';
}

/* ── 卡片 HTML ── */
function makeCardHTML(person) {
  const photoHTML = person.photo
    ? `<img class="featured-photo" src="${person.photo}" alt="${person.name}" onerror="this.style.display='none'">`
    : `<div class="featured-photo-placeholder"><div class="ph-icon">${person.initials || person.name[0]}</div></div>`;

  const badgeHTML = person.badge
    ? `<div class="featured-badge" style="border-color:rgba(${person.accentRgb},0.35);color:${person.accentColor};background:rgba(${person.accentRgb},0.07)">★ ${person.badge}</div>`
    : '';

  return `
    <div class="featured-info">
      ${badgeHTML}
      <div class="featured-name">${person.name}</div>
      <div class="featured-handle" style="color:${person.accentColor}">twitch.tv/${person.handle}</div>
      <p class="featured-bio">${person.bio}</p>
      <div class="featured-tags">
        ${person.tags.map(t => `<span class="featured-tag" style="border-color:rgba(${person.accentRgb},0.28);color:${person.accentColor};opacity:0.85">${getGameIcon(t)}${t}</span>`).join('')}
      </div>
    </div>
    <div class="featured-photo-wrap">${photoHTML}</div>
  `;
}

/* ── Modal HTML ── */
function makeModalHTML(person) {
  const avatarContent = person.photo
    ? `<img src="${person.photo}" alt="${person.name}" style="width:100%;height:100%;object-fit:cover;object-position:top center;border-radius:50%;" onerror="this.style.display='none'">`
    : `<span class="modal-avatar-text" style="color:${person.accentColor}">${person.initials || person.name[0]}</span>`;

  return `
    <div class="modal-header">
      <div class="modal-avatar" style="background:rgba(${person.accentRgb},0.12);border:2px solid ${person.accentColor};box-shadow:0 0 0 3px rgba(${person.accentRgb},0.15),0 0 24px rgba(${person.accentRgb},0.12);overflow:hidden;">
        ${avatarContent}
      </div>
      <div>
        <div class="modal-name" style="color:${person.accentColor}">${person.name}</div>
        <div class="modal-handle">@${person.handle}</div>
      </div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label">關於</div>
      <p class="modal-bio">${person.bio}</p>
    </div>

    <div class="modal-section">
      <div class="modal-section-label">遊戲</div>
      <div class="tag-list">
        ${person.tags.map(t => `<span class="tag-large" style="border-color:rgba(${person.accentRgb},0.35);color:${person.accentColor};background:rgba(${person.accentRgb},0.07)">${getGameIcon(t)}${t}</span>`).join('')}
      </div>
    </div>

    <div class="modal-section">
      <div class="modal-section-label">Twitch</div>
      <button class="twitch-btn" onclick="window.open('${person.twitch}','_blank')">
        <svg class="twitch-icon" viewBox="0 0 24 24"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/></svg>
        前往 Twitch 頻道　twitch.tv/${person.handle}
      </button>
    </div>
  `;
}

/* ── 開啟 Modal ── */
function openModal(person) {
  const overlay = document.getElementById('modalOverlay');
  const bar     = document.getElementById('modalAccentBar');
  const body    = document.getElementById('modalBody');

  bar.style.background = `linear-gradient(90deg, ${person.accentColor}, transparent)`;
  body.innerHTML = makeModalHTML(person);
  overlay.classList.add('active');

  /* 防止背景滾動 */
  document.body.style.overflow = 'hidden';

  /* accent bar 動畫重播：移除再加回 after 偽元素觸發 */
  bar.classList.remove('bar-animate');
  void bar.offsetWidth; /* reflow */
  bar.classList.add('bar-animate');
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ── 建立卡片 ── */
function createCard(person) {
  const div = document.createElement('div');
  div.className = 'streamer-card reveal';
  div.style.setProperty('--accent-color', person.accentColor);
  div.style.setProperty('--accent-rgb',   person.accentRgb);
  div.innerHTML = makeCardHTML(person);
  div.addEventListener('click', () => openModal(person));

  /* 點擊漣漪效果 */
  div.addEventListener('pointerdown', e => {
    const ripple = document.createElement('span');
    const rect   = div.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height) * 1.5;
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(${person.accentRgb},0.15);
      width:${size}px;height:${size}px;
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top  - size/2}px;
      pointer-events:none;
      transform:scale(0);
      animation:rippleOut 0.55s cubic-bezier(0.4,0,0.2,1) forwards;
      z-index:3;
    `;
    div.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });

  return div;
}

/* ── ripple keyframe（動態插入一次） ── */
(function injectRippleStyle() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleOut {
      to { transform: scale(1); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ── Scroll Reveal（Intersection Observer） ── */
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.classList.contains('streamer-card')
          ? (Array.from(entry.target.parentElement.children).indexOf(entry.target)) * 80
          : 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── Splash：視差滾動 ── */
function setupSplashParallax() {
  const content  = document.querySelector('.splash-content');
  const glowTop  = document.querySelector('.splash-glow-top');
  const grid     = document.querySelector('.splash-bg-grid');
  if (!content) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      content.style.transform = `translateY(${y * 0.35}px)`;
      content.style.opacity   = Math.max(0, 1 - y / 400);
      if (glowTop) glowTop.style.transform = `translateX(-50%) translateY(${y * 0.15}px)`;
      if (grid)    grid.style.transform    = `translateY(${y * 0.08}px)`;
      ticking = false;
    });
    ticking = true;
  });
}

/* ── 主標題 Glitch：設定 data-text 屬性 ── */
function setupGlitch() {
  const titleZh = document.querySelector('.splash-title-zh');
  if (titleZh) titleZh.setAttribute('data-text', titleZh.textContent);
}

/* ── 初始化 ── */
document.addEventListener('DOMContentLoaded', () => {

  /* 游標（桌機才啟用） */
  if (window.matchMedia('(pointer: fine)').matches) {
    setupCursor();
  }

  /* 星空背景 */
  setupStarfield();

  /* 粒子 */
  spawnParticles();

  /* Glitch data-text */
  setupGlitch();

  /* 填充卡片 */
  const foundersGrid  = document.getElementById('foundersGrid');
  const streamersGrid = document.getElementById('streamersGrid');
  const viewersGrid   = document.getElementById('viewersGrid');

  FOUNDERS.forEach(p  => foundersGrid.appendChild(createCard(p)));
  STREAMERS.forEach(p => streamersGrid.appendChild(createCard(p)));
  VIEWERS.forEach(p   => viewersGrid.appendChild(createCard(p)));

  /* Scroll Reveal */
  setupScrollReveal();

  /* 卡片滑鼠追蹤 */
  setupCardMouseTracking();

  /* Splash 視差 */
  setupSplashParallax();

  /* Modal 關閉 */
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

});

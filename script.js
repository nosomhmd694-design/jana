// ===== Gradient Background Canvas =====
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
let t = 0;

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas._stars = null; // regenerate on resize
}
resize();
window.addEventListener('resize', resize);

function drawBg() {
  t += 0.004;
  const w = canvas.width, h = canvas.height;

  // Animated radial gradient base
  const g1 = ctx.createRadialGradient(
    w * (0.3 + 0.2 * Math.sin(t)),
    h * (0.3 + 0.15 * Math.cos(t)),
    0,
    w * 0.5, h * 0.5, w * 0.9
  );
  g1.addColorStop(0,   '#5c0030');
  g1.addColorStop(0.4, '#2d0020');
  g1.addColorStop(1,   '#0d0008');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  // Soft glow blob
  const g2 = ctx.createRadialGradient(
    w * (0.7 + 0.15 * Math.cos(t * 1.3)),
    h * (0.7 + 0.1  * Math.sin(t * 1.3)),
    0,
    w * 0.7, h * 0.7, w * 0.6
  );
  g2.addColorStop(0,   'rgba(255, 61, 127, 0.20)');
  g2.addColorStop(0.5, 'rgba(255, 61, 127, 0.06)');
  g2.addColorStop(1,   'transparent');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);

  // Top-left soft blob
  const g3 = ctx.createRadialGradient(
    w * (0.1 + 0.08 * Math.sin(t * 0.7)),
    h * (0.15 + 0.08 * Math.cos(t * 0.9)),
    0,
    w * 0.1, h * 0.1, w * 0.4
  );
  g3.addColorStop(0,   'rgba(180, 40, 100, 0.14)');
  g3.addColorStop(1,   'transparent');
  ctx.fillStyle = g3;
  ctx.fillRect(0, 0, w, h);

  // Stars
  if (!canvas._stars) {
    canvas._stars = Array.from({ length: 130 }, () => ({
      x:   Math.random() * w,
      y:   Math.random() * h,
      r:   Math.random() * 1.3 + 0.25,
      a:   Math.random(),
      sp:  Math.random() * 0.012 + 0.003,
      dir: 1
    }));
  }
  canvas._stars.forEach(s => {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,220,230,${s.a.toFixed(2)})`;
    ctx.fill();
    s.a += s.sp * s.dir;
    if (s.a > 1 || s.a < 0.04) s.dir *= -1;
  });

  requestAnimationFrame(drawBg);
}
drawBg();


// ===== Falling Petals =====
const petalContainer = document.getElementById('petals-container');
const petalEmojis = ['🌸','🌺','✿','❀','💮','🌷'];

function spawnPetal() {
  const p = document.createElement('div');
  p.classList.add('petal');
  p.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  p.style.left          = Math.random() * 100 + 'vw';
  p.style.fontSize      = (Math.random() * 14 + 9) + 'px';
  const dur             = Math.random() * 8 + 6;
  p.style.animationDuration = dur + 's';
  p.style.animationDelay    = '0s';
  petalContainer.appendChild(p);
  setTimeout(() => p.remove(), dur * 1000);
}
setInterval(spawnPetal, 680);


// ===== Confetti burst (final screen) =====
const confContainer = document.getElementById('confetti-container');
const confColors = ['#ff6b9d','#ff3d7f','#ffb3c6','#fff','#ff85b3','#ffd6e7','#ff1a6b'];

function launchConfetti(count = 80) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const c = document.createElement('div');
      c.classList.add('conf-piece');
      c.style.left            = Math.random() * 100 + 'vw';
      c.style.top             = '-10px';
      c.style.background      = confColors[Math.floor(Math.random() * confColors.length)];
      c.style.width           = (Math.random() * 8 + 5)  + 'px';
      c.style.height          = (Math.random() * 10 + 5) + 'px';
      c.style.borderRadius    = Math.random() > 0.5 ? '50%' : '2px';
      const dur               = Math.random() * 2.5 + 2;
      c.style.animationDuration = dur + 's';
      c.style.animationDelay    = Math.random() * 0.5 + 's';
      confContainer.appendChild(c);
      setTimeout(() => c.remove(), (dur + 0.6) * 1000);
    }, i * 22);
  }
}


// ===== Envelope open =====
function openEnvelope() {
  const env = document.getElementById('envelope');
  env.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
  env.style.transform  = 'scale(1.18) rotate(5deg)';
  setTimeout(() => {
    env.style.opacity   = '0';
    env.style.transform = 'scale(0.7) translateY(-40px) rotate(-8deg)';
  }, 220);
  setTimeout(() => goTo('s2'), 720);
  burst('💌', 16);
}


// ===== Navigation =====
let current = 's1';

function goTo(id) {
  const cur  = document.getElementById(current);
  const next = document.getElementById(id);
  if (!next || id === current) return;

  cur.classList.remove('active');
  cur.classList.add('out');
  setTimeout(() => cur.classList.remove('out'), 700);
  setTimeout(() => next.classList.add('active'), 260);

  current = id;
  updateDots();

  // Per-screen effects
  if (id === 's3') {
    burst('💕', 10);
    setTimeout(startTyping, 500);
  }
  if (id === 's4') burst('🌟', 12);
  if (id === 's5') {
    burst('💖', 18);
    setTimeout(() => burst('✨', 14), 500);
    setTimeout(() => burst('🌸', 12), 1000);
    setTimeout(() => launchConfetti(90), 300);
  }
}

function restart() {
  // رجّع الظرف
  const env = document.getElementById('envelope');
  env.style.opacity   = '1';
  env.style.transform = 'scale(1)';

  // رجّع الرسالة
  const area = document.getElementById('typing-area');
  if (area) {
    area.innerHTML = '';
    area.classList.add('typing-cursor'); // رجّع الـ cursor للـ div
  }
  const s3btn = document.getElementById('s3-btn');
  if (s3btn) { s3btn.style.opacity = '0'; s3btn.style.pointerEvents = 'none'; }
  typingDone = false;

  goTo('s1');
}

function updateDots() {
  const screens = ['s1','s2','s3','s4','s5'];
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', screens[i] === current);
  });
}

// Dot click nav
document.querySelectorAll('.dot[data-s]').forEach(d => {
  d.addEventListener('click', () => goTo(d.dataset.s));
});


// ===== Typing effect for letter =====
const letterLines = [
  { text: 'جنا... 🌸',                                     cls: '' },
  { text: 'والله مش عارفة أبدأ منين',                      cls: '' },
  { text: 'بس في ناس بمجرد ما بيبقوا موجودين',             cls: '' },
  { text: 'حاسة إن الدنيا بقت أحسن شوية',                 cls: '' },
  { text: 'وإنتي من أول الناس دي عندي 💕',                 cls: '' },
  { text: '',                                               cls: '' },
  { text: 'مش هقولك كلام كبير أو جمل حلوة',               cls: '' },
  { text: 'بس اعرفي إن كل مرة بتضحكيني',                  cls: '' },
  { text: 'أو بتقعدي معايا من غير ما نتكلم',              cls: '' },
  { text: 'بحس إني محظوظة إنك في حياتي 🤍',               cls: '' },
  { text: '',                                               cls: '' },
  { text: 'بحبك يا جنا، من غير مناسبة ومن غير سبب',       cls: '' },
  { text: 'بس عشان إنتي إنتي 🌸',                          cls: '' },
  { text: '— نورسين 💌',                                    cls: 'sig' },
];

let typingDone = false;

function startTyping() {
  if (typingDone) return;
  typingDone = true;

  const area  = document.getElementById('typing-area');
  const s3btn = document.getElementById('s3-btn');
  if (!area) return;

  // امسح المحتوى وشيل الـ cursor من الـ div نفسه
  area.innerHTML = '';
  area.classList.remove('typing-cursor');

  let lineIndex  = 0;
  let charIndex  = 0;
  let currentSpan = null;

  function nextChar() {
    // كل الأسطر خلصت
    if (lineIndex >= letterLines.length) {
      // شيل الـ cursor من على آخر سطر
      area.classList.remove('typing-cursor');
      // وريه على عنصر منفصل
      const cur = document.createElement('span');
      cur.classList.add('typing-cursor');
      cur.style.display = 'inline';
      area.appendChild(cur);
      // وريّ الزرار
      setTimeout(() => {
        s3btn.style.opacity       = '1';
        s3btn.style.pointerEvents = 'all';
      }, 400);
      return;
    }

    const line = letterLines[lineIndex];

    // سطر جديد — اعمل span
    if (charIndex === 0) {
      currentSpan = document.createElement('span');
      currentSpan.classList.add('letter-line');
      if (line.cls) currentSpan.classList.add(line.cls);
      // سطر فاضي = مسافة بس
      if (line.text === '') currentSpan.classList.add('letter-spacer');
      area.appendChild(currentSpan);
    }

    // سطر فاضي — اتخطاه بسرعة
    if (line.text === '') {
      lineIndex++;
      charIndex = 0;
      setTimeout(nextChar, 120);
      return;
    }

    const chars = Array.from(line.text);

    if (charIndex < chars.length) {
      currentSpan.textContent += chars[charIndex];
      charIndex++;
      // تأخير أكتر بعد الإيموجي
      const ch    = chars[charIndex - 1];
      const delay = (ch.codePointAt(0) > 0xFFFF || /[\u2600-\u27FF]/.test(ch)) ? 65 : 35;
      setTimeout(nextChar, delay);
    } else {
      // السطر خلص — انتقل للي بعده
      lineIndex++;
      charIndex = 0;
      setTimeout(nextChar, 240);
    }
  }

  nextChar();
}


// ===== Lightbox =====
function openLightbox(src, caption) {
  // شوف لو الكارت اللي بيتفتح منه فيه loaded class
  // بنعتمد على الـ card اللي اتضغط عليه مش على الـ src
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  img.src         = src;
  cap.textContent = caption;
  lb.classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}
// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});


// ===== Burst particles =====
function burst(emoji, count) {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el    = document.createElement('div');
      el.textContent = emoji;
      const angle = (360 / count) * i + Math.random() * 30;
      const dist  = Math.random() * 170 + 80;
      const tx    = Math.cos(angle * Math.PI / 180) * dist;
      const ty    = Math.sin(angle * Math.PI / 180) * dist;

      el.style.cssText = `
        position:fixed;
        left:${cx}px; top:${cy}px;
        font-size:${Math.random() * 14 + 14}px;
        pointer-events:none;
        z-index:999;
        transform:translate(-50%,-50%);
        transition:transform 1.1s ease, opacity 1.1s ease;
        opacity:1;
      `;
      document.body.appendChild(el);

      requestAnimationFrame(() => {
        el.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0.5)`;
        el.style.opacity   = '0';
      });

      setTimeout(() => el.remove(), 1250);
    }, i * 50);
  }
}

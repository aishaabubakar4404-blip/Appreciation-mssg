/* CONFIGURATION — placeholders you'll personalize later */
const CONFIG = {
  name: "NURADDEEN SANI MAGAJI",
  prepareBy: "AYSHA ABUBAKAR",

  gallery: [
    { src: "images/photo5.JPG", caption: "Every late night mattered." },
    { src: "images/photo2.JPG", caption: "Every challenge shaped you." },
    { src: "images/photo3.JPG", caption: "Dreams become reality." },
    { src: "images/photo6.JPG", caption: "A new chapter begins." }
  ],

  letter: `Dear ENGR. NURADDEEN,

  Congratulations on your BSc. In Software Engineering and officially becomming "ENGR. NURADDEEN SANI MAGAJI"

From the very first day, u've been morethan a Mentor. u were my first tutor, a very good advisor, and yes, even the stubborn person i never forgot.

Even with our differences, i'll always appreciate the lessons, guidance, and encouragement you gave me..,

you also meant more to me than i often showed!!!!!

i'm genuinely proud of all u've achieved, May ALLAH bless your knowledge, grant you sucess in every step ahead, and make this the beginning of even greater accomplishments.

CONGRATULATIONS ONCE AGAIN, ENGINEER.

with sincere appreciation
AYSHA ABUBAKAR
Future SOFTWARE ENGINEERRRRRRRRR`

};

/* SCENE MANAGER */
function getScene(id){ return document.getElementById(id); }

function goToScene(targetId, onComplete){
  const current = document.querySelector(".scene.is-active");
  const target = getScene(targetId);

  const tl = gsap.timeline();

  if (current && current !== target){
    tl.to(current, {
      opacity: 0,
      filter: "blur(14px)",
      duration: 0.9,
      ease: "power2.inOut",
      onComplete: () => current.classList.remove("is-active")
    });
  }

  tl.set(target, { filter: "blur(14px)" })
    .add(() => target.classList.add("is-active"))
    .to(target, {
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.1,
      ease: "power2.out",
      onComplete: onComplete || null
    }, current ? "-=0.3" : 0);

  return tl;
}

/* AMBIENT GOLD DUST PARTICLES */
(function ambientParticles(){
  const canvas = document.getElementById("particle-canvas");
  const ctx = canvas.getContext("2d");
  let w, h, particles;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  function makeParticles(){
    const count = Math.round((w * h) / 34000);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.3,
      speedY: Math.random() * 0.18 + 0.04,
      drift: Math.random() * 0.3 - 0.15,
      alpha: Math.random() * 0.5 + 0.15
    }));
  }
  function tick(){
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.y -= p.speedY;
      p.x += p.drift;
      if (p.y < -10){ p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      ctx.beginPath();
      ctx.fillStyle = `rgba(240,217,153,${p.alpha})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", () => { resize(); makeParticles(); });
  resize(); makeParticles(); tick();
})();

/* SCENE 1 — LOADING */
function runLoadingScene(){
  const statusEl = document.getElementById("loading-status");
  const fill = document.getElementById("progress-fill");
  const percentEl = document.getElementById("progress-percent");
  const ringEl = document.querySelector(".crest-ring");

  gsap.to(ringEl, { rotation: 360, duration: 6, repeat: -1, ease: "none", transformOrigin: "50% 50%" });

  const messages = [
    "SYSTEM INITIALIZING…",
    "Loading memories…",
    "Loading achievements…",
    "Preparing celebration…"
  ];

  const counter = { value: 0 };
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.to("#scene-loading", {
        opacity: 0,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          getScene("scene-loading").classList.remove("is-active");
          runTerminalScene();
        }
      });
    }
  });

  messages.forEach((msg, i) => {
    tl.call(() => { statusEl.textContent = msg; }, null, i * 1.15);
  });

  tl.to(counter, {
    value: 100,
    duration: messages.length * 1.15,
    ease: "power1.inOut",
    onUpdate: () => {
      const v = Math.round(counter.value);
      fill.style.width = v + "%";
      percentEl.textContent = v + "%";
    }
  }, 0);

  tl.to({}, { duration: 0.5 });

  getScene("scene-loading").classList.add("is-active");
  gsap.set("#scene-loading", { opacity: 1 });
}

/* SCENE 2 — TERMINAL */
function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

function typeText(el, text, speed = 28){
  return new Promise(resolve => {
    let i = 0;
    const span = document.createElement("span");
    span.className = "t-line";
    el.appendChild(span);

    const interval = setInterval(() => {
      span.textContent += text.charAt(i);
      i++;
      if (i >= text.length){
        clearInterval(interval);
        resolve(span);
      }
    }, speed);
  });
}

function appendLine(el, html){
  const div = document.createElement("div");
  div.className = "t-line";
  div.innerHTML = html;
  el.appendChild(div);
  return div;
}

async function runTerminalScene(){
  const body = document.getElementById("terminal-body");
  const win = document.querySelector(".terminal-window");

  goToScene("scene-terminal");

  gsap.to(win, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "power3.out", delay: 0.3 });

  await wait(900);
  await typeText(body, "> searching database…");
  await wait(500);

  const found = appendLine(body, `CERTIFIED ENGINEER <span class="t-check">&#10003;</span>`);
  gsap.from(found, { opacity: 0, x: -8, duration: 0.5 });
  await wait(600);

  appendLine(body, `<span class="t-label">Name:</span><span class="t-value">${CONFIG.name}</span>`);
  await wait(500);
  appendLine(body, `<span class="t-label">Department:</span><span class="t-value">BSc. SOFTWARE Engineering</span>`);
  await wait(500);
  appendLine(body, `<span class="t-label">Status:</span><span class="t-value" id="status-value">DEGREE HOLDER</span>`);
  await wait(1200);
  appendLine(body, `<span class="t-label">Message From:</span><span class="t-value">AYSHA ABUBAKAR 🤍</span>`);
  await wait(1200);


  const flip = document.createElement("div");
  flip.className = "status-flip";
  flip.innerHTML = `<span class="s-old">Certified</span><span class="s-arrow">&#8595;</span><span class="s-new">ENGINEER &#127891;</span>`;
  body.appendChild(flip);
  gsap.set(flip, { opacity: 0, y: 10 });
  gsap.to(flip, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });

  await wait(1600);

  flashAndAdvance();
}

function flashAndAdvance(){
  const flash = document.getElementById("screen-flash");
  gsap.timeline({
    onComplete: () => {
      goToScene("scene-hero", runHeroScene);
    }
  })
  .to(flash, { opacity: 1, duration: 0.12, ease: "power1.in" })
  .to(flash, { opacity: 0, duration: 0.6, ease: "power2.out" });
}

/* SCENE 3 — HERO */
let heroInitialized = false;

function runHeroScene(){
  document.getElementById("grad-name").textContent = CONFIG.name;

  burstConfetti();

  if (heroInitialized) return;
  heroInitialized = true;

  const tl = gsap.timeline({ delay: 0.1 });
  tl.to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
    .from(".hero-title .line:not(.hero-name)", { opacity: 0, y: 30, filter: "blur(6px)", duration: 1, ease: "power3.out" }, "-=0.3")
    .to(".hero-title .line:not(.hero-name)", { opacity: 1, duration: 1 }, "<")
    .from(".hero-name", { opacity: 0, y: 30, filter: "blur(6px)", duration: 1, ease: "power3.out" }, "-=0.6")
    .to(".hero-name", { opacity: 1, duration: 1 }, "<")
    .to(".hero-subtitle", { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.4")
    .to(".btn-glow", { opacity: 1, duration: 0.9, ease: "power2.out" }, "-=0.5");

  document.getElementById("btn-begin").addEventListener("click", () => {
    goToScene("scene-gallery", runGalleryScene);
  }, { once: true });
}

function burstConfetti(){
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const colors = ["#c9a86a", "#f0d999", "#f5f3ee", "#8a744a"];
  const pieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.5,
    w: Math.random() * 7 + 4,
    h: Math.random() * 10 + 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: Math.random() * 2.5 + 2,
    speedX: Math.random() * 2 - 1,
    rotation: Math.random() * 360,
    rotationSpeed: Math.random() * 8 - 4,
    life: 0
  }));

  let running = true;
  const maxFrames = 260;
  let frame = 0;

  function render(){
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotationSpeed;
      p.life++;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, 1 - frame / maxFrames);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    frame++;
    if (frame < maxFrames){
      requestAnimationFrame(render);
    } else {
      running = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  render();
}

/* SCENE 4 — GALLERY */
let galleryInitialized = false;

function buildGallerySlides(){
  const stage = document.querySelector(".gallery-stage");
  stage.innerHTML = "";
  CONFIG.gallery.forEach((item, i) => {
    const slide = document.createElement("div");
    slide.className = "gallery-slide";
    slide.dataset.index = i;

    if (item.src){
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption;
      slide.appendChild(img);
    } else {
      slide.innerHTML = `
        <div class="ph-placeholder">
          <div class="ph-icon">${i + 1}</div>
          <span>Photo ${i + 1} of ${CONFIG.gallery.length}</span>
        </div>`;
    }
    stage.appendChild(slide);
  });
  return stage.querySelectorAll(".gallery-slide");
}

function runGalleryScene(){
  if (galleryInitialized) return;
  galleryInitialized = true;

  const slides = buildGallerySlides();
  const captionEl = document.getElementById("gallery-caption");
  const progressFill = document.getElementById("gallery-progress-fill");
  const total = slides.length;
  let index = 0;

  function showSlide(i){
    const prev = slides[(i - 1 + total) % total];
    const current = slides[i];

    gsap.to(progressFill, {
      width: `${((i + 1) / total) * 100}%`,
      duration: 0.6,
      ease: "power2.out"
    });

    gsap.fromTo(current,
      { opacity: 0, scale: 1.08, filter: "blur(10px)", zIndex: 2 },
      { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }
    );

    if (prev && prev !== current){
      gsap.to(prev, { opacity: 0, scale: 0.96, filter: "blur(6px)", duration: 0.9, ease: "power2.in", zIndex: 1 });
    }

    gsap.to(captionEl, {
      opacity: 0, y: 8, duration: 0.35, ease: "power1.in",
      onComplete: () => {
        captionEl.textContent = CONFIG.gallery[i].caption;
        gsap.to(captionEl, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
      }
    });
  }

  showSlide(0);

  const HOLD_MS = 2600;
  const timer = setInterval(() => {
    index++;
    if (index >= total){
      clearInterval(timer);
      setTimeout(() => goToScene("scene-letter", runLetterScene), HOLD_MS * 0.4);
      return;
    }
    showSlide(index);
  }, HOLD_MS);
}

/* SCENE 5 — LETTER */
let letterInitialized = false;

function typeLetterText(el, text){
  return new Promise(resolve => {
    el.textContent = "";
    let i = 0;
    const speed = 18;
    const interval = setInterval(() => {
      el.textContent += text.charAt(i);
      i++;
      el.scrollTop = el.scrollHeight;
      if (i >= text.length){
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

function runLetterScene(){
  const card = document.querySelector(".letter-card");
  gsap.to(card, { opacity: 1, y: 0, rotateX: 0, duration: 1.3, ease: "power3.out" });

  if (letterInitialized) return;
  letterInitialized = true;

  const bodyEl = document.getElementById("letter-body");
  const continueBtn = document.getElementById("btn-continue");
  continueBtn.style.opacity = "0";
  continueBtn.style.pointerEvents = "none";

  setTimeout(async () => {
    await typeLetterText(bodyEl, CONFIG.letter);
    gsap.to(continueBtn, {
      opacity: 1, duration: 0.8, ease: "power2.out",
      onStart: () => { continueBtn.style.pointerEvents = "auto"; }
    });
  }, 900);

  continueBtn.addEventListener("click", () => {
    goToScene("scene-final", runFinalScene);
  }, { once: true });
}

/* SCENE 6 — FINAL */
let finalInitialized = false;
let fireworksLoopId = null;

function runFinalScene(){
  gsap.timeline({ delay: 0.2 })
    .to(".final-line-1", { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" })
    .to(".final-line-2", { opacity: 1, y: 0, duration: 1.1, ease: "power2.out" }, "-=0.6")
    .to(".final-content .btn-glow", { opacity: 1, duration: 0.9, ease: "power2.out" }, "-=0.4");

  startFireworks();
  spawnFloatingCaps();

  if (finalInitialized) return;
  finalInitialized = true;

  document.getElementById("btn-finish").addEventListener("click", () => {
    stopFireworks();
    goToScene("scene-end", runEndScene);
  }, { once: true });
}

function startFireworks(){
  const canvas = document.getElementById("fireworks-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  let bursts = [];
  const colors = ["#f0d999", "#c9a86a", "#f5f3ee"];

  function createBurst(){
    const x = Math.random() * canvas.width * 0.8 + canvas.width * 0.1;
    const y = Math.random() * canvas.height * 0.5 + canvas.height * 0.1;
    const count = 36;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const particles = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2.6 + 1.2;
      return {
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 60 + Math.random() * 20
      };
    });
    bursts.push({ particles, color });
  }

  function render(){
    if (!fireworksLoopId) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    bursts.forEach(burst => {
      burst.particles.forEach(p => {
        p.vy += 0.02;
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.beginPath();
        ctx.fillStyle = burst.color;
        ctx.globalAlpha = alpha;
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
    });
    ctx.globalAlpha = 1;

    bursts = bursts.filter(b => b.particles.some(p => p.life < p.maxLife));
    fireworksLoopId = requestAnimationFrame(render);
  }

  fireworksLoopId = requestAnimationFrame(render);
  window._fireworksInterval = setInterval(createBurst, 900);
  createBurst();
}

function stopFireworks(){
  cancelAnimationFrame(fireworksLoopId);
  fireworksLoopId = null;
  clearInterval(window._fireworksInterval);
  const canvas = document.getElementById("fireworks-canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function spawnFloatingCaps(){
  const field = document.getElementById("caps-field");
  if (field.dataset.spawned) return;
  field.dataset.spawned = "true";

  const capCount = window.innerWidth < 640 ? 8 : 16;
  for (let i = 0; i < capCount; i++){
    const cap = document.createElement("span");
    cap.className = "cap";
    cap.innerHTML = "&#127891;";
    cap.style.left = Math.random() * 100 + "%";
    field.appendChild(cap);

    gsap.set(cap, { y: window.innerHeight + 60, opacity: 0, rotation: Math.random() * 40 - 20 });

    gsap.to(cap, {
      y: -80,
      opacity: 1,
      duration: 8 + Math.random() * 6,
      delay: Math.random() * 6,
      repeat: -1,
      ease: "none",
      onRepeat: () => {
        gsap.set(cap, { y: window.innerHeight + 60, x: 0 });
        cap.style.left = Math.random() * 100 + "%";
      }
    });

    gsap.to(cap, {
      x: Math.random() * 60 - 30,
      duration: 3 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(cap, {
      opacity: 0.9,
      duration: 2,
      delay: Math.random() * 6 + 6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }
}

/* SCENE 7 — THE END */
function runEndScene(){
  gsap.timeline({ delay: 0.3 })
    .to(".end-line", { opacity: 1, duration: 1, ease: "power2.out" })
    .to(".end-title", { opacity: 1, letterSpacing: "16px", duration: 1.4, ease: "power3.out" }, "-=0.5")
    .to(".end-sub", { opacity: 1, duration: 1, ease: "power2.out" }, "-=0.4");
}

/* BOOT */
window.addEventListener("DOMContentLoaded", () => {
  runLoadingScene();
});
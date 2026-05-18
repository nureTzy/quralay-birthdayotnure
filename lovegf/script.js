/* Birthday site for Құралай */

const HEARTS = ["💕", "💗", "💖", "🌸", "✨", "💝", "🎀"];
const PHOTOS = Array.from({ length: 10 }, (_, i) => `photos/${i + 1}.png`);

// Loader
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
    launchConfetti(120);
  }, 2200);
});

// Floating hearts background
function initFloatingHearts() {
  const container = document.querySelector(".floating-hearts");
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("span");
    el.className = "heart";
    el.textContent = HEARTS[i % HEARTS.length];
    el.style.left = `${Math.random() * 100}%`;
    el.style.animationDuration = `${12 + Math.random() * 18}s`;
    el.style.animationDelay = `${Math.random() * 10}s`;
    el.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;
    container.appendChild(el);
  }
}
initFloatingHearts();

// Confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
let particles = [];
let animId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function launchConfetti(count = 80) {
  const colors = ["#e84393", "#fd79a8", "#ff9ecd", "#f8b4d4", "#fff", "#ffb8d0"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.4 - 50,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      shape: Math.random() > 0.5 ? "rect" : "circle",
    });
  }
  if (!animId) animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.y < canvas.height + 20);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.rot += p.rotSpeed;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    if (p.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    }
    ctx.restore();
  });

  if (particles.length > 0) {
    animId = requestAnimationFrame(animateConfetti);
  } else {
    animId = null;
  }
}

// Scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".wish-card").forEach((card, i) => {
  card.style.transitionDelay = `${(card.dataset.delay || i) * 0.12}s`;
  observer.observe(card);
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCounter = document.getElementById("lightboxCounter");
let currentPhoto = 0;
let touchStartX = 0;

function updateLightbox() {
  lightboxImg.src = PHOTOS[currentPhoto];
  if (lightboxCounter) {
    lightboxCounter.textContent = `${currentPhoto + 1} / ${PHOTOS.length}`;
  }
}

function openLightbox(index) {
  currentPhoto = index;
  updateLightbox();
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

function showPhoto(delta) {
  currentPhoto = (currentPhoto + delta + PHOTOS.length) % PHOTOS.length;
  updateLightbox();
}

document.querySelectorAll(".gallery-item").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index)));
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => showPhoto(-1));
document.getElementById("lightboxNext").addEventListener("click", () => showPhoto(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

lightboxImg.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightboxImg.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) < 50) return;
  showPhoto(diff < 0 ? 1 : -1);
}, { passive: true });

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhoto(-1);
  if (e.key === "ArrowRight") showPhoto(1);
});

// Modal
const modal = document.getElementById("surpriseModal");
const openGift = document.getElementById("openGift");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

function openModal() {
  modal.classList.remove("hidden");
  launchConfetti(100);
}

function closeModal() {
  modal.classList.add("hidden");
}

openGift.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.getElementById("moreHearts").addEventListener("click", () => {
  launchConfetti(150);
  spawnHeartBurst();
});

function spawnHeartBurst() {
  const container = document.querySelector(".floating-hearts");
  for (let i = 0; i < 12; i++) {
    const el = document.createElement("span");
    el.className = "heart";
    el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    el.style.left = `${40 + Math.random() * 20}%`;
    el.style.animationDuration = "4s";
    el.style.fontSize = `${1.5 + Math.random()}rem`;
    el.style.opacity = "0.8";
    container.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

// Music toggle
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
let musicPlaying = false;

musicBtn.addEventListener("click", async () => {
  try {
    if (musicPlaying) {
      bgMusic.pause();
      musicBtn.classList.remove("playing");
    } else {
      await bgMusic.play();
      musicBtn.classList.add("playing");
    }
    musicPlaying = !musicPlaying;
  } catch {
    musicBtn.title = "Нажми ещё раз для музыки";
  }
});

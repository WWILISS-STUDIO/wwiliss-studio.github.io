const tracks = [
  {
    "title": "BEFORE WE WERE ONLINE",
    "type": "EP",
    "image": null
  },
  {
    "title": "Kelio Gale",
    "type": "Single",
    "image": null
  },
  {
    "title": "Rain never asks",
    "type": "Single",
    "image": null
  },
  {
    "title": "Friday at 5 pm",
    "type": "Single",
    "image": null
  },
  {
    "title": "Coffee First",
    "type": "Single",
    "image": null
  },
  {
    "title": "Just One More Video",
    "type": "Single",
    "image": null
  },
  {
    "title": "Burn the Map",
    "type": "Single",
    "image": null
  },
  {
    "title": "AFTER HOURS",
    "type": "Single",
    "image": null
  },
  {
    "title": "The Eleventh Night",
    "type": "Single",
    "image": "assets/images/covers/eleventh-night.png"
  },
  {
    "title": "One Listener",
    "type": "Single",
    "image": "assets/images/covers/one-listener.png"
  },
  {
    "title": "2% Battery",
    "type": "Single",
    "image": "assets/images/covers/2-percent-battery.png"
  },
  {
    "title": "Nobody Knows Me Yet",
    "type": "Album",
    "image": "assets/images/covers/nobody-knows-me-yet.png"
  }
];

const catalog = document.querySelector("#catalog-grid");
const gallery = document.querySelector("#gallery-grid");

tracks.forEach(track => {
  const card = document.createElement("article");
  card.className = "music-card reveal";
  const query = encodeURIComponent("wwiliss.studio " + track.title);
  card.innerHTML = `
    ${track.image ? '<img loading="lazy" src="'+track.image+'" alt="'+track.title+' cover artwork">' : '<div class="release-placeholder" aria-hidden="true">WS</div>'}
    <div class="music-card-copy"><span class="player-label">${track.type} · 2026</span>
    <h3>${track.title}</h3>
    <a class="btn btn-ghost" href="https://open.spotify.com/search/${query}" target="_blank" rel="noopener noreferrer">Find on Spotify</a>
    <a class="btn btn-ghost" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">Find on YouTube</a></div>`;
  catalog.appendChild(card);
  if (track.image) {
    const item = document.createElement("button");
    item.className = "gallery-item reveal";
    item.type = "button";
    item.innerHTML = `<img loading="lazy" src="${track.image}" alt="${track.title} artwork">`;
    item.addEventListener("click", () => openLightbox(track.image, track.title + " artwork"));
    gallery.appendChild(item);
  }
});

document.querySelectorAll(".platform-link").forEach(link => {
  const key = link.dataset.platform;
  const target = window.WWILISS_LINKS?.[key] || "#";
  link.href = target;
  if (target !== "#") {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.addEventListener("click", event => {
      event.preventDefault();
      alert("This link is not connected yet. Add it in js/config.js");
    });
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); }));

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
document.documentElement.classList.add("js-reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

const lightbox = document.querySelector("#lightbox");
const lightboxImg = lightbox.querySelector("img");
function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

const canvas = document.querySelector("#rain-canvas");
const ctx = canvas.getContext("2d");
let drops = [];
function resizeRain() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(180, Math.floor(innerWidth / 7));
  drops = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    len: 8 + Math.random() * 22,
    speed: 5 + Math.random() * 8,
    opacity: .08 + Math.random() * .22
  }));
}
function drawRain() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.lineWidth = 1;
  drops.forEach(drop => {
    ctx.beginPath();
    ctx.strokeStyle = `rgba(245,235,210,${drop.opacity})`;
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x - 4, drop.y + drop.len);
    ctx.stroke();
    drop.y += drop.speed;
    drop.x -= .8;
    if (drop.y > innerHeight + 30) {
      drop.y = -30;
      drop.x = Math.random() * innerWidth;
    }
  });
  if (!document.hidden) requestAnimationFrame(drawRain);
}
if (ctx && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resizeRain();
  drawRain();
  addEventListener("resize", resizeRain);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) drawRain(); });
}


// Subtle hero parallax
const hero = document.querySelector(".hero");
const heroBg = document.querySelector(".hero-bg");
if (hero && heroBg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroBg.style.transform = `scale(1.06) translate3d(${x * 10}px, ${y * 8}px, 0)`;
  });
  hero.addEventListener("pointerleave", () => {
    heroBg.style.transform = "";
  });
}

// Set a verified official YouTube video ID in config.js to enable the embedded player.
const videoId = window.WWILISS_LINKS?.youtubeVideoId;
if (typeof videoId === "string" && /^[A-Za-z0-9_-]{11}$/.test(videoId)) {
 const frame = document.createElement("iframe"); frame.src = "https://www.youtube-nocookie.com/embed/" + videoId; frame.title = "Official WWILISS.STUDIO music video"; frame.loading = "lazy"; frame.allowFullscreen = true; frame.allow = "encrypted-media; picture-in-picture"; document.querySelector("#video-player").appendChild(frame);
}

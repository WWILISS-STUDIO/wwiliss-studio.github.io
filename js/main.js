const tracks = [
  {
    "title": "BEFORE WE WERE ONLINE",
    "spotify": "https://open.spotify.com/album/1pWXBn75q4bDmEemVd0y4Z",
    "apple": "https://music.apple.com/us/album/before-we-were-online-ep/6824637089",
    "hyperfollow": "https://distrokid.com/hyperfollow/wwilissstudio/before-we-were-online",
    "amazon": "https://www.amazon.com/gp/product/B0HNMJGDG6",
    "date": "2026-10-17",
    "songs": [
      "Call Me When You Get Home",
      "Be Home Betore The Streetlights",
      "Side B",
      "Nobody Knew Where We Were",
      "We Didn’t Know We Were Free",
      "Back When Nothing Mattered"
    ],
    "type": "EP",
    "image": null,
    "count": 6
  },
  {
    "title": "Kelio Gale",
    "hyperfollow": "https://distrokid.com/hyperfollow/wwilissstudio/kelio-gale",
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
    "type": "EP",
    "image": null,
    "count": 3
  },
  {
    "title": "The Eleventh Night",
    "type": "Single",
    "image": "assets/images/covers/eleventh-night.webp"
  },
  {
    "title": "One Listener",
    "type": "Single",
    "image": "assets/images/covers/one-listener.webp"
  },
  {
    "title": "2% Battery",
    "type": "Single",
    "image": "assets/images/covers/2-percent-battery.webp"
  },
  {
    "title": "Nobody Knows Me Yet",
    "type": "Album",
    "image": "assets/images/covers/nobody-knows-me-yet.webp",
    "count": 9
  },
  {
    "title": "Nobody Knows Me Yet",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "FROM GENERATION TO GENERATION",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "Discharge Summary",
    "type": "EP",
    "count": 6,
    "image": null
  },
  {
    "title": "Calm Takes Control",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "Ramybe Valdo",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "Rain Never Sleeps",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "Lietus Nemiega",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "Miestas Nemiega",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "CITY DON'T SLEEP",
    "type": "Single",
    "count": 1,
    "image": null
  },
  {
    "title": "AFTER RAIN",
    "type": "Single",
    "count": 1,
    "image": null
  }
];

const catalog = document.querySelector("#catalog-grid");
const gallery = document.querySelector("#gallery-grid");

tracks.forEach(track => {
  const card = document.createElement("article");
  card.className = "music-card reveal";
  const query = encodeURIComponent("wwiliss.studio " + track.title);
  card.innerHTML = `
    ${track.image ? '<img loading="lazy" decoding="async" src="'+track.image+'" alt="'+track.title+' cover artwork">' : '<div class="release-placeholder" aria-hidden="true">WS</div>'}
    <div class="music-card-copy"><span class="player-label">${track.type}${track.date ? " · "+track.date.slice(0,4) : ""}</span>
    <h3>${track.title}</h3>
    ${track.hyperfollow ? `<a class="btn btn-ghost" href="${track.hyperfollow}" target="_blank" rel="noopener noreferrer">HyperFollow</a>` : ""}
    ${track.songs ? `<details><summary>Tracklist / Dainų sąrašas</summary><ol>${track.songs.map(song=>`<li>${song}</li>`).join("")}</ol></details>` : ""}
    <a class="btn btn-ghost" href="${track.spotify || `https://open.spotify.com/search/${query}`}" target="_blank" rel="noopener noreferrer">${track.spotify ? "Spotify" : "Find on Spotify"}</a>
    <a class="btn btn-ghost" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">Find on YouTube</a>
    <a class="btn btn-ghost" href="${track.apple || `https://music.apple.com/gb/search?term=${query}`}" target="_blank" rel="noopener noreferrer">${track.apple ? "Apple Music" : "Find on Apple Music"}</a>
    ${track.amazon ? `<a class="btn btn-ghost" href="${track.amazon}" target="_blank" rel="noopener noreferrer">Open on Amazon Music</a>` : ""}</div>`;
  catalog.appendChild(card);
  if (track.image) {
    const item = document.createElement("button");
    item.className = "gallery-item reveal";
    item.type = "button";
    item.innerHTML = `<img loading="lazy" decoding="async" src="${track.image}" alt="${track.title} artwork">`;
    item.addEventListener("click", () => openLightbox(track.image, track.title + (document.documentElement.lang === "lt" ? " viršelis" : " artwork")));
    gallery.appendChild(item);
  }
});

const catalogToggle=document.createElement("button");
catalogToggle.type="button";catalogToggle.className="btn btn-ghost catalog-toggle";catalogToggle.setAttribute("aria-controls","catalog-grid");
catalog.after(catalogToggle);
const catalogCards=[...catalog.querySelectorAll("article")];
function setCatalogExpanded(expanded){
 const lt=document.documentElement.lang==="lt";
 catalogCards.forEach((card,i)=>{card.hidden=!expanded&&i>=6;});
 catalogToggle.setAttribute("aria-expanded",String(expanded));
 catalogToggle.textContent=expanded?(lt?"Rodyti mažiau":"Show fewer releases"):(lt?"Rodyti visus "+catalogCards.length+" leidinius":"Show all "+catalogCards.length+" releases");
}
catalogToggle.addEventListener("click",()=>setCatalogExpanded(catalogToggle.getAttribute("aria-expanded")!=="true"));
setCatalogExpanded(false);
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
      alert(document.documentElement.lang === "lt" ? "Ši nuoroda dar neprijungta." : "This link is not connected yet.");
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
let previousFocus;
function openLightbox(src, alt) {
  previousFocus=document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  lightbox.querySelector(".lightbox-close").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  if(previousFocus){previousFocus.focus();previousFocus=null;}
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox(); if(e.key==="Tab" && lightbox.classList.contains("open")){e.preventDefault();lightbox.querySelector(".lightbox-close").focus();} });

// Render rain only when visible, at a bounded frame rate and resolution.
const canvas = document.querySelector("#rain-canvas");
const ctx = canvas?.getContext("2d");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let drops = [], rainFrame = null, lastRain = 0, rainActive = false;
function resizeRain() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2500000/(innerWidth*innerHeight)));
  canvas.width = Math.max(1,Math.round(innerWidth*dpr));
  canvas.height = Math.max(1,Math.round(innerHeight*dpr));
  canvas.style.width = innerWidth+"px"; canvas.style.height = innerHeight+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  drops = Array.from({length:Math.min(180,Math.floor(innerWidth/7))},()=>({
    x:Math.random()*innerWidth,y:Math.random()*innerHeight,len:8+Math.random()*22,
    speed:5+Math.random()*8,opacity:.08+Math.random()*.22
  }));
}
function canRain(){return ctx && !document.hidden && !reducedMotion.matches && getComputedStyle(canvas).display!=="none";}
function drawRain(now){
  rainFrame=null;
  if(!rainActive)return;
  const elapsed=now-lastRain;
  if(elapsed>=1000/30-1){
    const step=Math.min(elapsed/16.667,3);lastRain=now;
    ctx.clearRect(0,0,innerWidth,innerHeight);ctx.lineWidth=1;
    for(const drop of drops){
      ctx.beginPath();ctx.strokeStyle="rgba(245,235,210,"+drop.opacity+")";
      ctx.moveTo(drop.x,drop.y);ctx.lineTo(drop.x-4,drop.y+drop.len);ctx.stroke();
      drop.y+=drop.speed*step;drop.x-=.8*step;
      if(drop.y>innerHeight+30||drop.x< -10){drop.y=-30;drop.x=Math.random()*innerWidth;}
    }
  }
  rainFrame=requestAnimationFrame(drawRain);
}
function syncRain(){
  if(rainFrame!==null)cancelAnimationFrame(rainFrame);rainFrame=null;
  rainActive=Boolean(canRain());
  if(rainActive){resizeRain();lastRain=performance.now();rainFrame=requestAnimationFrame(drawRain);}
  else if(ctx){canvas.width=1;canvas.height=1;}
}
if(ctx){syncRain();addEventListener("resize",syncRain);document.addEventListener("visibilitychange",syncRain);reducedMotion.addEventListener("change",syncRain);}

// Set a verified official YouTube video ID in config.js to enable the embedded player.
const videoId = window.WWILISS_LINKS?.youtubeVideoId;
if (typeof videoId === "string" && /^[A-Za-z0-9_-]{11}$/.test(videoId)) {
 const frame = document.createElement("iframe"); frame.hidden = true; frame.dataset.src = "https://www.youtube-nocookie.com/embed/" + videoId; frame.title = "Official WWILISS.STUDIO music video"; frame.loading = "lazy"; frame.style.cssText="width:100%;aspect-ratio:16/9;height:auto;border:0;border-radius:12px"; frame.allowFullscreen = true; frame.allow = "encrypted-media; picture-in-picture"; document.querySelector("#video-player").appendChild(frame);
}

// Bilingual interface; preserve original release titles and platform names.
(()=>{
const translations={"Music":"Muzika","Custom songs":"Individualios dainos","Story":"Istorija","Gallery":"Galerija","Contact":"Kontaktai","Menu":"Meniu","Independent cinematic music project":"Nepriklausomas kinematografinės muzikos projektas","Original cinematic music. Real stories, deep bass and late-night atmosphere. Independent artist from Lithuania, based in Northern Ireland.":"Originali kinematografinė muzika. Tikros istorijos, gilus bosinis skambesys ir nakties atmosfera. Nepriklausomas atlikėjas iš Lietuvos, gyvenantis Šiaurės Airijoje.","Listen everywhere":"Klausykitės visur","Explore music":"Atraskite muziką","Order a custom song":"Užsisakykite individualią dainą","Created after work. Built from real life.":"Kuriama po darbo. Įkvėpta tikro gyvenimo.","Scroll":"Slinkti žemyn","Featured music":"Išskirta muzika","Every song has a reason. Maybe it’s you.":"Kiekviena daina turi priežastį. Galbūt tai tu.","Featured track":"Išskirta daina","A song about creating even when almost nobody is listening. Every beginning starts with one person pressing play.":"Daina apie kūrybą net tada, kai beveik niekas neklauso. Kiekviena pradžia – tai vienas žmogus, paspaudęs grojimo mygtuką.","Listen on Spotify":"Klausytis per Spotify","Selected releases":"Atrinkti leidiniai","Music with a story behind it":"Muzika, už kurios slypi istorija","Dark atmosphere, deep bass and cinematic emotion. No empty spectacle. Just songs built one late night at a time.":"Tamsi atmosfera, gilus bosinis skambesys ir kinematografinės emocijos. Be tuščio reginio. Tiesiog dainos, kuriamos vėlyvais vakarais.","Open Spotify":"Atidaryti Spotify","Watch on YouTube":"Žiūrėti per YouTube","Explore official music videos on the artist channel.":"Atraskite oficialius muzikinius klipus atlikėjo kanale.","Official YouTube channel":"Oficialus YouTube kanalas","Running on the last light left.":"Kai lieka tik paskutinė šviesa.","Discography":"Diskografija","Browse released music. Search links open the selected title on each platform.":"Peržiūrėkite išleistą muziką. Paieškos nuorodos atveria pasirinkto kūrinio paiešką platformose.","View releases on Amazon Music":"Peržiūrėti leidinius Amazon Music","Personalised music":"Individuali muzika","Your story.Your song.":"Tavo istorija.Tavo daina.","Turn a memory, a birthday, an anniversary or a special message into an original personalised song. Tell me who it is for, what it means to you and the sound you imagine.":"Paverskite prisiminimą, gimtadienį, sukaktį ar ypatingą žinutę originalia individualia daina. Papasakokite, kam ji skirta, ką jums reiškia ir kokį skambesį įsivaizduojate.","Find the order form":"Rasti užsakymo formą","Email an enquiry":"Siųsti užklausą el. paštu","How it works":"Kaip tai veikia","Share your story and occasion.":"Papasakokite savo istoriją ir progą.","Discuss language, mood and musical direction.":"Aptarkime kalbą, nuotaiką ir muzikos stilių.","Agree the details, timing and price before production.":"Prieš kūrybą suderinkime detales, terminą ir kainą.","Original ideas and lyrics, with AI-assisted music production.":"Originalios idėjos ir dainų tekstai, muzika kuriama pasitelkiant DI.","Behind the music":"Apie kūrybą","Made after the shift":"Sukurta po darbo","I work full time. Every evening I come home, open the laptop, put on headphones and write another song.":"Dirbu visą darbo dieną. Kas vakarą grįžtu namo, atsidarau kompiuterį, užsidedu ausines ir rašau dar vieną dainą.","WWILISS.STUDIO was not created because everything was perfectly planned. It was created because the ideas kept returning. Rainy nights, empty roads, hospital rooms, ambition, doubt and the need to keep going all became part of the music.":"WWILISS.STUDIO gimė ne todėl, kad viskas buvo puikiai suplanuota. Jis gimė todėl, kad idėjos vis sugrįždavo. Lietingos naktys, tušti keliai, ligoninės palatos, ambicijos, abejonės ir poreikis judėti pirmyn tapo muzikos dalimi.","The project is Lithuanian, based in Northern Ireland, and built after working hours. One song at a time. One listener at a time.":"Tai lietuviškas projektas, kuriamas Šiaurės Airijoje po darbo valandų. Po vieną dainą. Po vieną klausytoją.","“Nobody knows me yet, but the story is still being written.”":"„Manęs dar niekas nežino, bet istorija vis dar rašoma.“","Visual world":"Vizualinis pasaulis","Black, gold and rain":"Juoda, auksas ir lietus","Listen • Follow • Connect":"Klausykitės • Sekite • Bendraukime","Find WWILISS.STUDIO everywhere":"Raskite WWILISS.STUDIO visur","Listen, follow and connect with the independent music project across your favourite platforms.":"Klausykitės, sekite ir bendraukite su nepriklausomu muzikos projektu mėgstamose platformose.","All links":"Visos nuorodos","Original cinematic music.":"Originali kinematografinė muzika.","Single":"Singlas","Album":"Albumas","Find on Spotify":"Rasti Spotify","Find on YouTube":"Rasti YouTube","WWILISS.STUDIO home":"WWILISS.STUDIO pradžia","WWILISS.STUDIO artist avatar":"WWILISS.STUDIO atlikėjo avataras","WWILISS.STUDIO — Your story. Your song.":"WWILISS.STUDIO — Tavo istorija. Tavo daina.","Scroll to music":"Slinkti iki muzikos","WWILISS.STUDIO on Spotify":"WWILISS.STUDIO per Spotify","WWILISS.STUDIO artist identity artwork":"WWILISS.STUDIO atlikėjo atvaizdas","Close image":"Uždaryti paveikslėlį","Official WWILISS.STUDIO music video":"Oficialus WWILISS.STUDIO muzikinis klipas","WWILISS.STUDIO | Original Cinematic Music":"WWILISS.STUDIO | Originali kinematografinė muzika","WWILISS.STUDIO — original cinematic electronic music inspired by night drives, rain and real-life stories.":"WWILISS.STUDIO — originali kinematografinė elektroninė muzika, įkvėpta naktinių kelionių, lietaus ir tikrų istorijų.","Original cinematic music. Created after work. Inspired by real life.":"Originali kinematografinė muzika. Kuriama po darbo. Įkvėpta tikro gyvenimo."};
translations["Your story. Your song."]="Tavo istorija. Tavo daina.";
Object.assign(translations,{"Find on Apple Music":"Rasti Apple Music","EP":"EP","Open on Amazon Music":"Atidaryti Amazon Music","Tracklist / Dainų sąrašas":"Dainų sąrašas"});
const normalize=s=>s.trim().replace(/\s+/g," ");
const translate=s=>translations[normalize(s)] || s.replace(/ cover artwork$/," viršelis").replace(/ artwork$/," viršelis").replace(/^Single · /,"Singlas · ").replace(/^Album · /,"Albumas · ");
const entries=[];
for(const el of document.querySelectorAll("body *")){
 if(el.closest("script,style,.language-switch") || el.children.length || !el.textContent.trim())continue;
 const original=normalize(el.textContent);if(translate(original)!==original)entries.push([el,"textContent",original]);
}
for(const el of document.querySelectorAll("[alt],[aria-label],[title],meta[name=description],meta[property='og:description']")){
 if(el.closest(".language-switch"))continue;
 for(const attr of ["alt","aria-label","title","content"]){const original=el.getAttribute(attr);if(original && translate(original)!==original)entries.push([el,attr,original]);}
}
const slogan=document.querySelector("#orders h2");const title=document.title;
function apply(lang){lang=lang==="lt"?"lt":"en";document.documentElement.lang=lang;for(const [el,attr,original] of entries){const value=lang==="lt"?translate(original):original;if(attr==="textContent")el.textContent=value;else el.setAttribute(attr,value);}
if(slogan){slogan.replaceChildren(document.createTextNode(lang==="lt"?"Tavo istorija.":"Your story."),document.createElement("br"),document.createTextNode(lang==="lt"?"Tavo daina.":"Your song."));}
document.title=lang==="lt"?translate(title):title;document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));try{localStorage.setItem("wwiliss-language",lang)}catch(e){} }
const initial=document.documentElement.lang==="lt"?"lt":"en";document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();const lang=b.dataset.lang;if(lang===initial)return;try{localStorage.setItem("wwiliss-language",lang)}catch(e){}location.href=(lang==="lt"?"/lt/":"/")+location.hash;}));apply(initial);
})();

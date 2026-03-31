import "./style.css";
import heroImg from "./assets/hero.png";
import logoSvg from "./assets/logo.svg";
import cameraSvg from "./assets/camera.svg";
import chatSvg from "./assets/chat.svg";
import idkSvg from "./assets/idk.svg";
import iconImmersive from "./assets/immersive.svg";
import iconMusicDNA from "./assets/musicdna.svg";
import iconTokens from "./assets/tokens.svg";
import { setupCounter } from "./counter.ts";

// Mobile detection: add `is-mobile` class to the document element for targeted styles
const isMobileDevice = () => {
  try {
    const ua = navigator.userAgent || "";
    const mobileUA = /Mobi|Android|iPhone|iPad|iPod|Opera Mini|IEMobile/;
    return (typeof window !== "undefined") && (window.matchMedia && window.matchMedia("(max-width: 768px)").matches || mobileUA.test(ua));
  } catch (e) {
    return false;
  }
};

if (isMobileDevice()) document.documentElement.classList.add("is-mobile");
window.addEventListener("resize", () => {
  if (window.matchMedia && window.matchMedia("(max-width: 768px)").matches) document.documentElement.classList.add("is-mobile");
  else document.documentElement.classList.remove("is-mobile");
});

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TrackList</title>
</head>
<header class="site-header">
  <div class="logo"><img src="${logoSvg}" alt="TrackList" class="logo-img"/></div>
  <nav class="top-links">
    <a href="#">Discord</a>
    <a href="#">Instagram</a>
    <a href="#">Twitter</a>
  </nav>
</header>

<main id="center">
  <div class="hero-container">
    <img src="${heroImg}" alt="decor" class="hero-shape" />
    <div class="pill">COMING SOON • 2026</div>
    <h1 class="hero-title">Something big is<br/><span class="accent-line">hitting the track.</span></h1>
    <p class="lead">A digital after-party for music — share, discover, and connect with creators.</p>

    <form class="email-form" action="#" onsubmit="event.preventDefault();">
      <input type="email" placeholder="Enter your email" aria-label="Email" />
      <button class="btn-primary" type="submit">Notify Me</button>
    </form>
  </div>

  <div class="features">
    <div class="card">
      <div class="card-icon"><img src="${iconImmersive}" alt="Immersive Feeds icon"/></div>
      <h3>Immersive Feeds</h3>
      <p>Visual music discovery powered by editorial aesthetics.</p>
    </div>
    <div class="card">
      <div class="card-icon"><img src="${iconMusicDNA}" alt="MusicDNA icon"/></div>
      <h3>MusicDNA</h3>
      <p>Discover your MusicDNA by liking, echoing and following your favorite artists.</p>
    </div>
    <div class="card">
      <div class="card-icon"><img src="${iconTokens}" alt="Artist Tokens icon"/></div>
      <h3>Artist Tokens</h3>
      <p>Direct support and early access rewards for superfans.</p>
    </div>
  </div>
</main>

<footer class="site-footer">
  <div class="footer-left"><strong>TrackList</strong><div class="muted">© 2026 TrackList. Join the Digital After-Party.</div></div>
  <div class="footer-center">
    <a href="#">Privacy</a>
    <a href="#">Terms</a>
    <a href="#">Contact</a>
  </div>
  <div class="footer-right">
    <a href="#" aria-label="gallery"><img src="${cameraSvg}" alt="gallery" class="footer-icon"/></a>
    <a href="#" aria-label="chat"><img src="${chatSvg}" alt="chat" class="footer-icon"/></a>
    <a href="#" aria-label="link"><img src="${idkSvg}" alt="link" class="footer-icon"/></a>
  </div>
</footer>
`;

const counterBtn = document.querySelector<HTMLButtonElement>("#counter");
if (counterBtn) setupCounter(counterBtn);

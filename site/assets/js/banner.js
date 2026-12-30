import "./shell.js?v=0.1.1";

// Plays a story's banner video over the still picture already in the page.
// The still carries the alt text and is what reduced-motion visitors get (the
// video isn't even downloaded for them). A button pauses the video.

const VIDEO = /^assets\/music\/[a-z0-9-]+\.mp4$/;
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

function playBanner(wrap) {
  const source = wrap.dataset.video ?? "";
  const still = wrap.querySelector("img");
  if (!VIDEO.test(source) || REDUCED_MOTION.matches) return;

  const video = document.createElement("video");
  video.className = "series__banner-video";
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.preload = "auto";
  video.poster = still.src;
  video.setAttribute("aria-hidden", "true");
  video.src = source;
  video.addEventListener("playing", () => wrap.classList.add("is-playing"));

  const toggle = document.createElement("button");
  toggle.className = "series__banner-toggle";
  toggle.textContent = "Pause";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Pause the banner animation");
  toggle.addEventListener("click", () => {
    if (video.paused) {
      video.play().catch(() => {});
      toggle.textContent = "Pause";
      toggle.setAttribute("aria-label", "Pause the banner animation");
    } else {
      video.pause();
      toggle.textContent = "Play";
      toggle.setAttribute("aria-label", "Play the banner animation");
    }
  });

  // If the visitor turns on reduced motion while here, stop and show the still.
  REDUCED_MOTION.addEventListener("change", () => {
    if (REDUCED_MOTION.matches) {
      video.pause();
      video.remove();
      toggle.remove();
      wrap.classList.remove("is-playing");
    }
  });

  wrap.append(video, toggle);
  video.play().catch(() => {});
}

document.querySelectorAll("[data-video]").forEach(playBanner);

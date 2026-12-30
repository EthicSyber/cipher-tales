import "./shell.js?v=0.2.1";

// The line under the title is a real Caesar cipher (each letter moved three
// places). The page holds the plain line, so it reads fine without JavaScript;
// this script encodes it and adds a button that turns it back.

const SHIFT = 3;
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

function shift(text, by) {
  return text.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + by + 26) % 26) + 65));
}

const line = document.querySelector("[data-cipher]");

if (line) {
  const plain = line.textContent.trim().toUpperCase();
  const button = document.createElement("button");
  button.type = "button";
  button.className = "cipher__key";
  let decoded = false;
  let timer = 0;

  function show(target) {
    clearInterval(timer);
    if (REDUCED_MOTION.matches) { line.textContent = target; return; }
    let i = 0;
    const from = line.textContent;
    timer = setInterval(() => {
      i += 1;
      line.textContent = target.slice(0, i) + from.slice(i);
      if (i >= target.length) clearInterval(timer);
    }, 28);
  }

  line.textContent = shift(plain, SHIFT);
  button.textContent = "Decode";
  button.addEventListener("click", () => {
    decoded = !decoded;
    show(decoded ? plain : shift(plain, SHIFT));
    button.textContent = decoded ? "Encode" : "Decode";
  });
  line.after(button);
}

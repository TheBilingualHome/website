// CONTACT EMAIL: change it here and every page updates.
const CONTACT_EMAIL = "thebilingualhome@gmail.com";

document.querySelectorAll("[data-email]").forEach(a => {
  a.href = "mailto:" + CONTACT_EMAIL;
  a.textContent = CONTACT_EMAIL;
});

// Audio: swap the browser's player for our own button. Only one clip plays at a time.
let current = null;
document.querySelectorAll("[data-clip]").forEach(box => {
  const audio = box.querySelector("audio"), play = box.querySelector(".play"), bar = box.querySelector(".bar i");
  const words = box.querySelector("details");
  audio.controls = false; audio.hidden = true; play.parentElement.hidden = false;
  box.querySelectorAll(".js-only").forEach(e => e.hidden = false);
  play.addEventListener("click", () => {
    if (!audio.paused) return audio.pause();
    if (current && current !== audio) { current.pause(); current.currentTime = 0; }
    current = audio;
    if (words) words.open = true;
    audio.play().catch(() => {});
  });
  const state = on => {
    box.classList.toggle("is-playing", on);
    play.setAttribute("aria-label", (on ? "Pause: " : "Play: ") + play.dataset.title);
  };
  audio.addEventListener("play", () => state(true));
  audio.addEventListener("pause", () => state(false));
  audio.addEventListener("ended", () => { state(false); bar.style.width = "0"; });
  audio.addEventListener("timeupdate", () => { if (audio.duration) bar.style.width = 100 * audio.currentTime / audio.duration + "%"; });
  audio.addEventListener("error", () => { audio.hidden = false; audio.controls = true; });
});

// Flashcards: show and print only what was picked.
const pick = document.getElementById("pick");
if (pick) {
  const count = document.getElementById("count");
  const show = () => {
    let n = 0;
    document.querySelectorAll(".sheet").forEach(s => {
      const on = pick.value === "all" || s.dataset.theme === pick.value || s.id === pick.value;
      s.hidden = !on; n += on;
    });
    count.textContent = n + (n === 1 ? " page" : " pages") + ", " + n * 5 + " cards";
  };
  pick.addEventListener("change", show); show();
}

// Diploma: the name stays on this page. It is not sent anywhere.
const who = document.getElementById("child");
if (who) {
  const line = document.getElementById("who");
  const fit = () => {
    line.textContent = who.value;
    line.style.fontSize = "";
    for (let s = 5; s > 2 && line.scrollWidth > line.clientWidth; s -= .25) line.style.fontSize = s + "cqw";
  };
  who.addEventListener("input", fit); fit();
}
document.querySelectorAll("[data-print]").forEach(b => { b.hidden = false; b.addEventListener("click", () => window.print()); });

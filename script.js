const pages = [...document.querySelectorAll(".page")];
const music = document.getElementById("music");
const vinyl = document.getElementById("vinyl");
const sound = document.getElementById("sound");
const pause = document.getElementById("pause");
let current = 0;
let muted = false;
music.muted = muted;
function show(index) {
  current = Math.max(0, Math.min(pages.length - 1, index));
  pages.forEach((page, i) => page.classList.toggle("active", i === current));
  window.scrollTo({ top: 0, behavior: "instant" });
  history.replaceState(null, "", "#" + pages[current].id);
}
document.querySelectorAll("[data-next]").forEach((b) =>
  b.addEventListener("click", () => {
    show(current + 1);
  }),
);
document
  .querySelectorAll("[data-prev]")
  .forEach((b) => b.addEventListener("click", () => show(current - 1)));
document.getElementById("restart").addEventListener("click", () => show(0));
pause.addEventListener("click", () => {
  if (music.paused) {
    music.play().then(
      () => {
        pause.title = "Pause song";
      },
      (error) => {
        pause.title = "Add your song as assets/our-song.mp3";
        console.error("Could not play assets/our-song.mp3:", error);
      },
    );
  } else {
    music.pause();
  }
});
music.addEventListener("play", () => {
  vinyl.classList.remove("paused");
  pause.textContent = "Ⅱ";
  pause.setAttribute("aria-label", "Pause music");
});
music.addEventListener("pause", () => {
  vinyl.classList.add("paused");
  pause.textContent = "▶";
  pause.setAttribute("aria-label", "Play music");
  pause.title = "Play song";
});
sound.addEventListener("click", () => {
  muted = !muted;
  music.muted = muted;
  sound.textContent = muted ? "♫" : "♪";
  sound.setAttribute("aria-label", muted ? "Unmute music" : "Mute music");
  sound.title = muted ? "Unmute music" : "Mute music";
});
const initial = pages.findIndex((p) => "#" + p.id === location.hash);
if (initial >= 0) show(initial);

document.getElementById("lock").addEventListener("click", () => {
  alert("A little piece of my heart, made just for you. ♥");
});

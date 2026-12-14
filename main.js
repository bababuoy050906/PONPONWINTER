const audio = document.querySelector("#christmas-audio");
const fileInput = document.querySelector("#music-file");
const playButton = document.querySelector("#play-button");
const trackTitle = document.querySelector("#track-title");
const trackStatus = document.querySelector("#track-status");
let activeObjectUrl = null;

fileInput.addEventListener("change", () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
  activeObjectUrl = URL.createObjectURL(file);
  audio.src = activeObjectUrl;
  trackTitle.textContent = file.name.replace(/\.[^/.]+$/, "");
  trackStatus.textContent = "Ready when you are ♡";
  playButton.disabled = false;
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Play music");
});

playButton.addEventListener("click", async () => {
  if (!audio.src) return;
  if (audio.paused) {
    try {
      await audio.play();
      playButton.textContent = "Ⅱ";
      playButton.setAttribute("aria-label", "Pause music");
      trackStatus.textContent = "Now playing · enjoy the magic";
    } catch {
      trackStatus.textContent = "Tap play again to start your song";
    }
  } else {
    audio.pause();
    playButton.textContent = "▶";
    playButton.setAttribute("aria-label", "Play music");
    trackStatus.textContent = "Paused";
  }
});

audio.addEventListener("ended", () => {
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label", "Play music");
  trackStatus.textContent = "A little more Christmas magic?";
});

window.addEventListener("beforeunload", () => {
  if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
});

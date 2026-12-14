// ==========================================
// CHRISTMAS MUSIC SETTINGS
// ==========================================

// Replace the placeholder with a DIRECT audio URL.
// Supported links include direct MP3 and other browser-supported audio files.

const SONG_URL = "// ==========================================
// CHRISTMAS MUSIC SETTINGS
// ==========================================

// Replace the placeholder with a DIRECT audio URL.
// Supported links include direct MP3 and other browser-supported audio files.

const SONG_URL = "PASTE_YOUR_DIRECT_AUDIO_LINK_HERE";

// Change the displayed song title.

const SONG_TITLE = "Your Christmas Song";


// ==========================================
// MUSIC PLAYER ELEMENTS
// ==========================================

const audio = document.querySelector("#christmas-audio");

const fileInput = document.querySelector("#music-file");

const playButton = document.querySelector("#play-button");

const trackTitle = document.querySelector("#track-title");

const trackStatus = document.querySelector("#track-status");

let activeObjectUrl = null;


// ==========================================
// LOAD SONG FROM URL
// ==========================================

const hasSongLink =
  SONG_URL &&
  SONG_URL !== "https://youtu.be/uiUNwOGaDeQ?si=S-MW7wCybjntzKLP";

if (hasSongLink) {

  audio.src = SONG_URL;

  trackTitle.textContent = SONG_TITLE;

  trackStatus.textContent = "Ready when you are ♡";

  playButton.disabled = false;

}


// ==========================================
// LOAD SONG FROM DEVICE
// ==========================================

fileInput.addEventListener("change", () => {

  const file = fileInput.files && fileInput.files[0];

  if (!file) return;

  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
  }

  activeObjectUrl = URL.createObjectURL(file);

  audio.src = activeObjectUrl;

  trackTitle.textContent = file.name.replace(/\.[^/.]+$/, "");

  trackStatus.textContent = "Ready when you are ♡";

  playButton.disabled = false;

  playButton.textContent = "▶";

  playButton.setAttribute("aria-label", "Play music");

});


// ==========================================
// PLAY AND PAUSE MUSIC
// ==========================================

playButton.addEventListener("click", async () => {

  if (!audio.src) return;

  if (audio.paused) {

    try {

      await audio.play();

      playButton.textContent = "Ⅱ";

      playButton.setAttribute("aria-label", "Pause music");

      trackStatus.textContent =
        "Now playing · enjoy the magic";

    } catch {

      trackStatus.textContent =
        "Unable to play this audio link. Check the URL.";

    }

  } else {

    audio.pause();

    playButton.textContent = "▶";

    playButton.setAttribute("aria-label", "Play music");

    trackStatus.textContent = "Paused";

  }

});


// ==========================================
// WHEN SONG ENDS
// ==========================================

audio.addEventListener("ended", () => {

  playButton.textContent = "▶";

  playButton.setAttribute("aria-label", "Play music");

  trackStatus.textContent =
    "A little more Christmas magic?";

});


// ==========================================
// CLEAN UP
// ==========================================

window.addEventListener("beforeunload", () => {

  if (activeObjectUrl) {

    URL.revokeObjectURL(activeObjectUrl);

  }

});";

// Change the displayed song title.

const SONG_TITLE = "Your Christmas Song";


// ==========================================
// MUSIC PLAYER ELEMENTS
// ==========================================

const audio = document.querySelector("#christmas-audio");

const fileInput = document.querySelector("#music-file");

const playButton = document.querySelector("#play-button");

const trackTitle = document.querySelector("#track-title");

const trackStatus = document.querySelector("#track-status");

let activeObjectUrl = null;


// ==========================================
// LOAD SONG FROM URL
// ==========================================

const hasSongLink =
  SONG_URL &&
  SONG_URL !== "PASTE_YOUR_DIRECT_AUDIO_LINK_HERE";

if (hasSongLink) {

  audio.src = SONG_URL;

  trackTitle.textContent = SONG_TITLE;

  trackStatus.textContent = "Ready when you are ♡";

  playButton.disabled = false;

}


// ==========================================
// LOAD SONG FROM DEVICE
// ==========================================

fileInput.addEventListener("change", () => {

  const file = fileInput.files && fileInput.files[0];

  if (!file) return;

  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
  }

  activeObjectUrl = URL.createObjectURL(file);

  audio.src = activeObjectUrl;

  trackTitle.textContent = file.name.replace(/\.[^/.]+$/, "");

  trackStatus.textContent = "Ready when you are ♡";

  playButton.disabled = false;

  playButton.textContent = "▶";

  playButton.setAttribute("aria-label", "Play music");

});


// ==========================================
// PLAY AND PAUSE MUSIC
// ==========================================

playButton.addEventListener("click", async () => {

  if (!audio.src) return;

  if (audio.paused) {

    try {

      await audio.play();

      playButton.textContent = "Ⅱ";

      playButton.setAttribute("aria-label", "Pause music");

      trackStatus.textContent =
        "Now playing · enjoy the magic";

    } catch {

      trackStatus.textContent =
        "Unable to play this audio link. Check the URL.";

    }

  } else {

    audio.pause();

    playButton.textContent = "▶";

    playButton.setAttribute("aria-label", "Play music");

    trackStatus.textContent = "Paused";

  }

});


// ==========================================
// WHEN SONG ENDS
// ==========================================

audio.addEventListener("ended", () => {

  playButton.textContent = "▶";

  playButton.setAttribute("aria-label", "Play music");

  trackStatus.textContent =
    "A little more Christmas magic?";

});


// ==========================================
// CLEAN UP
// ==========================================

window.addEventListener("beforeunload", () => {

  if (activeObjectUrl) {

    URL.revokeObjectURL(activeObjectUrl);

  }

});

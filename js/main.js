// ==========================================
// CHRISTMAS MUSIC SETTINGS
// ==========================================

// Paste ANY of these here: a YouTube link OR a direct audio link (.mp3 etc.)
const SONG_LINK = "https://youtu.be/uiUNwOGaDeQ?si=S-MW7wCybjntzKLP";

// Displayed title and artist
const SONG_TITLE = "Alas Dose";
const SONG_ARTIST = "Cup of Joey ♡";


// ==========================================
// ELEMENTS
// ==========================================

const audio = document.querySelector("#christmas-audio");
const fileInput = document.querySelector("#music-file");
const playButton = document.querySelector("#play-button");
const trackTitle = document.querySelector("#track-title");
const trackStatus = document.querySelector("#track-status");

let activeObjectUrl = null;
let mode = "none";          // "youtube" | "audio" | "none"
let ytPlayer = null;
let ytReady = false;
let playing = false;
let userPaused = false;
let startedMuted = false;
let gestureArmed = false;


// ==========================================
// HELPERS
// ==========================================

function getYouTubeId(url) {
  const m = String(url).match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

const PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M7 4.500v15l12.500-7.500z"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="6" y="4.500" width="4.200" height="15" rx="1"/><rect x="13.800" y="4.500" width="4.200" height="15" rx="1"/></svg>';

function setPlayingUI(isPlaying) {
  playing = isPlaying;
  playButton.innerHTML = isPlaying ? PAUSE_ICON : PLAY_ICON;
  playButton.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
}

function setStatus(text) {
  trackStatus.textContent = text;
}


// ==========================================
// PLAY / PAUSE / UNMUTE (works for both modes)
// ==========================================

function startPlayback(muted) {
  if (mode === "youtube" && ytReady) {
    if (muted) ytPlayer.mute(); else ytPlayer.unMute();
    ytPlayer.playVideo();
  } else if (mode === "audio") {
    audio.muted = !!muted;
    const p = audio.play();
    if (p && p.catch) p.catch(() => {});
  }
}

function pausePlayback() {
  if (mode === "youtube" && ytReady) ytPlayer.pauseVideo();
  else if (mode === "audio") audio.pause();
}

function unmute() {
  if (mode === "youtube" && ytReady) ytPlayer.unMute();
  else if (mode === "audio") audio.muted = false;
  startedMuted = false;
}


// ==========================================
// AUTOPLAY
// Browsers block sound until the visitor interacts.
// 1) Try to play with sound.
// 2) If blocked, play muted, then unmute on the first tap/click/key.
// ==========================================

function autoplay() {
  userPaused = false;
  startedMuted = false;
  startPlayback(false);

  setTimeout(() => {
    if (playing || userPaused) return;
    startedMuted = true;
    startPlayback(true);
    setStatus("Tap anywhere to hear the music ♡");
    armGesture();
  }, 1200);
}

function armGesture() {
  if (gestureArmed) return;
  gestureArmed = true;
  ["pointerdown", "click", "keydown", "touchend"].forEach((evt) =>
    document.addEventListener(evt, onFirstGesture, true)
  );
}

function disarmGesture() {
  gestureArmed = false;
  ["pointerdown", "click", "keydown", "touchend"].forEach((evt) =>
    document.removeEventListener(evt, onFirstGesture, true)
  );
}

function onFirstGesture(e) {
  // let the music card buttons do their own thing
  if (e.target.closest && e.target.closest(".music-card")) return;
  if (userPaused) { disarmGesture(); return; }

  if (startedMuted) unmute();
  if (!playing) startPlayback(false);

  disarmGesture();
}


// ==========================================
// LOAD SONG FROM LINK
// ==========================================

const youtubeId = getYouTubeId(SONG_LINK);

trackTitle.textContent = SONG_TITLE;
setStatus(SONG_ARTIST);

if (youtubeId) {
  mode = "youtube";

  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);

  window.onYouTubeIframeAPIReady = () => {
    ytPlayer = new YT.Player("yt-player", {
      width: "200",
      height: "200",
      videoId: youtubeId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        playsinline: 1,
        loop: 1,
        playlist: youtubeId,
        rel: 0,
        modestbranding: 1
      },
      events: {
        onReady: () => {
          ytReady = true;
          playButton.disabled = false;
          autoplay();
        },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.PLAYING) {
            setPlayingUI(true);
            if (!startedMuted) setStatus(SONG_ARTIST);
          } else if (e.data === YT.PlayerState.PAUSED || e.data === YT.PlayerState.ENDED) {
            setPlayingUI(false);
          }
        },
        onError: () => {
          setStatus("Couldn't load the video. Check the link.");
        }
      }
    });
  };
} else if (SONG_LINK && SONG_LINK !== "PASTE_YOUR_DIRECT_AUDIO_LINK_HERE") {
  mode = "audio";
  audio.src = SONG_LINK;
  audio.loop = true;
  playButton.disabled = false;
  autoplay();
}


// ==========================================
// LOAD SONG FROM DEVICE
// ==========================================

fileInput.addEventListener("change", () => {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;

  // stop YouTube if it was playing
  if (mode === "youtube" && ytReady) ytPlayer.pauseVideo();

  if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
  activeObjectUrl = URL.createObjectURL(file);

  mode = "audio";
  audio.src = activeObjectUrl;
  audio.loop = true;

  trackTitle.textContent = file.name.replace(/\.[^/.]+$/, "");
  setStatus("Ready when you are ♡");
  playButton.disabled = false;
  setPlayingUI(false);
  disarmGesture();
});


// ==========================================
// PLAY AND PAUSE BUTTON
// ==========================================

playButton.addEventListener("click", () => {
  if (mode === "none") return;

  if (playing && !startedMuted) {
    userPaused = true;
    pausePlayback();
    setStatus("Paused");
  } else {
    userPaused = false;
    startPlayback(false);
    startedMuted = false;
    disarmGesture();
    setStatus("Now playing · enjoy the magic");
  }
});


// ==========================================
// AUDIO EVENTS (direct audio mode)
// ==========================================

audio.addEventListener("playing", () => {
  setPlayingUI(true);
  if (!audio.muted) setStatus("Now playing · enjoy the magic");
});

audio.addEventListener("pause", () => setPlayingUI(false));

audio.addEventListener("error", () => {
  if (mode === "audio") setStatus("Unable to play this audio link. Check the URL.");
});


// ==========================================
// CLEAN UP
// ==========================================

window.addEventListener("beforeunload", () => {
  if (activeObjectUrl) URL.revokeObjectURL(activeObjectUrl);
});

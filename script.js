const thumbnail = document.getElementById("painting-thumbnail");
const original = document.getElementById("painting-original");
const imageStatus = document.getElementById("image-status");
const audio = document.getElementById("audio-player");
const audioStatus = document.getElementById("audio-status");

function updateImageStatus() {
  const thumbLoaded = thumbnail.complete && thumbnail.naturalWidth > 0;
  const originalLoaded = original.complete && original.naturalWidth > 0;

  if (thumbLoaded && originalLoaded) {
    imageStatus.textContent = `Both images loaded · original ${original.naturalWidth} × ${original.naturalHeight}px`;
    imageStatus.className = "status ok";
  } else if (thumbLoaded || originalLoaded) {
    imageStatus.textContent = "Only one image loaded — check both file paths";
    imageStatus.className = "status error";
  } else {
    imageStatus.textContent = "Images not found — upload the JPG files";
    imageStatus.className = "status error";
  }
}

thumbnail.addEventListener("load", updateImageStatus);
thumbnail.addEventListener("error", updateImageStatus);
original.addEventListener("load", updateImageStatus);
original.addEventListener("error", updateImageStatus);
window.addEventListener("load", updateImageStatus);

audio.addEventListener("loadedmetadata", () => {
  const duration = Number.isFinite(audio.duration)
    ? `${Math.round(audio.duration)} seconds`
    : "duration unavailable";
  audioStatus.textContent = `Audio loaded · ${duration}`;
  audioStatus.className = "status ok";
});

audio.addEventListener("canplay", () => {
  audioStatus.textContent = "Ready to play";
  audioStatus.className = "status ok";
});

audio.addEventListener("error", () => {
  audioStatus.textContent = "Audio not loaded — check the MP3 path and file";
  audioStatus.className = "status error";
});

audio.addEventListener("playing", () => {
  audioStatus.textContent = "Playing";
  audioStatus.className = "status ok";
});
audio.addEventListener("pause", () => {
  if (!audio.ended && audio.currentTime > 0) {
    audioStatus.textContent = "Paused";
    audioStatus.className = "status";
  }
});

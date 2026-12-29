/*
 * EDIT THE TWO MESSAGE PROFILES BELOW.
 * Put your media inside the assets folder.
 * Example paths: "assets/song.mp3", "assets/girl-video.mp4"
 */
const CONTENT = {
  male: {
    greeting: "Happy New Year, {name}! 🎉",
    message: "Wishing you a year full of confidence, success, good health and unforgettable moments. Keep moving forward and make this year yours!",
    music: "assets/male-song.mp3",
    memories: [
      // { type: "video", src: "assets/male-video.mp4", caption: "A New Year message for you" },
      // { type: "image", src: "assets/male-photo.jpg", caption: "A little memory" }
    ]
  },
  female: {
    greeting: "Happy New Year, {name}! ❤️",
    message: "Wishing you a beautiful year filled with happiness, love, peace and countless reasons to smile. May every new day bring something wonderful!",
    music: "assets/female-song.mp3",
    memories: [
      // { type: "video", src: "assets/female-video.mp4", caption: "A New Year message for you" },
      // { type: "image", src: "assets/female-photo.jpg", caption: "A little memory" }
    ]
  }
};

const $ = id => document.getElementById(id);
const audio = $("backgroundMusic");
let currentMemories = [];
let memoryIndex = 0;
let isPlaying = false;

function placeholder() {
  const art = document.createElement("div");
  art.className = "placeholder-art";
  art.innerHTML = '<span class="sparkle">✧</span><span class="photo-icon">♡</span><span class="sparkle second">✦</span>';
  $("mediaStage").replaceChildren(art);
  $("mediaCaption").textContent = "A little surprise, chosen just for you.";
}
function showMemory() {
  $("mediaStage").replaceChildren();
  if (!currentMemories.length) { placeholder(); $("nextMedia").disabled = true; $("nextMedia").style.opacity = ".45"; return; }
  $("nextMedia").disabled = false; $("nextMedia").style.opacity = "1";
  const item = currentMemories[memoryIndex];
  let el;
  if (item.type === "video") {
    el = document.createElement("video"); el.controls = true; el.playsInline = true; el.src = item.src;
  } else {
    el = document.createElement("img"); el.src = item.src; el.alt = item.caption || "A surprise memory";
  }
  $("mediaStage").append(el);
  $("mediaCaption").textContent = item.caption || "A surprise for you";
}
$("guestForm").addEventListener("submit", async event => {
  event.preventDefault();
  const name = $("guestName").value.trim();
  const gender = new FormData(event.currentTarget).get("gender");
  if (!name || !["male", "female"].includes(gender)) return;

  const selected = CONTENT[gender];
  $("nameLabel").textContent = name;
  $("greeting").textContent = selected.greeting.replaceAll("{name}", name);
  $("message").textContent = selected.message.replaceAll("{name}", name);
  currentMemories = selected.memories || [];
  memoryIndex = 0;
  audio.pause();
  audio.src = selected.music || "";
  isPlaying = false;
  $("playPause").disabled = !selected.music;
  $("playPause").textContent = selected.music ? "▶ Play music" : "No music added";

  $("intro").classList.add("hidden");
  $("surprise").classList.remove("hidden");
  showMemory();

  // The submit click is a user gesture, so browsers may allow playback here.
  if (selected.music) {
    try { await audio.play(); isPlaying = true; $("playPause").textContent = "Ⅱ Pause music"; }
    catch { $("playPause").textContent = "▶ Play music"; }
  }
});
$("playPause").addEventListener("click", async () => {
  if (isPlaying) { audio.pause(); isPlaying = false; $("playPause").textContent = "▶ Play music"; }
  else {
    try { await audio.play(); isPlaying = true; $("playPause").textContent = "Ⅱ Pause music"; }
    catch { $("mediaCaption").textContent = "Could not play audio. Check the song file path."; }
  }
});
$("nextMedia").addEventListener("click", () => {
  if (!currentMemories.length) return;
  memoryIndex = (memoryIndex + 1) % currentMemories.length;
  showMemory();
});
$("startOver").addEventListener("click", () => {
  audio.pause(); audio.currentTime = 0; isPlaying = false;
  $("guestForm").reset();
  $("surprise").classList.add("hidden");
  $("intro").classList.remove("hidden");
});
window.addEventListener("pagehide", () => {
  audio.pause();
  document.querySelectorAll("video").forEach(video => video.pause());
});

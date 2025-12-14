// ===== SOUNDS =====
const clickSound = new Audio("sounds/click.wav");
const accentSound = new Audio("sounds/accent.wav");

// ===== ELEMENTS =====
const playBtn = document.getElementById("playBtn");
const stopBtn = document.getElementById("stopBtn");
const speedSlider = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");
const needle = document.getElementById("needle");

// ===== SETTINGS =====
let bpm = 125;
let isPlaying = false;
let intervalId = null;
let currentBeat = 12;

// Alegrías accents
const accentBeats = [12, 3, 7, 8, 10];

// Musical angle map (12 at top)
const angleMap = {
  12: 0,
  1: 30,
  2: 60,
  3: 90,
  4: 120,
  5: 150,
  6: 180,
  7: 210,
  8: 240,
  9: 270,
  10: 300,
  11: 330
};

// Browser correction (CSS 0° = 3 o’clock)
const BASE_ROTATION = 0;

// ===== INIT UI =====
speedSlider.value = bpm;
speedValue.textContent = bpm;

// ===== TIMING =====
function beatInterval() {
  return 60000 / bpm;
}

// ===== PLAY ONE BEAT =====

function playBeat() {

  // Rotate needle
  needle.style.transform =
  `rotate(${angleMap[currentBeat] + BASE_ROTATION}deg)`;

  // Play sound
  if (accentBeats.includes(currentBeat)) {
    accentSound.currentTime = 0;
    accentSound.play();
  } else {
    clickSound.currentTime = 0;
    clickSound.play();
  }

  // Flamenco progression
  if (currentBeat === 12) {
    currentBeat = 1;
  } else {
    currentBeat++;
  }
}

// ===== CONTROLS =====
function startMetronome() {
  playBeat();
  intervalId = setInterval(playBeat, beatInterval());
}

function stopMetronome() {
  clearInterval(intervalId);
  intervalId = null;
  currentBeat = 12;
  needle.style.transform =
    `rotate(${angleMap[12] + BASE_ROTATION}deg)`;
}

playBtn.addEventListener("click", () => {
  if (!isPlaying) {
    isPlaying = true;
    currentBeat = 12;
    startMetronome();
  }
});

stopBtn.addEventListener("click", () => {
  isPlaying = false;
  stopMetronome();
});

speedSlider.addEventListener("input", () => {
  bpm = speedSlider.value;
  speedValue.textContent = bpm;

  if (isPlaying) {
    stopMetronome();
    startMetronome();
  }
});

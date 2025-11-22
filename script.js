

// 1. Preload all sounds in one object
const soundMap = {
  C: new Audio("sounds/C.mp3"),
  D: new Audio("sounds/D.mp3"),
  E: new Audio("sounds/E.mp3"),
  F: new Audio("sounds/F.mp3"),
  G: new Audio("sounds/G.mp3"),
  A: new Audio("sounds/A.mp3"),
  B: new Audio("sounds/H.mp3"),
  K: new Audio("sounds/K.mp3"),
  M: new Audio("sounds/M.mp3"),
  S: new Audio("sounds/S.mp3"),
  P: new Audio("sounds/P.mp3"),
  W: new Audio("sounds/W.mp3")
};

// 2. Stop all sounds before playing new one
function stopAllSounds() {
  for (let key in soundMap) {
    const audio = soundMap[key];
    audio.pause();
    audio.currentTime = 0;
  }
}

// 3. Play selected sound
function playSound(note) {
  stopAllSounds();              
  const audio = soundMap[note];
  if (audio) audio.play();
}

// 4. Click events
const keys = document.querySelectorAll(".key");

keys.forEach((key) => {
  key.addEventListener("click", () => {
    const note = key.innerText.trim();
    playSound(note);
    pressEffect(key);
  });
});

// 5. Keyboard press
document.addEventListener("keydown", (event) => {
  const note = event.key.toUpperCase();

  if (soundMap[note]) {
    playSound(note);

    const keyElement = [...keys].find(
      (k) => k.innerText.trim() === note
    );

    if (keyElement) pressEffect(keyElement);
  }
});

// 6. Animation
function pressEffect(key) {
  key.classList.add("active-press");

  setTimeout(() => {
    key.classList.remove("active-press");
  }, 150);
}

// 1. Typing Animation in Hero Section
const roles = ["YOSHIKI", "SIOPATCHA", "STUDENT", "GAMER", "EDITOR"];
const typedEl = document.getElementById("typed-role");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const current = roles[roleIndex];
  typedEl.textContent = current.substring(0, charIndex);

  if (!isDeleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 110);
  } else if (isDeleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 60);
  } else {
    isDeleting = !isDeleting;
    if (!isDeleting) {
      roleIndex = (roleIndex + 1) % roles.length;
    }
    setTimeout(typeEffect, isDeleting ? 1200 : 300);
  }
}
typeEffect();

// 2. Subtle Floating Background Particles
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.8,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
    color: Math.random() > 0.7 ? "rgba(225, 29, 72, 0.45)" : "rgba(255, 255, 255, 0.18)"
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of particles) {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }
  requestAnimationFrame(animateParticles);
}
animateParticles();

// 3. Background Music Player ("Closer" - Gehlee)
const audio = document.getElementById("bg-music");
const playPauseBtn = document.getElementById("play-pause-btn");
const playPauseIcon = document.getElementById("play-pause-icon");
const stopBtn = document.getElementById("stop-btn");
const muteBtn = document.getElementById("mute-btn");
const volumeIcon = document.getElementById("volume-icon");
const volumeSlider = document.getElementById("volume-slider");
const musicIcon = document.getElementById("music-icon");

if (audio) {
  audio.volume = volumeSlider ? Number(volumeSlider.value) : 0.5;

  function updatePlayState(isPlaying) {
    if (!playPauseIcon || !musicIcon) return;
    if (isPlaying) {
      playPauseIcon.classList.remove("fa-play");
      playPauseIcon.classList.add("fa-pause");
      musicIcon.classList.add("spinning");
    } else {
      playPauseIcon.classList.remove("fa-pause");
      playPauseIcon.classList.add("fa-play");
      musicIcon.classList.remove("spinning");
    }
  }

  function updateVolumeIcon() {
    if (!volumeIcon) return;
    if (audio.muted || audio.volume === 0) {
      volumeIcon.className = "fas fa-volume-xmark";
    } else if (audio.volume < 0.5) {
      volumeIcon.className = "fas fa-volume-low";
    } else {
      volumeIcon.className = "fas fa-volume-high";
    }
  }

  function tryPlayMusic() {
    audio.play().then(() => {
      updatePlayState(true);
      document.removeEventListener("click", unlockAudio);
    }).catch(() => {
      updatePlayState(false);
    });
  }

  function unlockAudio() {
    if (audio.paused) {
      tryPlayMusic();
    }
  }

  window.addEventListener("load", tryPlayMusic);
  document.addEventListener("click", unlockAudio, { once: true });

  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (audio.paused) {
        audio.play().then(() => updatePlayState(true)).catch(() => updatePlayState(false));
      } else {
        audio.pause();
        updatePlayState(false);
      }
    });
  }

  if (stopBtn) {
    stopBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      audio.pause();
      audio.currentTime = 0;
      updatePlayState(false);
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", () => {
      audio.volume = Number(volumeSlider.value);
      audio.muted = audio.volume === 0;
      updateVolumeIcon();
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      audio.muted = !audio.muted;
      if (!audio.muted && audio.volume === 0) {
        audio.volume = 0.5;
        if (volumeSlider) volumeSlider.value = 0.5;
      }
      updateVolumeIcon();
    });
  }

  audio.addEventListener("play", () => updatePlayState(true));
  audio.addEventListener("pause", () => updatePlayState(false));
  updateVolumeIcon();
}
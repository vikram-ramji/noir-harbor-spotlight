function startExperience() {
  const startOverlay = document.querySelector(".start");
  startOverlay.style.opacity = "0";
  setTimeout(() => startOverlay.remove(), 1000);

  const wind = document.querySelector("#wind");
  const sea = document.querySelector("#sea");

  wind.volume = 0.4;
  sea.volume = 1;

  wind.play();
  sea.play();

  playFoghornRandomly();
}

function playFoghornRandomly() {
  const horn = document.getElementById('horn');
  horn.volume = 0.4;
  horn.play();
  setTimeout(playFoghornRandomly, (Math.random() * 30000) + 30000);
}

let currentX = 0;
let currentY = 0;

let targetX = 0;
let targetY = 0;

addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animate() {
  currentX += (targetX - currentX) * 0.1;
  currentY += (targetY - currentY) * 0.1;

  document.body.style.setProperty('--x', currentX + "px");
  document.body.style.setProperty('--y', currentY + "px");

  requestAnimationFrame(animate);
}

animate();
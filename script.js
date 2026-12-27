let candy = 0;
let isPaused = false;
function collectCandy() { 
    if (isPaused) return;
  candy = candy + 1;

  document.getElementById("score")
    .textContent = "Peppermints: " + candy;
mintSparkle();
} 
let lane = 0;

document.addEventListener("keydown", function(event) { 
    if (isPaused) return;

  if (event.key === "ArrowLeft" && lane > -1) {
    lane = lane - 1;
  }

  if (event.key === "ArrowRight" && lane < 1) {
    lane = lane + 1;
  }

  document.getElementById("bear").style.left =
  (180 + lane * 110) + "px";

}); 
let progress = 0;
let candyLane = 0;
let collected = false;
let isHazard = false;

const peppermint =
  document.getElementById("peppermint");

function animateCandy() {
  if (isPaused) {
    requestAnimationFrame(animateCandy);
    return;
  }
  progress = progress + 0.005;

  if (progress >= 0.85 &&
      lane === candyLane &&
      !collected) {

    collected = true;
    peppermint.style.opacity = "0";

    if (isHazard) {

      candy = 0;
      lane = 0;

      document.getElementById("score")
        .textContent = "Peppermints: 0";

      document.getElementById("bear")
        .style.left = "180px";

    } else {

      collectCandy();

    }
  }

  if (progress >= 1) {

    progress = 0;
    collected = false;

    candyLane =
      Math.floor(Math.random() * 3) - 1;

    isHazard = Math.random() < 0.35;

    peppermint.classList.toggle(
      "ice", isHazard
    );

    peppermint.style.opacity = "1";
  }

  peppermint.style.top =
    (15 + progress * 70) + "%";

  peppermint.style.left =
    (180 + candyLane *
    (18 + progress * 92)) + "px";

  peppermint.style.transform =
    "translate(-50%, -50%) scale(" +
    (0.1 + progress * 1.2) + ")";

  requestAnimationFrame(animateCandy);
}

animateCandy(); 
const snow = document.getElementById("snow");

for (let i = 0; i < 60; i++) {

  const flake = document.createElement("div");

  flake.className = "snowflake";

  let size = Math.random() * 4 + 1;

  flake.style.width = size + "px";
  flake.style.height = size + "px";

  flake.style.left =
    Math.random() * 100 + "%";

  flake.style.opacity =
    Math.random() * 0.6 + 0.4;

  flake.style.animationDuration =
    (Math.random() * 6 + 4) + "s";

  flake.style.animationDelay =
    (-Math.random() * 10) + "s";

  snow.appendChild(flake);
} 

  const bearCharacter =
  document.getElementById("bear");


// Pixel polar bear

const bearPixels = [
  "................",
  "...OO......OO...",
  "..OWWO....OWWO..",
  "..OWWOOOOOOWWO..",
  "...OWWWWWWWO....",
  "...OWWWWWWWO....",
  "...OWWWWWWSO....",
  "....OWWWW SO....".replace(" ", "W"),
  "....OWWWWWSO....",
  "...OWWWWWWWSO...",
  "...OWWWWWWWSO...",
  "..OWWWWWWWWSSO..",
  "..OWWWWWWWWSSO..",
  "..OWWWTTWWWSSO..",
  "..OSWTTTTWSSSO..",
  "...OSSTTSSSOO...",
  "....OOOOOOOO...."
];

// Pixel color palette

const bearColors = {
  O: "#8eafc6",
  W: "#ffffff",
  S: "#dbe8f4",
  T: "#edf4fa"
};

// Create the pixel canvas

bearCharacter.innerHTML = `
  <canvas id="pixelBear" width="16" height="17"></canvas>
  <div class="sled"></div>
`;

const bearCanvas = document.getElementById("pixelBear");
const bearCtx = bearCanvas.getContext("2d");

// Draw each pixel

bearPixels.forEach((row, y) => {
  [...row].forEach((pixel, x) => {
    if (bearColors[pixel]) {
      bearCtx.fillStyle = bearColors[pixel];
      bearCtx.fillRect(x, y, 1, 1);
    }
  });
});
// Peppermint sparkle effect

function mintSparkle() {
  const game = document.getElementById("game");
  const mint = document.getElementById("peppermint");

  const gameRect = game.getBoundingClientRect();
  const mintRect = mint.getBoundingClientRect();

  const x = mintRect.left - gameRect.left
    + mintRect.width / 2;

  const y = mintRect.top - gameRect.top
    + mintRect.height / 2;

    const colors = ["#ffffff", "#d9f5ff", "#c5d8ff"];

  for (let i = 0; i < 12; i++) {
    const sparkle = document.createElement("div");
    sparkle.className = "winter-shimmer";
    sparkle.textContent = "✦";

    sparkle.style.left =
      x + (Math.random() - 0.5) * 130 + "px";

    sparkle.style.top =
      y + (Math.random() - 0.5) * 70 + "px";

    sparkle.style.color = colors[i % 3];

    sparkle.style.fontSize =
      10 + Math.random() * 12 + "px";

    sparkle.style.animationDelay =
      i * 0.09 + "s";

    game.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 2200);
  }
}

  // Pause and resume game

function togglePause() {
  isPaused = !isPaused;

  document.getElementById("pause-button").textContent =
    isPaused ? "▶ Resume" : "⏸ Pause";
}
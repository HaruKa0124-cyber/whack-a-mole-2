const grid = document.getElementById("grid");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

let score = 0;
let timeLeft = 30;
let gameInterval;
let moleInterval;
let currentHole = null;

function createGrid() {
  grid.innerHTML = "";
  for (let i = 0; i < 9; i++) {
    const hole = document.createElement("div");
    hole.classList.add("hole");

    const mole = document.createElement("div");
    mole.classList.add("mole");

    hole.appendChild(mole);
    hole.addEventListener("click", () => whack(hole));

    grid.appendChild(hole);
  }
}

function randomHole() {
  const holes = document.querySelectorAll(".hole");
  if (currentHole) currentHole.classList.remove("active");

  const randomIndex = Math.floor(Math.random() * holes.length);
  currentHole = holes[randomIndex];
  currentHole.classList.add("active");
}

function whack(hole) {
  if (!hole.classList.contains("active")) return;
  score++;
  scoreDisplay.textContent = score;
  hole.classList.remove("active");
}

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;

  createGrid();

  moleInterval = setInterval(randomHole, 700);

  gameInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      clearInterval(moleInterval);
      alert("Game Over! Your score: " + score);
    }
  }, 1000);
}

startBtn.addEventListener("click", startGame);

createGrid();

let happiness = 100;
let sleep = 100;
let energy = 100;
let score = 0;

let isSleeping = false;
let isPlaying = false;
let isFeeding = false;
let isGameOver = false;

let sleepLoop;
let playLoop;
let feedTimeout;
let scoreInterval;

const happinessBar = document.getElementById("happinessBar");
const sleepBar = document.getElementById("sleepBar");
const energyBar = document.getElementById("energyBar");

const petImage = document.getElementById("petImage");
const sleepBtn = document.getElementById("sleepBtn");
const playBtn = document.getElementById("playBtn");
const feedBtn = document.getElementById("feedBtn");
const gameOverScreen = document.getElementById("gameOverScreen");

const idleImg =
  "https://media1.tenor.com/m/MKkJWYigjycAAAAC/cute-cat-cat-cute.gif";
const sleepImg =
  "https://media1.tenor.com/m/xUx5xVyX-2wAAAAC/cat-sleepy-cat.gif";
const playImg = "https://media.tenor.com/kQA86PqyXZQAAAAm/small-dancing-white-cat-dance-funny.webp";
const feedImg = "https://media.tenor.com/_wwJp3ncPDMAAAAi/bastisus-cat.gif";
const deadImg = "https://media.tenor.com/AYMpLIY7OQcAAAAj/cat-meme.gif";

function gameOver() {
  isGameOver = true;

  clearInterval(mainLoop);
  clearInterval(sleepLoop);
  clearInterval(playLoop);
  clearTimeout(feedTimeout);
  clearInterval(scoreInterval);

  petImage.src = deadImg;
  gameOverScreen.style.display = "block";

  feedBtn.disabled = true;
  sleepBtn.disabled = true;
  playBtn.disabled = true;
}
function startScore() {
  scoreInterval = setInterval(() => {
    if (isGameOver) return;

    let points = 0;
    points += 1;

    if (happiness > 80) {
      points += 3;
    } else if (happiness > 50) {
      points += 1;
    }

    if (sleep > 80) {
      points += 3;
    } else if (sleep > 50) {
      points += 1;
    }

    if (energy > 80) {
      points += 3;
    } else if (energy > 50) {
      points += 1;
    }

    if (happiness > 80 && sleep > 80 && energy > 80) {
      points += 5; 
    }

    score += points;

    document.getElementById("score").textContent = score;
  }, 1000);
}

function updateBars() {
  happinessBar.style.width = happiness + "%";
  sleepBar.style.width = sleep + "%";
  energyBar.style.width = energy + "%";

  if (!isGameOver && (happiness <= 0 || sleep <= 0 || energy <= 0)) {
    gameOver();
  }
}

function feedPet() {
  if (isSleeping || isPlaying || isFeeding || isGameOver) return;

  isFeeding = true;
  petImage.src = feedImg;
  sleepBtn.disabled = true;
  playBtn.disabled = true;

  let feedInterval = setInterval(() => {
    energy = Math.min(energy + 3, 100);
    happiness = Math.min(happiness + 2, 100);
    updateBars();
  }, 500);

  feedTimeout = setTimeout(() => {
    clearInterval(feedInterval);
    petImage.src = idleImg;
    sleepBtn.disabled = false;
    playBtn.disabled = false;
    isFeeding = false;
  }, 1500);
}

function toggleSleep() {
  if (isPlaying || isFeeding || isGameOver) return;

  isSleeping = !isSleeping;

  if (isSleeping) {
    petImage.src = sleepImg;
    sleepBtn.textContent = "Wake Up";
    sleepLoop = setInterval(() => {
      sleep = Math.min(sleep + 3, 100);
      energy = Math.min(energy + 2, 100);
      happiness = Math.max(happiness - 1, 0);
      updateBars();
    }, 1000);
  } else {
    petImage.src = idleImg;
    sleepBtn.textContent = "Sleep";
    clearInterval(sleepLoop);
  }
}

function togglePlay() {
  if (isSleeping || isFeeding || isGameOver) return;

  isPlaying = !isPlaying;

  if (isPlaying) {
    petImage.src = playImg;
    playBtn.textContent = "Stop Playing";
    playLoop = setInterval(() => {
      happiness = Math.min(happiness + 3, 100);
      energy = Math.max(energy - 3, 0);
      sleep = Math.max(sleep - 2, 0);
      updateBars();
    }, 1000);
  } else {
    petImage.src = idleImg;
    playBtn.textContent = "Play";
    clearInterval(playLoop);
  }
}

const mainLoop = setInterval(() => {
  if (!isSleeping && !isPlaying && !isFeeding && !isGameOver) {
    happiness = Math.max(happiness - 3, 0);
    sleep = Math.max(sleep - 1, 0);
    energy = Math.max(energy - 2, 0);
  }
  updateBars();
}, 1000);

updateBars();
startScore();

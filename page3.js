let numCols = 50, numRows = 50;
let w, h;

let blueSpots = [];
let snake = [];
let snakeLength = 12;
let numberBlueSpot = 50;
let turnTimeLow = 10;
let turnTimeHigh = 100;
let flashNumber = 12;

let dir;
let lastMoveTime = 0;
let moveInterval = 50;

let lastTurnTime = 0;
let turnInterval = 150;
let turnTimeMin = 100;
let turnTimeMax = 400;

let flashing = false;
let flashCount = 0;
let flashState = false;

let bombSound;
let soundStarted = false;

function preload() {
  bombSound = loadSound('bomb.wav');
}

function setup() {
  createCanvas(1200, 800);
  w = width / numCols;
  h = height / numRows;
  resetSketch();
}

function mousePressed() {
  userStartAudio();
}

function resetSketch() {
  blueSpots = [];
  while (blueSpots.length < numberBlueSpot) {
    let x = floor(random(numCols));
    let y = floor(random(numRows));
    if (!blueSpots.some(p => p.x === x && p.y === y)) {
      blueSpots.push({ x, y });
    }
  }

  snake = [];
  let startX = floor(random(numCols));
  let startY = floor(random(numRows));

  while (blueSpots.some(p => p.x === startX && p.y === startY)) {
    startX = floor(random(numCols));
    startY = floor(random(numRows));
  }

  for (let i = 0; i < snakeLength; i++) {
    snake.push({ x: startX - i, y: startY });
  }

  dir = randomDirection();
  lastTurnTime = millis();
  turnInterval = random(turnTimeLow, turnTimeHigh);
}

function draw() {

  if (flashing) {

    if (!bombSound.isPlaying() && !soundStarted) {
      flashState = !flashState;
      flashCount++;

      bombSound.play();
      bombSound.setVolume(0.4);

      soundStarted = true;
    }

    if (!bombSound.isPlaying()) {
      soundStarted = false;
    }

    background(flashState ? color(255, 0, 0) : color(0));

    if (flashCount >= flashNumber) { 
      flashing = false;
      resetSketch();
    }
    return;
  }

  background(220);
  drawGrid();
  drawBlueSpots();
  updateSnake();
  drawSnake();
}

function updateSnake() {
  let now = millis();

  if (now - lastMoveTime > moveInterval) {
    lastMoveTime = now;

    let head = snake[0];
    let newHead = {
      x: head.x + dir.x,
      y: head.y + dir.y
    };

    newHead.x = (newHead.x + numCols) % numCols;
    newHead.y = (newHead.y + numRows) % numRows;

    if (blueSpots.some(p => p.x === newHead.x && p.y === newHead.y)) {
      flashing = true;
      flashCount = 0;
      flashState = true;
      soundStarted = false; 
      return;
    }

    snake.unshift(newHead);
    snake.pop();
  }

  if (now - lastTurnTime > turnInterval) {
    lastTurnTime = now;
    turnInterval = random(turnTimeMin, turnTimeMax);
    dir = randomDirection();
  }
}

function randomDirection() {
  let dirs = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 }
  ];

  let valid = dirs.filter(d => d.x !== -dir?.x || d.y !== -dir?.y);
  return random(valid);
}

function drawGrid() {
  noStroke();
  fill(225);
  for (let x = 0; x < numCols; x++) {
    for (let y = 0; y < numRows; y++) {
      circle(x * w + w / 2, y * h + h / 2, w - 1);
    }
  }
}

function drawBlueSpots() {
  stroke(1);
  fill(20, 20, 205);
  for (let p of blueSpots) {
    circle(p.x * w + w / 2, p.y * h + h / 2, w - 1);
  }
}

function drawSnake() {
  noStroke();

  fill(255, 10, 20);
  let h0 = snake[0];
  circle(h0.x * w + w / 2, h0.y * h + h / 2, w - 1);

  fill(0, 125, 125);
  for (let i = 1; i < snake.length; i++) {
    let s = snake[i];
    ellipse(s.x * w + w / 2, s.y * h + h / 2, w - 1);
  }
}
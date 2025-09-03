const canvas = document.getElementById('carromBoard');
const ctx = canvas.getContext('2d');

let gameMode = 'friend';
let striker = { x: 300, y: 550, radius: 15, dx: 0, dy: 0 };
let coins = [];

function startGame(mode) {
  gameMode = mode;
  initCoins();
  drawBoard();
  animate();
}

function initCoins() {
  coins = [];
  for (let i = 0; i < 9; i++) {
    coins.push({
      x: 300 + Math.cos((i / 9) * 2 * Math.PI) * 30,
      y: 300 + Math.sin((i / 9) * 2 * Math.PI) * 30,
      radius: 10,
      color: i % 2 === 0 ? 'black' : 'white',
      dx: 0,
      dy: 0
    });
  }
}

function drawBoard() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff8dc';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw striker
  ctx.beginPath();
  ctx.arc(striker.x, striker.y, striker.radius, 0, Math.PI * 2);
  ctx.fillStyle = 'red';
  ctx.fill();

  // Draw coins
  coins.forEach(coin => {
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, coin.radius, 0, Math.PI * 2);
    ctx.fillStyle = coin.color;
    ctx.fill();
  });
}

function animate() {
  updatePhysics();
  drawBoard();
  requestAnimationFrame(animate);
}

function updatePhysics() {
  // Basic physics for striker
  striker.x += striker.dx;
  striker.y += striker.dy;
  striker.dx *= 0.98;
  striker.dy *= 0.98;

  // Collision with walls
  if (striker.x < striker.radius || striker.x > canvas.width - striker.radius) striker.dx *= -1;
  if (striker.y < striker.radius || striker.y > canvas.height - striker.radius) striker.dy *= -1;

  // Coin movement
  coins.forEach(coin => {
    coin.x += coin.dx;
    coin.y += coin.dy;
    coin.dx *= 0.98;
    coin.dy *= 0.98;
  });
}

// Mouse control
canvas.addEventListener('click', (e) => {
  const angle = Math.atan2(canvas.height - e.offsetY, e.offsetX - striker.x);
  striker.dx = Math.cos(angle) * 5;
  striker.dy = -Math.sin(angle) * 5;

  if (gameMode === 'ai') {
    setTimeout(() => {
      striker.dx = -Math.cos(angle) * 5;
      striker.dy = -Math.sin(angle) * 5;
    }, 2000);
  }
});

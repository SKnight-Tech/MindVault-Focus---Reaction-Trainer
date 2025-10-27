let startTime = 0;
let endTime = 0;
let timeoutId = null;
let results = JSON.parse(localStorage.getItem('focusResults') || '[]');

const screen = document.getElementById('screen');
const startBtn = document.getElementById('startBtn');
const message = document.getElementById('message');
const stats = document.getElementById('stats');

function updateStats() {
  if (results.length === 0) {
    stats.textContent = "No data yet.";
    return;
  }
  const avg = results.reduce((a,b)=>a+b,0)/results.length;
  const best = Math.min(...results);
  stats.textContent = `Attempts: ${results.length} | Avg: ${avg.toFixed(2)} ms | Best: ${best.toFixed(2)} ms`;
}

function startGame() {
  message.textContent = "Wait for green...";
  screen.className = "waiting";
  startBtn.disabled = true;

  const randomDelay = Math.random() * 4000 + 2000; // 2–6s

  timeoutId = setTimeout(() => {
    screen.className = "ready";
    message.textContent = "Click now!";
    startTime = performance.now();
  }, randomDelay);
}

function handleClick() {
  if (screen.classList.contains("waiting")) {
    // clicked too soon
    clearTimeout(timeoutId);
    screen.className = "tooSoon";
    message.textContent = "Too soon! ❌";
    startBtn.disabled = false;
  } else if (screen.classList.contains("ready")) {
    // correct reaction
    endTime = performance.now();
    const reactionTime = endTime - startTime;
    message.textContent = `Good job! Reaction: ${reactionTime.toFixed(2)} ms ✅`;
    screen.className = "waiting";
    results.push(reactionTime);
    localStorage.setItem('focusResults', JSON.stringify(results));
    updateStats();
    startBtn.disabled = false;
  }
}

startBtn.addEventListener('click', startGame);
screen.addEventListener('click', handleClick);
updateStats();
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const lapsList = document.getElementById("laps");

// Format time (hh:mm:ss.ms)
function timeToString(time) {
  let diffInHrs = Math.floor(time / 3600000);
  let diffInMin = Math.floor((time % 3600000) / 60000);
  let diffInSec = Math.floor((time % 60000) / 1000);
  let diffInMs = time % 1000;

  let formattedHrs = diffInHrs.toString().padStart(2, "0");
  let formattedMin = diffInMin.toString().padStart(2, "0");
  let formattedSec = diffInSec.toString().padStart(2, "0");
  let formattedMs = diffInMs.toString().padStart(3, "0");

  return `${formattedHrs}:${formattedMin}:${formattedSec}.${formattedMs}`;
}

// Update display
function updateDisplay() {
  elapsedTime = Date.now() - startTime;
  display.textContent = timeToString(elapsedTime);
}

// Start/Resume
function startStop() {
  if (!running) {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
    running = true;
  }
}

// Pause
function pause() {
  clearInterval(timerInterval);
  running = false;
}

// Reset
function reset() {
  clearInterval(timerInterval);
  display.textContent = "00:00:00.000";
  elapsedTime = 0;
  running = false;
  lapsList.innerHTML = "";
}

// Lap
function lap() {
  if (running) {
    const lapTime = document.createElement("li");
    lapTime.textContent = timeToString(elapsedTime);
    lapsList.appendChild(lapTime);
  }
}

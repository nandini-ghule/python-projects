const display = document.querySelector("#display");
const message = document.querySelector("#message");
const startButton = document.querySelector("#start");
const resetButton = document.querySelector("#reset");
const modeButton = document.querySelector("#mode");

let isBreak = false;
let remaining = 25 * 60;
let interval = null;

function showTime() {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  display.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function stopTimer() {
  clearInterval(interval);
  interval = null;
  startButton.textContent = "Start";
}

function resetTimer() {
  stopTimer();
  remaining = isBreak ? 5 * 60 : 25 * 60;
  message.textContent = isBreak ? "Enjoy a little breather." : "One thing at a time.";
  showTime();
}

startButton.addEventListener("click", () => {
  if (interval) {
    stopTimer();
    return;
  }

  startButton.textContent = "Pause";
  interval = setInterval(() => {
    remaining -= 1;
    showTime();

    if (remaining <= 0) {
      stopTimer();
      message.textContent = isBreak ? "Break finished—nice work!" : "Focus session complete—well done!";
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Focus Nook", { body: message.textContent });
      }
    }
  }, 1000);
});

resetButton.addEventListener("click", resetTimer);

modeButton.addEventListener("click", () => {
  isBreak = !isBreak;
  modeButton.textContent = isBreak ? "Switch to 25 minute focus" : "Switch to 5 minute break";
  resetTimer();
});

showTime();
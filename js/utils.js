// Format time from seconds to mm:ss
export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

// Update the game scoreboard
export function updateScoreboard(state) {
  state.timerDisplay.textContent = formatTime(state.timeElapsed);
  state.scoreDisplay.textContent = state.score;
  state.livesDisplay.textContent = state.lives;
}

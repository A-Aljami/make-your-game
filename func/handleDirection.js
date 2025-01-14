function handleDirectionInput(e) {
  if (isPaused) return; // Do nothing if the game is paused

  switch (e.key) {
    case "ArrowLeft":
      startMovement("left");
      break;
    case "ArrowUp":
      startMovement("up");
      break;
    case "ArrowRight":
      startMovement("right");
      break;
    case "ArrowDown":
      startMovement("down");
      break;
  }
}
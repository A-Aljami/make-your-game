document.addEventListener("DOMContentLoaded", () => {
  const timerDisplay = document.getElementById("timer");
  const scoreDisplay = document.getElementById("score");
  const livesDisplay = document.getElementById("lives");
  const pauseMenu = document.getElementById("pause-menu");
  const continueButton = document.getElementById("continue");
  const restartButton = document.getElementById("restart");

  const width = 28;

  // Game state
  let isPaused = false;
  let timerInterval;
  let timeElapsed = 0;
  let score = 0;
  let lives = 3;

  const grid = document.querySelector(".grid");

  const layout = [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1,
    1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 3, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0,
    1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 3, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0,
    1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
    1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1,
    1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 2, 2, 1, 1,
    1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 2, 2, 2,
    2, 2, 2, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 0, 0, 0, 4, 1,
    2, 2, 2, 2, 2, 2, 1, 4, 0, 0, 0, 4, 4, 4, 4, 4, 4, 1, 1, 1, 1, 1, 1, 0, 1,
    1, 4, 1, 2, 2, 2, 2, 2, 2, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1,
    1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0,
    0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1,
    0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
    1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 3, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 3, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1,
    1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
    0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0,
    0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1,
    1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1,
    1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 1, 1, 1, 1, 1, 1, 1, 1,
  ];

  // 0 - pac-dots
  // 1 - wall
  // 2 - ghost-lair
  // 3 - power-pellet
  // 4 - empty

  const squares = [];

  // Update scoreboard
  function updateScoreboard() {
    scoreDisplay.textContent = score;
    livesDisplay.textContent = lives;
    timerDisplay.textContent = formatTime(timeElapsed);
  }

  // Format time (seconds to mm:ss)
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  // Start timer
  function startTimer() {
    timerInterval = setInterval(() => {
      if (!isPaused) {
        timeElapsed++;
        updateScoreboard();
      }
    }, 1000);
  }

  // Pause game
  function pauseGame() {
    if (isPaused) return; // Avoid redundant actions if already paused
    isPaused = true;
    clearInterval(timerInterval);
    ghosts.forEach((ghost) => clearInterval(ghost.timerId)); // Stop all ghost movements
    document.removeEventListener("keydown", movePacman); // Disable Pac-Man movement
    pauseMenu.classList.remove("hidden");
  }

  // Resume game
  function resumeGame() {
    if (!isPaused) return; // Avoid redundant actions if already running
    isPaused = false;
    ghosts.forEach((ghost) => moveGhost(ghost)); // Resume ghost movements
    document.addEventListener("keydown", movePacman); // Re-enable Pac-Man movement
    pauseMenu.classList.add("hidden");
    startTimer();
  }

  function restartLevel() {
    // Remove Pac-Man and ghosts from their current positions
    squares[pacmanCurrentIndex].classList.remove("pac-man");
    ghosts.forEach((ghost) => {
      squares[ghost.currentIndex].classList.remove(ghost.className, "ghost");
      clearInterval(ghost.timerId); // Clear any existing ghost intervals
    });

    // Reset Pac-Man's position
    pacmanCurrentIndex = 490; // Reset Pac-Man's starting index
    squares[pacmanCurrentIndex].classList.add("pac-man");

    // Reset ghosts' positions and restart their movement
    ghosts.forEach((ghost) => {
      ghost.currentIndex = ghost.startIndex; // Reset ghost's starting index
      squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
      moveGhost(ghost); // Restart ghost movement
    });

    // Remove any existing movePacman listener to avoid duplication
    document.removeEventListener("keyup", movePacman);
    document.addEventListener("keyup", movePacman); // Reattach the listener
  }

  // Restart game
  function restartGame() {
    location.reload();
    isPaused = false;
    score = 0;
    lives = 3;
    timeElapsed = 0;

    // Clear existing game state
    ghosts.forEach((ghost) => clearInterval(ghost.timerId));

    // Recreate board and reset characters
    createBoard();
    pacmanCurrentIndex = 490;
    squares[pacmanCurrentIndex].classList.add("pac-man");
    ghosts.forEach((ghost) => {
      ghost.currentIndex = ghost.startIndex;
      squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
    });

    updateScoreboard();
    pauseMenu.classList.add("hidden");
    startTimer();
    ghosts.forEach((ghost) => moveGhost(ghost)); // Restart ghost movements
    document.addEventListener("keydown", movePacman); // Re-enable Pac-Man movement
  }

  // Event listeners for pause menu
  continueButton.addEventListener("click", resumeGame);
  restartButton.addEventListener("click", restartGame);

  // Handle pause via keyboard
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isPaused) {
        resumeGame();
      } else {
        pauseGame();
      }
    }
  });

  // Initialize game
  updateScoreboard();
  startTimer();

  //create your board
  function createBoard() {
    for (let i = 0; i < layout.length; i++) {
      const square = document.createElement("div");
      square.id = i;
      grid.appendChild(square);
      squares.push(square);

      //add layout to the board
      if (layout[i] === 0) {
        squares[i].classList.add("pac-dot");
      }
      if (layout[i] === 1) {
        squares[i].classList.add("wall");
      }
      if (layout[i] === 2) {
        squares[i].classList.add("ghost-lair");
      }
      if (layout[i] === 3) {
        squares[i].classList.add("power-pellet");
      }
    }
  }
  createBoard();

  // Create Characters
  // Draw Pac-Man onto the board
  let pacmanCurrentIndex = 490;
  let currentDirection = "right"; // Default direction
  let isThrottled = false; // Throttle flag

  squares[pacmanCurrentIndex].classList.add("pac-man");

  // Move Pac-Man
  function movePacman(e) {
    if (isPaused || isThrottled) return; // Do nothing if the game is paused or throttled

    // Set throttle flag to prevent immediate re-trigger
    isThrottled = true;
    setTimeout(() => (isThrottled = false), 150); // Throttle for 150ms

    // Remove Pac-Man from the current square
    squares[pacmanCurrentIndex].classList.remove("pac-man");

    // Determine the new position and direction based on the key press
    switch (e.key) {
      case "ArrowLeft":
        if (
          pacmanCurrentIndex % width !== 0 && // Not at the left edge
          !squares[pacmanCurrentIndex - 1].classList.contains("wall") &&
          !squares[pacmanCurrentIndex - 1].classList.contains("ghost-lair")
        ) {
          pacmanCurrentIndex -= 1;
          currentDirection = "left";
        }
        if (pacmanCurrentIndex - 1 === 363) {
          pacmanCurrentIndex = 391;
        }
        break;
      case "ArrowUp":
        if (
          pacmanCurrentIndex - width >= 0 && // Not at the top edge
          !squares[pacmanCurrentIndex - width].classList.contains("wall") &&
          !squares[pacmanCurrentIndex - width].classList.contains("ghost-lair")
        ) {
          pacmanCurrentIndex -= width;
          currentDirection = "up";
        }
        break;
      case "ArrowRight":
        if (
          pacmanCurrentIndex % width < width - 1 && // Not at the right edge
          !squares[pacmanCurrentIndex + 1].classList.contains("wall") &&
          !squares[pacmanCurrentIndex + 1].classList.contains("ghost-lair")
        ) {
          pacmanCurrentIndex += 1;
          currentDirection = "right";
        }
        if (pacmanCurrentIndex + 1 === 392) {
          pacmanCurrentIndex = 364;
        }
        break;
      case "ArrowDown":
        if (
          pacmanCurrentIndex + width < width * width && // Not at the bottom edge
          !squares[pacmanCurrentIndex + width].classList.contains("wall") &&
          !squares[pacmanCurrentIndex + width].classList.contains("ghost-lair")
        ) {
          pacmanCurrentIndex += width;
          currentDirection = "down";
        }
        break;
    }

    // Add Pac-Man to the new square
    const pacmanSquare = squares[pacmanCurrentIndex];
    pacmanSquare.classList.add("pac-man");

    // Rotate Pac-Man based on the current direction
    switch (currentDirection) {
      case "right":
        pacmanSquare.style.transform = "rotate(0deg)";
        break;
      case "down":
        pacmanSquare.style.transform = "rotate(90deg)";
        break;
      case "left":
        pacmanSquare.style.transform = "rotate(180deg)";
        break;
      case "up":
        pacmanSquare.style.transform = "rotate(270deg)";
        break;
    }

    // Additional gameplay functions
    pacDotEaten();
    powerPelletEaten();
    checkForGameOver();
    checkForWin();
  }

  // Listen for key presses to move Pac-Man
  document.addEventListener("keydown", movePacman);

  //what happens when you eat a pac-dot
  function pacDotEaten() {
    if (squares[pacmanCurrentIndex].classList.contains("pac-dot")) {
      score++;
      scoreDisplay.innerHTML = score;
      squares[pacmanCurrentIndex].classList.remove("pac-dot");
    }
  }

  //what happens when you eat a power-pellet
  function powerPelletEaten() {
    if (squares[pacmanCurrentIndex].classList.contains("power-pellet")) {
      score += 10;
      scoreDisplay.innerHTML = score;
      ghosts.forEach((ghost) => (ghost.isScared = true));
      setTimeout(unScareGhosts, 10000);
      squares[pacmanCurrentIndex].classList.remove("power-pellet");
    }
  }

  //make the ghosts stop flashing
  function unScareGhosts() {
    ghosts.forEach((ghost) => (ghost.isScared = false));
  }

  // Create ghosts using Constructor
  class Ghost {
    constructor(className, startIndex, speed) {
      this.className = className;
      this.startIndex = startIndex;
      this.speed = speed;
      this.currentIndex = startIndex;
      this.timerId = NaN;
    }
  }

  // Create ghosts
  const ghosts = [
    new Ghost("blinky", 348, 250),
    new Ghost("pinky", 376, 400),
    new Ghost("inky", 351, 300),
    new Ghost("clyde", 379, 500),
  ];

  // Add ghosts to the grid
  ghosts.forEach((ghost) => {
    squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
  });

  // Function to move ghosts randomly
  function moveGhost(ghost) {
    const directions = [-1, 1, width, -width];
    let direction = directions[Math.floor(Math.random() * directions.length)];

    ghost.timerId = setInterval(() => {
      // Check if the next square is valid
      if (
        !squares[ghost.currentIndex + direction].classList.contains("wall") &&
        !squares[ghost.currentIndex + direction].classList.contains("ghost")
      ) {
        // Remove ghost's class from the current square
        squares[ghost.currentIndex].classList.remove(ghost.className, "ghost");

        // Move ghost to the next square
        ghost.currentIndex += direction;
        squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
      } else {
        // Choose a new random direction if blocked
        direction = directions[Math.floor(Math.random() * directions.length)];
      }

      // Check for game over if Pac-Man is on the same square
      if (squares[ghost.currentIndex].classList.contains("pac-man")) {
        checkForGameOver();
      }
    }, ghost.speed);
  }

  // Start moving all ghosts
  ghosts.forEach((ghost) => moveGhost(ghost));

  //check for a game over
  function checkForGameOver() {
    if (
      squares[pacmanCurrentIndex].classList.contains("ghost") &&
      !squares[pacmanCurrentIndex].classList.contains("scared-ghost")
    ) {
      // Decrease lives
      lives--;

      // Update the scoreboard
      updateScoreboard();

      if (lives <= 0) {
        // Game over logic if no lives remain
        ghosts.forEach((ghost) => clearInterval(ghost.timerId));
        clearInterval(timerInterval);
        document.removeEventListener("keyup", movePacman);

        setTimeout(() => {
          alert("Game Over!"); // Game over message
        }, 500);
      } else {
        // Restart Pac-Man and Ghosts without resetting the entire game
        restartLevel();
      }
    }
  }

  function checkForWin() {
    if (score >= 274) {
      // Stop all ghost movements
      ghosts.forEach((ghost) => clearInterval(ghost.timerId));

      // Stop the timer
      clearInterval(timerInterval);

      // Disable Pac-Man movement
      document.removeEventListener("keyup", movePacman);

      // Display Win message
      setTimeout(function () {
        alert("You have WON!");
      }, 500);
    }
  }
});

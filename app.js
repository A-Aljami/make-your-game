document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("start-screen");
  const startButton = document.getElementById("start-button");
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
  let flashInterval;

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
    1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 4, 2, 2, 2,
    2, 2, 2, 4, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 0, 0, 0, 4, 1,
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
  // 5 - exit for ghost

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
  
    clearInterval(timerInterval); // Stop timer
    clearInterval(flashInterval); // Stop ghost flashing
    ghosts.forEach((ghost) => clearInterval(ghost.timerId)); // Stop all ghost movements
    document.removeEventListener("keydown", handleDirectionInput); // Disable direction input
    clearInterval(movementInterval); // Stop Pac-Man's continuous movement
    movementInterval = null;
  
    pauseMenu.classList.remove("hidden");
  }
  

  // Resume game
  function resumeGame() {
    if (!isPaused) return; // Avoid redundant actions if already running
    isPaused = false;
  
    startFlashing(); // Resume ghost flashing
    startTimer(); // Resume timer
    ghosts.forEach((ghost) => moveGhost(ghost)); // Resume ghost movements
    document.addEventListener("keydown", handleDirectionInput); // Re-enable direction input
  
    if (currentDirection) {
      movementInterval = setInterval(movePacman, movementSpeed); // Resume Pac-Man's movement if needed
    }
  
    pauseMenu.classList.add("hidden");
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
  let pacmanCurrentIndex = 490;
  let currentDirection = null; // No initial direction
  let movementInterval = null; // Timer for continuous movement
  const movementSpeed = 180; // Movement speed: 500ms per index

  squares[pacmanCurrentIndex].classList.add("pac-man");

  // Move Pac-Man
  function movePacman() {
    if (isPaused || !currentDirection) return; // Do nothing if paused or no direction

    // Remove Pac-Man from the current square
    squares[pacmanCurrentIndex].classList.remove("pac-man");

    // Determine the new position based on the current direction
    let newIndex = pacmanCurrentIndex;
    switch (currentDirection) {
      case "left":
        if (
          pacmanCurrentIndex % width !== 0 && // Not at the left edge
          !squares[pacmanCurrentIndex - 1].classList.contains("wall")
        ) {
          newIndex = pacmanCurrentIndex - 1;
        }
        if (pacmanCurrentIndex - 1 === 363) newIndex = 391; // Wrap around tunnel
        break;
      case "up":
        if (
          pacmanCurrentIndex - width >= 0 && // Not at the top edge
          !squares[pacmanCurrentIndex - width].classList.contains("wall")
        ) {
          newIndex = pacmanCurrentIndex - width;
        }
        break;
      case "right":
        if (
          pacmanCurrentIndex % width < width - 1 && // Not at the right edge
          !squares[pacmanCurrentIndex + 1].classList.contains("wall")
        ) {
          newIndex = pacmanCurrentIndex + 1;
        }
        if (pacmanCurrentIndex + 1 === 392) newIndex = 364; // Wrap around tunnel
        break;
      case "down":
        if (
          pacmanCurrentIndex + width < width * width && // Not at the bottom edge
          !squares[pacmanCurrentIndex + width].classList.contains("wall")
        ) {
          newIndex = pacmanCurrentIndex + width;
        }
        break;
    }

    pacmanCurrentIndex = newIndex;

    // Add Pac-Man to the new square
    const pacmanSquare = squares[pacmanCurrentIndex];
    pacmanSquare.classList.add("pac-man");

    // Rotate Pac-Man for the current direction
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

  // function handleDirectionInput(e) {
  //   if (isPaused) return; // Do nothing if the game is paused

  //   switch (e.key) {
  //     case "ArrowLeft":
  //       startMovement("left");
  //       break;
  //     case "ArrowUp":
  //       startMovement("up");
  //       break;
  //     case "ArrowRight":
  //       startMovement("right");
  //       break;
  //     case "ArrowDown":
  //       startMovement("down");
  //       break;
  //   }
  // }

  // Start continuous movement in the specified direction
  function startMovement(direction) {
    if (currentDirection === direction) return; // Prevent restarting the same direction
    currentDirection = direction;

    if (!movementInterval) {
      movePacman(); // Move immediately on direction start
      movementInterval = setInterval(movePacman, movementSpeed); // Continue moving at intervals
    }
  }

  // Stop continuous movement
  function stopMovement() {
    clearInterval(movementInterval);
    movementInterval = null;
    currentDirection = null;
  }

  // Listen for key presses to start movement
  document.addEventListener("keydown", (e) => {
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
  });

  // Listen for key releases to stop movement
  document.addEventListener("keyup", (e) => {
    const directionKeys = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"];
    if (directionKeys.includes(e.key)) {
      stopMovement();
    }
  });

  //what happens when you eat a pac-dot
  function pacDotEaten() {
    if (squares[pacmanCurrentIndex].classList.contains("pac-dot")) {
      score++;
      scoreDisplay.innerHTML = score;

      // Remove the pac-dot permanently
      layout[pacmanCurrentIndex] = 4; // Mark the square as empty in the layout
      squares[pacmanCurrentIndex].classList.remove("pac-dot");

      checkForWin();
    }
  }

  
  function powerPelletEaten() {
    if (squares[pacmanCurrentIndex].classList.contains("power-pellet")) {
      score += 10;
      scoreDisplay.innerHTML = score;
  
      // Make ghosts scared and start flashing
      ghosts.forEach((ghost) => {
        ghost.state = "scared";
        squares[ghost.currentIndex].classList.add("scared-ghost");
      });
  
      // Start flashing effect
      startFlashing();
  
      // Change the timer to red
      const timerDisplay = document.getElementById("timer");
      timerDisplay.style.color = "red";
  
      // Remove the power pellet permanently
      layout[pacmanCurrentIndex] = 4; // Mark the square as empty in the layout
      squares[pacmanCurrentIndex].classList.remove("power-pellet");
  
      // Manage the scared state timer
      let remainingScaredTime = 10000; // 10 seconds
      let scaredTimer = setTimeout(() => {
        timerDisplay.style.color = ""; // Revert to default color
        unScareGhosts();
      }, remainingScaredTime);
  
      // Pause and resume scared timer with the game
      const originalPauseGame = pauseGame;
      const originalResumeGame = resumeGame;
  
      pauseGame = function () {
        if (scaredTimer) {
          clearTimeout(scaredTimer); // Pause scared timer
          remainingScaredTime -= Date.now() - scaredTimerStartTime; // Calculate remaining time
        }
        clearInterval(flashInterval); // Stop flashing
        originalPauseGame(); // Call original pause logic
      };
  
      resumeGame = function () {
        if (remainingScaredTime > 0) {
          scaredTimerStartTime = Date.now();
          scaredTimer = setTimeout(() => {
            timerDisplay.style.color = ""; // Revert to default color
            unScareGhosts();
          }, remainingScaredTime); // Resume scared timer
        }
        startFlashing(); // Resume flashing
        originalResumeGame(); // Call original resume logic
      };
  
      // Store the start time of the scared timer
      let scaredTimerStartTime = Date.now();
    }
  }
  

  function startFlashing() {
    if (isPaused) return; // Don't start if the game is paused
  
    let flashOn = true; // Track flashing state
    clearInterval(flashInterval); // Clear any existing flashing interval to avoid conflicts
  
    flashInterval = setInterval(() => {
      if (isPaused) {
        clearInterval(flashInterval); // Stop flashing if paused
        return;
      }
      ghosts.forEach((ghost) => {
        if (ghost.state === "scared") {
          const ghostSquare = squares[ghost.currentIndex];
          if (flashOn) {
            ghostSquare.classList.add("flashing");
          } else {
            ghostSquare.classList.remove("flashing");
          }
        }
      });
      flashOn = !flashOn; // Toggle flashing state
    }, 300);
  }
  
  function unScareGhosts() {
    clearInterval(flashInterval); // Stop flashing effect
    ghosts.forEach((ghost) => {
      ghost.state = "normal"; // Reset ghost state to normal
      squares[ghost.currentIndex].classList.remove("scared-ghost", "flashing"); // Remove visual effects
    });
  }

  function eatGhost(ghost) {
    score += 200;
    scoreDisplay.innerHTML = score;
    squares[ghost.currentIndex].classList.remove(
      ghost.className,
      "ghost",
      "scared-ghost"
    );
    ghost.currentIndex = ghost.startIndex;
    squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
    ghost.state = "normal";
  }

  // Create ghosts using Constructor
  class Ghost {
    constructor(className, startIndex, speed) {
      this.className = className;
      this.startIndex = startIndex;
      this.speed = speed;
      this.currentIndex = startIndex;
      this.timerId = NaN;
      this.state = "normal"; // 'normal' or 'scared'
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
      // Check if the next square is valid for the ghost
      if (
        !squares[ghost.currentIndex + direction].classList.contains("wall") && // Not a wall
        !squares[ghost.currentIndex + direction].classList.contains("ghost") // Not occupied by another ghost
      ) {
        // Remove ghost's class from the current square
        squares[ghost.currentIndex].classList.remove(
          ghost.className,
          "ghost",
          "scared-ghost",
          "flashing"
        );

        // Only restore pac-dots or power-pellets if they were in the layout
        if (layout[ghost.currentIndex] === 0) {
          squares[ghost.currentIndex].classList.add("pac-dot");
        } else if (layout[ghost.currentIndex] === 3) {
          squares[ghost.currentIndex].classList.add("power-pellet");
        }

        // Move ghost to the next square
        ghost.currentIndex += direction;

        // Add ghost's class to the new square
        squares[ghost.currentIndex].classList.add(ghost.className, "ghost");

        // If scared, add scared-ghost class
        if (ghost.state === "scared") {
          squares[ghost.currentIndex].classList.add("scared-ghost");
        }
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
    ghosts.forEach((ghost) => {
      if (pacmanCurrentIndex === ghost.currentIndex) {
        if (ghost.state !== "scared") {
          // Decrease lives
          lives--;

          // Update the scoreboard
          updateScoreboard();

          if (lives <= 0) {
            // Game over logic if no lives remain
            ghosts.forEach((ghost) => clearInterval(ghost.timerId));
            clearInterval(timerInterval);
            document.removeEventListener("keydown", handleDirectionInput);

            setTimeout(() => {
              alert("Game Over!"); // Game over message
            }, 500);
          } else {
            // Restart Pac-Man and Ghosts without resetting the entire game
            restartLevel();
          }
        } else {
          // Handle scared ghost collision
          eatGhost(ghost);
        }
      }
    });
  }

  function checkForWin() {
    const remainingPacDots = squares.filter((square) =>
      square.classList.contains("pac-dot")
    );

    if (remainingPacDots.length === 0) {
      // Stop all ghost movements
      ghosts.forEach((ghost) => clearInterval(ghost.timerId));

      // Stop the timer
      clearInterval(timerInterval);

      // Disable Pac-Man movement
      document.removeEventListener("keydown", handleDirectionInput);

      // Display Win message
      setTimeout(() => {
        alert("You have WON!");
      }, 500);
    }
  }
});

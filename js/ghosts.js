import { checkForGameOver } from './gameplay.js'; // Only import what's needed

// Ghost class definition
export class Ghost {
  constructor(className, startIndex, speed) {
    this.className = className;
    this.startIndex = startIndex;
    this.speed = speed;
    this.currentIndex = startIndex;
    this.timerId = null;
    this.state = 'normal'; // 'normal' or 'scared'
  }
}

// Initialize ghosts and add them to the grid
export function initializeGhosts(state) {
  const ghosts = [
    new Ghost('blinky', 348, 250),
    new Ghost('pinky', 376, 400),
    new Ghost('inky', 351, 300),
    new Ghost('clyde', 379, 500),
  ];

  state.ghosts = ghosts;

  ghosts.forEach((ghost) => {
    state.squares[ghost.currentIndex].classList.add(ghost.className, 'ghost');
    moveGhost(state, ghost); // Start moving each ghost
  });
}

// Move a single ghost
export function moveGhost(state, ghost) {
  const directions = [-1, 1, state.width, -state.width];
  let direction = directions[Math.floor(Math.random() * directions.length)];

  ghost.timerId = setInterval(() => {
    if (
      !state.squares[ghost.currentIndex + direction].classList.contains('wall') &&
      !state.squares[ghost.currentIndex + direction].classList.contains('ghost')
    ) {
      // Remove ghost's current appearance
      state.squares[ghost.currentIndex].classList.remove(
        ghost.className,
        'ghost',
        'scared-ghost',
        'flashing'
      );

      // Restore pac-dots or power-pellets if present
      if (state.layout[ghost.currentIndex] === 0) {
        state.squares[ghost.currentIndex].classList.add('pac-dot');
      } else if (state.layout[ghost.currentIndex] === 3) {
        state.squares[ghost.currentIndex].classList.add('power-pellet');
      }

      // Move ghost to the new position
      ghost.currentIndex += direction;
      state.squares[ghost.currentIndex].classList.add(ghost.className, 'ghost');

      // If ghost is scared, add the scared-ghost class
      if (ghost.state === 'scared') {
        state.squares[ghost.currentIndex].classList.add('scared-ghost');
      }
    } else {
      // Choose a new random direction if blocked
      direction = directions[Math.floor(Math.random() * directions.length)];
    }

    // Check if Pac-Man and ghost collide
    if (state.squares[ghost.currentIndex].classList.contains('pac-man')) {
      checkForGameOver(state);
    }
  }, ghost.speed);
}

// Start ghost flashing effect
export function startFlashing(state) {
  if (state.isPaused) return;

  let flashOn = true;
  clearInterval(state.flashInterval);

  state.flashInterval = setInterval(() => {
    if (state.isPaused) {
      clearInterval(state.flashInterval);
      return;
    }

    state.ghosts.forEach((ghost) => {
      if (ghost.state === 'scared') {
        const ghostSquare = state.squares[ghost.currentIndex];
        if (flashOn) {
          ghostSquare.classList.add('flashing');
        } else {
          ghostSquare.classList.remove('flashing');
        }
      }
    });

    flashOn = !flashOn;
  }, 300);
}

// Reset ghosts to normal state
export function unScareGhosts(state) {
  clearInterval(state.flashInterval);

  state.ghosts.forEach((ghost) => {
    ghost.state = 'normal';
    state.squares[ghost.currentIndex].classList.remove('scared-ghost', 'flashing');
  });
}

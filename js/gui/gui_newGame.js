/**
 * New game setup panel manager
 * Responsibilities:
 * - Display game setup options
 * - Handle setup validation
 * - Manage setup animations
 */
export class NewGamePanel {
  constructor(container, gameEngine) {
    this.container = container;
    this.gameEngine = gameEngine;
    this.initializePanel();
  }

  initializePanel() {
    this.container.innerHTML = `
      <div class="new-game-content">
        <h1>Spectralchemy</h1>
        <div class="setup-options">
          <div class="setup-option">
            <label for="max-score">Victory Score</label>
            <div class="option-input">
              <input type="range" id="max-score" min="5000" max="20000" step="1000" value="10000">
              <span class="value-display">10,000</span>
            </div>
          </div>
          
          <div class="setup-option">
            <label for="flask-capacity">Flask Capacity</label>
            <div class="option-input">
              <input type="range" id="flask-capacity" min="50" max="200" step="10" value="100">
              <span class="value-display">100mL</span>
            </div>
          </div>

          <div class="player-names">
            <div class="player-name-input">
              <label for="player1-name">Player 1</label>
              <input type="text" id="player1-name" value="Player 1">
            </div>
            <div class="player-name-input">
              <label for="player2-name">Player 2</label>
              <input type="text" id="player2-name" value="Player 2">
            </div>
          </div>
        </div>

        <button id="start-game" class="primary-button">Start Game</button>
      </div>
    `;

    this.initializeEventListeners();
  }

  initializeEventListeners() {
    // Update value displays for range inputs
    this.container.querySelectorAll('input[type="range"]').forEach(input => {
      const display = input.parentElement.querySelector('.value-display');
      input.addEventListener('input', () => {
        display.textContent = input.id === 'max-score' 
          ? Number(input.value).toLocaleString()
          : `${input.value}mL`;
      });
    });

    // Handle game start
    this.container.querySelector('#start-game').addEventListener('click', () => {
      this.startGame();
    });
  }

  startGame() {
    const config = {
      maxScore: parseInt(this.container.querySelector('#max-score').value),
      flaskCapacity: parseInt(this.container.querySelector('#flask-capacity').value),
      players: [
        { name: this.container.querySelector('#player1-name').value },
        { name: this.container.querySelector('#player2-name').value }
      ]
    };

    this.hide();
    this.gameEngine.startNewGame(config);
  }

  show() {
    this.container.style.display = 'flex';
  }

  hide() {
    this.container.style.display = 'none';
  }
}
/**
 * Player area visualization manager
 * Responsibilities:
 * - Render complete player area
 * - Manage player UI components
 * - Handle player-specific animations
 */
export class PlayerAreaRenderer {
  constructor(container, player, gameEngine) {
    this.container = container;
    this.player = player;
    this.gameEngine = gameEngine;
    this.flaskRenderer = null;
    this.initializePlayerArea();
  }

  initializePlayerArea() {
    this.container.innerHTML = `
      <div class="player-area ${this.player.id}" data-player="${this.player.id}">
        <div class="player-header">
          <h3 class="player-name">${this.player.name}</h3>
          <div class="score-display">
            <div class="total-score">Total Score: <span>0</span></div>
            <div class="phase-score">Phase Score: <span>0</span></div>
            <div class="coins">Coins: <span>0</span></div>
          </div>
        </div>
        
        <div class="flask-container">
          <div class="hsl-display">
            <span class="hue">H: 0</span>
            <span class="saturation">S: 0</span>
            <span class="luminance">L: 0</span>
          </div>
          <canvas class="flask-canvas"></canvas>
          <div class="traits-display"></div>
        </div>
      </div>
    `;

    const canvas = this.container.querySelector('.flask-canvas');
    canvas.width = 200;
    canvas.height = 300;
    this.flaskRenderer = new FlaskRenderer(canvas);
    
    this.initializeEventListeners();
  }

  initializeEventListeners() {
    this.container.querySelector('.flask-canvas').addEventListener('mousemove', (e) => {
      this.handleFlaskHover(e);
    });
  }

  update(gameState) {
    this.updateScores(gameState);
    this.updateHSLDisplay(gameState);
    this.updateTraits(gameState);
    this.flaskRenderer.render(gameState.flaskState);
  }

  updateScores(gameState) {
    const totalScore = this.container.querySelector('.total-score span');
    const phaseScore = this.container.querySelector('.phase-score span');
    const coins = this.container.querySelector('.coins span');
    
    totalScore.textContent = gameState.totalScore;
    phaseScore.textContent = gameState.phaseScore;
    coins.textContent = gameState.coins;
  }

  updateHSLDisplay(gameState) {
    const { h, s, l } = gameState.currentColor;
    this.container.querySelector('.hue').textContent = `H: ${Math.round(h)}`;
    this.container.querySelector('.saturation').textContent = `S: ${Math.round(s)}`;
    this.container.querySelector('.luminance').textContent = `L: ${Math.round(l)}`;
  }

  updateTraits(gameState) {
    const traitsDisplay = this.container.querySelector('.traits-display');
    traitsDisplay.innerHTML = gameState.traits.map(trait => `
      <div class="trait" data-trait="${trait.id}">
        <span class="trait-name">${trait.name}</span>
        ${trait.level > 1 ? `<span class="trait-level">×${trait.level}</span>` : ''}
      </div>
    `).join('');
  }

  setActive(isActive) {
    this.container.querySelector('.player-area').classList.toggle('active', isActive);
  }

  handleFlaskHover(e) {
    // Preview effects of potential actions
  }
}
// Main entry point for the game application

import { GameEngine } from './game_engine.js';
import { initializeGUI } from './gui/gui_main.js';

// Initialize game components
document.addEventListener('DOMContentLoaded', () => {
  const gameEngine = new GameEngine();
  initializeGUI(gameEngine);
});
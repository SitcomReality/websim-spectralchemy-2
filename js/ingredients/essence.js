/**
 * Essence generation and management
 * Responsibilities:
 * - Generate random essences
 * - Define essence properties
 * - Handle essence mixing
 */
export class EssenceGenerator {
  constructor() {
    this.constraints = {
      minVolume: 2,
      maxVolume: 7,
      hueSteps: 30, // Generate hues in 30-degree increments
    };
  }

  generateRandomEssence() {
    return {
      type: 'essence',
      volume: this.generateVolume(),
      color: this.generateColor(),
    };
  }

  generateVolume() {
    return Math.floor(Math.random() * 
      (this.constraints.maxVolume - this.constraints.minVolume + 1)) + 
      this.constraints.minVolume;
  }

  generateColor() {
    return {
      h: Math.floor(Math.random() * 12) * this.constraints.hueSteps,
      s: Math.floor(Math.random() * 61) + 40, // 40-100
      l: Math.floor(Math.random() * 61) + 40, // 40-100
    };
  }
}
/**
 * Central game state manager
 * Responsibilities:
 * - Maintain complete game state
 * - Handle state transitions
 * - Manage game flow
 */
export class GameState {
  constructor(config) {
    this.config = config;
    this.phase = 'setup';
    this.players = config.players.map((playerConfig, index) => ({
      id: `player${index + 1}`,
      name: playerConfig.name,
      totalScore: 0,
      phaseScore: 0,
      coins: 0,
      traits: [],
      potion: new Potion(config.flaskCapacity)
    }));
    this.currentPlayerIndex = 0;
    this.currentOffering = [];
    this.currentTargets = [];
    this.phaseNumber = 0;
    this.lastPhaseWinner = null;
  }

  getCurrentPlayer() {
    return this.players[this.currentPlayerIndex];
  }

  nextTurn() {
    this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
    this.applyTurnStartEffects();
  }

  applyTurnStartEffects() {
    const player = this.getCurrentPlayer();
    player.traits
      .filter(trait => trait.triggerType === 'turnStart')
      .forEach(trait => this.applyTraitEffect(trait));
  }

  startNewPhase() {
    this.phaseNumber++;
    this.phase = 'playing';
    
    // Reset player potions
    this.players.forEach(player => {
      player.potion = new Potion(this.config.flaskCapacity);
      player.phaseScore = 0;
    });

    // Determine first player
    if (this.lastPhaseWinner) {
      // Loser goes first
      this.currentPlayerIndex = this.players.findIndex(
        player => player !== this.lastPhaseWinner
      );
    } else {
      // Random first player for first phase
      this.currentPlayerIndex = Math.floor(Math.random() * this.players.length);
    }

    // Generate new targets
    this.currentTargets = this.generateTargets();
    
    // Generate initial offering
    this.refreshOffering();

    // Apply phase start effects
    this.players.forEach(player => {
      player.traits
        .filter(trait => trait.triggerType === 'phaseStart')
        .forEach(trait => this.applyTraitEffect(trait));
    });
  }

  generateTargets() {
    // Generate 3-5 targets with varying difficulty and rewards
    const numTargets = 3 + Math.floor(Math.random() * 3);
    const targets = [];

    for (let i = 0; i < numTargets; i++) {
      targets.push({
        id: `target${this.phaseNumber}-${i}`,
        color: {
          h: Math.floor(Math.random() * 360),
          s: 30 + Math.floor(Math.random() * 71), // 30-100
          l: 30 + Math.floor(Math.random() * 71)  // 30-100
        },
        baseReward: 300 + Math.floor(Math.random() * 700), // 300-1000
        difficulty: i / (numTargets - 1) // 0-1 scale
      });
    }

    return targets;
  }

  refreshOffering() {
    // Keep existing offerings that haven't been taken
    const remaining = this.currentOffering.filter(i => !i.taken);
    
    // Fill empty slots
    while (remaining.length < 6) {
      if (remaining.length < 3) {
        // First 3 slots are essences
        remaining.push(this.generateEssence());
      } else if (remaining.length < 5) {
        // Next 2 slots are artifacts
        remaining.push(this.generateArtifact());
      } else {
        // Last slot is spectral infusion
        remaining.push(this.generateSpectralInfusion());
      }
    }

    this.currentOffering = remaining;
  }

  generateEssence() {
    return {
      type: 'essence',
      volume: 2 + Math.floor(Math.random() * 6), // 2-7mL
      color: {
        h: Math.floor(Math.random() * 360),
        s: 40 + Math.floor(Math.random() * 61), // 40-100
        l: 40 + Math.floor(Math.random() * 61)  // 40-100
      }
    };
  }

  generateArtifact() {
    const artifacts = [
      {
        id: 'chameleon',
        name: 'Chameleon Artifact',
        description: 'Inverts the potion\'s hue',
        type: 'artifact'
      },
      {
        id: 'amplifier',
        name: 'Amplifier Artifact',
        description: 'Doubles next Essence effect',
        type: 'artifact'
      },
      // Add more artifacts here
    ];
    
    return artifacts[Math.floor(Math.random() * artifacts.length)];
  }

  generateSpectralInfusion() {
    const effects = {};
    const components = ['hue', 'saturation', 'luminance'];
    const selectedComponents = components
      .filter(() => Math.random() < 0.7);

    selectedComponents.forEach(component => {
      effects[component] = {
        type: Math.random() < 0.3 ? 'set' : 'multiply',
        value: component === 'hue' 
          ? Math.floor(Math.random() * 360)
          : 20 + Math.floor(Math.random() * 81), // 20-100
        multiplier: 0.5 + Math.random() * 1.5 // 0.5-2.0
      };
    });

    return {
      type: 'spectralInfusion',
      effects,
      name: this.generateSpectralInfusionName(effects),
      effectDescription: this.generateEffectDescription(effects)
    };
  }

  generateSpectralInfusionName(effects) {
    // Generate thematic name based on effects
    const adjectives = {
      hue: ['Chromatic', 'Prismatic', 'Shifting'],
      saturation: ['Vivid', 'Intense', 'Pure'],
      luminance: ['Radiant', 'Brilliant', 'Gleaming']
    };

    const components = Object.keys(effects);
    const adj = adjectives[components[0]];
    return `${adj[Math.floor(Math.random() * adj.length)]} Infusion`;
  }

  generateEffectDescription(effects) {
    return Object.entries(effects)
      .map(([component, effect]) => {
        if (effect.type === 'set') {
          return `Sets ${component} to ${effect.value}`;
        }
        return `${effect.multiplier > 1 ? 'Increases' : 'Decreases'} ${component}`;
      })
      .join(', ');
  }

  applyTraitEffect(trait) {
    // Implementation of trait effects
  }

  getState() {
    return {
      phase: this.phase,
      phaseNumber: this.phaseNumber,
      players: this.players.map(player => ({
        ...player,
        potionState: player.potion.getState()
      })),
      currentPlayerIndex: this.currentPlayerIndex,
      currentOffering: this.currentOffering,
      currentTargets: this.currentTargets
    };
  }
}
/**
 * Potion state manager
 * Responsibilities:
 * - Track and manage potion state
 * - Handle ingredient mixing
 * - Calculate resulting colors
 */
export class Potion {
  constructor(capacity) {
    this.capacity = capacity;
    this.currentVolume = 0;
    this.ingredients = [];
    this.artifacts = [];
    this.color = { h: 0, s: 0, l: 50 };
    this.modifiers = {
      nextEssenceMultiplier: 1,
      saturationLocked: false,
      lockedSaturation: null,
    };
  }

  canAddVolume(volume) {
    return this.currentVolume + volume <= this.capacity;
  }

  addIngredient(ingredient) {
    if (ingredient.type === 'artifact') {
      return this.addArtifact(ingredient);
    } else if (ingredient.type === 'spectralInfusion') {
      return this.addSpectralInfusion(ingredient);
    }
    return this.addEssence(ingredient);
  }

  addEssence(essence) {
    if (!this.canAddVolume(essence.volume)) {
      return false;
    }

    const multiplier = this.modifiers.nextEssenceMultiplier;
    this.modifiers.nextEssenceMultiplier = 1; // Reset multiplier after use

    // Apply multiplier to essence effect
    const effectiveEssence = {
      ...essence,
      volume: essence.volume * multiplier
    };

    this.ingredients.push(effectiveEssence);
    this.currentVolume += effectiveEssence.volume;
    this.recalculateColor();
    return true;
  }

  addArtifact(artifact) {
    if (!this.canAddVolume(5)) { // Artifacts take 5mL
      return false;
    }

    this.artifacts.push(artifact);
    this.currentVolume += 5;
    this.applyArtifactEffect(artifact);
    return true;
  }

  addSpectralInfusion(infusion) {
    if (!this.canAddVolume(5)) { // Spectral Infusions take 5mL
      return false;
    }

    this.ingredients.push(infusion);
    this.currentVolume += 5;
    this.applySpectralInfusionEffect(infusion);
    return true;
  }

  recalculateColor() {
    let totalVolume = 0;
    let weightedH = 0;
    let weightedS = 0;
    let weightedL = 0;

    this.ingredients.forEach(ingredient => {
      const volume = ingredient.volume || 5; // default to 5mL for artifacts and spectral infusions
      totalVolume += volume;

      // Handle hue calculation specially to account for color wheel wrapping
      const hDiff = ((ingredient.color.h - this.color.h + 540) % 360) - 180;
      weightedH += hDiff * (volume / totalVolume);
      
      weightedS += ingredient.color.s * (volume / totalVolume);
      weightedL += ingredient.color.l * (volume / totalVolume);
    });

    this.color.h = (this.color.h + weightedH + 360) % 360;
    this.color.s = this.modifiers.saturationLocked 
      ? this.modifiers.lockedSaturation 
      : weightedS;
    this.color.l = weightedL;
  }

  applyArtifactEffect(artifact) {
    switch (artifact.id) {
      case 'chameleon':
        this.color.h = (this.color.h + 180) % 360;
        break;
      case 'amplifier':
        this.modifiers.nextEssenceMultiplier = 2;
        break;
      case 'timeWarp':
        if (this.ingredients.length > 0) {
          const lastIngredient = this.ingredients.pop();
          this.currentVolume -= lastIngredient.volume || 5; // default to 5mL for artifacts and spectral infusions
          this.recalculateColor();
        }
        break;
      case 'saturationStabilizer':
        this.modifiers.saturationLocked = true;
        this.modifiers.lockedSaturation = this.color.s;
        break;
    }
  }

  applySpectralInfusionEffect(infusion) {
    infusion.effects.forEach(effect => {
      switch(effect.type) {
        case 'hue':
          if (effect.operation === 'set') {
            this.color.h = effect.value;
          } else {
            this.color.h = (this.color.h * effect.multiplier) % 360;
          }
          break;
        case 'saturation':
          if (effect.operation === 'set') {
            this.color.s = effect.value;
          } else {
            this.color.s = Math.max(0, Math.min(100, 
              this.color.s * effect.multiplier));
          }
          break;
        case 'luminance':
          if (effect.operation === 'set') {
            this.color.l = effect.value;
          } else {
            this.color.l = Math.max(0, Math.min(100, 
              this.color.l * effect.multiplier));
          }
          break;
      }
    });
  }

  getVolume() {
    return this.currentVolume;
  }

  getRemainingCapacity() {
    return this.capacity - this.currentVolume;
  }

  canAddIngredient(ingredient) {
    const volume = ingredient.type === 'essence' ? ingredient.volume : 5;
    return this.canAddVolume(volume);
  }

  getState() {
    return {
      color: { ...this.color },
      currentVolume: this.currentVolume,
      capacity: this.capacity,
      ingredients: [...this.ingredients],
      artifacts: [...this.artifacts],
      modifiers: { ...this.modifiers }
    };
  }
}
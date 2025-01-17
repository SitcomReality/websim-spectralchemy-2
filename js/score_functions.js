/**
 * Scoring system manager
 * Responsibilities:
 * - Calculate scores
 * - Apply bonuses
 * - Handle scoring conditions
 */
export class ScoreCalculator {
  calculateScore(potion, targets, traits) {
    let score = this.calculateBaseScore(potion, targets);
    score = this.applyTraitModifiers(score, potion, traits);
    score = this.applyBonuses(score, potion, targets);
    return Math.floor(score);
  }

  calculateBaseScore(potion, targets) {
    return targets.reduce((total, target) => {
      return total + this.calculateTargetScore(potion, target);
    }, 0);
  }

  calculateTargetScore(potion, target) {
    // Calculate score based on proximity to target
    // For demonstration purposes, a simple inverse distance scoring is used
    const distance = Math.sqrt(Math.pow(potion.x - target.x, 2) + Math.pow(potion.y - target.y, 2));
    return 100 / distance;
  }

  applyTraitModifiers(score, potion, traits) {
    // Apply trait-based score modifications
    // For demonstration purposes, a simple trait-based multiplier is used
    let modifier = 1;
    traits.forEach(trait => {
      if (trait.type === 'scoreMultiplier') {
        modifier *= trait.value;
      }
    });
    return score * modifier;
  }

  applyBonuses(score, potion, targets) {
    // Apply any applicable bonus multipliers
    // For demonstration purposes, a simple bonus multiplier based on target count is used
    const bonusMultiplier = targets.length > 5 ? 
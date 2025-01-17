/**
 * Scoring system
 * Responsibilities:
 * - Calculate scores for potions
 * - Apply scoring rules
 * - Handle bonuses and penalties
 */
export class ScoringSystem {
  constructor() {
    this.bonusThresholds = {
      perfect: 0.98, // 98% match or better
      excellent: 0.9,
      good: 0.8
    };
  }

  calculateScore(potion, targets, traits) {
    let totalScore = 0;

    // Calculate base scores for each target
    targets.forEach(target => {
      const matchQuality = this.calculateMatchQuality(potion.color, target.color);
      const targetScore = this.calculateTargetScore(matchQuality, target);
      totalScore += targetScore;
    });

    // Apply trait modifiers
    totalScore = this.applyTraitModifiers(totalScore, potion, traits);

    // Apply any active bonuses
    totalScore = this.applyBonuses(totalScore, potion, targets);

    return Math.floor(totalScore);
  }

  calculateMatchQuality(potionColor, targetColor) {
    // Calculate how well the potion matches the target
    const hueDiff = Math.min(
      Math.abs(potionColor.h - targetColor.h),
      360 - Math.abs(potionColor.h - targetColor.h)
    ) / 180.0; // Normalize to 0-1

    const satDiff = Math.abs(potionColor.s - targetColor.s) / 100.0;
    const lumDiff = Math.abs(potionColor.l - targetColor.l) / 100.0;

    // Weight the differences (can be adjusted for balance)
    const weights = { hue: 0.4, saturation: 0.3, luminance: 0.3 };
    const weightedDiff = 
      hueDiff * weights.hue +
      satDiff * weights.saturation +
      lumDiff * weights.luminance;

    return 1 - weightedDiff;
  }

  calculateTargetScore(matchQuality, target) {
    // Base score calculation
    let score = target.baseReward * Math.pow(matchQuality, 2);

    // Apply difficulty multiplier
    score *= (1 + target.difficulty);

    // Apply bonus thresholds
    if (matchQuality >= this.bonusThresholds.perfect) {
      score *= 2.0; // Perfect match bonus
    } else if (matchQuality >= this.bonusThresholds.excellent) {
      score *= 1.5; // Excellent match bonus
    } else if (matchQuality >= this.bonusThresholds.good) {
      score *= 1.2; // Good match bonus
    }

    return score;
  }

  applyTraitModifiers(score, potion, traits) {
    let modifiedScore = score;

    traits.forEach(trait => {
      switch (trait.id) {
        case 'luminanceLover':
          if (potion.color.l >= 70) {
            modifiedScore *= 1.1;
          }
          break;
        case 'saturationSeeker':
          if (potion.color.s >= 70) {
            modifiedScore *= 1.1;
          }
          break;
        case 'saturationSavant':
          if (potion.color.s >= 90 || potion.color.s <= 10) {
            modifiedScore *= 1.15;
          }
          break;
        // Add more trait modifiers here
      }
    });

    return modifiedScore;
  }

  applyBonuses(score, potion, targets) {
    let finalScore = score;
    
    // Multiple target bonus
    const significantMatches = targets.filter(target => 
      this.calculateMatchQuality(potion.color, target.color) >= 
      this.bonusThresholds.good
    ).length;

    if (significantMatches > 1) {
      finalScore *= (1 + (significantMatches - 1) * 0.2); // 20% bonus per additional match
    }

    // Add more bonus calculations here

    return finalScore;
  }
}
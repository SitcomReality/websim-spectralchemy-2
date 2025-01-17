/**
 * Color manipulation and calculation utilities
 * Responsibilities:
 * - HSL calculations and conversions
 * - Color mixing algorithms
 * - Color distance calculations
 */

export function mixColors(baseHSL, newHSL, baseMl, newMl) {
  // Mix colors based on volume ratios
  const totalVolume = baseMl + newMl;
  const baseRatio = baseMl / totalVolume;
  const newRatio = newMl / totalVolume;

  const mixedHue = baseHSL[0] * baseRatio + newHSL[0] * newRatio;
  const mixedSaturation = baseHSL[1] * baseRatio + newHSL[1] * newRatio;
  const mixedLightness = baseHSL[2] * baseRatio + newHSL[2] * newRatio;

  return [mixedHue, mixedSaturation, mixedLightness];
}

export function calculateColorDistance(color1,
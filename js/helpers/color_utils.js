/**
 * Color manipulation and calculation utilities
 * Responsibilities:
 * - HSL calculations and conversions
 * - Color mixing algorithms
 * - Color distance calculations
 */

export function mixColors(baseHSL, newHSL, baseMl, newMl) {
  const totalVolume = baseMl + newMl;
  const baseRatio = baseMl / totalVolume;
  const newRatio = newMl / totalVolume;

  // Handle hue mixing specially due to its circular nature
  let hueDiff = newHSL.h - baseHSL.h;
  if (hueDiff > 180) hueDiff -= 360;
  if (hueDiff < -180) hueDiff += 360;
  
  const mixedHue = (baseHSL.h + hueDiff * newRatio + 360) % 360;
  const mixedSat = baseHSL.s * baseRatio + newHSL.s * newRatio;
  const mixedLum = baseHSL.l * baseRatio + newHSL.l * newRatio;

  return {
    h: mixedHue,
    s: mixedSat,
    l: mixedLum
  };
}

export function calculateColorDistance(color1, color2) {
  // Calculate perceptual color distance using a simplified delta E formula
  const dH = Math.min(
    Math.abs(color1.h - color2.h),
    360 - Math.abs(color1.h - color2.h)
  ) / 360;
  
  const dS = Math.abs(color1.s - color2.s) / 100;
  const dL = Math.abs(color1.l - color2.l) / 100;

  // Weight the components (can be adjusted for different color spaces)
  const weights = {
    hue: 0.4,
    saturation: 0.3,
    luminance: 0.3
  };

  return Math.sqrt(
    weights.hue * dH * dH +
    weights.saturation * dS * dS +
    weights.luminance * dL * dL
  );
}

export function getLuminanceClass(l) {
  if (l >= 70) return 'high';
  if (l <= 30) return 'low';
  return 'medium';
}

export function getSaturationClass(s) {
  if (s >= 70) return 'high';
  if (s <= 30) return 'low';
  return 'medium';
}
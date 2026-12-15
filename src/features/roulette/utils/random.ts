import { CUSTOM_EMOJIS, DRINK_OPTIONS, ICE_LEVELS, PASTEL_COLORS, SUGAR_LEVELS, TOPPING_OPTIONS } from "../data/presets";
import type { MysteryCombo, RouletteOption } from "../types";

/** Random integer in [0, max) using crypto when available. */
export function randomInt(max: number): number {
  if (max <= 0) throw new Error("max must be positive");
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] % max;
  }
  return Math.floor(Math.random() * max);
}

export function pick<T>(items: readonly T[]): T {
  return items[randomInt(items.length)];
}

/**
 * Compute the final wheel rotation (degrees, clockwise) so the pointer at
 * the top lands inside segment `index`. Segments are laid out clockwise
 * starting at the top, so segment i spans [i*seg, (i+1)*seg) measured
 * clockwise from the top. A small jitter keeps the stop point natural
 * while staying safely inside the chosen segment.
 */
export function computeTargetRotation(current: number, index: number, count: number): number {
  const seg = 360 / count;
  const center = index * seg + seg / 2;
  const jitter = (Math.random() - 0.5) * seg * 0.6;
  const desiredMod = ((-(center + jitter)) % 360 + 360) % 360;
  const currentMod = ((current % 360) + 360) % 360;
  const delta = ((desiredMod - currentMod) % 360 + 360) % 360;
  const fullSpins = 5 + randomInt(3); // 5-7 full turns
  return current + fullSpins * 360 + delta;
}

export function buildMysteryCombo(): MysteryCombo {
  return {
    drink: pick(DRINK_OPTIONS).label,
    topping: pick(TOPPING_OPTIONS).label,
    sugar: pick(SUGAR_LEVELS),
    ice: pick(ICE_LEVELS),
  };
}

export function optionsFromLabels(labels: string[]): RouletteOption[] {
  return labels.map((label, i) => ({
    id: `custom-${i}-${label}`,
    label,
    shortLabel: label.length > 18 ? `${label.slice(0, 17)}…` : label,
    emoji: CUSTOM_EMOJIS[i % CUSTOM_EMOJIS.length],
    color: PASTEL_COLORS[i % PASTEL_COLORS.length],
  }));
}

export function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

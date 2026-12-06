import type { CSSProperties } from "react";

/**
 * One hue per card surface, in the order the cards appear. Forest and grass
 * lime come from the brand; teal, slate, clay and wine are the muted extras
 * defined in src/styles.css. Nothing here is yellow or gold.
 */
export const TRACK_ACCENTS = [
  "var(--forest)",
  "var(--lime-deep)",
  "var(--accent-teal)",
  "var(--accent-slate)",
  "var(--accent-clay)",
  "var(--accent-wine)",
] as const;

/** Inline style that gives a card its own hover colour, by card position. */
export function trackAccent(i: number): CSSProperties {
  return {
    "--card-accent": TRACK_ACCENTS[i % TRACK_ACCENTS.length] ?? TRACK_ACCENTS[0],
  } as CSSProperties;
}

// Pure helpers for the tutorial's progress line and "paso N de M" counter.

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/** How far through a section the viewport's reading line (middle of the screen) has travelled, 0..1. */
export function sectionProgress(rect, viewportHeight) {
  if (!rect || rect.height <= 0) return 0;
  return clamp01((viewportHeight * 0.5 - rect.top) / rect.height);
}

/** Index of the step the reader is on: the last one whose top is above the reading line; -1 before the first. */
export function activeStep(tops, viewportHeight) {
  let active = -1;
  tops.forEach((top, i) => {
    if (top <= viewportHeight * 0.5) active = i;
  });
  return active;
}

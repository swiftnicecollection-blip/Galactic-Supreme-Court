---
name: galactic-game-state-engine
description: Finite state machine, juror weighting formula, cross-examination bonus mechanic, and 4-ending progression engine.
---
# Skill: Courtroom Game State Engine

Manage the entire game cleanly inside `game.js` using a predictable state object:
```js
const state = {
  screen: 'TITLE',         // TITLE | INTRO | TRIAL | REACTION | VERDICT
  roundIndex: 0,           // 0..3
  moods: { jupiter: 50, pluto: 50, blackhole: 50 },
  crossExaminedThisRound: false,
  crossExamCount: 0,
  bestCard: { label: '', netDelta: -999 },
  isAnimating: false,
  muted: false
};
```

## Core Scoring Formula
```js
function clamp(v, min = 0, max = 100) {
  return Math.max(min, Math.min(max, v));
}

function computeSurvivalScore(moods, weights = { jupiter: 0.35, pluto: 0.35, blackhole: 0.30 }) {
  return Math.round(
    moods.jupiter * weights.jupiter +
    moods.pluto * weights.pluto +
    moods.blackhole * weights.blackhole
  );
}
```

## Key UX Guardrails
- **Prevent double-clicks:** Set `state.isAnimating = true` during reaction overlays and unlock only when Saturn's rebuttal finishes or the user clicks `NEXT COUNT →`.
- **Track best card:** Sum `deltas.jupiter + deltas.pluto + deltas.blackhole`; save the highest-impact card to display on the Verdict Certificate.
- **Deterministic replay:** `resetGame()` restores `startingMood`, clears `crossExamCount`, resets `roundIndex = 0`, and updates all HUD meters immediately.

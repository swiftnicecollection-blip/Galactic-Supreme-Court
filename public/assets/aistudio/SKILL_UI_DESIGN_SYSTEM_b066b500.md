---
name: galactic-ui-design-system
description: Design tokens, typography, glassmorphic panels, neon accents, animations, and responsive grid rules for Galactic Supreme Court.
---
# Skill: Sci-Fi Orbital Tribunal UI Design System

## Design Principles
- **High-Contrast Dark Space Luxury:** Deep obsidian `#070913` background with subtle blue-violet nebula gradients—never flat black `#000000`.
- **Single Visual Focus:** Keep one focal point per screen. Avoid walls of text; dialogue stays short, punchy, and witty (max 2 sentences per beat).
- **Tactile Game Feel:** Every button, card, and toggle responds with crisp hover lift, border glow, and micro-scale press feedback (`transform: scale(0.97)`).

## Color Tokens (`:root`)
```css
:root {
  --bg-void: #070913;
  --bg-panel: rgba(15, 20, 38, 0.88);
  --bg-card: rgba(20, 28, 52, 0.92);
  --border-subtle: rgba(255, 255, 255, 0.10);
  --cyan-defense: #00F0FF;
  --amber-prosecution: #FF9F1C;
  --crimson-objection: #FF2A54;
  --gold-verdict: #FFD166;
  --text-primary: #F1F5F9;
  --text-muted: #94A3B8;
  --good: #34D399;
  --bad: #FB7185;
}
```

## Required Keyframe Animations
- `floatSlow` — 4s gentle vertical bob for Saturn & Judge Sol.
- `screenShake` — 220ms decaying X/Y shake for gavel slams and objections.
- `stampSlam` — crisp scale `2.2 → 0.95 → 1.0` drop-in for verdict/objection banners.
- `floatDelta` — 900ms upward fade for juror score pop-ups (`+25`, `-10`).
- `spinSlow` — 24s smooth rotation for the Title Screen orbital seal.

## Accessibility
- Ensure all text meets readable contrast against `#0F1426`.
- Support keyboard navigation (`1`, `2`, `3` for cards, `Enter`/`Space` to advance).
- Honor `@media (prefers-reduced-motion: reduce)` gently without breaking layout.

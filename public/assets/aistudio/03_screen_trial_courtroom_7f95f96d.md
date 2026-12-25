# Prompt 03 — Screen 3: Interactive Trial Courtroom

Use `SKILL_UI_DESIGN_SYSTEM.md`, `SKILL_CHARACTER_SVG_ANIM.md`, `SKILL_GAME_STATE_ENGINE.md`, and `SKILL_PHYSICS_ENGINE.md`.

Build **Screen 3 (Main Trial Courtroom)** driven completely by `cases.js` and `physics.js`:
- **Top HUD Bar:**
  - Case progress indicator (`COUNT 1 / 4`).
  - Live **Earth Survival Meter** (animated cyan-to-gold progress bar, `0–100%`).
  - 3 compact **Jury Mood Chips** for **Jupiter**, **Pluto**, and **Sagittarius A*** (SVG mini-avatar + animated bar + emoji reaction).
  - Utility buttons: **Physics Lab** toggle (opens clean slide-over drawer with interactive sliders for Debris Altitude, Voyager AU Distance, and Earth vs. Sgr A* Schwarzschild Radius!) and **Sound On/Off** toggle.
- **Center Courtroom Stage:**
  - Left/Center: Animated **Counselor Saturn** SVG (tilts eyebrows, pulses mouth while typing, turns red when roasted).
  - Floating **Real Science Fact Badge** under the bench showing exact live-computed numbers from `physics.js`.
- **Dialogue Box:**
  - Typewriter text engine with character-pitched Web Audio blips.
  - **Cross-Examination Mechanic:** One exact keyword phrase (`crossExamineWord`) inside Saturn's sentence is rendered with a subtle glowing dotted underline. Clicking it once per round triggers a bonus **`HOLD IT!`** banner, plays Saturn's flustered retort, and awards `crossExamineBonus` to the jury!
- **Bottom Evidence Card Hand:**
  - Display 3 cards side-by-side (stack neatly on mobile): **SCIENCE** (cyan tag), **CULTURE** (gold tag), **WILDCARD** (crimson tag).
  - Smooth hover lift (`translateY(-6px)`), subtle border glow, keyboard shortcuts (`1`, `2`, `3`).
  - Lock buttons while reaction overlay animates so players cannot double-click.

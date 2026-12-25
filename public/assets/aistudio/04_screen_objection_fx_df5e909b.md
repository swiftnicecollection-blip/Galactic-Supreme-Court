# Prompt 04 — Screen 4: Objection Reaction Overlay & Game Feel

Use `SKILL_WEB_AUDIO_SYNTH.md` and `SKILL_UI_DESIGN_SYSTEM.md`.

Build the high-impact **Reaction Overlay** triggered whenever the player plays an Evidence Card or catches a Cross-Examination clue:
- Full-screen angled comic/sci-fi stamp banner (`transform: rotate(-4deg) scale(...)`):
  - **`OBJECTION!`** (crimson `#FF2A54`)
  - **`HOLD IT!`** (electric cyan `#00F0FF`)
  - **`SUSTAINED!`** (verdict gold `#FFD166`)
  - **`OVERRULED!`** (amber `#FF9F1C`)
- Synchronize:
  1. Synthesized Web Audio boom/chord stab (distinct pitch per banner type).
  2. 220ms viewport CSS shake on the courtroom container.
  3. Radial burst of 28 glowing particles emitted on the background `<canvas>`.
  4. Floating score delta chips rising from the 3 Jury Mood Chips (`+25`, `-10`, `+40`) colored green for positive, red for negative.
- Show **Saturn's witty rebuttal** in the dialogue box for 1.8s (or clickable **`NEXT COUNT →`** button so judges control pacing effortlessly).

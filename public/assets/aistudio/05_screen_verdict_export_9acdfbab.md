# Prompt 05 — Screen 5: Final Verdict & Downloadable PNG Certificate

Use `SKILL_VERDICT_CARD_EXPORT.md` and `SKILL_WEB_AUDIO_SYNTH.md`.

Build **Screen 5 (Final Verdict Screen)**:
- Dramatic gavel slam + ascending fanfare chime (for Acquittal/Probation) or comical descending synth trombone (for Vaporized).
- Large glowing stamp matching the triggered ending from `cases.js` (`endings` array):
  - `85–100%` — **UNANIMOUS ACQUITTAL** (`#FFD166`)
  - `60–84%` — **SUSPENDED SENTENCE** (`#00F0FF`)
  - `35–59%` — **COMMUNITY SERVICE** (`#FF9F1C`)
  - `0–34%` — **GUILTY & VAPORIZED** (`#FF2A54`)
- Breakdown card displaying:
  - Final **Earth Survival Score** (`XX%`)
  - Individual final meters for **Jupiter**, **Pluto**, and **Sagittarius A***
  - **Best Evidence Played** (card that produced the highest positive net delta)
  - **Cross-Examination Bonuses Caught** (`X / 4`)
- Action buttons:
  - **`DOWNLOAD VERDICT CERTIFICATE`** — draws a sleek 1200×630 PNG card on an offscreen `<canvas>` with the stamp, final score, juror icons, case number, and verdict quote, then triggers instant download as `earth-galactic-verdict.png`.
  - **`REPLAY APPEAL`** — resets moods, round index, and stats cleanly back to Screen 3 without reloading.

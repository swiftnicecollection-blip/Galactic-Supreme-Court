---
name: galactic-web-audio-synth
description: Zero-asset Web Audio API synthesizer for courtroom gavel slams, character typewriter blips, objection booms, and verdict fanfares.
---
# Skill: Zero-Asset Web Audio API Synthesizer (`sound.js`)

Build a crisp, self-contained `SoundEngine` class using **only the browser Web Audio API**—zero external `.mp3`/`.wav` files.

## Required Methods
- `unlock()` — creates/resumes `AudioContext` on the first user click (`ENTER COURTROOM`).
- `setMuted(bool)` — toggles global mute state cleanly.
- `playGavel()` — low sine drop (`150Hz → 42Hz`, 180ms) layered with a short bandpass noise burst for realistic wooden/plasma thump.
- `playBlip(speaker)` — tiny 35ms tick for typewriter letters:
  - `'saturn'` → deep sawtooth/triangle (`210Hz`)
  - `'sol'` → resonant sine (`320Hz`)
  - `'system'` → soft square (`520Hz`)
- `playObjection(type)` — dramatic chord stab:
  - `'OBJECTION!'` / `'HOLD IT!'` → punchy power chord burst + quick rising sweep.
  - `'SUSTAINED!'` → bright major chime.
  - `'OVERRULED!'` → tense minor stab.
- `playVerdict(endingId)` — ascending heroic 4-note fanfare for `'acquittal'`/`'probation'`, quirky descending slide for `'vaporized'`.

## Safety Rule
Wrap every Web Audio call in `if (!this.ctx || this.muted) return;` and gracefully ignore unsupported browser errors so sound issues can never freeze gameplay.

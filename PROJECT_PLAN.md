# Galactic Supreme Court: The Cosmos v. Planet Earth
## Comprehensive Project Plan, Timeline & Technical Specifications

**Event:** SenPi Vibe Coding Hackathon — Topic 01 (*Universe Taking Earth to Court*)  
**Case Docket:** `CASE NO. 4.5-BILLION-B`  
**Core Experience:** A 60–90 second, zero-external-asset, *Ace Attorney*-style orbital courtroom game blending verified astrophysics, cross-examination mechanics, desi/cosmic humor, synthesized Web Audio, and a downloadable PNG Verdict Certificate.

---

## 1. Architecture & Module Specification

The application is engineered with strict separation between **pure simulation/physics logic**, **data-driven content**, **procedural rendering**, and **React UI state**:

| Module | Responsibility | Key Exports / Contracts |
| --- | --- | --- |
| `src/game/types.ts` | Shared TypeScript state & schema definitions | `GameScreen`, `JurorId`, `CardType`, `TrialCount`, `VerdictEnding`, `GameState` |
| `src/game/physics.ts` | Pure astrophysics computation library | `orbitalVelocityKms`, `debrisKineticEnergyMJ`, `voyagerLightDelayHours`, `earthEscapeVelocityKms`, `hohmannTransferDays`, `schwarzschildRadiusKm`, `schwarzschildRadiusMm`, `gravitationalTimeDilation`, `getLiveScienceBadge` |
| `src/game/cases.ts` | Complete data-driven 4-count trial script & 4 endings | `CASE_DATA`, `JUROR_META`, `OPENING_LINES` |
| `src/game/engine.ts` | Deterministic finite state machine & scoring math | `computeSurvivalScore`, `resolveEnding`, `applyCrossExamination`, `applyEvidenceCard`, `advanceAfterReaction`, `resetTrialState`, `loadPersistedStats`, `saveTrialResult` |
| `src/game/sound.ts` | Zero-asset Web Audio API synthesizer | `SoundEngine` (`unlock`, `setMuted`, `playEnterChime`, `playGavel`, `playBlip`, `playObjection`, `playVerdict`) |
| `src/game/certificate.ts` | Offscreen HTML Canvas PNG export generator (`1200×630`) | `renderVerdictCertificateDataUrl`, `downloadVerdictCertificate` |
| `src/components/StarfieldCanvas.tsx` | Full-viewport `<canvas>` parallax starfield & particle bursts | 180 stars (3 depth layers), mouse gravitational-lensing ripple, zero-GC pooled particle buffer |
| `src/components/Characters.tsx` | Procedural inline SVG cast & orbital seal | `OrbitalCourtSeal`, `SaturnCharacter`, `SunJudgeCharacter`, `JurorAvatar` |
| `src/components/DialogueBox.tsx` | Typewriter text engine & cross-exam keyword trigger | Speaker-pitched blips, click-to-complete, embedded `crossExamineWord` button |
| `src/components/PhysicsLabDrawer.tsx` | Interactive Astrophysics Formula Lab drawer | Altitude/Mass KE slider, Voyager AU delay slider, Hohmann Mars summary, Event Horizon comparator + Time Dilation slider |
| `src/components/VerdictScreen.tsx` | Final judgment summary & export actions | Score ring, 3 juror meters, best card, cross-exam count, PNG download, replay appeal |
| `src/App.tsx` | Top-level state shell, HUD, overlays, keyboard controls | `?autostart=1`, `Enter`/`Space`, `1`–`3`, `L`, `M`, `Esc`/`P`, `body[data-state]` |

---

## 2. Verified Astrophysics Formulas

| Count | Formula | Default Input | Verified Output |
| --- | --- | --- | --- |
| Count 01: Orbital Littering | $v_{\text{orb}} = \sqrt{GM_E / (R_E + h)}$ | $h = 500\text{ km}$ | `7.62 km/s` (`7.616` exact, `27,432 km/h`) |
| Count 01: Impact Energy | $KE = \frac{1}{2} m v^2$ | $m = 0.10\text{ kg}$ | `2.90 MJ` |
| Count 02: Voyager Mixtape | $t = d / c$ | $d = 165\text{ AU}$ | `22.9 hrs` one-way (`45.8 hrs` round-trip) |
| Count 03: Mars Trajectory | $v_{\text{esc}} = \sqrt{2GM_E / R_E}$ | Earth mean radius | `11.19 km/s` |
| Count 03: Hohmann Transfer | $T = \pi \sqrt{a^3 / GM_\odot}$ | `1.00 AU → 1.524 AU` | `259 days` |
| Count 04: Event Horizon | $r_s = 2GM / c^2$ | Sgr A* / Earth | `~12.3M km` / `8.87 mm` |
| Jury Easter Egg | $\Delta t_{\text{far}}/\Delta t_{\text{near}} = 1/\sqrt{1 - r_s/r}$ | $r = 2.0\,r_s$ | `1.41×` dilation |

### Jury Survival Formula
$$S = \operatorname{round}(0.35 \cdot J_{\text{Jupiter}} + 0.35 \cdot J_{\text{Pluto}} + 0.30 \cdot J_{\text{Sgr A*}})$$

Ending thresholds:
- **85–100%**: Unanimous Acquittal (`#FFD166`)
- **60–84%**: Suspended Sentence (`#00F0FF`)
- **35–59%**: Cosmic Community Service (`#FF9F1C`)
- **0–34%**: Guilty & Vaporized (`#FF2A54`)

---

## 3. Production Execution Timeline

| Phase | Milestone | Deliverables | Acceptance Gate |
| --- | --- | --- | --- |
| **Phase 1 (Hour 0–2)** | Design System & Core Foundation | Obsidian/neon CSS tokens, fonts, keyframe FX, `types.ts`, `physics.ts`, `cases.ts`, `engine.ts` | Unit tests pass for all physics formulas & scoring rules |
| **Phase 2 (Hour 2–4)** | Zero-Asset Audio & Visual Engine | `sound.ts` Web Audio synth, `StarfieldCanvas.tsx` (180 stars + lensing + pooled particles), `Characters.tsx` inline SVGs | Zero external PNG/MP3 dependencies; smooth 60fps canvas |
| **Phase 3 (Hour 4–7)** | Interactive Courtroom Build | Title screen, Chief Justice Sol intro beat, 4-count trial stage, Cross-Examination triggers, Reaction overlay, Physics Lab drawer | All 4 counts playable via click and keyboard (`1-3`, `Enter`/`Space`) |
| **Phase 4 (Hour 7–9)** | Verdict, PNG Export & Persistence | 4 endings, score ring, `1200×630` offscreen canvas certificate download, `localStorage` best-score & endings tracker | Certificate downloads cleanly as `earth-galactic-verdict.png` |
| **Phase 5 (Hour 9–10)** | QA, Mobile Reflow & Interview Prep | TypeScript/Vite build + ESLint check, headless browser checks at `1440×900` & `390×844`, pause/mute/replay polish | Zero console errors, zero horizontal overflow, clean live-edit structure |

---

## 4. Visual Design Tokens

- **Background Void:** `#070913`
- **Tribunal Panel Surface:** `rgba(15, 20, 38, 0.92)` with crisp hairline border `rgba(255, 255, 255, 0.12)` (no CSS `backdrop-filter` over live Canvas2D)
- **Card Surface:** `rgba(20, 28, 52, 0.95)`
- **Defense Cyan:** `#00F0FF` · **Prosecution Amber:** `#FF9F1C` · **Objection Crimson:** `#FF2A54` · **Verdict Gold:** `#FFD166`
- **Typography:** `Bricolage Grotesque` (display), `Plus Jakarta Sans` (body/dialogue), `JetBrains Mono` (case docket, tabular readouts & formulas)

---

## 5. Originality Interview Quick-Edit Reference

- **Edit a joke, charge, or clue:** `src/game/cases.ts` (`chargeText`, `crossExamineWord`, `cards`)
- **Adjust juror strictness:** `src/game/cases.ts` (`jurorWeights`, keep sum = `1.0`)
- **Change starting mood:** `src/game/cases.ts` (`startingMood`)
- **Tune theme accents:** `src/index.css` (`:root` CSS custom properties)
- **Inspect / verify equations:** `src/game/physics.ts` + `src/game/physics.test.ts`

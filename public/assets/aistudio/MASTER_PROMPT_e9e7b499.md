# Master Context Prompt — Galactic Supreme Court: The Cosmos v. Planet Earth

You are a Senior Creative Frontend Engineer, Indie Game Designer, and Astrophysics Communicator.
Build a **fully working, premium, ultra-fast, zero-dependency browser game** called:

> **Galactic Supreme Court: *The Cosmos v. Planet Earth***

### Hackathon Context & Winning Bar
- **Event:** SenPi Vibe Coding Hackathon (Theme: *Space*, **Topic 01: Universe Taking Earth to Court**).
- **Creative Goal:** Judges want *"wild ideas, crazy experiments, and a little digital madness"*—NOT a static slideshow or generic 3D solar system. Build an *Ace Attorney*-style interactive orbital courtroom game that makes judges laugh, gasp, and play through to a shareable verdict in 60–90 seconds.
- **Technical Bar:** Clean modular Vanilla HTML5 + CSS3 + ES6 JavaScript (zero heavy frameworks or external media files required so it runs at 60fps everywhere and deploys in seconds on Vercel or as an Artifact).
- **Interview Readiness:** Keep code clean, well-commented, and data-driven (`cases.js` holds all charges, cards, jokes, and scoring math) so a student can confidently explain and live-edit the project during a 10-minute originality interview.

### Visual Identity & Aesthetic
- **Theme:** Neon Sci-Fi Orbital Tribunal.
- **Color Palette:**
  - Deep Space Obsidian background: `#070913`
  - Tribunal Slate Panel: `#0F1426` (glassmorphic subtle border `rgba(255,255,255,0.08)`)
  - Defense / Earth Cyan: `#00F0FF`
  - Prosecution / Saturn Amber: `#FF9F1C`
  - Objection / Alert Crimson: `#FF2A54`
  - Verdict Gold: `#FFD166`
  - Crisp Text: `#F1F5F9` / Muted `#94A3B8`
- **Typography:** Load Google Fonts `Space Grotesk` (display/headers), `Inter` (dialogue/UI), and `JetBrains Mono` (case numbers & live physics formulas), with clean system fallbacks.

### Cast of Characters (Procedural SVG + CSS Animations)
1. **Counselor Saturn (Prosecutor):** Aristocratic, grumpy ringed planet wearing a glowing monocle and tiny bowtie. Animated idle bob, angry tilted eyebrows, talking mouth pulse during typewriter text.
2. **Chief Justice Sol (The Judge):** Radiant Sun wearing cool dark-gold tribunal sunglasses, holding a plasma gavel that slams down on transitions and verdicts.
3. **3-Member Jury (Live Mood Meters + SVG Avatars):**
   - **Jupiter (The Strict Realist):** Rewards scientific accuracy, dislikes lazy jokes.
   - **Pluto (The Bitter Underdog):** Still annoyed about losing planet status in 2006. Loves emotional arguments, underdogs, and warm samosas.
   - **Sagittarius A* (The Black Hole):** Barely awake cosmic wildcard. Loves absurdity and chaos.

### Required Screens & Features
1. **Title / Landing Screen:** Animated parallax starfield canvas (with subtle gravitational lensing ripple near mouse), rotating glowing court seal (`CASE NO. 4.5-BILLION-B`), bold title, subtitle, and single primary button **`ENTER COURTROOM`** (also unlocks Web Audio).
2. **Opening Charge Intro Beat:** Dramatic plasma gavel slam, quick typewriter intro from Saturn announcing that *Earth stands accused of being the universe's messiest tenant*, auto-advancing or clickable **`BEGIN TRIAL`**.
3. **Interactive Trial Courtroom (4 Counts):**
   - Top HUD: Case progress (`COUNT 1 / 4`), overall **Earth Survival Meter (0–100%)**, live individual mood meters for Jupiter, Pluto, and Sagittarius A*, and a **Mute/Unmute** audio toggle + **Physics Formula Lab** drawer toggle.
   - Center Stage: Animated SVG courtroom with Saturn, Chief Justice Sol, and a glowing **Real Science Fact Badge** showing an exact live-calculated astrophysics stat (from `physics.js`).
   - Dialogue Box: Typewriter text with character-pitched Web Audio blips. **One clickable Cross-Examination keyword per round** (highlighted subtly)—clicking it triggers a surprise **`HOLD IT!`** hypocrite catch on Saturn for **+15 bonus credibility**!
   - Bottom Evidence Hand: **3 Evidence Cards** per round (*Scientific Defense*, *Culture / Humor Defense*, *Wildcard Bluff / Bribe*). Hover lifts card with glow; clicking triggers reaction beat.
4. **Objection Reaction Overlay:** Full-screen angled comic/sci-fi banner (`OBJECTION!`, `HOLD IT!`, `SUSTAINED!`, or `OVERRULED!`), brief CSS screen shake, radial burst particles on canvas, dynamic gavel sound, and immediate juror delta pop-ups (`+25`, `-10`).
5. **Final Verdict Screen & PNG Export:**
   - One of **4 distinct endings** based on final Survival Score (`85–100%` Unanimous Acquittal, `60–84%` Suspended Sentence, `35–59%` Cosmic Community Service, `0–34%` Vaporized Comedic Game Over).
   - Summary card showing final juror scores, funniest card played, and whether Cross-Examination bonus was unlocked.
   - Working **`DOWNLOAD VERDICT CERTIFICATE`** button that renders a crisp 1200×630 PNG certificate via HTML Canvas and triggers browser download.
   - **`REPLAY APPEAL`** button that cleanly resets state with zero page reload.

### Output Requirements
Generate these 7 complete, working, interconnected files with **zero placeholders, zero TODOs, and zero external images or MP3s**:
1. `index.html`
2. `style.css`
3. `cases.js`
4. `physics.js`
5. `sound.js`
6. `characters.js`
7. `game.js`

Follow the companion skill guidelines (`SKILL_UI_DESIGN_SYSTEM`, `SKILL_CHARACTER_SVG_ANIM`, `SKILL_WEB_AUDIO_SYNTH`, `SKILL_GAME_STATE_ENGINE`, `SKILL_PHYSICS_ENGINE`, `SKILL_VERDICT_CARD_EXPORT`) and `PHYSICS_FORMULAS.md` + `cases_data_schema.json` strictly.

# How to Use This Kit in Google AI Studio

**Short answer: Yes, you can use every file in this kit in Google AI Studio**, with one important note on how skills work there.

Google AI Studio does **not** automatically detect a Claude-style `skills/` folder from disk—instead, it gives you **System Instructions** and **multi-file prompt context** (plus **Build** mode for live web apps). You get the exact same power by loading the files into those slots.

### Method 1: Google AI Studio — Standard Chat / Code Mode (Recommended for Full Control)
1. Open [Google AI Studio](https://aistudio.google.com/) and create a new prompt.
2. Select a strong coding model (e.g., Gemini 2.5 Pro or latest Pro/Flash coding model).
3. Open **System Instructions** on the left/top panel and paste the contents of:
   - `skills/SKILL_UI_DESIGN_SYSTEM.md`
   - `skills/SKILL_GAME_STATE_ENGINE.md`
   - `skills/SKILL_WEB_AUDIO_SYNTH.md`
4. Upload or attach these reference files directly into your first user message:
   - `MASTER_PROMPT.md`
   - `PHYSICS_FORMULAS.md`
   - `cases_data_schema.json`
   - `skills/SKILL_CHARACTER_SVG_ANIM.md`
   - `skills/SKILL_PHYSICS_ENGINE.md`
   - `skills/SKILL_VERDICT_CARD_EXPORT.md`
5. Ask the model: *"Using the System Instructions and attached files, generate all 7 files cleanly (`index.html`, `style.css`, `cases.js`, `physics.js`, `sound.js`, `characters.js`, `game.js`). Do not skip code or leave placeholders."*
6. Follow up with individual files from `prompts/` (like `04_screen_objection_fx.md` or `05_screen_verdict_export.md`) to refine animations, sound, and polish.

### Method 2: Google AI Studio — Build / App Preview Mode
If you want an instant live preview in the browser inside AI Studio:
1. Switch to **Build** mode (web app builder).
2. Paste `MASTER_PROMPT.md` as your opening prompt, and summarize or paste the key rules from `skills/SKILL_UI_DESIGN_SYSTEM.md`, `PHYSICS_FORMULAS.md`, and `cases_data_schema.json`.
3. Ask for a clean multi-file Vite/Vanilla HTML structure with zero external media assets so nothing fails to load.
4. Once it renders cleanly, run targeted edits using `prompts/03_screen_trial_courtroom.md`, `prompts/04_screen_objection_fx.md`, and `prompts/05_screen_verdict_export.md`.

### Tips for Best Results in AI Studio
- **Always say:** *"Do not use external MP3 files, external PNG sprites, or broken CDN images. Use procedural SVG, HTML Canvas, and Web Audio API only."*
- **Ask for one polish pass at a time:** After the game works, ask it to tune character expressions, screen shake, and mobile layout separately.
- **Test before deploying:** Check that audio unlocks on the first click (`ENTER COURTROOM`) and that the PNG Verdict Certificate downloads cleanly in Chrome/Edge.

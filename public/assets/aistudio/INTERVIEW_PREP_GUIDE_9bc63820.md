# 10-Minute Originality Interview Prep Guide

For the SenPi Vibe Coding Hackathon, winners complete a **10-minute online interview (with at least one parent present)** to verify the work is original. Use this checklist so you sound confident, natural, and totally in command of your build.

### 1. Your 30-Second Opening Pitch
> *"I picked Topic 01—Universe taking Earth to court—because I wanted judges to actually play a funny, interactive experience instead of just reading slides. It's an Ace Attorney-style orbital courtroom where grumpy Saturn puts Earth on trial using real physics facts—like space junk kinetic energy and Voyager's light-speed delay—and you have to win over Jupiter, Pluto, and a Black Hole."*

### 2. Three Technical Decisions to Point To
1. **Data-Driven Design (`cases.js`):** All charges, jokes, cross-examination clues, and jury weights are stored separately from the game logic so new rounds or jokes can be added cleanly.
2. **Real Astrophysics (`physics.js`):** Point out how LEO orbital speed (`7.61 km/s`), Voyager's light-speed delay (`~22.9 hrs`), Mars Hohmann transfer (`~259 days`), and Earth's Schwarzschild radius (`8.87 mm`) are calculated with real equations—not hardcoded guesses.
3. **Zero-Asset Audio & Graphics (`sound.js` + `characters.js`):** Everything uses Web Audio API synthesis and inline SVG characters so it loads instantly with zero broken images or external MP3s.

### 3. Live-Edit Cheat Sheet (If a Judge Asks You to Change Something)
- **Change a joke or charge text:** Open `cases.js` → edit `chargeText` or any card's `text`.
- **Change a juror's strictness:** Open `cases.js` → tweak `jurorWeights` (make sure they sum to `1.0`).
- **Change neon theme color:** Open `style.css` → edit `--cyan-defense` or `--crimson-objection` inside `:root`.
- **Change the starting score:** Open `cases.js` → edit `startingMood`.

### 4. "One Problem I Solved" Answer Ideas (Be Honest & Pick What Actually Happened!)
- Getting **Web Audio** to unlock smoothly on the first button click because browsers block autoplay audio.
- Stopping players from **double-clicking evidence cards** during the reaction animation (`state.isAnimating` lock).
- Making the **3-card hand and SVG courtroom** fit cleanly on mobile screens without overflowing.
- Balancing card scores so players can realistically reach **all 4 endings**.

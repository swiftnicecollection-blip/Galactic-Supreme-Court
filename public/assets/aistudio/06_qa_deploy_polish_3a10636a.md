# Prompt 06 — Final QA, Accessibility, Performance & Vercel Deploy Check

Review the entire `galactic-court/` project and apply a final production polish pass:
1. **Responsive Layout:** Verify zero horizontal overflow at `375px` (phone), `768px` (tablet), and `1440px` (laptop). Ensure evidence cards remain easy to tap on touchscreens.
2. **Audio Safety:** Confirm `AudioContext` initializes/resumes ONLY after a user click and never throws errors in Safari/Chrome incognito. Mute toggle must silence all sounds immediately.
3. **Physics Accuracy Check:** Confirm `physics.js` matches `PHYSICS_FORMULAS.md` (`LEO ≈ 7.61 km/s`, `100g bolt ≈ 2.90 MJ`, `Voyager 165 AU ≈ 22.9 hrs`, `Earth escape ≈ 11.19 km/s`, `Mars Hohmann ≈ 259 days`, `Sgr A* r_s ≈ 12.3M km`, `Earth r_s ≈ 8.87 mm`).
4. **Zero Broken Assets:** Confirm zero external `.png`, `.jpg`, `.mp3`, or `.wav` URLs exist anywhere in the codebase.
5. **Fast Load & Deploy Guide:** Verify total project size is well under 100 KB and ready to deploy directly to **Vercel** (drag-and-drop or GitHub static site—no build step needed!).
6. **Code Readability:** Add crisp, brief comments above each major function so the student can walk judges through `cases.js`, `physics.js`, and `game.js` effortlessly during the 10-minute originality interview.

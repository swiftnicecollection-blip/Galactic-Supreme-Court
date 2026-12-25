---
name: galactic-character-svg-anim
description: Procedural inline SVG character definitions and expression states for Saturn, Chief Justice Sol, Jupiter, Pluto, and Sagittarius A*.
---
# Skill: Procedural SVG Characters & Expressions

Generate **all characters as clean inline SVG functions** in `characters.js`—zero external images.

## Character Specifications
1. **Counselor Saturn (`renderSaturn(mood)`):**
   - Warm golden-amber sphere with tilted cream/amber rings passing behind and in front of the planet (`z-index` layering via two `<path>`/`<ellipse>` groups).
   - Tiny glowing cyan bowtie + floating gold monocle on right eye.
   - Supported moods: `'neutral'`, `'angry'` (steep eyebrows + crimson aura tint), `'shocked'` (monocle tilts, wide eyes), `'impressed'` (softened eyebrows + slight smile).
2. **Chief Justice Sol (`renderSunJudge(slamming)`):**
   - Radiant golden sun circle with rotating coronal spikes and cool dark-gold sunglasses.
   - Tiny floating plasma gavel on the side that rotates down on `slamming = true`.
3. **Jury Mini-Avatars (`renderJuror(id)`):**
   - **Jupiter:** Banded orange-cream stripes + tiny Great Red Spot eye.
   - **Pluto:** Icy pale blue-grey sphere with its iconic pale **heart shape** on the front.
   - **Sagittarius A*:** Dark void center ringed by glowing orange-white accretion disk swirl.

## Best Practices
- Use clean `viewBox` coordinates (e.g., `0 0 240 180` for Saturn, `0 0 64 64` for jurors).
- Drive mood transitions smoothly with CSS transitions on SVG `transform` and `fill`.

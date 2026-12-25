---
name: galactic-verdict-card-export
description: Offscreen HTML Canvas PNG generator for a downloadable, shareable Galactic Supreme Court verdict certificate.
---
# Skill: Downloadable PNG Verdict Certificate

On Screen 5 (Verdict), wire **`DOWNLOAD VERDICT CERTIFICATE`** to draw a sharp `1200 × 630` PNG card via an offscreen `<canvas>` element:

## Layout Design
- Background: Deep obsidian radial gradient (`#0D1530` → `#060812`) with crisp decorative corner brackets and subtle star dots.
- Top header: `GALACTIC SUPREME COURT  •  CASE NO. 4.5-BILLION-B` in monospace muted slate.
- Center-left: Bold rotated glowing **Verdict Stamp** (`UNANIMOUS ACQUITTAL`, `SUSPENDED SENTENCE`, etc.) colored to match the ending.
- Right badge: Large **Earth Survival Score** ring (`XX%`).
- Lower strip: 3 neat juror score pills (`JUPITER`, `PLUTO`, `SAGITTARIUS A*`), Best Card played, and Cross-Examinations caught (`X/4`).
- Bottom footer: `The Cosmos v. Planet Earth • SenPi Vibe Coding Hackathon`.

## Export Helper
```js
const link = document.createElement('a');
link.download = 'earth-galactic-verdict.png';
link.href = canvas.toDataURL('image/png');
link.click();
```
Always ensure fonts fall back cleanly (`sans-serif` / `monospace`) so the certificate renders crisply even offline.

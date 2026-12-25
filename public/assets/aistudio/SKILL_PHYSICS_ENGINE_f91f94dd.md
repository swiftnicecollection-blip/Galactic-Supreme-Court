---
name: galactic-physics-engine
description: Real astrophysics computation module, interactive Physics Lab drawer sliders, and parallax starfield canvas with gravitational lensing ripple.
---
# Skill: Astrophysics Module & Starfield Canvas

## Part 1: `physics.js`
Implement pure, verified ES6 helper functions matching `PHYSICS_FORMULAS.md`:
- `orbitalVelocityKms(altitudeKm)`
- `debrisKineticEnergyMJ(massKg, velocityKms)`
- `voyagerLightDelayHours(distanceAU)`
- `earthEscapeVelocityKms()`
- `hohmannTransferDays(r1AU, r2AU)`
- `schwarzschildRadiusKm(massKg)`

## Part 2: Interactive Physics Lab Drawer
Add a sleek collapsible side panel (`Physics Lab`) accessible anytime during the trial containing 3 live mini-calculators:
1. **Space Junk Kinetic Energy Slider:** Altitude (`200–1200 km`) + Debris Mass (`0.05–5 kg`) → live velocity & MJ impact energy.
2. **Voyager Signal Delay Slider:** Distance (`120–200 AU`) → live one-way light-speed hours.
3. **Black Hole Event Horizon Comparator:** Toggle Earth vs. Sun vs. Sagittarius A* → live Schwarzschild radius readout.

## Part 3: Background Starfield Canvas
- Maintain 160–200 stars with `x`, `y`, `radius`, `speed`, `alpha`.
- Gently repel/warp stars within `120px` of the mouse cursor to simulate a subtle **gravitational lensing** ripple.
- Provide `spawnBurst(x, y, color)` to emit 28 radial glowing particles on Objection banners.
- Keep `requestAnimationFrame` lightweight so CPU stays cool on laptops and phones.

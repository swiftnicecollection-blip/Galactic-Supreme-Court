# Real Astrophysics Formulas & Constants for Galactic Supreme Court

Every charge in *The Cosmos v. Planet Earth* is backed by **real physics**—not just jokes. Putting live, accurate calculations inside the **Real Science Fact Badge** and optional **Physics Lab Drawer** makes the project shine with judges who love both humor and STEM accuracy.

## Core Constants
```js
const PHYSICS = {
  G: 6.67430e-11,          // Gravitational constant (m^3 kg^-1 s^-2)
  c: 299792458,            // Speed of light in vacuum (m/s)
  M_EARTH: 5.972e24,       // Mass of Earth (kg)
  R_EARTH: 6.371e6,        // Mean radius of Earth (m)
  M_SGR_A: 8.26e36,        // Mass of Sagittarius A* (~4.15 million solar masses, kg)
  AU_KM: 149597870.7,      // 1 Astronomical Unit (km)
  LY_KM: 9.4607e12,        // 1 Light-Year (km)
};
```

---

## Count 1: Orbital Littering (Space Junk)
### 1. Low Earth Orbit (LEO) Orbital Velocity
At altitude $h$ (typically $h = 400\text{–}800\text{ km}$):
$$v_{\text{orb}} = \sqrt{\frac{G \cdot M_{\text{Earth}}}{R_{\text{Earth}} + h}}$$
- At $h = 500\text{ km}$: $v_{\text{orb}} \approx 7.61\text{ km/s}$ (~27,400 km/h — over 22× the speed of sound!).

### 2. Impact Kinetic Energy of Debris
$$KE = \frac{1}{2} m v^2$$
- Even a tiny **$0.1\text{ kg}$ (100 g) bolt** at $v = 7,610\text{ m/s}$ has:
  $KE = 0.5 \times 0.1 \times 7610^2 \approx 2.90\text{ MJ}$ (comparable to a speeding car hitting a wall!).

---

## Count 2: Unsolicited Mixtape (Voyager Golden Record)
### 3. Light-Speed One-Way Signal Delay
$$t_{\text{light}} = \frac{d}{c}$$
- At roughly $d \approx 24.5\text{ billion km}$ (approximate current Voyager 1 order of magnitude in deep interstellar space):
  $t_{\text{light}} = \frac{2.45 \times 10^{13}\text{ m}}{2.998 \times 10^8\text{ m/s}} \approx 22.7\text{ hours}$ one-way (~45+ hours round-trip!).
- In the app, compute **live Voyager travel time** from a distance slider (150 AU to 170 AU) so judges can drag it and watch the hours tick up.

---

## Count 3: Reckless Driving (Tesla Roadster / Mars Trajectory)
### 4. Earth Escape Velocity
$$v_{\text{esc}} = \sqrt{\frac{2 G M_{\text{Earth}}}{R_{\text{Earth}}}} \approx 11.186\text{ km/s}$$

### 5. Hohmann Transfer Orbit Duration (Earth to Mars Estimate)
Semi-major axis of the transfer ellipse:
$$a_t = \frac{r_{\text{Earth}} + r_{\text{Mars}}}{2}$$
Transfer time (half orbital period via Kepler's Third Law):
$$T_{\text{transfer}} = \pi \sqrt{\frac{a_t^3}{G \cdot M_{\text{Sun}}}}$$
- Using $r_{\text{Earth}} = 1.00\text{ AU}$ and $r_{\text{Mars}} = 1.524\text{ AU}$:
  $T_{\text{transfer}} \approx 259\text{ days}$ (~8.5 months).

---

## Count 4 & Jury Member: Sagittarius A* (The Black Hole)
### 6. Schwarzschild Radius (Event Horizon)
$$r_s = \frac{2 G M}{c^2}$$
- For Sagittarius A* ($M \approx 4.15 \times 10^6 M_\odot$): $r_s \approx 1.23 \times 10^7\text{ km}$ (~12.3 million km).
- For Earth (if crushed into a black hole): $r_s \approx 8.87\text{ mm}$ (smaller than a marble!).

### 7. Gravitational Time Dilation (Easter Egg near Black Hole Jury Card)
$$\frac{\Delta t_{\text{far}}}{\Delta t_{\text{near}}} = \frac{1}{\sqrt{1 - \frac{r_s}{r}}}$$
- Show a funny line if the Black Hole's mood hits 100%: *"Near my event horizon, your 500-year sentence feels like a tea break."*

---

## Game Mechanics Math: Jury Survival Score
Let each juror mood $J_i \in [0, 100]$ (starting at `50`).
When a card is played with deltas $(\Delta J_{\text{Jupiter}}, \Delta J_{\text{Pluto}}, \Delta J_{\text{BH}})$:
$$J_i' = \text{clamp}(J_i + \Delta J_i, 0, 100)$$
Overall **Earth Survival Score**:
$$S = \text{round}\left(0.35 \cdot J_{\text{Jupiter}} + 0.35 \cdot J_{\text{Pluto}} + 0.30 \cdot J_{\text{BH}}\right)$$
*(Slightly higher weight on Jupiter & Pluto keeps the trial rewarding both science and empathy while leaving room for Black Hole chaos!)*

---

## Ready-to-Use `physics.js` Helper Snippets
```js
export const PHYSICS = {
  G: 6.67430e-11,
  c: 299792458,
  M_EARTH: 5.972e24,
  R_EARTH: 6.371e6,
  M_SUN: 1.9885e30,
  M_SGR_A: 8.26e36,
  AU_M: 1.495978707e11
};

export function orbitalVelocityKms(altitudeKm = 500) {
  const r = PHYSICS.R_EARTH + altitudeKm * 1000;
  return (Math.sqrt((PHYSICS.G * PHYSICS.M_EARTH) / r) / 1000).toFixed(2);
}

export function debrisKineticEnergyMJ(massKg = 0.1, velocityKms = 7.61) {
  const v = velocityKms * 1000;
  return ((0.5 * massKg * v * v) / 1e6).toFixed(2);
}

export function voyagerLightDelayHours(distanceAU = 165) {
  const meters = distanceAU * PHYSICS.AU_M;
  return (meters / PHYSICS.c / 3600).toFixed(1);
}

export function earthEscapeVelocityKms() {
  return (Math.sqrt((2 * PHYSICS.G * PHYSICS.M_EARTH) / PHYSICS.R_EARTH) / 1000).toFixed(2);
}

export function schwarzschildRadiusKm(massKg = PHYSICS.M_SGR_A) {
  return ((2 * PHYSICS.G * massKg) / (PHYSICS.c ** 2) / 1000).toFixed(0);
}

export function hohmannTransferDays(r1AU = 1.0, r2AU = 1.524) {
  const a = ((r1AU + r2AU) / 2) * PHYSICS.AU_M;
  const seconds = Math.PI * Math.sqrt((a ** 3) / (PHYSICS.G * PHYSICS.M_SUN));
  return Math.round(seconds / 86400);
}
```

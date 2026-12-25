import type { FormulaKey } from './types';

/**
 * Verified astrophysical constants used across the courtroom badges
 * and the interactive Physics Lab drawer.
 */
export const PHYSICS = {
  G: 6.6743e-11, // Gravitational constant (m^3 kg^-1 s^-2)
  c: 299792458, // Speed of light in vacuum (m/s)
  M_EARTH: 5.972e24, // Mass of Earth (kg)
  R_EARTH: 6.371e6, // Mean radius of Earth (m)
  M_SUN: 1.9885e30, // Mass of Sun (kg)
  M_SGR_A: 8.26e36, // Mass of Sagittarius A* (~4.15 million solar masses, kg)
  AU_M: 1.495978707e11, // 1 Astronomical Unit (m)
} as const;

/** Low Earth Orbit circular velocity in km/s for a given altitude (km). */
export function orbitalVelocityKms(altitudeKm = 500): number {
  const r = PHYSICS.R_EARTH + altitudeKm * 1000;
  return Number((Math.sqrt((PHYSICS.G * PHYSICS.M_EARTH) / r) / 1000).toFixed(2));
}

/** Convert orbital velocity in km/s to km/h (rounded integer). */
export function orbitalVelocityKmh(altitudeKm = 500): number {
  return Math.round(orbitalVelocityKms(altitudeKm) * 3600);
}

/** Kinetic energy in Megajoules (MJ) for debris mass (kg) at velocity (km/s). */
export function debrisKineticEnergyMJ(massKg = 0.1, velocityKms = 7.61): number {
  const v = velocityKms * 1000;
  return Number(((0.5 * massKg * v * v) / 1e6).toFixed(2));
}

/** One-way light-speed signal delay in hours from a given distance in AU. */
export function voyagerLightDelayHours(distanceAU = 165): number {
  const meters = distanceAU * PHYSICS.AU_M;
  return Number((meters / PHYSICS.c / 3600).toFixed(1));
}

/** Earth surface escape velocity in km/s. */
export function earthEscapeVelocityKms(): number {
  return Number((Math.sqrt((2 * PHYSICS.G * PHYSICS.M_EARTH) / PHYSICS.R_EARTH) / 1000).toFixed(2));
}

/** Hohmann transfer orbit duration (days) between two heliocentric circular orbits (AU). */
export function hohmannTransferDays(r1AU = 1.0, r2AU = 1.524): number {
  const a = ((r1AU + r2AU) / 2) * PHYSICS.AU_M;
  const seconds = Math.PI * Math.sqrt(Math.pow(a, 3) / (PHYSICS.G * PHYSICS.M_SUN));
  return Math.round(seconds / 86400);
}

/** Schwarzschild radius (meters) for an object of massKg. */
export function schwarzschildRadiusMeters(massKg: number): number {
  return (2 * PHYSICS.G * massKg) / (PHYSICS.c * PHYSICS.c);
}

/** Schwarzschild radius (km, rounded integer) for massive bodies like Sagittarius A*. */
export function schwarzschildRadiusKm(massKg: number = PHYSICS.M_SGR_A): number {
  return Math.round(schwarzschildRadiusMeters(massKg) / 1000);
}

/** Schwarzschild radius (mm, 2 decimal places) for Earth-scale mass. */
export function schwarzschildRadiusMm(massKg: number = PHYSICS.M_EARTH): number {
  return Number((schwarzschildRadiusMeters(massKg) * 1000).toFixed(2));
}

/**
 * Gravitational time dilation factor (dt_far / dt_near) at radial ratio r / r_s.
 * Clamps rRatio safely above 1.01 so the singularity never produces NaN/Infinity.
 */
export function gravitationalTimeDilation(rRatio = 2.0): number {
  const safeRatio = Math.max(1.01, rRatio);
  return Number((1 / Math.sqrt(1 - 1 / safeRatio)).toFixed(2));
}

/**
 * Live-calculated science fact readout shown beneath the courtroom stage
 * for each of the 4 trial counts.
 */
export function getLiveScienceBadge(key: FormulaKey): {
  headline: string;
  formula: string;
} {
  switch (key) {
    case 'debris': {
      const v = orbitalVelocityKms(500);
      const kmh = orbitalVelocityKmh(500).toLocaleString('en-US');
      const ke = debrisKineticEnergyMJ(0.1, v).toFixed(2);
      return {
        headline: `LEO debris orbits at ${v.toFixed(2)} km/s (${kmh} km/h). A 100g bolt carries ${ke} MJ of kinetic energy!`,
        formula: 'v = √(GM/r)  ·  KE = ½mv²',
      };
    }
    case 'voyager': {
      const hrs = voyagerLightDelayHours(165);
      const roundTrip = (hrs * 2).toFixed(1);
      return {
        headline: `At 165 AU away, a light-speed signal from Voyager takes ${hrs.toFixed(1)} hours one-way (${roundTrip} hrs round-trip)!`,
        formula: 't = d / c',
      };
    }
    case 'mars': {
      const vEsc = earthEscapeVelocityKms();
      const days = hohmannTransferDays(1.0, 1.524);
      return {
        headline: `Earth escape velocity: ${vEsc.toFixed(2)} km/s. A Hohmann transfer orbit to Mars takes ${days} days.`,
        formula: 'vₑₛ꜀ = √(2GM/R)  ·  T = π√(a³/GM☉)',
      };
    }
    case 'blackhole': {
      const sgrAKm = (schwarzschildRadiusKm(PHYSICS.M_SGR_A) / 1e6).toFixed(1);
      const earthMm = schwarzschildRadiusMm(PHYSICS.M_EARTH).toFixed(2);
      return {
        headline: `Sagittarius A* event horizon radius: ~${sgrAKm} million km. Earth's Schwarzschild radius: just ${earthMm} mm!`,
        formula: 'rₛ = 2GM / c²',
      };
    }
  }
}

export type CosmicBodyKey = 'earth' | 'sun' | 'sgrA';

export function getEventHorizonComparison(body: CosmicBodyKey): {
  label: string;
  massDisplay: string;
  radiusDisplay: string;
  comparisonNote: string;
} {
  if (body === 'earth') {
    const mm = schwarzschildRadiusMm(PHYSICS.M_EARTH);
    return {
      label: 'Planet Earth',
      massDisplay: '5.97 × 10²⁴ kg',
      radiusDisplay: `${mm.toFixed(2)} mm`,
      comparisonNote: 'Smaller than a glass marble — crush Earth to this size and light cannot escape.',
    };
  }
  if (body === 'sun') {
    const km = (schwarzschildRadiusMeters(PHYSICS.M_SUN) / 1000).toFixed(2);
    return {
      label: 'The Sun (Chief Justice Sol)',
      massDisplay: '1.99 × 10³⁰ kg',
      radiusDisplay: `${km} km`,
      comparisonNote: 'Roughly the radius of a small city district.',
    };
  }
  const millionKm = (schwarzschildRadiusKm(PHYSICS.M_SGR_A) / 1e6).toFixed(1);
  return {
    label: 'Sagittarius A* (Juror #3)',
    massDisplay: '4.15 million M☉',
    radiusDisplay: `${millionKm} million km`,
    comparisonNote: 'Over 17× the radius of our Sun — big enough to swallow Mercury with room to spare.',
  };
}

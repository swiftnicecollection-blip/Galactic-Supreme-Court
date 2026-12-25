import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PHYSICS,
  debrisKineticEnergyMJ,
  earthEscapeVelocityKms,
  gravitationalTimeDilation,
  hohmannTransferDays,
  orbitalVelocityKms,
  schwarzschildRadiusKm,
  schwarzschildRadiusMm,
  voyagerLightDelayHours,
} from './physics';

test('LEO orbital velocity at 500km is ~7.62 km/s (7.616 km/s exact)', () => {
  assert.equal(orbitalVelocityKms(500), 7.62);
});

test('100g bolt kinetic energy at 7.61 km/s is ~2.90 MJ', () => {
  assert.equal(debrisKineticEnergyMJ(0.1, 7.61), 2.9);
});

test('Voyager 165 AU one-way light delay is ~22.9 hours', () => {
  assert.equal(voyagerLightDelayHours(165), 22.9);
});

test('Earth escape velocity is ~11.19 km/s', () => {
  assert.equal(earthEscapeVelocityKms(), 11.19);
});

test('Earth to Mars Hohmann transfer duration is ~259 days', () => {
  assert.equal(hohmannTransferDays(1.0, 1.524), 259);
});

test('Sagittarius A* Schwarzschild radius is ~12.3 million km', () => {
  const km = schwarzschildRadiusKm(PHYSICS.M_SGR_A);
  assert.ok(km >= 12_200_000 && km <= 12_400_000, `Expected ~12.3M km, got ${km}`);
});

test('Earth Schwarzschild radius is ~8.87 mm', () => {
  assert.equal(schwarzschildRadiusMm(PHYSICS.M_EARTH), 8.87);
});

test('Gravitational time dilation grows above 1 near event horizon', () => {
  assert.ok(gravitationalTimeDilation(1.5) > gravitationalTimeDilation(5));
  assert.ok(gravitationalTimeDilation(100) >= 1.0);
});

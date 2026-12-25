import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceAfterReaction,
  applyCrossExamination,
  applyEvidenceCard,
  clamp,
  computeSurvivalScore,
  createInitialState,
  dismissCrossExamReaction,
  resetTrialState,
  resolveEnding,
} from './engine';

test('clamp keeps juror moods within 0..100', () => {
  assert.equal(clamp(-25), 0);
  assert.equal(clamp(42), 42);
  assert.equal(clamp(150), 100);
});

test('computeSurvivalScore applies 0.35 / 0.35 / 0.30 weights', () => {
  assert.equal(computeSurvivalScore({ jupiter: 50, pluto: 50, blackhole: 50 }), 50);
  assert.equal(computeSurvivalScore({ jupiter: 100, pluto: 100, blackhole: 100 }), 100);
  assert.equal(computeSurvivalScore({ jupiter: 100, pluto: 0, blackhole: 0 }), 35);
  assert.equal(computeSurvivalScore({ jupiter: 0, pluto: 0, blackhole: 100 }), 30);
});

test('resolveEnding maps all 4 score thresholds accurately', () => {
  assert.equal(resolveEnding(100).id, 'acquittal');
  assert.equal(resolveEnding(85).id, 'acquittal');
  assert.equal(resolveEnding(84).id, 'probation');
  assert.equal(resolveEnding(60).id, 'probation');
  assert.equal(resolveEnding(59).id, 'service');
  assert.equal(resolveEnding(35).id, 'service');
  assert.equal(resolveEnding(34).id, 'vaporized');
  assert.equal(resolveEnding(0).id, 'vaporized');
});

test('cross-examination bonus triggers only once per round', () => {
  const start = createInitialState(true);
  const afterFirst = applyCrossExamination(start);
  assert.equal(afterFirst.crossExamCount, 1);
  assert.equal(afterFirst.crossExaminedThisRound, true);
  assert.equal(afterFirst.moods.jupiter, 60);
  assert.equal(afterFirst.reaction?.banner, 'HOLD IT!');

  const dismissed = dismissCrossExamReaction(afterFirst);
  const afterSecond = applyCrossExamination(dismissed);
  assert.equal(afterSecond.crossExamCount, 1);
  assert.equal(afterSecond.moods.jupiter, 60);
});

test('playing all 4 counts transitions to VERDICT and tracks best card', () => {
  let state = createInitialState(true);
  for (let i = 0; i < 4; i += 1) {
    state = applyCrossExamination(state);
    state = dismissCrossExamReaction(state);
    state = applyEvidenceCard(state, 0);
    assert.equal(state.screen, 'REACTION');
    state = advanceAfterReaction(state);
  }
  assert.equal(state.screen, 'VERDICT');
  assert.equal(state.crossExamCount, 4);
  assert.equal(state.playedCards.length, 4);
  assert.ok(state.bestCard.netDelta > 0);
  assert.equal(computeSurvivalScore(state.moods), 100);
});

test('resetTrialState cleanly restores defaults while preserving mute preference', () => {
  let state = createInitialState(true);
  state.muted = true;
  state = applyCrossExamination(state);
  state = dismissCrossExamReaction(state);
  state = applyEvidenceCard(state, 2);

  const reset = resetTrialState(state, 'TRIAL');
  assert.equal(reset.screen, 'TRIAL');
  assert.equal(reset.roundIndex, 0);
  assert.equal(reset.crossExamCount, 0);
  assert.deepEqual(reset.moods, { jupiter: 50, pluto: 50, blackhole: 50 });
  assert.equal(reset.muted, true);
  assert.equal(reset.playedCards.length, 0);
});

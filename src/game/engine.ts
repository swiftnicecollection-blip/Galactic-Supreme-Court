import { CASE_DATA } from './cases';
import type {
  CaseDataset,
  EvidenceCard,
  GameState,
  JurorMoods,
  ObjectionBanner,
  PersistedStats,
  SaturnMood,
  VerdictEnding,
} from './types';

const STORAGE_KEY = 'galactic_supreme_court_stats_v1';

export function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, value));
}

export function applyDeltas(current: JurorMoods, deltas: JurorMoods): JurorMoods {
  return {
    jupiter: clamp(current.jupiter + deltas.jupiter),
    pluto: clamp(current.pluto + deltas.pluto),
    blackhole: clamp(current.blackhole + deltas.blackhole),
  };
}

export function sumDeltas(deltas: JurorMoods): number {
  return deltas.jupiter + deltas.pluto + deltas.blackhole;
}

/** Weighted Earth Survival Score (0–100 integer). */
export function computeSurvivalScore(
  moods: JurorMoods,
  weights: JurorMoods = CASE_DATA.jurorWeights,
): number {
  return Math.round(
    moods.jupiter * weights.jupiter +
      moods.pluto * weights.pluto +
      moods.blackhole * weights.blackhole,
  );
}

/** Resolve one of the 4 endings from the survival score. */
export function resolveEnding(
  score: number,
  dataset: CaseDataset = CASE_DATA,
): VerdictEnding {
  const sorted = [...dataset.endings].sort((a, b) => b.min - a.min);
  return sorted.find((ending) => score >= ending.min) ?? sorted[sorted.length - 1];
}

export function getBannerColor(banner: ObjectionBanner): string {
  switch (banner) {
    case 'OBJECTION!':
      return '#FF2A54';
    case 'HOLD IT!':
      return '#00F0FF';
    case 'SUSTAINED!':
      return '#FFD166';
    case 'OVERRULED!':
      return '#FF9F1C';
  }
}

export function getSaturnMoodForCard(card: EvidenceCard): SaturnMood {
  if (card.banner === 'OVERRULED!') return 'angry';
  if (card.banner === 'OBJECTION!') return 'shocked';
  if (card.type === 'SCIENCE') return 'impressed';
  return 'shocked';
}

export function createInitialState(
  startAtTrial = false,
  dataset: CaseDataset = CASE_DATA,
): GameState {
  return {
    screen: startAtTrial ? 'TRIAL' : 'TITLE',
    roundIndex: 0,
    moods: { ...dataset.startingMood },
    crossExaminedThisRound: false,
    crossExamCount: 0,
    bestCard: { label: '', type: null, netDelta: -999 },
    playedCards: [],
    isAnimating: false,
    paused: false,
    muted: false,
    physicsLabOpen: false,
    saturnMood: 'angry',
    reaction: null,
  };
}

/** Apply the round's one-time Cross-Examination keyword bonus. */
export function applyCrossExamination(
  state: GameState,
  dataset: CaseDataset = CASE_DATA,
): GameState {
  if (state.screen !== 'TRIAL' || state.crossExaminedThisRound || state.isAnimating) {
    return state;
  }
  const currentCount = dataset.counts[state.roundIndex];
  if (!currentCount) return state;

  const deltas = currentCount.crossExamineBonus;
  return {
    ...state,
    moods: applyDeltas(state.moods, deltas),
    crossExaminedThisRound: true,
    crossExamCount: state.crossExamCount + 1,
    isAnimating: true,
    saturnMood: 'shocked',
    reaction: {
      kind: 'cross-exam',
      banner: 'HOLD IT!',
      speaker: 'defense',
      speakerLabel: 'DEFENSE COUNSEL (EARTH)',
      text: currentCount.crossExamineRetort,
      subReply: `Hypocrisy exposed! Jury awards +${deltas.jupiter} Jupiter · +${deltas.pluto} Pluto · +${deltas.blackhole} Sgr A*.`,
      deltas,
      bannerColor: getBannerColor('HOLD IT!'),
    },
  };
}

/** Apply an Evidence Card selection and transition into the REACTION state. */
export function applyEvidenceCard(
  state: GameState,
  cardIndex: number,
  dataset: CaseDataset = CASE_DATA,
): GameState {
  if (state.screen !== 'TRIAL' || state.isAnimating) {
    return state;
  }
  const currentCount = dataset.counts[state.roundIndex];
  const card = currentCount?.cards[cardIndex];
  if (!currentCount || !card) return state;

  const netDelta = sumDeltas(card.deltas);
  const bestCard =
    netDelta > state.bestCard.netDelta
      ? { label: card.label, type: card.type, netDelta }
      : state.bestCard;

  return {
    ...state,
    screen: 'REACTION',
    moods: applyDeltas(state.moods, card.deltas),
    bestCard,
    playedCards: [
      ...state.playedCards,
      { countId: currentCount.id, label: card.label, type: card.type, netDelta },
    ],
    isAnimating: true,
    saturnMood: getSaturnMoodForCard(card),
    reaction: {
      kind: 'card',
      banner: card.banner,
      speaker: 'saturn',
      speakerLabel: 'COUNSELOR SATURN',
      text: card.saturnReply,
      deltas: card.deltas,
      bannerColor: getBannerColor(card.banner),
    },
  };
}

/** Dismiss a cross-examination bonus beat back to the active round. */
export function dismissCrossExamReaction(state: GameState): GameState {
  if (state.reaction?.kind !== 'cross-exam') return state;
  return {
    ...state,
    isAnimating: false,
    reaction: null,
    saturnMood: 'neutral',
  };
}

/** Advance from REACTION to the next Count, or to VERDICT after Count 4. */
export function advanceAfterReaction(
  state: GameState,
  dataset: CaseDataset = CASE_DATA,
): GameState {
  if (state.reaction?.kind === 'cross-exam') {
    return dismissCrossExamReaction(state);
  }
  if (state.screen !== 'REACTION') return state;

  const nextIndex = state.roundIndex + 1;
  if (nextIndex >= dataset.counts.length) {
    return {
      ...state,
      screen: 'VERDICT',
      isAnimating: false,
      reaction: null,
      physicsLabOpen: false,
    };
  }

  return {
    ...state,
    screen: 'TRIAL',
    roundIndex: nextIndex,
    crossExaminedThisRound: false,
    isAnimating: false,
    reaction: null,
    saturnMood: 'angry',
  };
}

/** Pure deterministic replay reset (keeps user mute preference). */
export function resetTrialState(
  previous: GameState,
  targetScreen: 'TITLE' | 'TRIAL' = 'TRIAL',
  dataset: CaseDataset = CASE_DATA,
): GameState {
  return {
    ...createInitialState(targetScreen === 'TRIAL', dataset),
    screen: targetScreen,
    muted: previous.muted,
  };
}

export function getJurorMoodLabel(score: number): string {
  if (score >= 85) return 'Delighted';
  if (score >= 65) return 'Swayed';
  if (score >= 45) return 'Undecided';
  if (score >= 25) return 'Skeptical';
  return 'Hostile';
}

export function loadPersistedStats(): PersistedStats {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { bestScore: 0, unlockedEndings: [], trialsCompleted: 0 };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { bestScore: 0, unlockedEndings: [], trialsCompleted: 0 };
    const parsed = JSON.parse(raw) as Partial<PersistedStats>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      unlockedEndings: Array.isArray(parsed.unlockedEndings) ? parsed.unlockedEndings : [],
      trialsCompleted: typeof parsed.trialsCompleted === 'number' ? parsed.trialsCompleted : 0,
    };
  } catch {
    return { bestScore: 0, unlockedEndings: [], trialsCompleted: 0 };
  }
}

export function saveTrialResult(score: number, endingId: string): PersistedStats {
  const prev = loadPersistedStats();
  const next: PersistedStats = {
    bestScore: Math.max(prev.bestScore, score),
    unlockedEndings: prev.unlockedEndings.includes(endingId)
      ? prev.unlockedEndings
      : [...prev.unlockedEndings, endingId],
    trialsCompleted: prev.trialsCompleted + 1,
  };
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage quota or sandbox errors
  }
  return next;
}

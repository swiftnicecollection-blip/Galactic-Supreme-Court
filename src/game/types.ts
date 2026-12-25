export type GameScreen = 'TITLE' | 'INTRO' | 'TRIAL' | 'REACTION' | 'VERDICT';

export type JurorId = 'jupiter' | 'pluto' | 'blackhole';

export type CardType = 'SCIENCE' | 'CULTURE' | 'WILDCARD';

export type ObjectionBanner = 'OBJECTION!' | 'HOLD IT!' | 'SUSTAINED!' | 'OVERRULED!';

export type SaturnMood = 'neutral' | 'angry' | 'shocked' | 'impressed';

export type SpeakerId = 'saturn' | 'sol' | 'defense' | 'system';

export type FormulaKey = 'debris' | 'voyager' | 'mars' | 'blackhole';

export interface JurorMoods {
  jupiter: number;
  pluto: number;
  blackhole: number;
}

export interface EvidenceCard {
  type: CardType;
  label: string;
  text: string;
  banner: ObjectionBanner;
  saturnReply: string;
  deltas: JurorMoods;
}

export interface TrialCount {
  id: number;
  code: string;
  title: string;
  chargeText: string;
  crossExamineWord: string;
  crossExamineRetort: string;
  crossExamineBonus: JurorMoods;
  scienceBadge: string;
  formulaKey: FormulaKey;
  cards: [EvidenceCard, EvidenceCard, EvidenceCard];
}

export interface VerdictEnding {
  min: number;
  id: 'acquittal' | 'probation' | 'service' | 'vaporized';
  stamp: string;
  title: string;
  color: string;
  verdictText: string;
}

export interface CaseDataset {
  title: string;
  caseNumber: string;
  startingMood: JurorMoods;
  jurorWeights: JurorMoods;
  counts: TrialCount[];
  endings: VerdictEnding[];
}

export interface BestCardRecord {
  label: string;
  type: CardType | null;
  netDelta: number;
}

export interface JurorDeltaEvent {
  id: number;
  juror: JurorId;
  value: number;
}

export interface ReactionState {
  kind: 'card' | 'cross-exam';
  banner: ObjectionBanner;
  speaker: SpeakerId;
  speakerLabel: string;
  text: string;
  subReply?: string;
  deltas: JurorMoods;
  bannerColor: string;
}

export interface GameState {
  screen: GameScreen;
  roundIndex: number;
  moods: JurorMoods;
  crossExaminedThisRound: boolean;
  crossExamCount: number;
  bestCard: BestCardRecord;
  playedCards: Array<{ countId: number; label: string; type: CardType; netDelta: number }>;
  isAnimating: boolean;
  paused: boolean;
  muted: boolean;
  physicsLabOpen: boolean;
  saturnMood: SaturnMood;
  reaction: ReactionState | null;
}

export interface PersistedStats {
  bestScore: number;
  unlockedEndings: string[];
  trialsCompleted: number;
}

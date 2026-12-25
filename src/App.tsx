import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  FlaskConical,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Home,
} from 'lucide-react';
import {
  JurorAvatar,
  OrbitalCourtSeal,
  SaturnCharacter,
  SunJudgeCharacter,
} from './components/Characters';
import { DialogueBox } from './components/DialogueBox';
import { PhysicsLabDrawer } from './components/PhysicsLabDrawer';
import { StarfieldCanvas, type StarfieldHandle } from './components/StarfieldCanvas';
import { VerdictScreen } from './components/VerdictScreen';
import { CASE_DATA, JUROR_META, OPENING_LINES } from './game/cases';
import {
  advanceAfterReaction,
  applyCrossExamination,
  applyEvidenceCard,
  computeSurvivalScore,
  createInitialState,
  dismissCrossExamReaction,
  getJurorMoodLabel,
  loadPersistedStats,
  resetTrialState,
  resolveEnding,
  saveTrialResult,
} from './game/engine';
import { getLiveScienceBadge } from './game/physics';
import { soundEngine } from './game/sound';
import type {
  CardType,
  GameState,
  JurorDeltaEvent,
  JurorId,
  JurorMoods,
  PersistedStats,
} from './game/types';

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

function getCardStyle(type: CardType): {
  borderClass: string;
  tagColor: string;
  label: string;
} {
  if (type === 'SCIENCE') {
    return {
      borderClass: 'evidence-card-science',
      tagColor: 'text-cyan-300',
      label: 'Science Defense',
    };
  }
  if (type === 'CULTURE') {
    return {
      borderClass: 'evidence-card-culture',
      tagColor: 'text-amber-300',
      label: 'Culture / Humor',
    };
  }
  return {
    borderClass: 'evidence-card-wildcard',
    tagColor: 'text-rose-400',
    label: 'Wildcard Bluff',
  };
}

export default function App() {
  const [state, setState] = useState<GameState>(() => createInitialState(shouldAutostart()));
  const [introStep, setIntroStep] = useState(0);
  const [gavelSlamming, setGavelSlamming] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [saturnSpeaking, setSaturnSpeaking] = useState(false);
  const [deltaPopups, setDeltaPopups] = useState<JurorDeltaEvent[]>([]);
  const [showBanner, setShowBanner] = useState(false);
  const [persistedStats, setPersistedStats] = useState<PersistedStats>(() => loadPersistedStats());
  const [ghostScore, setGhostScore] = useState(50);

  const starfieldRef = useRef<StarfieldHandle | null>(null);
  const popupSeqRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const scheduleTimeout = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const currentCount = CASE_DATA.counts[state.roundIndex];
  const survivalScore = computeSurvivalScore(state.moods);

  // Sync trailing ghost bar gently after score updates
  useEffect(() => {
    const id = window.setTimeout(() => {
      setGhostScore(survivalScore);
    }, 360);
    return () => window.clearTimeout(id);
  }, [survivalScore]);

  // Mirror state machine to document.body.dataset.state for testability
  useEffect(() => {
    const bodyState = state.paused
      ? 'paused'
      : state.screen === 'TITLE'
        ? 'title'
        : state.screen === 'VERDICT'
          ? 'gameover'
          : 'playing';
    document.body.dataset.state = bodyState;
  }, [state.screen, state.paused]);

  const triggerShake = useCallback(
    (duration = 260) => {
      setShaking(false);
      window.requestAnimationFrame(() => {
        setShaking(true);
        scheduleTimeout(() => setShaking(false), duration);
      });
    },
    [scheduleTimeout],
  );

  const triggerGavelBeat = useCallback(() => {
    soundEngine.playGavel();
    setGavelSlamming(false);
    window.requestAnimationFrame(() => {
      setGavelSlamming(true);
      scheduleTimeout(() => setGavelSlamming(false), 620);
    });
    triggerShake(220);
  }, [scheduleTimeout, triggerShake]);

  const spawnJurorPopups = useCallback(
    (deltas: JurorMoods) => {
      const entries: JurorDeltaEvent[] = [];
      (['jupiter', 'pluto', 'blackhole'] as JurorId[]).forEach((juror) => {
        if (deltas[juror] !== 0) {
          popupSeqRef.current += 1;
          entries.push({ id: popupSeqRef.current, juror, value: deltas[juror] });
        }
      });
      if (entries.length === 0) return;

      setDeltaPopups((prev) => [...prev, ...entries]);
      scheduleTimeout(() => {
        const ids = new Set(entries.map((e) => e.id));
        setDeltaPopups((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 1150);
    },
    [scheduleTimeout],
  );

  const flashBanner = useCallback(() => {
    setShowBanner(true);
    scheduleTimeout(() => {
      setShowBanner(false);
    }, 950);
  }, [scheduleTimeout]);

  const handleToggleMute = useCallback(() => {
    soundEngine.unlock();
    setState((prev) => {
      const nextMuted = !prev.muted;
      soundEngine.setMuted(nextMuted);
      return { ...prev, muted: nextMuted };
    });
  }, []);

  const handleEnterCourtroom = useCallback(() => {
    soundEngine.unlock();
    soundEngine.setMuted(state.muted);
    soundEngine.playEnterChime();
    setIntroStep(0);
    setState((prev) => ({
      ...createInitialState(false),
      screen: 'INTRO',
      muted: prev.muted,
    }));
    scheduleTimeout(() => {
      triggerGavelBeat();
    }, 90);
  }, [scheduleTimeout, state.muted, triggerGavelBeat]);

  const handleBeginTrial = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playGavel();
    setState((prev) => ({
      ...prev,
      screen: 'TRIAL',
      roundIndex: 0,
      crossExaminedThisRound: false,
      saturnMood: 'angry',
      reaction: null,
      isAnimating: false,
    }));
    triggerShake(180);
  }, [triggerShake]);

  const handleCrossExamine = useCallback(() => {
    soundEngine.unlock();
    setState((prev) => {
      const next = applyCrossExamination(prev);
      if (next === prev || !next.reaction) return prev;
      soundEngine.playObjection('HOLD IT!');
      starfieldRef.current?.spawnBurst(0.5, 0.42, next.reaction.bannerColor, 28);
      spawnJurorPopups(next.reaction.deltas);
      triggerShake(240);
      flashBanner();
      return next;
    });
  }, [flashBanner, spawnJurorPopups, triggerShake]);

  const handlePlayCard = useCallback(
    (cardIndex: number) => {
      soundEngine.unlock();
      setState((prev) => {
        const next = applyEvidenceCard(prev, cardIndex);
        if (next === prev || !next.reaction) return prev;
        soundEngine.playObjection(next.reaction.banner);
        starfieldRef.current?.spawnBurst(0.5, 0.44, next.reaction.bannerColor, 28);
        spawnJurorPopups(next.reaction.deltas);
        triggerShake(260);
        flashBanner();
        return next;
      });
    },
    [flashBanner, spawnJurorPopups, triggerShake],
  );

  const handleAdvanceReaction = useCallback(() => {
    soundEngine.unlock();
    setShowBanner(false);
    setState((prev) => {
      if (prev.reaction?.kind === 'cross-exam') {
        return dismissCrossExamReaction(prev);
      }
      const next = advanceAfterReaction(prev);
      if (next.screen === 'VERDICT') {
        const finalScore = computeSurvivalScore(next.moods);
        const ending = resolveEnding(finalScore);
        const updated = saveTrialResult(finalScore, ending.id);
        setPersistedStats(updated);
        scheduleTimeout(() => {
          soundEngine.playGavel();
          soundEngine.playVerdict(ending.id);
          starfieldRef.current?.spawnBurst(0.5, 0.35, ending.color, 34);
        }, 120);
      } else if (next.roundIndex !== prev.roundIndex) {
        soundEngine.playGavel();
      }
      return next;
    });
  }, [scheduleTimeout]);

  const handleReplay = useCallback(() => {
    soundEngine.unlock();
    setShowBanner(false);
    setDeltaPopups([]);
    setState((prev) => resetTrialState(prev, 'TRIAL'));
    triggerGavelBeat();
  }, [triggerGavelBeat]);

  const handleReturnTitle = useCallback(() => {
    setShowBanner(false);
    setDeltaPopups([]);
    setState((prev) => resetTrialState(prev, 'TITLE'));
  }, []);

  const handleTogglePause = useCallback(() => {
    setState((prev) => {
      if (prev.screen === 'TITLE' || prev.screen === 'VERDICT') return prev;
      if (prev.physicsLabOpen) return { ...prev, physicsLabOpen: false };
      return { ...prev, paused: !prev.paused };
    });
  }, []);

  const handleTogglePhysicsLab = useCallback(() => {
    setState((prev) => ({
      ...prev,
      physicsLabOpen: !prev.physicsLabOpen,
      paused: false,
    }));
  }, []);

  // Global keyboard shortcuts (Enter/Space start/advance, 1-3 cards, M mute, L lab, Esc/P pause)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInput = target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      if (isInput) return;

      const key = event.key.toLowerCase();

      if (key === 'm') {
        handleToggleMute();
        return;
      }

      if (key === 'l' && (state.screen === 'TRIAL' || state.screen === 'REACTION')) {
        handleTogglePhysicsLab();
        return;
      }

      if (key === 'escape' || key === 'p') {
        if (state.screen === 'TRIAL' || state.screen === 'REACTION' || state.screen === 'INTRO') {
          event.preventDefault();
          handleTogglePause();
        }
        return;
      }

      if (state.paused || state.physicsLabOpen) return;

      if (state.screen === 'TITLE' && (key === 'enter' || key === ' ')) {
        event.preventDefault();
        handleEnterCourtroom();
        return;
      }

      if (state.screen === 'INTRO' && (key === 'enter' || key === ' ')) {
        event.preventDefault();
        if (introStep < OPENING_LINES.length - 1) {
          setIntroStep((s) => s + 1);
          triggerGavelBeat();
        } else {
          handleBeginTrial();
        }
        return;
      }

      if (state.screen === 'TRIAL' && !state.isAnimating) {
        if (key === '1' || key === '2' || key === '3') {
          event.preventDefault();
          handlePlayCard(Number(key) - 1);
        }
        return;
      }

      if (
        (state.screen === 'REACTION' || state.reaction?.kind === 'cross-exam') &&
        (key === 'enter' || key === ' ')
      ) {
        event.preventDefault();
        handleAdvanceReaction();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleAdvanceReaction,
    handleBeginTrial,
    handleEnterCourtroom,
    handlePlayCard,
    handleToggleMute,
    handleTogglePause,
    handleTogglePhysicsLab,
    introStep,
    state.isAnimating,
    state.paused,
    state.physicsLabOpen,
    state.reaction?.kind,
    state.screen,
    triggerGavelBeat,
  ]);

  const scienceBadge = currentCount ? getLiveScienceBadge(currentCount.formulaKey) : null;
  const sgrAMaxed = state.moods.blackhole >= 100;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#070913] text-slate-100">
      {/* Persistent background parallax starfield + particle bursts */}
      <StarfieldCanvas ref={starfieldRef} />

      {/* Screen-shake container for courtroom beats */}
      <div className={`relative z-10 min-h-screen flex flex-col ${shaking ? 'animate-screen-shake' : ''}`}>
        {/* ───────── SCREEN 1: TITLE / LANDING ───────── */}
        {state.screen === 'TITLE' && (
          <main className="flex-1 flex flex-col items-center justify-between px-6 py-10 sm:py-14">
            <div className="w-full max-w-4xl flex items-center justify-between text-xs font-mono-tech text-slate-400">
              <span>{CASE_DATA.caseNumber}</span>
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={state.muted ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/12 text-slate-300 hover:text-white hover:bg-white/8 transition-colors"
              >
                {state.muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{state.muted ? 'Muted' : 'Sound On'}</span>
              </button>
            </div>

            <div className="my-auto flex flex-col items-center text-center max-w-2xl py-6">
              <OrbitalCourtSeal />

              <p className="mt-6 font-mono-tech text-xs tracking-[0.22em] text-cyan-300/90 uppercase">
                Orbital Tribunal Docket
              </p>

              <h1
                className="mt-2 font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.05] text-slate-50"
                style={{ textWrap: 'balance' }}
              >
                Galactic Supreme Court
              </h1>

              <p className="mt-2.5 font-display font-semibold text-xl sm:text-2xl text-amber-300">
                The Cosmos v. Planet Earth
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-lg leading-relaxed">
                You are Earth&apos;s last defense lawyer. Convince Jupiter, Pluto, and a Black Hole to spare humanity.
              </p>

              <div className="mt-8 flex flex-col items-center gap-3">
                <button
                  type="button"
                  data-start="true"
                  onClick={handleEnterCourtroom}
                  className="cta-glow inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-display font-extrabold text-base sm:text-lg tracking-wide whitespace-nowrap"
                >
                  Enter Courtroom
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
                {persistedStats.trialsCompleted > 0 && (
                  <p className="font-mono-tech text-xs text-slate-400">
                    Best Survival Score: {persistedStats.bestScore}% · Endings: {persistedStats.unlockedEndings.length}/4
                  </p>
                )}
              </div>
            </div>

            <footer className="text-center font-mono-tech text-[11px] sm:text-xs text-slate-500">
              Enter Start · 1-3 Evidence · L Physics Lab · M Mute · Esc Pause
            </footer>
          </main>
        )}

        {/* ───────── SCREEN 2: OPENING CHARGE INTRO BEAT ───────── */}
        {state.screen === 'INTRO' && (
          <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8">
            <div className="w-full max-w-3xl flex flex-col items-center gap-5 animate-fade-in-up">
              <div className="text-center">
                <p className="font-mono-tech text-xs tracking-[0.2em] text-amber-300/90 uppercase mb-1">
                  {CASE_DATA.caseNumber} · Opening Session
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-100">
                  All Rise for Chief Justice Sol
                </h1>
              </div>

              <div className="relative flex flex-col items-center w-full">
                <SunJudgeCharacter slamming={gavelSlamming} />
                {/* Dark orbital judge bench */}
                <div className="w-full max-w-md h-5 -mt-4 rounded-t-xl bg-gradient-to-b from-slate-700/80 to-slate-900 border-t border-x border-amber-300/30 shadow-[0_-6px_24px_rgba(255,209,102,0.14)]" />
              </div>

              <div className="w-full">
                <DialogueBox
                  typingKey={`intro-${introStep}`}
                  speaker="sol"
                  speakerLabel="CHIEF JUSTICE SOL"
                  text={OPENING_LINES[introStep]}
                  actionSlot={
                    <div className="flex items-center gap-2.5">
                      {introStep < OPENING_LINES.length - 1 ? (
                        <>
                          <button
                            type="button"
                            onClick={handleBeginTrial}
                            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-300 border border-white/12 hover:text-white hover:bg-white/8 transition-colors whitespace-nowrap"
                          >
                            Skip Intro
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setIntroStep(1);
                              triggerGavelBeat();
                            }}
                            className="cta-glow px-5 py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
                          >
                            Next
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={handleBeginTrial}
                          className="cta-glow px-6 py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
                        >
                          Begin Trial
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  }
                />
              </div>
            </div>
          </main>
        )}

        {/* ───────── SCREEN 3 & 4: TRIAL COURTROOM + REACTION ───────── */}
        {(state.screen === 'TRIAL' || state.screen === 'REACTION') && currentCount && (
          <div className="flex-1 flex flex-col justify-between max-w-6xl w-full mx-auto px-3 sm:px-6 py-3 sm:py-4 gap-3 sm:gap-4">
            {/* TOP HUD */}
            <header className="tribunal-panel rounded-2xl px-3.5 py-2.5 sm:px-5 sm:py-3 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Case Progress + Overall Survival Meter */}
                <div className="flex items-center gap-4 flex-1 min-w-[210px]">
                  <div className="shrink-0">
                    <p className="font-mono-tech text-[10px] tracking-widest text-slate-400">
                      {currentCount.code} / {CASE_DATA.counts.length}
                    </p>
                    <p className="font-display font-bold text-sm sm:text-base text-slate-100 leading-tight whitespace-nowrap">
                      {currentCount.title}
                    </p>
                  </div>

                  <div className="flex-1 max-w-xs min-w-[120px]">
                    <div className="flex items-baseline justify-between mb-1">
                      <span className="font-mono-tech text-[10px] tracking-wider text-cyan-300">
                        EARTH SURVIVAL
                      </span>
                      <span
                        className="font-mono-tech text-xs font-bold text-slate-100"
                        data-testid="survival-score"
                      >
                        {survivalScore}%
                      </span>
                    </div>
                    <div className="relative h-2.5 rounded-full bg-white/10 overflow-hidden">
                      {/* Delayed ghost bar */}
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-rose-400/55 transition-all duration-500"
                        style={{ width: `${ghostScore}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 rounded-full transition-all duration-300"
                        style={{
                          width: `${survivalScore}%`,
                          background:
                            survivalScore >= 85
                              ? '#FFD166'
                              : survivalScore >= 60
                                ? '#00F0FF'
                                : survivalScore >= 35
                                  ? '#FF9F1C'
                                  : '#FF2A54',
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Compact utility controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleTogglePhysicsLab}
                    aria-label="Open Physics Formula Lab"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-cyan-400/30 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20 transition-colors whitespace-nowrap"
                  >
                    <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Physics Lab</span>
                    <span className="sm:hidden">Lab</span>
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      handleToggleMute();
                    }}
                    aria-label={state.muted ? 'Unmute audio' : 'Mute audio'}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    {state.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      handleTogglePause();
                    }}
                    aria-label="Pause trial"
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/12 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Pause className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 3-Member Jury Mood Strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2 border-t border-white/10">
                {(['jupiter', 'pluto', 'blackhole'] as JurorId[]).map((id) => {
                  const meta = JUROR_META[id];
                  const mood = state.moods[id];
                  const jurorPopups = deltaPopups.filter((p) => p.juror === id);

                  return (
                    <div
                      key={id}
                      className="relative flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 rounded-xl bg-[#0B1022] border border-white/8 px-2 py-2 sm:px-3 sm:py-2"
                      data-testid={`juror-${id}`}
                    >
                      {/* Floating score delta popups */}
                      {jurorPopups.map((p) => (
                        <span
                          key={p.id}
                          aria-live="polite"
                          className={`pointer-events-none absolute -top-3 right-2 font-mono-tech font-extrabold text-sm sm:text-base animate-float-delta z-20 ${
                            p.value > 0 ? 'text-emerald-300' : 'text-rose-400'
                          }`}
                        >
                          {p.value > 0 ? `+${p.value}` : p.value}
                        </span>
                      ))}

                      <div className="flex items-center justify-between sm:justify-start gap-1.5 shrink-0">
                        <JurorAvatar id={id} size={28} />
                        <span
                          className="sm:hidden font-mono-tech text-[11px] font-bold shrink-0"
                          style={{ color: meta.color }}
                        >
                          {mood}%
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline justify-between gap-1">
                          <span className="text-[11px] sm:text-xs font-semibold text-slate-100 truncate">
                            <span className="hidden sm:inline">{meta.name}</span>
                            <span className="sm:hidden">{id === 'blackhole' ? 'Sgr A*' : meta.name}</span>
                          </span>
                          <span
                            className="hidden sm:inline font-mono-tech text-[11px] font-bold shrink-0"
                            style={{ color: meta.color }}
                          >
                            {mood}%
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{ width: `${mood}%`, backgroundColor: meta.color }}
                          />
                        </div>
                        <p className="hidden sm:block mt-0.5 text-[10px] text-slate-400 truncate">
                          {id === 'blackhole' && sgrAMaxed
                            ? '“500 yrs feels like a tea break.”'
                            : `${meta.role} · ${getJurorMoodLabel(mood)}`}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </header>

            {/* CENTER COURTROOM STAGE */}
            <main className="flex-1 flex flex-col justify-center items-center gap-3 sm:gap-4 relative">
              {/* Angled Objection Stamp Overlay */}
              {showBanner && state.reaction && (
                <div
                  className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center px-4"
                  aria-live="assertive"
                >
                  <div
                    className="px-8 sm:px-12 py-3 sm:py-5 rounded-2xl border-[5px] font-display font-extrabold text-4xl sm:text-7xl tracking-wider uppercase animate-stamp-slam"
                    style={{
                      color: state.reaction.bannerColor,
                      borderColor: state.reaction.bannerColor,
                      backgroundColor: 'rgba(7, 9, 19, 0.90)',
                      boxShadow: `0 0 60px ${state.reaction.bannerColor}66`,
                    }}
                  >
                    {state.reaction.banner}
                  </div>
                </div>
              )}

              {/* Characters Stage */}
              <div className="w-full flex flex-col items-center justify-center relative py-1">
                <div className="flex items-center justify-center gap-4 sm:gap-10">
                  <SaturnCharacter mood={state.saturnMood} speaking={saturnSpeaking} />
                  <div className="hidden md:flex flex-col items-center opacity-90">
                    <SunJudgeCharacter slamming={gavelSlamming || showBanner} compact />
                    <span className="font-mono-tech text-[10px] text-amber-300/80 mt-0.5">
                      Justice Sol
                    </span>
                  </div>
                </div>

                {/* Live Science Fact Badge */}
                {scienceBadge && (
                  <button
                    type="button"
                    onClick={handleTogglePhysicsLab}
                    className="mt-2 max-w-4xl w-full rounded-xl bg-[#0D1630]/95 border border-cyan-400/25 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left hover:border-cyan-300/50 transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-2 min-w-0">
                      <Calculator className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                      <span className="text-xs sm:text-[13px] text-cyan-100 leading-snug">
                        {scienceBadge.headline}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[11px] text-cyan-300/90 shrink-0">
                      {scienceBadge.formula}
                    </span>
                  </button>
                )}
              </div>

              {/* Dialogue Box */}
              <div className="w-full">
                {state.reaction ? (
                  <DialogueBox
                    typingKey={`reaction-${state.roundIndex}-${state.reaction.kind}-${state.reaction.banner}`}
                    speaker={state.reaction.speaker}
                    speakerLabel={state.reaction.speakerLabel}
                    text={state.reaction.text}
                    subReply={state.reaction.subReply}
                    onTypingChange={
                      state.reaction.speaker === 'saturn' ? setSaturnSpeaking : undefined
                    }
                    actionSlot={
                      <button
                        type="button"
                        onClick={handleAdvanceReaction}
                        className="cta-glow px-5 py-2.5 rounded-xl font-display font-bold text-sm inline-flex items-center gap-2 whitespace-nowrap"
                      >
                        {state.reaction.kind === 'cross-exam'
                          ? 'Continue Cross-Exam'
                          : state.roundIndex === CASE_DATA.counts.length - 1
                            ? 'Deliver Verdict'
                            : 'Next Count'}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    }
                  />
                ) : (
                  <DialogueBox
                    typingKey={`count-${currentCount.id}`}
                    speaker="saturn"
                    speakerLabel="COUNSELOR SATURN"
                    text={currentCount.chargeText}
                    crossExamineWord={currentCount.crossExamineWord}
                    crossExamineUsed={state.crossExaminedThisRound}
                    onCrossExamine={handleCrossExamine}
                    onTypingChange={setSaturnSpeaking}
                  />
                )}
              </div>
            </main>

            {/* BOTTOM EVIDENCE CARD HAND */}
            <section aria-label="Evidence cards" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3.5">
                {currentCount.cards.map((card, idx) => {
                  const style = getCardStyle(card.type);
                  const disabled = state.isAnimating || state.screen === 'REACTION';
                  return (
                    <button
                      key={card.label}
                      type="button"
                      disabled={disabled}
                      onClick={() => handlePlayCard(idx)}
                      className={`evidence-card ${style.borderClass} text-left rounded-2xl p-4 sm:p-4.5 flex flex-col justify-between gap-2.5 disabled:opacity-45 disabled:cursor-not-allowed`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-mono-tech text-[11px] font-semibold tracking-wider uppercase ${style.tagColor}`}>
                            {style.label}
                          </span>
                          <span className="font-mono-tech text-[11px] text-slate-400">
                            [{idx + 1}]
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-slate-100 leading-snug">
                          {card.label}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                          {card.text}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* ───────── SCREEN 5: FINAL VERDICT & EXPORT ───────── */}
        {state.screen === 'VERDICT' && (
          <VerdictScreen
            moods={state.moods}
            bestCard={state.bestCard}
            crossExamCount={state.crossExamCount}
            persistedStats={persistedStats}
            onReplay={handleReplay}
            onTitle={handleReturnTitle}
          />
        )}
      </div>

      {/* Interactive Physics Formula Lab Slide-Over Drawer */}
      <PhysicsLabDrawer open={state.physicsLabOpen} onClose={handleTogglePhysicsLab} />

      {/* Pause Modal */}
      {state.paused && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Trial paused"
        >
          <div className="tribunal-panel rounded-2xl w-full max-w-sm p-6 text-center space-y-5 animate-fade-in-up">
            <div>
              <p className="font-mono-tech text-xs text-amber-300 tracking-wider">RECESS CALLED</p>
              <h2 className="font-display text-2xl font-bold text-slate-100 mt-1">Trial Paused</h2>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleTogglePause}
                className="cta-glow w-full py-3 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                Resume Trial
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="w-full py-3 rounded-xl font-display font-semibold text-sm text-slate-100 bg-white/10 border border-white/12 hover:bg-white/16 transition-colors inline-flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Restart Trial
              </button>
              <button
                type="button"
                onClick={handleReturnTitle}
                className="w-full py-3 rounded-xl font-medium text-sm text-slate-300 border border-white/10 hover:text-white hover:bg-white/8 transition-colors inline-flex items-center justify-center gap-2"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                Title Screen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

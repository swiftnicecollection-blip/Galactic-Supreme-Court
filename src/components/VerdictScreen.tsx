import { useState } from 'react';
import { Check, Download, RotateCcw, Home } from 'lucide-react';
import { CASE_DATA, JUROR_META } from '../game/cases';
import { downloadVerdictCertificate } from '../game/certificate';
import { computeSurvivalScore, getJurorMoodLabel, resolveEnding } from '../game/engine';
import type { BestCardRecord, JurorMoods, PersistedStats } from '../game/types';
import { JurorAvatar } from './Characters';

interface VerdictScreenProps {
  moods: JurorMoods;
  bestCard: BestCardRecord;
  crossExamCount: number;
  persistedStats: PersistedStats;
  onReplay: () => void;
  onTitle: () => void;
}

/**
 * Screen 5 — Final Verdict & 1200x630 PNG Certificate Export.
 */
export function VerdictScreen({
  moods,
  bestCard,
  crossExamCount,
  persistedStats,
  onReplay,
  onTitle,
}: VerdictScreenProps) {
  const [downloaded, setDownloaded] = useState(false);
  const survivalScore = computeSurvivalScore(moods);
  const ending = resolveEnding(survivalScore);
  const totalCounts = CASE_DATA.counts.length;

  const handleDownload = () => {
    downloadVerdictCertificate({
      ending,
      survivalScore,
      moods,
      bestCard,
      crossExamCount,
      totalCounts,
    });
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - survivalScore / 100);

  return (
    <main className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-8">
      <section className="tribunal-panel w-full max-w-3xl rounded-3xl p-6 sm:p-9 animate-fade-in-up">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
          <span className="font-mono-tech text-xs tracking-wider text-slate-400">
            {CASE_DATA.caseNumber} · Final Judgment
          </span>
          <span className="font-mono-tech text-xs text-slate-400">
            Endings Discovered: {persistedStats.unlockedEndings.length} / {CASE_DATA.endings.length} · Best: {persistedStats.bestScore}%
          </span>
        </div>

        {/* Verdict stamp & score ring */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-7 items-center">
          <div className="space-y-5 text-center md:text-left">
            <div className="pt-1 pb-1">
              <div
                className="inline-block px-5 py-2.5 rounded-xl border-4 font-display font-extrabold text-xl sm:text-3xl tracking-wide animate-stamp-slam"
                style={{
                  color: ending.color,
                  borderColor: ending.color,
                  backgroundColor: `${ending.color}1A`,
                  boxShadow: `0 0 26px ${ending.color}2A`,
                  transform: 'rotate(-2.5deg)',
                }}
              >
                {ending.stamp}
              </div>
            </div>

            <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-100 leading-tight">
              {ending.title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {ending.verdictText}
            </p>
          </div>

          {/* Animated SVG Score Ring */}
          <div className="flex flex-col items-center justify-center mx-auto">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="12"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke={ending.color}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-extrabold text-4xl text-slate-100 tabular-nums">
                  {survivalScore}%
                </span>
                <span className="font-mono-tech text-[10px] tracking-wider text-slate-400">
                  SURVIVAL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Juror final breakdown */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(['jupiter', 'pluto', 'blackhole'] as const).map((id) => {
            const meta = JUROR_META[id];
            const score = moods[id];
            return (
              <div
                key={id}
                className="rounded-xl bg-[#111831] border border-white/10 p-3.5 flex items-center gap-3"
              >
                <JurorAvatar id={id} size={42} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-100 truncate">{meta.name}</span>
                    <span className="font-mono-tech text-sm font-bold" style={{ color: meta.color }}>
                      {score}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${score}%`, backgroundColor: meta.color }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {getJurorMoodLabel(score)} · Weight {meta.weightLabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Best Card & Cross-Exam Summary */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#111831] border border-white/10 px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] text-slate-400">Best Evidence Played</p>
              <p className="text-sm sm:text-base font-bold text-cyan-300">
                {bestCard.label || 'None'}
              </p>
            </div>
            <span className="font-mono-tech text-sm font-bold text-emerald-300">
              {bestCard.netDelta >= 0 ? `+${bestCard.netDelta}` : bestCard.netDelta}
            </span>
          </div>

          <div className="rounded-xl bg-[#111831] border border-white/10 px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <p className="font-mono-tech text-[11px] text-slate-400">Cross-Examinations Caught</p>
              <p className="text-sm sm:text-base font-bold text-amber-300">
                {crossExamCount} / {totalCounts}
              </p>
            </div>
            <span className="text-xs text-slate-400">
              {crossExamCount === totalCounts ? 'Perfect eye' : 'Replay for bonus'}
            </span>
          </div>
        </div>

        {/* Primary actions */}
        <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="cta-glow flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-sm sm:text-base whitespace-nowrap"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Certificate Saved!
              </>
            ) : (
              <>
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Verdict Certificate
              </>
            )}
          </button>

          <button
            type="button"
            data-start="true"
            onClick={onReplay}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-display font-bold text-sm sm:text-base bg-white/10 text-slate-100 border border-white/15 hover:bg-white/16 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Replay Appeal
          </button>

          <button
            type="button"
            onClick={onTitle}
            aria-label="Return to title screen"
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl font-medium text-sm text-slate-300 border border-white/10 hover:text-white hover:bg-white/8 transition-colors whitespace-nowrap"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span className="sm:hidden">Title</span>
          </button>
        </div>
      </section>
    </main>
  );
}

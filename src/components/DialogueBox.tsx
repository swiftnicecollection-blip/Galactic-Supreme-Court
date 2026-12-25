import { useEffect, useRef, useState } from 'react';
import { soundEngine } from '../game/sound';
import type { SpeakerId } from '../game/types';

interface DialogueBoxProps {
  speaker: SpeakerId;
  speakerLabel: string;
  text: string;
  subReply?: string;
  crossExamineWord?: string;
  crossExamineUsed?: boolean;
  onCrossExamine?: () => void;
  onTypingChange?: (isTyping: boolean) => void;
  typingKey: string;
  actionSlot?: React.ReactNode;
}

/**
 * Typewriter courtroom dialogue box with speaker-pitched audio blips
 * and an interactive Cross-Examination keyword button embedded in text.
 */
export function DialogueBox({
  speaker,
  speakerLabel,
  text,
  subReply,
  crossExamineWord,
  crossExamineUsed = false,
  onCrossExamine,
  onTypingChange,
  typingKey,
  actionSlot,
}: DialogueBoxProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const timerRef = useRef<number | null>(null);
  const onTypingRef = useRef(onTypingChange);
  onTypingRef.current = onTypingChange;

  const isComplete = visibleChars >= text.length;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisibleChars(text.length);
      onTypingRef.current?.(false);
      return;
    }

    setVisibleChars(0);
    onTypingRef.current?.(true);
    let count = 0;

    const tick = () => {
      count += 2;
      if (count >= text.length) {
        setVisibleChars(text.length);
        onTypingRef.current?.(false);
        return;
      }
      setVisibleChars(count);
      if (text[count - 1]?.trim()) {
        soundEngine.playBlip(speaker);
      }
      timerRef.current = window.setTimeout(tick, 22);
    };

    timerRef.current = window.setTimeout(tick, 30);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [text, speaker, typingKey]);

  const finishTypingNow = () => {
    if (!isComplete) {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      setVisibleChars(text.length);
      onTypingRef.current?.(false);
    }
  };

  const speakerAccent =
    speaker === 'sol'
      ? 'text-amber-300'
      : speaker === 'defense'
        ? 'text-cyan-300'
        : speaker === 'saturn'
          ? 'text-orange-300'
          : 'text-slate-300';

  const displayedText = text.slice(0, visibleChars);

  const renderInteractiveText = () => {
    if (!crossExamineWord || !onCrossExamine || crossExamineUsed) {
      return <span>{displayedText}</span>;
    }

    const lowerFull = text.toLowerCase();
    const lowerWord = crossExamineWord.toLowerCase();
    const matchIndex = lowerFull.indexOf(lowerWord);

    if (matchIndex === -1 || visibleChars <= matchIndex) {
      return <span>{displayedText}</span>;
    }

    const before = displayedText.slice(0, matchIndex);
    const wordEnd = matchIndex + crossExamineWord.length;
    const revealedWord = displayedText.slice(matchIndex, Math.min(visibleChars, wordEnd));
    const after = visibleChars > wordEnd ? displayedText.slice(wordEnd) : '';
    const isWordReady = visibleChars >= wordEnd;

    return (
      <>
        <span>{before}</span>
        {isWordReady ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onCrossExamine();
            }}
            className="cross-exam-keyword font-semibold inline"
            title="Click to cross-examine Saturn's claim!"
            aria-label={`Cross-examine phrase: ${crossExamineWord}`}
          >
            {revealedWord}
          </button>
        ) : (
          <span className="text-amber-200">{revealedWord}</span>
        )}
        <span>{after}</span>
      </>
    );
  };

  return (
    <div
      className="tribunal-panel rounded-2xl px-5 py-4 sm:px-6 sm:py-5 cursor-pointer select-text"
      onClick={finishTypingNow}
      data-testid="dialogue-box"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className={`font-mono-tech text-xs font-semibold tracking-wider uppercase ${speakerAccent}`}>
          {speakerLabel}
        </span>
        {crossExamineWord && !crossExamineUsed && (
          <span className="font-mono-tech text-[11px] text-amber-200/80">
            Tip: Click the highlighted phrase to cross-examine
          </span>
        )}
        {crossExamineUsed && !subReply && (
          <span className="font-mono-tech text-[11px] text-cyan-300">
            Cross-examination bonus claimed
          </span>
        )}
      </div>

      <p className="text-base sm:text-lg leading-relaxed text-slate-100 min-h-[3.2rem]">
        {renderInteractiveText()}
        {!isComplete && (
          <span aria-hidden="true" className="inline-block w-2 h-4 ml-1 align-middle bg-cyan-300/80" />
        )}
      </p>

      {subReply && (
        <p className="mt-2.5 text-sm text-cyan-200/90 font-medium">{subReply}</p>
      )}

      {actionSlot && <div className="mt-4 flex justify-end">{actionSlot}</div>}
    </div>
  );
}

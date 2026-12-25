import type { ObjectionBanner, SpeakerId, VerdictEnding } from './types';

/**
 * Zero-asset Web Audio API synthesizer for courtroom sound effects.
 * Never loads external MP3/WAV files and gracefully handles locked or unsupported contexts.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  public unlock(): void {
    try {
      if (typeof window === 'undefined') return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
    } catch {
      // Silently ignore audio errors in restricted sandboxes
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private getReadyContext(): AudioContext | null {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  /** Soft crystalline entry chime when unlocking courtroom audio. */
  public playEnterChime(): void {
    const ctx = this.getReadyContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.055);
        gain.gain.setValueAtTime(0.001, now + idx * 0.055);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.055 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.36);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.38);
      });
    } catch {
      // Ignore Web Audio scheduling error
    }
  }

  /** Low sine drop (150Hz -> 42Hz) layered with a bandpass noise thump. */
  public playGavel(): void {
    const ctx = this.getReadyContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;

      // Sub thump
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.19);
      oscGain.gain.setValueAtTime(0.32, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(oscGain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);

      // Wood/plasma transient burst
      const bufferSize = Math.floor(ctx.sampleRate * 0.09);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(920, now);
      filter.Q.setValueAtTime(1.6, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.24, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

      noise.connect(filter).connect(noiseGain).connect(ctx.destination);
      noise.start(now);
    } catch {
      // Ignore Web Audio scheduling error
    }
  }

  /** Tiny 35ms pitch-distinct typewriter blip per speaker. */
  public playBlip(speaker: SpeakerId): void {
    const ctx = this.getReadyContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const jitter = 0.94 + Math.random() * 0.12;

      if (speaker === 'saturn') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(210 * jitter, now);
      } else if (speaker === 'sol') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320 * jitter, now);
      } else if (speaker === 'defense') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(390 * jitter, now);
      } else {
        osc.type = 'square';
        osc.frequency.setValueAtTime(520 * jitter, now);
      }

      gain.gain.setValueAtTime(0.032, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.038);
    } catch {
      // Ignore Web Audio scheduling error
    }
  }

  /** Dramatic chord stab scaled to Objection / Hold It / Sustained / Overruled. */
  public playObjection(type: ObjectionBanner): void {
    const ctx = this.getReadyContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;

      if (type === 'SUSTAINED!') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.035);
          gain.gain.setValueAtTime(0.08, now + i * 0.035);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.035 + 0.42);
          osc.connect(gain).connect(ctx.destination);
          osc.start(now + i * 0.035);
          osc.stop(now + i * 0.035 + 0.44);
        });
        return;
      }

      if (type === 'OVERRULED!') {
        [220, 261.63, 311.13].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now);
          osc.frequency.exponentialRampToValueAtTime(freq * 0.9, now + 0.28);

          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1200, now);

          gain.gain.setValueAtTime(0.055, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
          osc.connect(filter).connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.32);
        });
        return;
      }

      // OBJECTION! / HOLD IT! — punchy rising sweep + power chord burst
      const chord = type === 'HOLD IT!' ? [293.66, 440, 587.33] : [220, 329.63, 440];
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq * 0.85, now);
        osc.frequency.exponentialRampToValueAtTime(freq, now + 0.05);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1900, now);
        filter.frequency.exponentialRampToValueAtTime(600, now + 0.32);

        gain.gain.setValueAtTime(0.075, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.connect(filter).connect(gain).connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      });
    } catch {
      // Ignore Web Audio scheduling error
    }
  }

  /** Distinct 4-note ending fanfare (heroic vs. comedic descending trombone). */
  public playVerdict(endingId: VerdictEnding['id']): void {
    const ctx = this.getReadyContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      if (endingId === 'vaporized') {
        const notes = [293.66, 277.18, 261.63, 196.0];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          const start = now + i * 0.22;
          osc.frequency.setValueAtTime(freq, start);
          if (i === notes.length - 1) {
            osc.frequency.linearRampToValueAtTime(155, start + 0.55);
          }
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(900, start);
          gain.gain.setValueAtTime(0.07, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + (i === 3 ? 0.6 : 0.21));
          osc.connect(filter).connect(gain).connect(ctx.destination);
          osc.start(start);
          osc.stop(start + (i === 3 ? 0.62 : 0.23));
        });
        return;
      }

      const notes =
        endingId === 'acquittal'
          ? [392.0, 493.88, 587.33, 783.99]
          : endingId === 'probation'
            ? [349.23, 440.0, 523.25, 659.25]
            : [293.66, 349.23, 392.0, 440.0];

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const start = now + i * 0.13;
        const dur = i === notes.length - 1 ? 0.65 : 0.24;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.11, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
    } catch {
      // Ignore Web Audio scheduling error
    }
  }
}

export const soundEngine = new SoundEngine();

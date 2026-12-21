/**
 * Procedural tactile paper acoustics using Web Audio API.
 * Produces ultra-subtle cardstock whisper / placement sounds with zero external audio assets.
 * Strictly muted until user interaction and respects user settings.
 */

class TarotAcoustics {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private unlockAttached = false;

  constructor() {
    this.attachFirstGestureUnlock();
  }

  private attachFirstGestureUnlock() {
    if (typeof window === 'undefined' || this.unlockAttached) return;
    this.unlockAttached = true;
    const unlock = () => {
      if (this.ctx && (this.ctx.state === 'suspended' || (this.ctx.state as string) === 'interrupted')) {
        this.ctx.resume().catch(() => {});
      }
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('touchstart', unlock, true);
    };
    window.addEventListener('pointerdown', unlock, { passive: true, capture: true });
    window.addEventListener('touchstart', unlock, { passive: true, capture: true });
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended' || (this.ctx.state as string) === 'interrupted') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.45);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      // Pink-ish warm paper noise
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.14) * 0.35;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  private wireCleanup(src: AudioScheduledSourceNode, nodes: AudioNode[]) {
    src.onended = () => {
      try {
        src.disconnect();
        for (const node of nodes) node.disconnect();
      } catch {
        // already disconnected
      }
    };
  }

  /** Soft cardstock slide when hovering or drawing a card */
  playSlide(enabled: boolean) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1450, now);
    filter.frequency.exponentialRampToValueAtTime(920, now + 0.09);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    this.wireCleanup(src, [filter, gain]);
    src.start(now);
    src.stop(now + 0.12);
  }

  /** Soft weighted placement on linen reading cloth */
  playPlace(enabled: boolean) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;

    // Gentle low-end felt thud
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.075);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(0.055, now + 0.008);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    this.wireCleanup(osc, [oscGain]);
    osc.start(now);
    osc.stop(now + 0.09);

    // Subtle paper brush tail
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.04, now + 0.01);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    src.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    this.wireCleanup(src, [filter, nGain]);
    src.start(now);
    src.stop(now + 0.08);
  }

  /** Crisp cardstock flip whisper */
  playFlip(enabled: boolean) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(980, now);
    filter.frequency.exponentialRampToValueAtTime(2100, now + 0.07);
    filter.frequency.exponentialRampToValueAtTime(1100, now + 0.16);
    filter.Q.value = 1.1;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    this.wireCleanup(src, [filter, gain]);
    src.start(now);
    src.stop(now + 0.18);
  }

  /** Organic riffle shuffle cadence (6 light bursts) */
  playShuffle(enabled: boolean) {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const offsets = [0, 0.055, 0.105, 0.16, 0.22, 0.29, 0.37];
    offsets.forEach((offset, idx) => {
      const now = ctx.currentTime + offset;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer!;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200 + idx * 90, now);
      filter.Q.value = 1.6;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      this.wireCleanup(src, [filter, gain]);
      src.start(now);
      src.stop(now + 0.065);
    });
  }
}

export const tarotAcoustics = new TarotAcoustics();

// Sound Engine for Kerala Onam Festive & Retro Tech Chimes
// Includes high-fidelity stereo physical modeling of Kerala Chenda Melam percussion

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private cachedChendaBuffer: AudioBuffer | null = null;
  private activeChendaSource: AudioBufferSourceNode | null = null;

  constructor() {
    // Lazy init on first user gesture
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (muted && this.activeChendaSource) {
      try {
        this.activeChendaSource.stop();
      } catch {
        // ignore
      }
      this.activeChendaSource = null;
    }
  }

  public isMuted() {
    return this.muted;
  }

  // Retro click beep
  public playClick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // ignore
    }
  }

  // Pre-render the 3.2-second authentic Chenda Melam ending buffer
  private generateChendaBuffer(ctx: AudioContext): AudioBuffer {
    const sampleRate = ctx.sampleRate || 44100;
    const duration = 3.4;
    const numSamples = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(2, numSamples, sampleRate);
    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);

    const BESSEL_MODES = [1.0, 1.593, 2.135, 2.295, 2.653, 2.917, 3.155, 3.5];

    // Helper: Urutti Stick Strike on tightly tuned calfskin membrane
    const addUrutti = (startSec: number, strength = 1.0, pan = 0.0, pitch = 390.0) => {
      const startIdx = Math.floor(startSec * sampleRate);
      const hitSamples = Math.floor(0.18 * sampleRate);
      const pitchVar = pitch * (1.0 + (Math.random() - 0.5) * 0.04);
      const noiseEnvLen = Math.floor(0.022 * sampleRate);

      for (let i = 0; i < Math.min(hitSamples, numSamples - startIdx); i++) {
        const idx = startIdx + i;
        const t = i / sampleRate;

        // Downward membrane pitch glide
        const freqGlide = pitchVar * (1.0 + 0.2 * Math.exp(-t * 130.0));

        let sampleVal = 0.0;
        for (let m = 0; m < BESSEL_MODES.length; m++) {
          const freq = freqGlide * BESSEL_MODES[m];
          const decay = 22.0 * (1.0 + m * 0.7);
          const amp = (1.0 / (1.0 + m * 0.85)) * Math.exp(-t * decay);
          sampleVal += amp * Math.sin(2.0 * Math.PI * freq * t + m * 0.4);
        }

        // Stick wood click transient
        if (i < noiseEnvLen) {
          const clickEnv = Math.exp(-t * 240.0);
          const noise = (Math.random() * 2.0 - 1.0) * clickEnv * 0.85;
          const woodOsc = Math.sin(2.0 * Math.PI * 1850.0 * t) * clickEnv * 0.6;
          sampleVal += noise + woodOsc;
        }

        sampleVal *= strength * 0.38;
        const lGain = Math.sqrt(0.5 * (1.0 - pan));
        const rGain = Math.sqrt(0.5 * (1.0 + pan));

        left[idx] += sampleVal * lGain;
        right[idx] += sampleVal * rGain;
      }
    };

    // Helper: Deep Veekku Bass resonance with leather slap
    const addVeekku = (startSec: number, strength = 1.0, pan = 0.2, pitch = 82.0) => {
      const startIdx = Math.floor(startSec * sampleRate);
      const hitSamples = Math.floor(0.35 * sampleRate);

      for (let i = 0; i < Math.min(hitSamples, numSamples - startIdx); i++) {
        const idx = startIdx + i;
        const t = i / sampleRate;
        const f0 = pitch * (1.0 + 0.12 * Math.exp(-t * 45.0));
        const sub = Math.sin(2.0 * Math.PI * f0 * t) * Math.exp(-t * 8.5);
        const harm2 = Math.sin(2.0 * Math.PI * f0 * 2.1 * t + 0.2) * 0.45 * Math.exp(-t * 14.0);
        const body = Math.sin(2.0 * Math.PI * 230.0 * t) * 0.25 * Math.exp(-t * 22.0);

        let slap = 0.0;
        if (t < 0.02) {
          slap = (Math.random() * 2.0 - 1.0) * Math.exp(-t * 280.0) * 0.4;
        }

        const sampleVal = (sub + harm2 + body + slap) * strength * 0.58;
        const lGain = Math.sqrt(0.5 * (1.0 - pan));
        const rGain = Math.sqrt(0.5 * (1.0 + pan));

        left[idx] += sampleVal * lGain;
        right[idx] += sampleVal * rGain;
      }
    };

    // Helper: Bronze Ilathalam Clashing Cymbal
    const addIlathalam = (startSec: number, strength = 1.0, openCymbal = true, pan = -0.25) => {
      const startIdx = Math.floor(startSec * sampleRate);
      const hitSamples = Math.floor((openCymbal ? 0.55 : 0.08) * sampleRate);
      const cymbalFreqs = [1050.0, 1420.0, 1980.0, 2840.0, 3650.0, 4820.0, 6100.0, 7800.0];
      const decayRate = openCymbal ? 7.0 : 48.0;

      for (let i = 0; i < Math.min(hitSamples, numSamples - startIdx); i++) {
        const idx = startIdx + i;
        const t = i / sampleRate;
        const env = Math.exp(-t * decayRate);

        let cymVal = 0.0;
        for (let f = 0; f < cymbalFreqs.length; f++) {
          const mod = 0.3 * Math.sin(2.0 * Math.PI * 32.0 * t + f);
          cymVal +=
            Math.sin(2.0 * Math.PI * cymbalFreqs[f] * (1.0 + mod) * t) * (1.0 / (1.0 + f * 0.3));
        }

        const shimmer =
          (Math.random() * 2.0 - 1.0) * Math.exp(-t * (decayRate * 1.3)) * 0.55;
        const sampleVal = (cymVal * 0.22 + shimmer) * env * strength * 0.25;

        const lGain = Math.sqrt(0.5 * (1.0 - pan));
        const rGain = Math.sqrt(0.5 * (1.0 + pan));

        left[idx] += sampleVal * lGain;
        right[idx] += sampleVal * rGain;
      }
    };

    // --- Compose 3-Second Kerala Chenda Melam Ending Climax (Kalaasham) ---

    // Initial festive boom
    addVeekku(0.0, 0.9, 0.1, 85.0);
    addUrutti(0.0, 0.8, -0.2);
    addIlathalam(0.0, 0.5, true);

    // Section 1: Accelerating rhythmic Tha-ki-ta Tha-ri-ki-da roll
    const p1 = [
      { t: 0.18, type: 'stick', st: 0.6, p: -0.3 },
      { t: 0.28, type: 'stick', st: 0.65, p: 0.3 },
      { t: 0.38, type: 'veekku', st: 0.85, p: 0.1 },
      { t: 0.38, type: 'stick', st: 0.7, p: -0.2 },
      { t: 0.48, type: 'stick', st: 0.65, p: -0.3 },
      { t: 0.56, type: 'stick', st: 0.7, p: 0.3 },
      { t: 0.66, type: 'veekku', st: 0.9, p: 0.1 },
      { t: 0.66, type: 'stick', st: 0.75, p: -0.2 },
      { t: 0.74, type: 'stick', st: 0.7, p: -0.25 },
      { t: 0.82, type: 'stick', st: 0.75, p: 0.25 },
      { t: 0.9, type: 'veekku', st: 0.95, p: 0.1 },
      { t: 0.9, type: 'stick', st: 0.8, p: -0.2 },
      { t: 0.97, type: 'stick', st: 0.75, p: -0.3 },
      { t: 1.04, type: 'stick', st: 0.8, p: 0.3 },
      { t: 1.11, type: 'veekku', st: 1.0, p: 0.1 },
      { t: 1.11, type: 'stick', st: 0.85, p: -0.2 },
      { t: 1.18, type: 'stick', st: 0.8, p: -0.25 },
      { t: 1.24, type: 'stick', st: 0.85, p: 0.25 }
    ];

    p1.forEach((h) => {
      if (h.type === 'veekku') {
        addVeekku(h.t, h.st, h.p);
        addIlathalam(h.t, 0.4, false);
      } else {
        addUrutti(h.t, h.st, h.p);
      }
    });

    // Section 2: Rapid Crescendo Roll
    let tCurr = 1.3;
    let step = 0.052;
    let hand = -1;
    while (tCurr < 2.05) {
      addUrutti(tCurr, 0.75 + (tCurr - 1.3) * 0.3, hand * 0.35);
      if (Math.floor((tCurr - 1.3) / step) % 3 === 0) {
        addVeekku(tCurr, 0.85, 0.1);
        addIlathalam(tCurr, 0.45, false);
      }
      tCurr += step;
      step *= 0.985;
      hand = -hand;
    }

    // Section 3: THE 3 GRAND FINALE CLIMAX STRIKES
    // Strike 1
    addVeekku(2.16, 1.3, 0.1, 78.0);
    addUrutti(2.16, 1.2, -0.2, 390.0);
    addUrutti(2.17, 1.0, 0.2, 375.0);
    addIlathalam(2.16, 1.0, true);

    // Strike 2
    addVeekku(2.54, 1.4, 0.1, 76.0);
    addUrutti(2.54, 1.3, -0.2, 395.0);
    addUrutti(2.55, 1.1, 0.2, 378.0);
    addIlathalam(2.54, 1.1, true);

    // Strike 3 (THAA-DHEEEM! Final Grand Strike)
    addVeekku(2.9, 1.6, 0.1, 72.0);
    addUrutti(2.9, 1.5, -0.15, 400.0);
    addUrutti(2.912, 1.3, 0.15, 382.0);
    addIlathalam(2.9, 1.3, true);

    // Outdoor temple reverberation
    const reverbDelay = Math.floor(0.045 * sampleRate);
    const reverbGain = 0.22;
    for (let c of [left, right]) {
      for (let i = reverbDelay; i < numSamples; i++) {
        c[i] += c[i - reverbDelay] * reverbGain;
      }
    }

    // Normalize
    let maxPeak = 0.0;
    for (let i = 0; i < numSamples; i++) {
      const absL = Math.abs(left[i]);
      const absR = Math.abs(right[i]);
      if (absL > maxPeak) maxPeak = absL;
      if (absR > maxPeak) maxPeak = absR;
    }

    if (maxPeak > 0) {
      const normFactor = 0.94 / maxPeak;
      for (let i = 0; i < numSamples; i++) {
        left[i] *= normFactor;
        right[i] *= normFactor;
      }
    }

    return buffer;
  }

  // Authentic Chenda Melam Festive Climax Beat (3.2-second Kalaasham ending)
  public playChendaBeat() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Immediately handle suspended context on user click
    const runPlay = () => {
      try {
        if (!this.cachedChendaBuffer) {
          this.cachedChendaBuffer = this.generateChendaBuffer(ctx);
        }

        // Stop any overlapping previous instance
        if (this.activeChendaSource) {
          try {
            this.activeChendaSource.stop();
          } catch {
            // ignore
          }
        }

        const source = ctx.createBufferSource();
        source.buffer = this.cachedChendaBuffer;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(1.0, ctx.currentTime);

        source.connect(gainNode);
        gainNode.connect(ctx.destination);

        source.start(0);
        this.activeChendaSource = source;

        source.onended = () => {
          if (this.activeChendaSource === source) {
            this.activeChendaSource = null;
          }
        };
      } catch (err) {
        console.error('Chenda playback error:', err);
      }
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(runPlay).catch(runPlay);
    } else {
      runPlay();
    }
  }

  // Celebration Fanfare chime for 1st & 2nd place
  public playCelebrationChime() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const playNotes = () => {
      try {
        const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
        const now = ctx.currentTime;

        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.09);

          gain.gain.setValueAtTime(0.18, now + i * 0.09);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.35);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.09);
          osc.stop(now + i * 0.09 + 0.35);
        });
      } catch {
        // ignore audio errors
      }
    };

    if (ctx.state === 'suspended') {
      ctx.resume().then(playNotes).catch(playNotes);
    } else {
      playNotes();
    }
  }

  // Cheerful chime
  public playCheer() {
    this.playCelebrationChime();
  }
}

export const sounds = new SoundEngine();


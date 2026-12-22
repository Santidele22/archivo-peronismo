export type EraAudioId =
  | 'hero'
  | 'gestacion'
  | 'primer-peronismo'
  | 'proscripcion-retorno'
  | 'nota-transicion'
  | 'ciclo-2003-2015'
  | 'pendulo-actual'
  | 'filosofia';

export interface EraProfile {
  label: string;
  frequencies: [number, number, number];
  filterHz: number;
  noiseHz: number;
  textureGain: number;
  crackleGain: number;
}

export const ERA_PROFILES: Record<EraAudioId, EraProfile> = {
  hero: {
    label: 'Proyector 1953',
    frequencies: [73.42, 110.0, 164.81],
    filterHz: 460,
    noiseHz: 680,
    textureGain: 0.055,
    crackleGain: 0.045,
  },
  gestacion: {
    label: 'Radio 1930–45',
    frequencies: [65.41, 98.0, 155.56],
    filterHz: 380,
    noiseHz: 750,
    textureGain: 0.065,
    crackleGain: 0.06,
  },
  'primer-peronismo': {
    label: 'Cine 16mm · 46–55',
    frequencies: [87.31, 130.81, 196.0],
    filterHz: 560,
    noiseHz: 620,
    textureGain: 0.05,
    crackleGain: 0.04,
  },
  'proscripcion-retorno': {
    label: 'Onda corta · 55–76',
    frequencies: [55.0, 82.41, 130.81],
    filterHz: 420,
    noiseHz: 1100,
    textureGain: 0.075,
    crackleGain: 0.05,
  },
  'nota-transicion': {
    label: 'Cinta / TV · 83–02',
    frequencies: [82.41, 123.47, 185.0],
    filterHz: 480,
    noiseHz: 860,
    textureGain: 0.05,
    crackleGain: 0.02,
  },
  'ciclo-2003-2015': {
    label: 'Estudio · 03–15',
    frequencies: [98.0, 146.83, 246.94],
    filterHz: 620,
    noiseHz: 540,
    textureGain: 0.025,
    crackleGain: 0.004,
  },
  'pendulo-actual': {
    label: 'Presente · 15–Hoy',
    frequencies: [73.42, 110.0, 174.61],
    filterHz: 520,
    noiseHz: 500,
    textureGain: 0.015,
    crackleGain: 0,
  },
  filosofia: {
    label: 'Archivo · Ideas',
    frequencies: [73.42, 110.0, 185.0],
    filterHz: 500,
    noiseHz: 640,
    textureGain: 0.03,
    crackleGain: 0.015,
  },
};

export function resolveEraId(id?: string): EraAudioId {
  if (id && id in ERA_PROFILES) {
    return id as EraAudioId;
  }
  return 'hero';
}

const MASTER_TARGET_GAIN = 0.24;
const ERA_TIME_CONSTANT = 0.45;
const CLICK_COOLDOWN_MS = 450;

export class ArchivalAudioEngine {
  enabled = false;
  currentEra: EraAudioId = 'hero';

  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private noiseFilter: BiquadFilterNode | null = null;
  private noiseGain: GainNode | null = null;
  private crackleGain: GainNode | null = null;
  private clickBuffer: AudioBuffer | null = null;
  private lastClickAt = 0;
  private suspendTimer: number | null = null;
  private visibilityBound = false;

  private onVisibilityChange = () => {
    this.handleVisibilityChange();
  };

  enable(): void {
    if (typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (this.suspendTimer !== null) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.buildGraph(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (!this.visibilityBound && typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChange);
      this.visibilityBound = true;
    }

    this.enabled = true;
    this.applyEraProfile(this.currentEra, true);

    if (this.masterGain) {
      const now = this.ctx.currentTime;
      const target = typeof document !== 'undefined' && document.hidden ? 0 : MASTER_TARGET_GAIN;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(target, now, 0.25);
    }
  }

  disable(): void {
    this.enabled = false;
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0, now, 0.12);

    if (typeof window !== 'undefined') {
      if (this.suspendTimer !== null) {
        window.clearTimeout(this.suspendTimer);
      }
      this.suspendTimer = window.setTimeout(() => {
        if (!this.enabled && this.ctx && this.ctx.state === 'running') {
          void this.ctx.suspend();
        }
        this.suspendTimer = null;
      }, 420);
    }
  }

  toggle(): boolean {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  setEra(eraId: string): void {
    const resolved = resolveEraId(eraId);
    if (resolved === this.currentEra && !this.enabled) return;
    this.currentEra = resolved;

    if (this.enabled && this.ctx) {
      this.applyEraProfile(resolved, false);
    }
  }

  playSlideClick(): void {
    if (!this.enabled || !this.ctx || !this.compressor || !this.clickBuffer) return;
    if (this.ctx.state !== 'running') return;

    const nowMs = performance.now();
    if (nowMs - this.lastClickAt < CLICK_COOLDOWN_MS) return;
    this.lastClickAt = nowMs;

    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.clickBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1450, now);
    filter.Q.setValueAtTime(2.2, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.setTargetAtTime(0, now + 0.005, 0.006);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    src.start(now);
    src.stop(now + 0.025);
  }

  handleVisibilityChange(): void {
    if (!this.enabled || !this.ctx || !this.masterGain || typeof document === 'undefined') return;
    const now = this.ctx.currentTime;
    const target = document.hidden ? 0 : MASTER_TARGET_GAIN;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(target, now, 0.18);
  }

  destroy(): void {
    if (this.suspendTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    if (this.visibilityBound && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
      this.visibilityBound = false;
    }
    this.enabled = false;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.compressor = null;
    this.droneFilter = null;
    this.droneOscs = [];
    this.noiseFilter = null;
    this.noiseGain = null;
    this.crackleGain = null;
    this.clickBuffer = null;
  }

  private buildGraph(ctx: AudioContext): void {
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-24, ctx.currentTime);
    compressor.knee.setValueAtTime(18, ctx.currentTime);
    compressor.ratio.setValueAtTime(3, ctx.currentTime);
    compressor.attack.setValueAtTime(0.02, ctx.currentTime);
    compressor.release.setValueAtTime(0.25, ctx.currentTime);
    compressor.connect(masterGain);
    this.compressor = compressor;

    // 1. Warm harmonic drone (3 oscillators -> lowpass filter with slow LFO)
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(460, ctx.currentTime);
    droneFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    const droneMix = ctx.createGain();
    droneMix.gain.setValueAtTime(0.32, ctx.currentTime);
    droneFilter.connect(droneMix);
    droneMix.connect(compressor);
    this.droneFilter = droneFilter;

    const waveTypes: OscillatorType[] = ['sine', 'triangle', 'sine'];
    const oscGains = [0.42, 0.24, 0.34];
    const profile = ERA_PROFILES[this.currentEra];

    this.droneOscs = waveTypes.map((type, idx) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(profile.frequencies[idx], ctx.currentTime);

      const g = ctx.createGain();
      g.gain.setValueAtTime(oscGains[idx], ctx.currentTime);
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
      return osc;
    });

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.setValueAtTime(55, ctx.currentTime);
    lfo.connect(lfoDepth);
    lfoDepth.connect(droneFilter.frequency);
    lfo.start();

    // 2. Archival texture (looping brown/pink noise + sparse vinyl/film dust crackle)
    const noiseBuffer = this.createBrownNoiseBuffer(ctx, 4);
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    noiseSrc.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(profile.noiseHz, ctx.currentTime);
    noiseFilter.Q.setValueAtTime(0.85, ctx.currentTime);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(profile.textureGain, ctx.currentTime);

    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(compressor);
    noiseSrc.start();

    this.noiseFilter = noiseFilter;
    this.noiseGain = noiseGain;

    const crackleBuffer = this.createCrackleBuffer(ctx, 5);
    const crackleSrc = ctx.createBufferSource();
    crackleSrc.buffer = crackleBuffer;
    crackleSrc.loop = true;

    const crackleFilter = ctx.createBiquadFilter();
    crackleFilter.type = 'highpass';
    crackleFilter.frequency.setValueAtTime(1800, ctx.currentTime);

    const crackleGain = ctx.createGain();
    crackleGain.gain.setValueAtTime(profile.crackleGain, ctx.currentTime);

    crackleSrc.connect(crackleFilter);
    crackleFilter.connect(crackleGain);
    crackleGain.connect(compressor);
    crackleSrc.start();

    this.crackleGain = crackleGain;

    // 3. Pre-generated 18ms impulse for micro-foley slide clicks
    this.clickBuffer = this.createClickBuffer(ctx, 0.018);
  }

  private applyEraProfile(eraId: EraAudioId, immediate: boolean): void {
    if (!this.ctx) return;
    const profile = ERA_PROFILES[eraId];
    const now = this.ctx.currentTime;
    const tc = immediate ? 0.04 : ERA_TIME_CONSTANT;

    this.droneOscs.forEach((osc, idx) => {
      osc.frequency.setTargetAtTime(profile.frequencies[idx], now, tc);
    });

    this.droneFilter?.frequency.setTargetAtTime(profile.filterHz, now, tc);
    this.noiseFilter?.frequency.setTargetAtTime(profile.noiseHz, now, tc);
    this.noiseGain?.gain.setTargetAtTime(profile.textureGain, now, tc);
    this.crackleGain?.gain.setTargetAtTime(profile.crackleGain, now, tc);
  }

  private createBrownNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 3.2;
    }
    return buffer;
  }

  private createCrackleBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      // Sparse low-amplitude dust ticks
      if (Math.random() < 0.0014) {
        data[i] = (Math.random() * 2 - 1) * 0.45;
      } else {
        data[i] = 0;
      }
    }
    return buffer;
  }

  private createClickBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, 2.2);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    return buffer;
  }
}

let sharedEngine: ArchivalAudioEngine | null = null;

export function getArchivalAudio(): ArchivalAudioEngine {
  if (!sharedEngine) {
    sharedEngine = new ArchivalAudioEngine();
  }
  return sharedEngine;
}

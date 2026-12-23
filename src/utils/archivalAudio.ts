import { withBase } from './paths';

export type EraAudioId =
  | 'hero'
  | 'gestacion'
  | 'primer-peronismo'
  | 'proscripcion-resistencia'
  | 'proscripcion-retorno'
  | 'nota-transicion'
  | 'ciclo-2003-2015'
  | 'pendulo-actual'
  | 'filosofia';

export interface EraProfile {
  label: string;
  credit: string;
  trackPath: string;
}

export const ERA_PROFILES: Record<EraAudioId, EraProfile> = {
  hero: {
    label: 'Perón · 1945',
    credit: 'Juan D. Perón · «Únanse», 17 de octubre de 1945 (Radio Nacional)',
    trackPath: '/audio/peron-1945.mp3',
  },
  gestacion: {
    label: 'Perón · 1945',
    credit: 'Juan D. Perón · 17 de octubre de 1945 (Radio Nacional)',
    trackPath: '/audio/peron-1945.mp3',
  },
  'primer-peronismo': {
    label: 'Evita · 1951',
    credit: 'Eva Perón · Renunciamiento, 1951 (Radio Nacional)',
    trackPath: '/audio/evita-1951.mp3',
  },
  'proscripcion-resistencia': {
    label: 'Perón · 1971',
    credit: 'Juan D. Perón · Exilio en Madrid, 1971 (Internet Archive)',
    trackPath: '/audio/peron-1971.mp3',
  },
  'proscripcion-retorno': {
    label: 'Perón · 1974',
    credit: 'Juan D. Perón · 12 de junio de 1974 (Radio UNLP)',
    trackPath: '/audio/peron-1974.mp3',
  },
  'nota-transicion': {
    label: 'Menem · 90s',
    credit: 'Carlos Menem · Archivo años 90 (Radio UNLP)',
    trackPath: '/audio/menem-90s.mp3',
  },
  'ciclo-2003-2015': {
    label: 'Néstor · 2004',
    credit: 'Néstor Kirchner · ESMA, 2004 (Radio UNLP)',
    trackPath: '/audio/nestor-2004.mp3',
  },
  'pendulo-actual': {
    label: 'Cristina · 2015',
    credit: 'Cristina Fernández de Kirchner · Plaza de Mayo, 9 de diciembre de 2015 (Internet Archive)',
    trackPath: '/audio/cristina-2015.mp3',
  },
  filosofia: {
    label: 'Perón · 1974',
    credit: 'Juan D. Perón · 12 de junio de 1974 (Radio UNLP)',
    trackPath: '/audio/peron-1974.mp3',
  },
};

export function resolveEraId(id?: string): EraAudioId {
  if (id && id in ERA_PROFILES) {
    return id as EraAudioId;
  }
  return 'hero';
}

const TARGET_VOLUME = 0.42;
const CROSSFADE_MS = 1100;
const DISABLE_FADE_MS = 350;

export class ArchivalAudioEngine {
  enabled = false;
  currentEra: EraAudioId = 'hero';

  private decks: [HTMLAudioElement, HTMLAudioElement] | null = null;
  private activeIdx: 0 | 1 = 0;
  private activeTrackPath = '';
  private fadeRafId: number | null = null;
  private visibilityBound = false;
  private savedPositions = new Map<string, number>();
  private onLoadingChange: ((loading: boolean) => void) | null = null;

  private onVisibilityChange = () => {
    this.handleVisibilityChange();
  };

  setLoadingListener(cb: ((loading: boolean) => void) | null): void {
    this.onLoadingChange = cb;
  }

  private emitLoading(loading: boolean): void {
    this.onLoadingChange?.(loading);
  }

  private saveDeckPosition(trackPath: string, deck: HTMLAudioElement): void {
    if (!trackPath) return;
    const pos = deck.currentTime;
    if (Number.isFinite(pos) && pos > 0) {
      this.savedPositions.set(trackPath, pos);
    }
  }

  private restoreDeckPosition(trackPath: string, deck: HTMLAudioElement): void {
    const saved = this.savedPositions.get(trackPath);
    if (!saved || saved <= 0) return;

    const applyPosition = () => {
      try {
        const dur = deck.duration;
        if (Number.isFinite(dur) && dur > 2 && saved < dur - 2) {
          deck.currentTime = saved;
        }
      } catch {
        // Ignore InvalidStateError if browser has not buffered seekable range yet
      }
    };

    if (deck.readyState >= 1) {
      applyPosition();
    } else {
      deck.addEventListener('loadedmetadata', applyPosition, { once: true });
    }
  }

  enable(): Promise<boolean> {
    if (typeof window === 'undefined') return Promise.resolve(false);

    this.ensureDecks();
    if (!this.decks) return Promise.resolve(false);

    if (!this.visibilityBound && typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChange);
      this.visibilityBound = true;
    }

    this.enabled = true;
    const profile = ERA_PROFILES[this.currentEra];
    const deck = this.decks[this.activeIdx];
    const standby = this.decks[this.activeIdx === 0 ? 1 : 0];

    standby.pause();
    standby.volume = 0;

    if (this.activeTrackPath !== profile.trackPath) {
      this.emitLoading(true);
      deck.src = withBase(profile.trackPath);
      deck.load();
      this.activeTrackPath = profile.trackPath;
      this.restoreDeckPosition(profile.trackPath, deck);
    }

    const startVol = deck.volume;
    deck.volume = startVol;

    const targetVol = typeof document !== 'undefined' && document.hidden ? 0 : TARGET_VOLUME;
    this.animateVolumes(deck, startVol, targetVol, null, 0, 0, 450);

    const playPromise = deck.play();
    if (playPromise && typeof playPromise.then === 'function') {
      return playPromise.then(
        () => true,
        () => {
          this.cancelFade();
          deck.pause();
          deck.volume = 0;
          this.enabled = false;
          this.emitLoading(false);
          return false;
        }
      );
    }

    return Promise.resolve(true);
  }

  disable(): void {
    this.enabled = false;
    this.emitLoading(false);
    if (!this.decks) return;

    const active = this.decks[this.activeIdx];
    const standby = this.decks[this.activeIdx === 0 ? 1 : 0];
    this.saveDeckPosition(this.activeTrackPath, active);
    standby.pause();
    standby.volume = 0;

    this.animateVolumes(active, active.volume, 0, null, 0, 0, DISABLE_FADE_MS, () => {
      if (!this.enabled) {
        active.pause();
      }
    });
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
    this.currentEra = resolved;

    if (!this.enabled || !this.decks) return;

    const nextProfile = ERA_PROFILES[resolved];
    if (nextProfile.trackPath === this.activeTrackPath) {
      return;
    }

    const outgoingIdx = this.activeIdx;
    const incomingIdx: 0 | 1 = outgoingIdx === 0 ? 1 : 0;
    const outgoing = this.decks[outgoingIdx];
    const incoming = this.decks[incomingIdx];

    this.saveDeckPosition(this.activeTrackPath, outgoing);

    this.activeIdx = incomingIdx;
    this.activeTrackPath = nextProfile.trackPath;

    this.emitLoading(true);
    incoming.src = withBase(nextProfile.trackPath);
    incoming.load();
    incoming.volume = 0;
    this.restoreDeckPosition(nextProfile.trackPath, incoming);

    const playPromise = incoming.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.emitLoading(false);
      });
    }

    const startCrossfade = () => {
      if (!this.enabled || this.decks?.[this.activeIdx] !== incoming) return;
      const targetVol = typeof document !== 'undefined' && document.hidden ? 0 : TARGET_VOLUME;
      this.animateVolumes(
        incoming,
        0,
        targetVol,
        outgoing,
        outgoing.volume,
        0,
        CROSSFADE_MS,
        () => {
          outgoing.pause();
          outgoing.volume = 0;
        }
      );
    };

    if (incoming.readyState >= 2) {
      startCrossfade();
    } else {
      incoming.addEventListener('canplay', startCrossfade, { once: true });
    }
  }

  handleVisibilityChange(): void {
    if (!this.enabled || !this.decks || typeof document === 'undefined') return;
    const active = this.decks[this.activeIdx];

    if (document.hidden) {
      this.animateVolumes(active, active.volume, 0, null, 0, 0, 220, () => {
        if (document.hidden) active.pause();
      });
    } else {
      const playPromise = active.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
      this.animateVolumes(active, active.volume, TARGET_VOLUME, null, 0, 0, 350);
    }
  }

  destroy(): void {
    this.cancelFade();
    this.emitLoading(false);
    if (this.visibilityBound && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
      this.visibilityBound = false;
    }
    this.enabled = false;
    if (this.decks) {
      this.decks.forEach((d) => {
        d.pause();
        d.removeAttribute('src');
        d.load();
      });
      this.decks = null;
    }
    this.activeTrackPath = '';
    this.savedPositions.clear();
  }

  private ensureDecks(): void {
    if (this.decks || typeof Audio === 'undefined') return;

    const createDeck = (idx: 0 | 1) => {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'none';
      audio.volume = 0;

      const clearIfActive = () => {
        if (this.activeIdx === idx) this.emitLoading(false);
      };
      const setIfActive = () => {
        if (this.activeIdx === idx && this.enabled) this.emitLoading(true);
      };

      audio.addEventListener('playing', clearIfActive);
      audio.addEventListener('canplay', clearIfActive);
      audio.addEventListener('error', clearIfActive);
      audio.addEventListener('waiting', setIfActive);

      return audio;
    };

    this.decks = [createDeck(0), createDeck(1)];
  }

  private cancelFade(): void {
    if (this.fadeRafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.fadeRafId);
      this.fadeRafId = null;
    }
  }

  private animateVolumes(
    primary: HTMLAudioElement,
    primaryStart: number,
    primaryEnd: number,
    secondary: HTMLAudioElement | null,
    secondaryStart: number,
    secondaryEnd: number,
    durationMs: number,
    onDone?: () => void
  ): void {
    this.cancelFade();

    if (typeof window === 'undefined' || durationMs <= 0) {
      primary.volume = Math.min(1, Math.max(0, primaryEnd));
      if (secondary) secondary.volume = Math.min(1, Math.max(0, secondaryEnd));
      onDone?.();
      return;
    }

    const startTime = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * t);

      primary.volume = Math.min(1, Math.max(0, primaryStart + (primaryEnd - primaryStart) * eased));
      if (secondary) {
        secondary.volume = Math.min(
          1,
          Math.max(0, secondaryStart + (secondaryEnd - secondaryStart) * eased)
        );
      }

      if (t < 1) {
        this.fadeRafId = window.requestAnimationFrame(step);
      } else {
        this.fadeRafId = null;
        onDone?.();
      }
    };

    this.fadeRafId = window.requestAnimationFrame(step);
  }
}

let sharedEngine: ArchivalAudioEngine | null = null;

export function getArchivalAudio(): ArchivalAudioEngine {
  if (!sharedEngine) {
    sharedEngine = new ArchivalAudioEngine();
  }
  return sharedEngine;
}

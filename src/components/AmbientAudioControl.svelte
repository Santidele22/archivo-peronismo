<script lang="ts">
  import { onMount, onDestroy, untrack } from 'svelte';
  import {
    ERA_PROFILES,
    getArchivalAudio,
    resolveEraId,
    type EraAudioId,
  } from '../utils/archivalAudio';

  let {
    initialEra = 'hero',
    compact = false,
  }: {
    initialEra?: EraAudioId;
    compact?: boolean;
  } = $props();

  let enabled = $state(false);
  let loading = $state(false);
  let eraId = $state<EraAudioId>(untrack(() => initialEra));

  const eraLabel = $derived(ERA_PROFILES[eraId].label);
  const eraCredit = $derived(ERA_PROFILES[eraId].credit);

  function toggleAudio() {
    const engine = getArchivalAudio();
    engine.setEra(eraId);
    enabled = engine.toggle();
  }

  onMount(() => {
    const engine = getArchivalAudio();
    engine.setLoadingListener((isLoading) => {
      loading = isLoading;
    });

    const onEraChange = (e: Event) => {
      const custom = e as CustomEvent<{ eraId?: string }>;
      const nextEra = resolveEraId(custom.detail?.eraId);
      eraId = nextEra;
      engine.setEra(nextEra);
    };

    const onAudioPause = () => {
      if (enabled) {
        engine.disable();
        enabled = false;
      }
    };

    window.addEventListener('archival-era-change', onEraChange);
    window.addEventListener('archival-audio-pause', onAudioPause);

    return () => {
      engine.setLoadingListener(null);
      window.removeEventListener('archival-era-change', onEraChange);
      window.removeEventListener('archival-audio-pause', onAudioPause);
    };
  });

  onDestroy(() => {
    if (enabled) {
      getArchivalAudio().disable();
      enabled = false;
    }
  });
</script>

<button
  type="button"
  class="audio-chip"
  class:is-active={enabled}
  class:is-compact={compact}
  aria-pressed={enabled}
  aria-label={enabled
    ? `Silenciar audio de archivo (${eraCredit})`
    : `Activar discursos y audios de archivo por época (${eraLabel})`}
  title={enabled
    ? `${eraCredit} · Clic para silenciar`
    : 'Activar discursos y audios de archivo por época'}
  onclick={toggleAudio}
>
  {#if enabled}
    <span class="eq-bars" aria-hidden="true">
      <span class="eq-bar"></span>
      <span class="eq-bar"></span>
      <span class="eq-bar"></span>
    </span>
    <span class="audio-label">{loading ? 'Cargando…' : eraLabel}</span>
  {:else}
    <svg
      class="speaker-icon"
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </svg>
    <span class="audio-label">Voces</span>
  {/if}
</button>

<style>
  .audio-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.42rem 0.75rem;
    border-radius: 6px;
    border: 1px solid rgba(243, 237, 226, 0.22);
    background: rgba(12, 17, 24, 0.65);
    color: #c2cbd8;
    cursor: pointer;
    white-space: nowrap;
    transition:
      color 0.2s ease,
      border-color 0.2s ease,
      background-color 0.2s ease,
      box-shadow 0.2s ease;
  }

  .audio-chip:hover {
    color: #f3ede2;
    border-color: rgba(243, 237, 226, 0.4);
    background: rgba(243, 237, 226, 0.08);
  }

  .audio-chip.is-active {
    color: #f7f3eb;
    border-color: rgba(92, 192, 255, 0.65);
    background: rgba(92, 192, 255, 0.14);
    box-shadow: 0 0 14px rgba(92, 192, 255, 0.18);
  }

  .audio-chip.is-compact {
    padding: 0.34rem 0.62rem;
    font-size: 0.7rem;
  }

  .speaker-icon {
    flex-shrink: 0;
    opacity: 0.85;
  }

  .eq-bars {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 12px;
    flex-shrink: 0;
  }

  .eq-bar {
    width: 2.5px;
    border-radius: 2px;
    background: #5cc0ff;
    height: 5px;
    animation: eqPulse 0.9s ease-in-out infinite alternate;
  }

  .eq-bar:nth-child(2) {
    height: 10px;
    animation-delay: 0.2s;
  }

  .eq-bar:nth-child(3) {
    height: 7px;
    animation-delay: 0.42s;
  }

  @keyframes eqPulse {
    0% {
      height: 4px;
      opacity: 0.7;
    }
    100% {
      height: 12px;
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .eq-bar {
      animation: none;
    }
  }

  @media (max-width: 560px) {
    .audio-chip {
      padding: 0.38rem 0.55rem;
    }

    .audio-label {
      display: none;
    }
  }
</style>

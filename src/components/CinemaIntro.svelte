<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  let visible = $state(false);
  let activeBeat = $state<0 | 1 | 2>(0);
  let overlayEl: HTMLDivElement | null = $state(null);
  let beatEl: HTMLDivElement | null = $state(null);
  let cleanupFn: (() => void) | null = null;

  const beats = [
    {
      headline: 'Te contaron una versión.',
      sub: 'En redes, en memes, en discusiones de sobremesa',
      isFinal: false,
    },
    {
      headline: 'Antes de juzgar, mirá qué había antes.',
      sub: 'Sin aguinaldo · Sin voto femenino · Sin universidad gratuita',
      isFinal: false,
    },
    {
      headline: 'HISTORIA VIVA',
      sub: '1930 — 2015 · TU HISTORIA TAMBIÉN',
      isFinal: true,
    },
  ] as const;

  function dismiss() {
    try {
      sessionStorage.setItem('doc_intro_seen', '1');
    } catch {
      // ignore storage errors
    }
    visible = false;
  }

  onMount(async () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('doc_intro_seen') === '1';
    } catch {
      alreadySeen = false;
    }

    if (reducedMotion || alreadySeen) {
      return;
    }

    visible = true;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);

    const { gsap } = await import('gsap');

    const tl = gsap.timeline({
      onComplete: () => {
        dismiss();
      },
    });

    tl.fromTo(
      beatEl,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
    )
      .to({}, { duration: 0.55 })
      .to(beatEl, { opacity: 0, y: -10, duration: 0.28, ease: 'power2.in' })
      .call(() => {
        activeBeat = 1;
      })
      .fromTo(
        beatEl,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' }
      )
      .to({}, { duration: 0.65 })
      .to(beatEl, { opacity: 0, y: -10, duration: 0.28, ease: 'power2.in' })
      .call(() => {
        activeBeat = 2;
      })
      .fromTo(
        beatEl,
        { opacity: 0, y: 12, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out' }
      )
      .to({}, { duration: 0.45 })
      .to(overlayEl, {
        opacity: 0,
        scale: 1.03,
        duration: 0.5,
        ease: 'power2.out',
      });

    cleanupFn = () => {
      window.removeEventListener('keydown', onKeyDown);
      tl.kill();
    };
  });

  onDestroy(() => {
    cleanupFn?.();
  });
</script>

{#if visible}
  {@const beat = beats[activeBeat]}
  <div
    bind:this={overlayEl}
    class="cinema-intro"
    role="dialog"
    aria-label="Secuencia de apertura documental"
  >
    <div class="intro-grain" aria-hidden="true"></div>
    <div class="letterbox-top" aria-hidden="true"></div>
    <div class="letterbox-bottom" aria-hidden="true"></div>

    <div class="intro-top">
      <span class="intro-code">DOCUMENTAL INTERACTIVO // ARGENTINA</span>
      <button type="button" class="skip-btn" onclick={dismiss}>
        Saltar intro →
      </button>
    </div>

    <div bind:this={beatEl} class="intro-center">
      {#if beat.isFinal}
        <div class="intro-title">{beat.headline}</div>
      {:else}
        <div class="intro-headline">{beat.headline}</div>
      {/if}
      <span class="intro-sub">{beat.sub}</span>
    </div>
  </div>
{/if}

<style>
  .cinema-intro {
    position: fixed;
    inset: 0;
    z-index: 90;
    background: #05070b;
    color: #f7f3eb;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3.25rem 2rem;
    overflow: hidden;
  }

  .letterbox-top,
  .letterbox-bottom {
    position: absolute;
    left: 0;
    right: 0;
    height: 36px;
    background: #020305;
    z-index: 3;
    pointer-events: none;
  }

  .letterbox-top {
    top: 0;
    border-bottom: 1px solid rgba(247, 243, 235, 0.06);
  }

  .letterbox-bottom {
    bottom: 0;
    border-top: 1px solid rgba(247, 243, 235, 0.06);
  }

  .intro-grain {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.08;
    background-image: radial-gradient(rgba(247, 243, 235, 0.85) 0.7px, transparent 0.7px);
    background-size: 4px 4px;
  }

  .intro-top {
    position: relative;
    z-index: 4;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
  }

  .intro-code {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    letter-spacing: 0.12em;
    color: #f0b94a;
  }

  .skip-btn {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    padding: 0.42rem 0.85rem;
    border-radius: 999px;
    border: 1px solid rgba(247, 243, 235, 0.22);
    background: rgba(247, 243, 235, 0.06);
    color: #f7f3eb;
    cursor: pointer;
  }

  .skip-btn:hover {
    border-color: #5cc0ff;
    background: rgba(92, 192, 255, 0.14);
  }

  .intro-center {
    position: relative;
    z-index: 4;
    margin: auto;
    text-align: center;
    max-width: 820px;
  }

  .intro-headline,
  .intro-title {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: clamp(2.15rem, 6.2vw, 4.6rem);
    line-height: 1.04;
    letter-spacing: -0.03em;
    color: #f7f3eb;
  }

  .intro-title {
    color: #5cc0ff;
    font-size: clamp(3rem, 10vw, 7.5rem);
    line-height: 0.95;
  }

  .intro-sub {
    display: block;
    margin-top: 1.05rem;
    font-family: var(--font-mono);
    font-size: 0.82rem;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    color: #8492a6;
  }
</style>

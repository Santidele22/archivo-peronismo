<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { withBase } from '../utils/paths';

  interface ReelFrame {
    code: string;
    year: string;
    title: string;
    caption: string;
    src: string;
    credit: string;
  }

  const frames: ReelFrame[] = [
    {
      code: 'FRAME 01',
      year: '1945',
      title: '17 de Octubre',
      caption: 'Columnas obreras en la fuente de Plaza de Mayo.',
      src: withBase('/images/octubre-1945.jpg'),
      credit: 'AGN · Wikimedia Commons',
    },
    {
      code: 'FRAME 02',
      year: '1946–54',
      title: 'Salud Pública',
      caption: 'Ramón Carrillo y la primera red hospitalaria nacional.',
      src: withBase('/images/ramon-carrillo.jpg'),
      credit: 'AGN · Wikimedia Commons',
    },
    {
      code: 'FRAME 03',
      year: '1947–51',
      title: 'Voto Femenino',
      caption: 'Eva Perón impulsa la Ley 13.010 de sufragio universal.',
      src: withBase('/images/eva-peron.jpg'),
      credit: 'AGN · Wikimedia Commons',
    },
    {
      code: 'FRAME 04',
      year: '1955–68',
      title: 'La Resistencia',
      caption: 'John William Cooke organiza la resistencia clandestina.',
      src: withBase('/images/john-william-cooke.jpg'),
      credit: 'Wikimedia Commons',
    },
    {
      code: 'FRAME 05',
      year: '1973',
      title: 'El Retorno',
      caption: 'Fin de 18 años de proscripción y tercera presidencia.',
      src: withBase('/images/peron-1973.png'),
      credit: 'AGN · Wikimedia Commons',
    },
    {
      code: 'FRAME 06',
      year: '2003–15',
      title: 'El Siglo XXI',
      caption: 'Néstor y Cristina: desendeudamiento, ciencia y derechos.',
      src: withBase('/images/cristina-kirchner.jpg'),
      credit: 'Casa Rosada · Wikimedia Commons',
    },
  ];

  let pinEl: HTMLDivElement;
  let viewportEl: HTMLDivElement;
  let trackEl: HTMLDivElement;
  let progress = $state(0);
  let cleanupFn: (() => void) | null = null;

  onMount(async () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || window.innerWidth < 900) return;

    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);

    const getScrollDistance = () => {
      const lastCard = trackEl.lastElementChild as HTMLElement | null;
      if (!lastCard) return 0;
      const padRight = parseFloat(getComputedStyle(trackEl).paddingRight) || 0;
      const contentEnd = lastCard.offsetLeft + lastCard.offsetWidth + padRight;
      return Math.max(0, Math.ceil(contentEnd - viewportEl.clientWidth));
    };

    if (getScrollDistance() <= 0) return;

    gsap.set(trackEl, { clearProps: 'transform' });

    const tween = gsap.fromTo(
      trackEl,
      { x: 0 },
      {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress = Math.round(self.progress * 100);
          },
        },
      }
    );

    const onRefresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(onRefresh);
    window.addEventListener('load', onRefresh);

    cleanupFn = () => {
      window.removeEventListener('load', onRefresh);
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(trackEl, { clearProps: 'transform' });
    };
  });

  onDestroy(() => {
    cleanupFn?.();
  });
</script>

<section class="hreel-section" aria-label="Cinta fílmica horizontal">
  <div bind:this={pinEl} class="hreel-pin">
    <div class="hreel-header container">
      <div>
        <span class="hreel-eyebrow">Montaje Final · Rollo Cronológico</span>
        <h2>Setenta años en seis escenas</h2>
      </div>
      <span class="hreel-hint hreel-hint-desktop">Seguí bajando para deslizar la cinta →</span>
      <span class="hreel-hint hreel-hint-mobile">Deslizá lateralmente →</span>
    </div>

    <div bind:this={viewportEl} class="hreel-viewport">
      <div bind:this={trackEl} class="hreel-track">
        {#each frames as f}
          <article class="hreel-card">
            <div class="hreel-sprocket">
              <span>{f.code}</span>
              <span>{f.year}</span>
            </div>
            <div class="hreel-img-wrap">
              <img src={f.src} alt={f.title} loading="eager" />
            </div>
            <div class="hreel-body">
              <h3>{f.title}</h3>
              <p>{f.caption}</p>
              <span class="hreel-credit">{f.credit}</span>
            </div>
          </article>
        {/each}
      </div>
    </div>

    <div class="hreel-progress-wrap container">
      <div class="hreel-progress-bar" style={`width: ${progress}%`}></div>
    </div>
  </div>
</section>

<style>
  .hreel-section {
    border-top: 1px solid rgba(247, 243, 235, 0.12);
    border-bottom: 1px solid rgba(247, 243, 235, 0.12);
    background: #06090e;
  }

  .hreel-pin {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4.5rem 0 2.5rem;
  }

  .hreel-header {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1rem;
    margin-bottom: 1.75rem;
  }

  .hreel-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #f0b94a;
    margin-bottom: 0.35rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.85rem, 3.4vw, 2.7rem);
    margin: 0;
    color: #f7f3eb;
  }

  .hreel-hint {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: #5cc0ff;
  }

  .hreel-hint-mobile {
    display: none;
  }

  .hreel-viewport {
    width: 100%;
    overflow: hidden;
  }

  .hreel-track {
    display: flex;
    gap: 1.75rem;
    padding: 0 max(1.5rem, calc((100vw - var(--container-max)) / 2 + 1.5rem));
    width: max-content;
    will-change: transform;
  }

  .hreel-card {
    flex: 0 0 auto;
    width: clamp(300px, 28vw, 420px);
    min-width: 0;
    border-radius: 14px;
    overflow: hidden;
    background: rgba(13, 18, 28, 0.94);
    border: 1px solid rgba(247, 243, 235, 0.14);
    box-shadow: 0 24px 50px rgba(0, 0, 0, 0.55);
  }

  .hreel-sprocket {
    display: flex;
    justify-content: space-between;
    padding: 0.55rem 0.95rem;
    background: #0a0e16;
    border-bottom: 1px dashed rgba(247, 243, 235, 0.16);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #f0b94a;
  }

  .hreel-img-wrap {
    aspect-ratio: 4 / 4;
    overflow: hidden;
    background: #080b10;
  }

  .hreel-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    filter: grayscale(35%) contrast(1.08);
    transition: filter 0.35s ease, transform 0.45s ease;
  }

  .hreel-card:hover .hreel-img-wrap img {
    filter: grayscale(0%);
    transform: scale(1.04);
  }

  .hreel-body {
    padding: 1rem 1.15rem 1.15rem;
  }

  .hreel-body h3 {
    font-family: var(--font-display);
    font-size: 1.18rem;
    margin: 0 0 0.28rem;
    color: #f7f3eb;
  }

  .hreel-body p {
    margin: 0 0 0.55rem;
    font-size: 0.85rem;
    color: #c2cbd8;
    line-height: 1.4;
  }

  .hreel-credit {
    font-family: var(--font-mono);
    font-size: 0.66rem;
    color: #8492a6;
  }

  .hreel-progress-wrap {
    margin-top: 1.75rem;
    height: 2px;
    background: rgba(247, 243, 235, 0.1);
    border-radius: 999px;
    overflow: hidden;
  }

  .hreel-progress-bar {
    height: 100%;
    background: linear-gradient(90deg, #f0b94a, #5cc0ff);
    transition: width 0.08s linear;
  }

  @media (max-width: 899px) {
    .hreel-pin {
      min-height: auto;
      padding: 3.5rem 0;
    }

    .hreel-hint-desktop {
      display: none;
    }

    .hreel-hint-mobile {
      display: inline;
    }

    .hreel-track {
      width: 100%;
      padding: 0 1rem 0.75rem;
      gap: 1rem;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
    }

    .hreel-track::-webkit-scrollbar {
      display: none;
    }

    .hreel-card {
      flex: 0 0 auto;
      width: min(82vw, 300px);
      scroll-snap-align: start;
    }

    .hreel-progress-wrap {
      display: none;
    }
  }
</style>

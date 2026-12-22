<script lang="ts">
  import type { HistoricalFigure } from '../data/chapters';

  let { figures }: { figures: HistoricalFigure[] } = $props();

  const eras = [
    { id: 'all', label: 'Todos' },
    { id: '1930-1955', label: '1930–1955' },
    { id: '1955-1976', label: '1955–1976' },
    { id: '1983-2002', label: '1983–2002' },
    { id: '2003-2015', label: '2003–2015' },
    { id: '2015-presente', label: '2015–Hoy' },
  ] as const;

  let selectedEra = $state<string>('all');
  let selectedId = $state<string>(figures[0]?.id ?? '');
  let stripEl: HTMLDivElement;

  const visibleFigures = $derived(
    selectedEra === 'all'
      ? figures
      : figures.filter((f) => f.eraId === selectedEra)
  );

  const activeFigure = $derived(
    visibleFigures.find((f) => f.id === selectedId) ?? visibleFigures[0] ?? null
  );

  function selectEra(eraId: string) {
    selectedEra = eraId;
    const first = eraId === 'all' ? figures[0] : figures.find((f) => f.eraId === eraId);
    if (first) selectedId = first.id;
  }

  function scrollStrip(direction: -1 | 1) {
    stripEl?.scrollBy({ left: direction * 280, behavior: 'smooth' });
  }
</script>

<section id="protagonistas" class="figures-section">
  <div class="container">
    <div class="figures-head reveal-block">
      <div>
        <span class="figures-eyebrow">Archivo Visual de Liderazgos</span>
        <h2>Protagonistas de la Historia</h2>
      </div>

      <div class="controls-right">
        <div class="era-filter-row" role="tablist" aria-label="Filtrar protagonistas por período">
          {#each eras as era}
            <button
              type="button"
              role="tab"
              aria-selected={selectedEra === era.id}
              class="filter-pill"
              class:active={selectedEra === era.id}
              onclick={() => selectEra(era.id)}
            >
              {era.label}
            </button>
          {/each}
        </div>

        <div class="strip-arrows">
          <button type="button" class="arrow-btn" onclick={() => scrollStrip(-1)} aria-label="Anterior">
            ←
          </button>
          <button type="button" class="arrow-btn" onclick={() => scrollStrip(1)} aria-label="Siguiente">
            →
          </button>
        </div>
      </div>
    </div>

    <!-- Horizontal Filmstrip -->
    <div bind:this={stripEl} class="filmstrip" role="list">
      {#each visibleFigures as fig (fig.id)}
        <button
          type="button"
          class="film-card"
          class:selected={activeFigure?.id === fig.id}
          onclick={() => (selectedId = fig.id)}
        >
          <img src={fig.src} alt={`Retrato de ${fig.name}`} loading="lazy" />
          <span class="film-era">{fig.eraLabel}</span>
          <div class="film-caption">
            <strong>{fig.name}</strong>
            <span>{fig.years}</span>
          </div>
        </button>
      {/each}
    </div>

    <!-- Compact Spotlight Bar for Selected Figure -->
    {#if activeFigure}
      <div class="spotlight-bar reveal-block">
        <div class="spotlight-main">
          <span class="spot-role">{activeFigure.role}</span>
          <h3>{activeFigure.name}</h3>
          <p>{activeFigure.bio}</p>
        </div>
        <div class="spotlight-meta">
          <span class="spot-credit">{activeFigure.credit}</span>
          <a href={activeFigure.chapterHref} class="spot-link">
            Ir a su etapa →
          </a>
        </div>
      </div>
    {/if}
  </div>
</section>

<style>
  .figures-section {
    padding: 5rem 0;
    border-top: 1px solid rgba(247, 243, 235, 0.12);
    background: rgba(8, 11, 16, 0.78);
  }

  .figures-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.25rem;
    margin-bottom: 1.8rem;
  }

  .figures-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #f0b94a;
    margin-bottom: 0.35rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 3.6vw, 2.75rem);
    margin: 0;
    color: #f7f3eb;
    line-height: 1.08;
  }

  .controls-right {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
  }

  .era-filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .filter-pill {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.4rem 0.78rem;
    border-radius: 999px;
    border: 1px solid rgba(247, 243, 235, 0.16);
    background: rgba(13, 18, 28, 0.85);
    color: #c2cbd8;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .filter-pill.active {
    background: #5cc0ff;
    color: #060a10;
    border-color: #5cc0ff;
    font-weight: 600;
  }

  .strip-arrows {
    display: flex;
    gap: 0.35rem;
  }

  .arrow-btn {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid rgba(247, 243, 235, 0.18);
    background: rgba(13, 18, 28, 0.9);
    color: #f7f3eb;
    cursor: pointer;
    font-size: 0.9rem;
  }

  .arrow-btn:hover {
    border-color: #5cc0ff;
  }

  /* Horizontal Filmstrip */
  .filmstrip {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-bottom: 0.75rem;
    scrollbar-width: thin;
    scrollbar-color: rgba(92, 192, 255, 0.35) transparent;
  }

  .film-card {
    position: relative;
    flex: 0 0 210px;
    aspect-ratio: 3 / 4;
    border-radius: 12px;
    overflow: hidden;
    border: 2px solid rgba(247, 243, 235, 0.12);
    background: #0a0e16;
    padding: 0;
    text-align: left;
    cursor: pointer;
    scroll-snap-align: start;
    transition: transform 0.25s ease, border-color 0.25s ease;
  }

  .film-card:hover {
    transform: translateY(-3px);
  }

  .film-card.selected {
    border-color: #5cc0ff;
  }

  .film-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    filter: grayscale(40%) contrast(1.08);
    transition: filter 0.35s ease, transform 0.45s ease;
  }

  .film-card:hover img,
  .film-card.selected img {
    filter: grayscale(0%) contrast(1.04);
    transform: scale(1.04);
  }

  .film-era {
    position: absolute;
    top: 0.65rem;
    left: 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    background: rgba(8, 11, 16, 0.85);
    color: #f0b94a;
  }

  .film-caption {
    position: absolute;
    inset: auto 0 0 0;
    padding: 2rem 0.85rem 0.8rem;
    background: linear-gradient(180deg, transparent 0%, rgba(8, 11, 16, 0.94) 85%);
  }

  .film-caption strong {
    display: block;
    font-family: var(--font-display);
    font-size: 1rem;
    color: #f7f3eb;
    line-height: 1.2;
  }

  .film-caption span {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: #c2cbd8;
    margin-top: 0.15rem;
  }

  /* Spotlight Bar */
  .spotlight-bar {
    margin-top: 1.25rem;
    padding: 1.25rem 1.5rem;
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.92);
    border: 1px solid rgba(92, 192, 255, 0.28);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 1.25rem;
  }

  .spotlight-main {
    max-width: 68ch;
  }

  .spot-role {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: #5cc0ff;
    margin-bottom: 0.25rem;
  }

  .spotlight-main h3 {
    font-family: var(--font-display);
    font-size: 1.35rem;
    margin: 0 0 0.35rem;
    color: #f7f3eb;
  }

  .spotlight-main p {
    margin: 0;
    font-size: 0.92rem;
    color: #c2cbd8;
  }

  .spotlight-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.45rem;
  }

  .spot-credit {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: #8492a6;
  }

  .spot-link {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    padding: 0.45rem 0.85rem;
    border-radius: 6px;
    background: rgba(240, 185, 74, 0.14);
    border: 1px solid rgba(240, 185, 74, 0.45);
    color: #f7f3eb;
    text-decoration: none;
  }

  .spot-link:hover {
    background: rgba(240, 185, 74, 0.26);
  }

  @media (max-width: 700px) {
    .spotlight-meta {
      align-items: flex-start;
    }
  }

  @media (max-width: 640px) {
    .figures-section {
      padding: 3.5rem 0;
    }

    .strip-arrows {
      display: none;
    }

    .controls-right {
      width: 100%;
      min-width: 0;
    }

    .era-filter-row {
      flex-wrap: nowrap;
      overflow-x: auto;
      width: calc(100% + 2rem);
      max-width: none;
      margin: 0 -1rem;
      padding: 0 1rem 0.2rem;
      scrollbar-width: none;
    }

    .era-filter-row::-webkit-scrollbar {
      display: none;
    }

    .filter-pill {
      white-space: nowrap;
    }

    .filmstrip {
      width: calc(100% + 2rem);
      margin: 0 -1rem;
      padding-left: 1rem;
      padding-right: 1rem;
    }

    .film-card {
      flex: 0 0 168px;
    }

    .spotlight-bar {
      padding: 1.15rem;
    }

    .spotlight-meta {
      width: 100%;
    }

    .spot-link {
      width: 100%;
      text-align: center;
      padding: 0.6rem 0.85rem;
    }
  }
</style>

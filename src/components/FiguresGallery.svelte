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
    border-top: 1px solid var(--border-subtle);
    background: var(--bg-deep);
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
    color: var(--accent-gold);
    margin-bottom: 0.35rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 3.6vw, 2.75rem);
    margin: 0;
    color: var(--text-primary);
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
    gap: 0.75rem;
    border-bottom: 1px solid var(--border-subtle);
  }

  .filter-pill {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.45rem 0.15rem;
    border: none;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease;
  }

  .filter-pill:hover {
    color: var(--text-primary);
  }

  .filter-pill.active {
    color: var(--text-primary);
    border-bottom-color: var(--accent-celeste);
    font-weight: 600;
  }

  .strip-arrows {
    display: flex;
    gap: 0.35rem;
  }

  .arrow-btn {
    width: 34px;
    height: 34px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-strong);
    background: var(--bg-elevated);
    color: var(--text-primary);
    cursor: pointer;
    font-size: 0.9rem;
  }

  .arrow-btn:hover {
    border-color: var(--accent-celeste);
  }

  /* Horizontal Filmstrip */
  .filmstrip {
    display: flex;
    gap: 1rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding-bottom: 0.75rem;
    scrollbar-width: thin;
    scrollbar-color: rgba(111, 168, 201, 0.35) transparent;
  }

  .film-card {
    position: relative;
    flex: 0 0 210px;
    aspect-ratio: 3 / 4;
    border-radius: var(--radius-sm);
    overflow: hidden;
    border: 1px solid var(--border-subtle);
    background: var(--bg-elevated);
    padding: 0;
    text-align: left;
    cursor: pointer;
    scroll-snap-align: start;
    transition: transform 0.25s ease, border-color 0.25s ease;
  }

  .film-card:hover {
    transform: translateY(-2px);
  }

  .film-card.selected {
    border-color: var(--accent-celeste);
  }

  .film-card img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 20%;
    filter: grayscale(42%) contrast(1.08);
    transition: filter 0.35s ease, transform 0.45s ease;
  }

  .film-card:hover img,
  .film-card.selected img {
    filter: grayscale(0%) contrast(1.04);
    transform: scale(1.03);
  }

  .film-era {
    position: absolute;
    top: 0.65rem;
    left: 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    padding: 0.2rem 0.5rem;
    border-radius: var(--radius-sm);
    background: rgba(9, 10, 12, 0.85);
    color: var(--accent-gold);
  }

  .film-caption {
    position: absolute;
    inset: auto 0 0 0;
    padding: 2rem 0.85rem 0.8rem;
    background: linear-gradient(180deg, transparent 0%, rgba(9, 10, 12, 0.94) 85%);
  }

  .film-caption strong {
    display: block;
    font-family: var(--font-display);
    font-size: 1rem;
    color: var(--text-primary);
    line-height: 1.2;
  }

  .film-caption span {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--text-secondary);
    margin-top: 0.15rem;
  }

  /* Spotlight Bar */
  .spotlight-bar {
    margin-top: 1.75rem;
    padding: 1.5rem 0 0;
    border-top: 1px solid var(--border-strong);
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
    color: var(--accent-celeste);
    margin-bottom: 0.25rem;
  }

  .spotlight-main h3 {
    font-family: var(--font-display);
    font-size: 1.35rem;
    margin: 0 0 0.35rem;
    color: var(--text-primary);
  }

  .spotlight-main p {
    margin: 0;
    font-size: 0.92rem;
    color: var(--text-secondary);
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
    color: var(--text-muted);
  }

  .spot-link {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    padding: 0.45rem 0.85rem;
    border-radius: var(--radius-sm);
    background: rgba(201, 154, 69, 0.12);
    border: 1px solid rgba(201, 154, 69, 0.45);
    color: var(--text-primary);
    text-decoration: none;
  }

  .spot-link:hover {
    background: rgba(201, 154, 69, 0.22);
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
      padding: 1.25rem 0 0;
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

<script lang="ts">
  import {
    PHILOSOPHY_BOOKS,
    DOCTRINE_CONCEPTS,
    LEADER_DEBATES,
    LOCAL_ARCHIVAL_REELS,
    CURATED_VIDEOS,
    CONTEMPORARY_DEBATE,
    RECOMMENDED_READINGS,
  } from '../data/philosophy';

  let activeBookId = $state(PHILOSOPHY_BOOKS[0].id);
  let activeLeaderDebateId = $state(LEADER_DEBATES[0].id);
  let activeReelId = $state(LOCAL_ARCHIVAL_REELS[0].id);
  let speakerFilter = $state<string>('all');
  let flippedConcepts = $state<Record<string, boolean>>({});
  let playingVideos = $state<Record<string, boolean>>({});

  function playVideo(id: string) {
    playingVideos = {
      ...playingVideos,
      [id]: true,
    };
    window.dispatchEvent(new CustomEvent('archival-audio-pause'));
  }

  const speakerFilters = [
    { id: 'all', label: 'Todos' },
    { id: 'peron', label: 'Juan D. Perón' },
    { id: 'evita', label: 'Eva Perón' },
    { id: 'nestor', label: 'Néstor Kirchner' },
    { id: 'cristina', label: 'Cristina Fernández' },
    { id: 'pigna', label: 'Felipe Pigna' },
  ] as const;

  const activeBook = $derived(
    PHILOSOPHY_BOOKS.find((b) => b.id === activeBookId) ?? PHILOSOPHY_BOOKS[0]
  );

  const activeLeaderDebate = $derived(
    LEADER_DEBATES.find((d) => d.id === activeLeaderDebateId) ?? LEADER_DEBATES[0]
  );

  const activeReel = $derived(
    LOCAL_ARCHIVAL_REELS.find((r) => r.id === activeReelId) ?? LOCAL_ARCHIVAL_REELS[0]
  );

  const filteredVideos = $derived(
    speakerFilter === 'all'
      ? CURATED_VIDEOS
      : CURATED_VIDEOS.filter((v) => v.speaker === speakerFilter)
  );

  const allCriticActive = $derived(
    DOCTRINE_CONCEPTS.every((c) => Boolean(flippedConcepts[c.id]))
  );

  function toggleConcept(id: string) {
    flippedConcepts = {
      ...flippedConcepts,
      [id]: !flippedConcepts[id],
    };
  }

  function setAllConcepts(showCritic: boolean) {
    const next: Record<string, boolean> = {};
    for (const c of DOCTRINE_CONCEPTS) {
      next[c.id] = showCritic;
    }
    flippedConcepts = next;
  }
</script>

<div class="deep-wrap">
  <!-- 1. LIBROS FUNDAMENTALES -->
  <section id="libros" class="deep-section">
    <div class="container">
      <header class="sec-head">
        <span class="eyebrow">01 · Bibliografía Doctrinaria</span>
        <h2>Los Cuatro Libros Fundamentales</h2>
        <p class="sec-sub">
          Del humanismo comunitario de 1949 al testamento estratégico de 1974: el por qué,
          el cómo, la geopolítica y el hacia dónde en las obras de Perón.
        </p>
      </header>

      <div class="covers-shelf" role="tablist" aria-label="Libros fundamentales">
        {#each PHILOSOPHY_BOOKS as book}
          <button
            type="button"
            role="tab"
            aria-selected={activeBookId === book.id}
            class="cover-card"
            class:active={activeBookId === book.id}
            onclick={() => (activeBookId = book.id)}
          >
            <span class="cover-code">{book.code}</span>
            <strong>{book.title}</strong>
            <span class="cover-axis">{book.axis}</span>
          </button>
        {/each}
      </div>

      {#if activeBook}
        <div class="book-stage" role="tabpanel">
          <div class="bs-main">
            <div>
              <span class="bs-origin">{activeBook.origin}</span>
              <h3>{activeBook.title} ({activeBook.year})</h3>
              <p class="bs-summary">{activeBook.summary}</p>
            </div>

            <blockquote class="bs-quote">
              {activeBook.quote}
              <span>— {activeBook.quoteSource}</span>
            </blockquote>

            <div>
              <a
                href={activeBook.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                class="bcn-link"
              >
                {activeBook.officialLabel}
              </a>
            </div>
          </div>

          <div class="bs-concepts">
            <span class="bs-concepts-label">Ejes centrales de la obra</span>
            <ul class="concept-list">
              {#each activeBook.concepts as c, idx}
                <li class="concept-row">
                  <span class="cr-num">0{idx + 1}</span>
                  <div>
                    <strong>{c.title}</strong>
                    <p>{c.detail}</p>
                  </div>
                </li>
              {/each}
            </ul>
          </div>
        </div>
      {/if}
    </div>
  </section>

  <!-- 2. GLOSARIO DE CONCEPTOS CLAVE -->
  <section id="conceptos" class="deep-section alt-bg">
    <div class="container">
      <div class="sec-head-row">
        <header class="sec-head">
          <span class="eyebrow">02 · Mapa Conceptual</span>
          <h2>Seis Conceptos Clave y Su Debate</h2>
          <p class="sec-sub">
            Alterná en cada tarjeta —o en todas a la vez— entre su formulación doctrinaria original
            y las principales lecturas críticas.
          </p>
        </header>

        <div class="global-toggle" role="group" aria-label="Modo global de conceptos">
          <button
            type="button"
            class="gt-btn"
            class:active={!allCriticActive}
            onclick={() => setAllConcepts(false)}
          >
            Ver todos: Doctrina
          </button>
          <button
            type="button"
            class="gt-btn critic"
            class:active={allCriticActive}
            onclick={() => setAllConcepts(true)}
          >
            Ver todos: Crítica
          </button>
        </div>
      </div>

      <div class="concepts-glossary">
        {#each DOCTRINE_CONCEPTS as item (item.id)}
          {@const showCritic = Boolean(flippedConcepts[item.id])}
          <article class="glossary-card" class:is-critic={showCritic}>
            <div class="gc-top">
              <span class="gc-tag">{item.tag}</span>
              <button
                type="button"
                class="gc-toggle"
                class:critic={showCritic}
                onclick={() => toggleConcept(item.id)}
              >
                {showCritic ? 'Ver en la doctrina ↺' : 'Ver debate crítico ⇄'}
              </button>
            </div>

            <h3>{item.title}</h3>

            {#if !showCritic}
              <p class="gc-text">{item.definition}</p>
              <span class="gc-src">Fuente: {item.source}</span>
            {:else}
              <p class="gc-text critic-text">{item.counterpoint}</p>
              <span class="gc-src">Lectura historiográfica / crítica</span>
            {/if}
          </article>
        {/each}
      </div>
    </div>
  </section>

  <!-- 3. DEBATES FILOSOFICOS DE REFERENTES -->
  <section id="debates-lideres" class="deep-section">
    <div class="container">
      <header class="sec-head">
        <span class="eyebrow">03 · Debates de Referentes</span>
        <h2>Seis Debates Filosóficos Propuestos por Sus Líderes</h2>
        <p class="sec-sub">
          De la ecología y la salud pública hasta la colonización cultural y la deuda externa:
          qué tesis plantearon y qué contrapuntos abrió la historia.
        </p>
      </header>

      <div class="leaders-pills" role="tablist" aria-label="Seleccionar referente">
        {#each LEADER_DEBATES as ld}
          <button
            type="button"
            role="tab"
            aria-selected={activeLeaderDebateId === ld.id}
            class="leader-pill"
            class:active={activeLeaderDebateId === ld.id}
            onclick={() => (activeLeaderDebateId = ld.id)}
          >
            <img src={ld.portrait} alt={ld.leader} />
            <div>
              <strong>{ld.leader}</strong>
              <span>{ld.topic}</span>
            </div>
          </button>
        {/each}
      </div>

      {#if activeLeaderDebate}
        <div class="leader-stage" role="tabpanel">
          <div class="ls-profile">
            <img src={activeLeaderDebate.portrait} alt={activeLeaderDebate.leader} />
            <div class="ls-meta">
              <span class="ls-year">{activeLeaderDebate.year} · {activeLeaderDebate.work}</span>
              <h3>{activeLeaderDebate.leader}</h3>
              <span class="ls-source">{activeLeaderDebate.source}</span>
            </div>
          </div>

          <blockquote class="ls-question">
            «{activeLeaderDebate.question}»
          </blockquote>

          <div class="ls-columns">
            <div class="ls-col thesis">
              <span class="ls-col-tag">Tesis propuesta</span>
              <p>{activeLeaderDebate.thesis}</p>
            </div>
            <div class="ls-col counterpoint">
              <span class="ls-col-tag">Contrapunto y debate crítico</span>
              <p>{activeLeaderDebate.counterpoint}</p>
            </div>
          </div>
        </div>
      {/if}
    </div>
  </section>

  <!-- 4. VIDEOTECA DOCTRINARIA -->
  <section id="videoteca" class="deep-section alt-bg">
    <div class="container">
      <header class="sec-head">
        <span class="eyebrow">04 · Archivo Audiovisual</span>
        <h2>Videoteca: Perón, Evita, Néstor, Cristina y Pigna</h2>
        <p class="sec-sub">
          Registros fílmicos originales reproducibles en página junto a una selección curada de discursos,
          entrevistas y documentales en canales oficiales.
        </p>
      </header>

      <!-- Local Playable AGN Reels -->
      <div class="local-cinema">
        <div class="lc-head">
          <div>
            <span class="lc-badge">Reproducción directa · Archivo AGN 1953</span>
            <h3>{activeReel.title}</h3>
            <p>{activeReel.description}</p>
          </div>
          <div class="reel-switcher">
            {#each LOCAL_ARCHIVAL_REELS as reel, idx}
              <button
                type="button"
                class="reel-pill"
                class:active={activeReelId === reel.id}
                onclick={() => (activeReelId = reel.id)}
              >
                Rollo 0{idx + 1} ({reel.year})
              </button>
            {/each}
          </div>
        </div>

        {#key activeReel.id}
          <video class="lc-video" controls preload="metadata" poster={activeReel.poster}>
            <source src={activeReel.src} type="video/webm" />
          </video>
        {/key}
        <span class="lc-credit">{activeReel.credit}</span>
      </div>

      <!-- Filterable Curated Video Grid -->
      <div class="filter-bar">
        <span class="fb-label">Filtrar por referente / historiador:</span>
        <div class="fb-pills" role="tablist" aria-label="Filtrar videos por protagonista">
          {#each speakerFilters as sf}
            <button
              type="button"
              role="tab"
              aria-selected={speakerFilter === sf.id}
              class="fb-pill"
              class:active={speakerFilter === sf.id}
              onclick={() => (speakerFilter = sf.id)}
            >
              {sf.label}
            </button>
          {/each}
        </div>
      </div>

      <div class="videos-grid">
        {#each filteredVideos as vid (vid.id)}
          <article class="video-card">
            {#if vid.youtubeId && playingVideos[vid.id]}
              <div class="vc-embed">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}?autoplay=1&rel=0`}
                  title={vid.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowfullscreen
                ></iframe>
              </div>
            {:else if vid.youtubeId}
              <button
                type="button"
                class="vc-thumb vc-play-facade"
                onclick={() => playVideo(vid.id)}
                aria-label={`Reproducir ${vid.title}`}
              >
                <img src={vid.thumbnail} alt={vid.title} loading="lazy" />
                <div class="vc-scrim"></div>
                <span class="vc-play-pill">▶ Reproducir acá</span>
                <span class="vc-speaker">{vid.speakerLabel}</span>
                <span class="vc-year">{vid.year}</span>
              </button>
            {:else}
              <a
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                class="vc-thumb"
              >
                <img src={vid.thumbnail} alt={vid.title} loading="lazy" />
                <div class="vc-scrim"></div>
                <span class="vc-ext-badge">Archivo externo ↗</span>
                <span class="vc-speaker">{vid.speakerLabel}</span>
                <span class="vc-year">{vid.year}</span>
              </a>
            {/if}

            <div class="vc-body">
              <span class="vc-repo">{vid.repository}</span>
              <h4>{vid.title}</h4>
              <p>{vid.description}</p>
              <a
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                class="vc-link"
              >
                {vid.youtubeId ? 'Ver en YouTube ↗' : 'Abrir en archivo oficial ↗'}
              </a>
            </div>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <!-- 5. DEBATE CONTEMPORANEO -->
  <section id="debate-actual" class="deep-section">
    <div class="container">
      <header class="sec-head">
        <span class="eyebrow">05 · Lectura Actual</span>
        <h2>¿Por qué sigue en debate hoy entre los jóvenes?</h2>
        <p class="sec-sub">
          Dos miradas frente a frente: qué argumentos reivindican la vigencia de estos textos y qué
          objeciones estructurales sostienen sus críticos.
        </p>
      </header>

      <div class="debate-columns">
        {#each CONTEMPORARY_DEBATE as pos (pos.id)}
          <article class="debate-col" class:is-vigencia={pos.id === 'vigencia'} class:is-objeciones={pos.id === 'objeciones'}>
            <div class="dc-head">
              <span class="dc-tag">{pos.id === 'vigencia' ? 'Vigencia y aportes' : 'Críticas y tensiones'}</span>
              <h3>{pos.label}</h3>
              <span class="dc-attr">Enfoque: {pos.attribution}</span>
            </div>
            <p class="dc-summary">{pos.summary}</p>
            <ul class="dc-list">
              {#each pos.points as pt}
                <li>{pt}</li>
              {/each}
            </ul>
          </article>
        {/each}
      </div>

      <div class="readings-wrap">
        <div class="readings-head">
          <span class="eyebrow">05B · Lecturas Contrastadas</span>
          <h3>Para seguir leyendo sin sesgos</h3>
        </div>
        <div class="readings-grid">
          {#each RECOMMENDED_READINGS as book}
            <a
              href={book.url}
              target="_blank"
              rel="noopener noreferrer"
              class="reading-card"
            >
              <span class="rc-tag">{book.tag}</span>
              <h4>{book.title}</h4>
              <span class="rc-author">{book.author}</span>
              <p>{book.focus}</p>
              <span class="rc-cta">Consultar fuente ↗</span>
            </a>
          {/each}
        </div>
      </div>
    </div>
  </section>
</div>

<style>
  .deep-section {
    padding: 4.5rem 0;
    border-top: 1px solid var(--border-subtle);
    scroll-margin-top: 4.5rem;
  }

  .alt-bg {
    background: var(--bg-elevated);
  }

  .sec-head {
    max-width: 720px;
    margin-bottom: 2.2rem;
  }

  .sec-head-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.25rem;
    margin-bottom: 2.2rem;
  }

  .sec-head-row .sec-head {
    margin-bottom: 0;
  }

  .eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--accent-gold);
    margin-bottom: 0.4rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.85rem, 3.5vw, 2.75rem);
    margin: 0 0 0.55rem;
    color: var(--text-primary);
    line-height: 1.08;
  }

  .sec-sub {
    font-family: var(--font-serif);
    color: var(--text-secondary);
    font-size: 1.02rem;
    margin: 0;
  }

  /* Books */
  .covers-shelf {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.95rem;
    margin-bottom: 1.25rem;
  }

  .cover-card {
    position: relative;
    text-align: left;
    padding: 1.2rem 1.15rem;
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    border: 1px solid var(--border-subtle);
    border-top: 2px solid transparent;
    color: var(--text-secondary);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 0.38rem;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .cover-card:hover {
    border-color: var(--border-accent);
  }

  .cover-card.active {
    background: rgba(111, 168, 201, 0.1);
    border-color: var(--border-accent);
    border-top: 2px solid var(--accent-celeste);
  }

  .cover-code {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--accent-gold);
  }

  .cover-card strong {
    font-family: var(--font-display);
    font-size: 1.08rem;
    line-height: 1.2;
    color: var(--text-primary);
  }

  .cover-axis {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--text-muted);
  }

  .book-stage {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 2rem;
    padding: 1.9rem 2rem;
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    border: 1px solid var(--border-subtle);
  }

  .bs-main {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.25rem;
  }

  .bs-origin {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-celeste);
    margin-bottom: 0.35rem;
  }

  .bs-main h3 {
    font-family: var(--font-display);
    font-size: 1.65rem;
    margin: 0 0 0.5rem;
    color: var(--text-primary);
    line-height: 1.15;
  }

  .bs-summary {
    font-family: var(--font-serif);
    color: var(--text-secondary);
    font-size: 1rem;
    margin: 0;
    line-height: 1.55;
  }

  .bs-quote {
    margin: 0;
    padding: 0.25rem 0 0.25rem 1rem;
    border-left: 2px solid var(--accent-gold);
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.06rem;
    color: var(--text-primary);
    line-height: 1.48;
  }

  .bs-quote span {
    display: block;
    margin-top: 0.45rem;
    font-style: normal;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
  }

  .bcn-link {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    padding: 0.55rem 0.95rem;
    border-radius: var(--radius-sm);
    border: 1px solid rgba(201, 154, 69, 0.45);
    background: rgba(201, 154, 69, 0.1);
    color: var(--text-primary);
    text-decoration: none;
    white-space: nowrap;
    transition: background-color 0.2s ease;
  }

  .bcn-link:hover {
    background: rgba(201, 154, 69, 0.22);
  }

  .bs-concepts {
    padding-left: 1.75rem;
    border-left: 1px solid var(--border-subtle);
  }

  .bs-concepts-label {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--accent-gold);
    margin-bottom: 0.85rem;
  }

  .concept-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .concept-row {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 0.85rem;
    padding: 0.85rem 0;
    border-top: 1px solid var(--border-subtle);
  }

  .concept-row:last-child {
    padding-bottom: 0;
  }

  .cr-num {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-celeste);
    padding-top: 0.15rem;
  }

  .concept-row strong {
    display: block;
    font-family: var(--font-display);
    font-size: 1rem;
    color: var(--text-primary);
    margin-bottom: 0.2rem;
  }

  .concept-row p {
    margin: 0;
    font-size: 0.86rem;
    color: var(--text-secondary);
    line-height: 1.48;
  }

  /* Glossary */
  .global-toggle {
    display: flex;
    gap: 0.45rem;
    flex-wrap: wrap;
  }

  .gt-btn {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.45rem 0.85rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-subtle);
    background: var(--bg-deep);
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .gt-btn.active {
    background: var(--accent-celeste);
    border-color: var(--accent-celeste);
    color: var(--bg-deep);
    font-weight: 600;
  }

  .gt-btn.critic.active {
    background: var(--accent-terracotta);
    border-color: var(--accent-terracotta);
    color: var(--bg-deep);
  }

  .concepts-glossary {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.15rem;
  }

  .glossary-card {
    padding: 1.25rem 1.35rem;
    border-radius: var(--radius-sm);
    background: var(--bg-deep);
    border: 1px solid var(--border-subtle);
    border-top: 2px solid var(--accent-celeste);
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    transition: border-color 0.2s ease;
  }

  .glossary-card.is-critic {
    border-top-color: var(--accent-terracotta);
  }

  .gc-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }

  .gc-tag {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--accent-gold);
    text-transform: uppercase;
  }

  .gc-toggle {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    padding: 0.24rem 0.6rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-accent);
    background: rgba(111, 168, 201, 0.1);
    color: var(--text-primary);
    cursor: pointer;
  }

  .gc-toggle.critic {
    border-color: rgba(196, 104, 79, 0.55);
    background: rgba(196, 104, 79, 0.16);
  }

  .glossary-card h3 {
    font-family: var(--font-display);
    font-size: 1.22rem;
    margin: 0;
    color: var(--text-primary);
  }

  .gc-text {
    margin: 0;
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.5;
    flex-grow: 1;
  }

  .gc-src {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--text-muted);
  }

  /* Leaders Philosophical Debates */
  .leaders-pills {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.85rem;
    margin-bottom: 1.4rem;
  }

  .leader-pill {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.72rem 0.9rem;
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    border: 1px solid var(--border-subtle);
    color: var(--text-secondary);
    text-align: left;
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .leader-pill:hover {
    border-color: var(--border-accent);
  }

  .leader-pill.active {
    background: rgba(111, 168, 201, 0.12);
    border-color: var(--accent-celeste);
    color: var(--text-primary);
  }

  .leader-pill img {
    width: 46px;
    height: 46px;
    border-radius: var(--radius-sm);
    object-fit: cover;
    object-position: center 20%;
    flex-shrink: 0;
  }

  .leader-pill strong {
    display: block;
    font-family: var(--font-display);
    font-size: 0.96rem;
    color: var(--text-primary);
    line-height: 1.2;
  }

  .leader-pill span {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--accent-gold);
    margin-top: 0.18rem;
  }

  .leader-stage {
    padding: 1.85rem 2rem;
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    border: 1px solid var(--border-subtle);
  }

  .ls-profile {
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
    align-items: center;
    padding-bottom: 1.2rem;
    margin-bottom: 1.2rem;
    border-bottom: 1px solid var(--border-subtle);
  }

  .ls-profile img {
    width: 78px;
    height: 92px;
    border-radius: var(--radius-sm);
    object-fit: cover;
    object-position: center 20%;
    border: 1px solid var(--border-subtle);
  }

  .ls-meta {
    flex: 1;
    min-width: 0;
  }

  .ls-year {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-celeste);
    margin-bottom: 0.25rem;
  }

  .ls-meta h3 {
    font-family: var(--font-display);
    font-size: 1.5rem;
    margin: 0 0 0.25rem;
    color: var(--text-primary);
  }

  .ls-source {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-muted);
  }

  .ls-question {
    margin: 0 0 1.35rem;
    padding-left: 1rem;
    border-left: 2px solid var(--accent-gold);
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(1.12rem, 1.8vw, 1.35rem);
    color: var(--text-primary);
    line-height: 1.4;
  }

  .ls-columns {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.1rem;
  }

  .ls-col {
    padding: 1.1rem 1.2rem;
    border-radius: var(--radius-sm);
  }

  .ls-col.thesis {
    background: rgba(111, 168, 201, 0.08);
    border-left: 2px solid var(--accent-celeste);
  }

  .ls-col.counterpoint {
    background: rgba(201, 154, 69, 0.07);
    border-left: 2px solid var(--accent-gold);
  }

  .ls-col-tag {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--text-primary);
    margin-bottom: 0.4rem;
  }

  .ls-col p {
    margin: 0;
    font-size: 0.92rem;
    color: var(--text-secondary);
    line-height: 1.52;
  }

  /* Videoteca */
  .local-cinema {
    padding: 1.5rem;
    border-radius: var(--radius-md);
    background: var(--bg-deep);
    border: 1px solid var(--border-subtle);
    margin-bottom: 2.4rem;
  }

  .lc-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .lc-badge {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--accent-celeste);
    margin-bottom: 0.25rem;
  }

  .lc-head h3 {
    font-family: var(--font-display);
    font-size: 1.32rem;
    margin: 0 0 0.25rem;
    color: var(--text-primary);
  }

  .lc-head p {
    margin: 0;
    font-size: 0.9rem;
    color: var(--text-secondary);
    max-width: 60ch;
  }

  .reel-switcher {
    display: flex;
    gap: 0.45rem;
  }

  .reel-pill {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.35rem 0.75rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-subtle);
    background: transparent;
    color: var(--text-secondary);
    cursor: pointer;
  }

  .reel-pill.active {
    background: var(--accent-celeste);
    color: var(--bg-deep);
    border-color: var(--accent-celeste);
    font-weight: 600;
  }

  .lc-video {
    width: 100%;
    max-height: 480px;
    border-radius: var(--radius-sm);
    background: #000;
    display: block;
    margin-bottom: 0.65rem;
  }

  .lc-credit {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-muted);
  }

  .filter-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.85rem;
    margin-bottom: 1.4rem;
  }

  .fb-label {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: var(--text-secondary);
  }

  .fb-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .fb-pill {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.4rem 0.8rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-subtle);
    background: var(--bg-deep);
    color: var(--text-secondary);
    cursor: pointer;
  }

  .fb-pill.active {
    background: var(--accent-gold);
    color: var(--bg-deep);
    border-color: var(--accent-gold);
    font-weight: 600;
  }

  .videos-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
  }

  .video-card {
    border-radius: var(--radius-sm);
    overflow: hidden;
    background: var(--bg-deep);
    border: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    transition: border-color 0.2s ease;
  }

  .video-card:hover {
    border-color: var(--border-accent);
  }

  .vc-thumb {
    position: relative;
    display: block;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: var(--bg-deep);
  }

  .vc-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 22%;
    filter: grayscale(40%) contrast(1.06);
    transition: transform 0.45s ease, filter 0.35s ease;
  }

  .video-card:hover .vc-thumb img {
    transform: scale(1.03);
    filter: grayscale(0%);
  }

  .vc-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(9, 10, 12, 0.28) 0%, rgba(9, 10, 12, 0.82) 100%);
  }

  .vc-ext-badge {
    position: absolute;
    top: 0.7rem;
    right: 0.7rem;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    padding: 0.24rem 0.55rem;
    border-radius: var(--radius-sm);
    background: rgba(9, 10, 12, 0.86);
    border: 1px solid var(--border-strong);
    color: var(--text-primary);
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  .video-card:hover .vc-ext-badge {
    border-color: var(--accent-gold);
    color: var(--accent-gold);
  }

  .vc-speaker {
    position: absolute;
    left: 0.75rem;
    bottom: 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    padding: 0.2rem 0.5rem;
    border-radius: var(--radius-sm);
    background: rgba(9, 10, 12, 0.85);
    color: var(--accent-celeste);
  }

  .vc-year {
    position: absolute;
    right: 0.75rem;
    bottom: 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--accent-gold);
  }

  .vc-embed {
    aspect-ratio: 16 / 9;
    width: 100%;
    background: #000;
  }

  .vc-embed iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }

  .vc-play-facade {
    border: none;
    padding: 0;
    width: 100%;
    cursor: pointer;
    text-align: left;
  }

  .vc-play-pill {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    font-weight: 600;
    padding: 0.55rem 1.05rem;
    border-radius: var(--radius-sm);
    background: rgba(9, 10, 12, 0.88);
    border: 1px solid var(--accent-celeste);
    color: var(--text-primary);
    white-space: nowrap;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .vc-play-facade:hover .vc-play-pill {
    background: var(--accent-celeste);
    color: var(--bg-deep);
    border-color: var(--accent-celeste);
  }

  .vc-body {
    padding: 1.1rem 1.2rem 1.2rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  }

  .vc-repo {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--text-muted);
    margin-bottom: 0.3rem;
  }

  .vc-body h4 {
    font-family: var(--font-display);
    font-size: 1.06rem;
    margin: 0 0 0.4rem;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .vc-body p {
    margin: 0 0 0.85rem;
    font-size: 0.85rem;
    color: var(--text-secondary);
    flex-grow: 1;
  }

  .vc-link {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--accent-gold);
    text-decoration: none;
  }

  .vc-link:hover {
    text-decoration: underline;
  }

  /* Contemporary Debate Side-by-Side */
  .debate-columns {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }

  .debate-col {
    padding: 1.65rem 1.8rem;
    border-radius: var(--radius-md);
    background: var(--bg-elevated);
    border: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .debate-col.is-vigencia {
    border-top: 2px solid var(--accent-celeste);
  }

  .debate-col.is-objeciones {
    border-top: 2px solid var(--accent-terracotta);
  }

  .dc-head {
    padding-bottom: 0.85rem;
    border-bottom: 1px solid var(--border-subtle);
  }

  .dc-tag {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 0.35rem;
  }

  .is-vigencia .dc-tag {
    color: var(--accent-celeste);
  }

  .is-objeciones .dc-tag {
    color: var(--accent-terracotta);
  }

  .dc-head h3 {
    font-family: var(--font-display);
    font-size: 1.38rem;
    margin: 0 0 0.3rem;
    color: var(--text-primary);
    line-height: 1.2;
  }

  .dc-attr {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-muted);
  }

  .dc-summary {
    font-family: var(--font-serif);
    font-size: 1rem;
    color: var(--text-primary);
    margin: 0;
    line-height: 1.5;
  }

  .dc-list {
    margin: 0;
    padding-left: 1.15rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
    line-height: 1.52;
  }

  .dc-list li {
    margin-bottom: 0.45rem;
  }

  .dc-list li:last-child {
    margin-bottom: 0;
  }

  /* Readings */
  .readings-wrap {
    margin-top: 3rem;
  }

  .readings-head h3 {
    font-family: var(--font-display);
    font-size: clamp(1.35rem, 2.5vw, 1.85rem);
    margin: 0 0 1.25rem;
    color: var(--text-primary);
  }

  .readings-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
  }

  .reading-card {
    display: flex;
    flex-direction: column;
    gap: 0.38rem;
    padding: 1.25rem 1.3rem;
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    border: 1px solid var(--border-subtle);
    text-decoration: none;
    color: inherit;
    transition: border-color 0.2s ease;
  }

  .reading-card:hover {
    border-color: var(--accent-celeste);
  }

  .rc-tag {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-transform: uppercase;
    color: var(--accent-gold);
  }

  .reading-card h4 {
    font-family: var(--font-display);
    font-size: 1.05rem;
    margin: 0;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .rc-author {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-celeste);
  }

  .reading-card p {
    margin: 0.2rem 0 0.6rem;
    font-size: 0.84rem;
    color: var(--text-secondary);
    line-height: 1.45;
    flex-grow: 1;
  }

  .rc-cta {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-gold);
    margin-top: auto;
  }

  @media (max-width: 960px) {
    .concepts-glossary,
    .videos-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .readings-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 900px) {
    .covers-shelf,
    .leaders-pills {
      grid-template-columns: repeat(2, 1fr);
    }

    .book-stage,
    .ls-columns,
    .debate-columns {
      grid-template-columns: 1fr;
    }

    .bs-concepts {
      padding-left: 0;
      padding-top: 1.25rem;
      border-left: none;
      border-top: 1px solid rgba(247, 243, 235, 0.1);
    }
  }

  @media (max-width: 640px) {
    .global-toggle {
      width: 100%;
    }

    .gt-btn {
      flex: 1;
      text-align: center;
    }

    .gc-top {
      flex-wrap: wrap;
    }

    .leaders-pills {
      display: flex;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scrollbar-width: none;
      gap: 0.65rem;
      width: calc(100% + 2rem);
      margin: 0 -1rem 1.2rem;
      padding: 0 1rem 0.25rem;
    }

    .leaders-pills::-webkit-scrollbar {
      display: none;
    }

    .leader-pill {
      flex: 0 0 220px;
      scroll-snap-align: start;
    }
  }

  @media (max-width: 620px) {
    .concepts-glossary,
    .videos-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 600px) {
    .deep-section {
      padding: 3rem 0;
      scroll-margin-top: 6rem;
    }

    .book-stage,
    .leader-stage,
    .local-cinema,
    .debate-col {
      padding: 1.25rem 1.1rem;
    }

    .reel-switcher {
      flex-wrap: wrap;
    }

    .fb-pills {
      flex-wrap: nowrap;
      overflow-x: auto;
      width: calc(100% + 2rem);
      max-width: none;
      margin: 0 -1rem;
      padding: 0 1rem 0.2rem;
      scrollbar-width: none;
    }

    .fb-pills::-webkit-scrollbar {
      display: none;
    }

    .fb-pill {
      white-space: nowrap;
    }
  }

  @media (max-width: 560px) {
    .covers-shelf {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.65rem;
    }

    .cover-card {
      padding: 0.85rem;
    }

    .readings-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 480px) {
    .cover-axis {
      display: none;
    }

    .bcn-link {
      white-space: normal;
      text-align: center;
      width: 100%;
    }
  }
</style>

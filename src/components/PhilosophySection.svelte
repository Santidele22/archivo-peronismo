<script lang="ts">
  import {
    PHILOSOPHY_BOOKS,
    LOCAL_ARCHIVAL_REELS,
    DOCTRINE_AUDIOVISUALS,
    CONTEMPORARY_DEBATE,
  } from '../data/philosophy';

  let activeBookId = $state(PHILOSOPHY_BOOKS[0].id);
  let activeReelId = $state(LOCAL_ARCHIVAL_REELS[0].id);
  let activeDebateId = $state<'vigencia' | 'objeciones' | null>(null);

  const activeBook = $derived(
    PHILOSOPHY_BOOKS.find((b) => b.id === activeBookId) ?? PHILOSOPHY_BOOKS[0]
  );

  const activeReel = $derived(
    LOCAL_ARCHIVAL_REELS.find((r) => r.id === activeReelId) ?? LOCAL_ARCHIVAL_REELS[0]
  );

  const activeDebate = $derived(
    activeDebateId
      ? CONTEMPORARY_DEBATE.find((d) => d.id === activeDebateId) ?? null
      : null
  );

  function toggleDebate(id: 'vigencia' | 'objeciones') {
    activeDebateId = activeDebateId === id ? null : id;
  }
</script>

<section id="filosofia" class="philo-section">
  <div class="container">
    <header class="philo-head reveal-block">
      <span class="philo-eyebrow">Obras Fundamentales & Videoteca (1949–1974)</span>
      <h2>Filosofía y Doctrina en Primera Persona</h2>
      <p class="philo-sub">
        Elegí un libro para ver sus ideas centrales o reproducí los rollos de archivo de 1953.
      </p>
    </header>

    <!-- 4-Cover Editorial Shelf -->
    <div class="covers-shelf reveal-block" role="tablist" aria-label="Libros fundamentales de Perón">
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
      <div class="book-spotlight reveal-block" role="tabpanel">
        <div class="bs-head">
          <div>
            <h3>{activeBook.title} ({activeBook.year})</h3>
            <p class="bs-summary">{activeBook.summary}</p>
          </div>
          <a
            href={activeBook.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="bcn-link"
          >
            {activeBook.officialLabel}
          </a>
        </div>

        <div class="concept-pills">
          {#each activeBook.concepts as c}
            <div class="concept-pill">
              <strong>{c.title}</strong>
              <p>{c.detail}</p>
            </div>
          {/each}
        </div>

        <blockquote class="bs-quote">
          {activeBook.quote}
          <span>— {activeBook.quoteSource}</span>
        </blockquote>
      </div>
    {/if}

    <!-- Archival Video Player + Compact Doctrine Links -->
    <div class="videoteca-grid reveal-block">
      <div class="reel-player-card">
        <div class="reel-header">
          <span class="philo-eyebrow">Cinemateca AGN · 1953</span>
          <div class="reel-switcher">
            {#each LOCAL_ARCHIVAL_REELS as reel, idx}
              <button
                type="button"
                class="reel-pill"
                class:active={activeReelId === reel.id}
                onclick={() => (activeReelId = reel.id)}
              >
                Rollo 0{idx + 1}
              </button>
            {/each}
          </div>
        </div>

        {#key activeReel.id}
          <video
            class="reel-video"
            controls
            preload="metadata"
            poster={activeReel.poster}
          >
            <source src={activeReel.src} type="video/webm" />
          </video>
        {/key}

        <div class="reel-caption">
          <strong>{activeReel.title}</strong>
          <span>{activeReel.credit}</span>
        </div>
      </div>

      <div class="doctrine-links-col">
        <span class="philo-eyebrow">Perón explicando la doctrina</span>
        {#each DOCTRINE_AUDIOVISUALS as item}
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            class="doc-av-line"
          >
            <div>
              <span class="dal-year">{item.year} · {item.repository}</span>
              <strong>{item.title}</strong>
              <p>{item.description}</p>
            </div>
            <span class="dal-arrow">↗</span>
          </a>
        {/each}
      </div>
    </div>

    <!-- Collapsed-by-default Contemporary Debate Strip -->
    <div class="debate-strip reveal-block">
      <div class="debate-strip-head">
        <span>¿Por qué sigue en debate hoy entre las nuevas generaciones?</span>
        <div class="debate-pills" role="tablist">
          {#each CONTEMPORARY_DEBATE as pos}
            <button
              type="button"
              role="tab"
              aria-selected={activeDebateId === pos.id}
              class="debate-pill"
              class:active={activeDebateId === pos.id}
              onclick={() => toggleDebate(pos.id)}
            >
              {pos.label} {activeDebateId === pos.id ? '▲' : '▼'}
            </button>
          {/each}
        </div>
      </div>

      {#if activeDebate}
        <div class="debate-strip-body" role="tabpanel">
          <span class="debate-attr">Enfoque: {activeDebate.attribution}</span>
          <p>{activeDebate.summary}</p>
          <ul>
            {#each activeDebate.points as pt}
              <li>{pt}</li>
            {/each}
          </ul>
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .philo-section {
    padding: 5.5rem 0;
    border-top: 1px solid rgba(247, 243, 235, 0.12);
    background: linear-gradient(180deg, rgba(8, 11, 16, 0.92) 0%, rgba(12, 17, 26, 0.96) 100%);
  }

  .philo-head {
    margin-bottom: 2rem;
    max-width: 680px;
  }

  .philo-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #f0b94a;
    margin-bottom: 0.35rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 3.6vw, 2.8rem);
    margin: 0 0 0.45rem;
    color: #f7f3eb;
    line-height: 1.08;
  }

  .philo-sub {
    font-family: var(--font-serif);
    color: #c2cbd8;
    font-size: 1rem;
    margin: 0;
  }

  /* 4-Cover Shelf */
  .covers-shelf {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.95rem;
    margin-bottom: 1.25rem;
  }

  .cover-card {
    text-align: left;
    padding: 1.2rem 1.15rem;
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.85);
    border: 1px solid rgba(247, 243, 235, 0.12);
    color: #c2cbd8;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
  }

  .cover-card:hover {
    transform: translateY(-2px);
    border-color: rgba(92, 192, 255, 0.45);
    color: #f7f3eb;
  }

  .cover-card.active {
    background: rgba(92, 192, 255, 0.14);
    border-color: #5cc0ff;
    color: #f7f3eb;
  }

  .cover-code {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #f0b94a;
  }

  .cover-card strong {
    font-family: var(--font-display);
    font-size: 1.12rem;
    line-height: 1.2;
    color: #f7f3eb;
  }

  .cover-axis {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: #8492a6;
  }

  /* Selected Book Spotlight */
  .book-spotlight {
    padding: 1.6rem 1.75rem;
    border-radius: 14px;
    background: rgba(13, 18, 28, 0.9);
    border: 1px solid rgba(247, 243, 235, 0.12);
    margin-bottom: 2rem;
  }

  .bs-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1.2rem;
  }

  .bs-head h3 {
    font-family: var(--font-display);
    font-size: 1.45rem;
    margin: 0 0 0.3rem;
    color: #f7f3eb;
  }

  .bs-summary {
    font-family: var(--font-serif);
    color: #c2cbd8;
    font-size: 0.96rem;
    margin: 0;
    max-width: 64ch;
  }

  .bcn-link {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    padding: 0.5rem 0.9rem;
    border-radius: 6px;
    border: 1px solid rgba(240, 185, 74, 0.45);
    background: rgba(240, 185, 74, 0.1);
    color: #f7f3eb;
    text-decoration: none;
    white-space: nowrap;
  }

  .concept-pills {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.85rem;
    margin-bottom: 1.15rem;
  }

  .concept-pill {
    padding: 0.85rem 1rem;
    border-radius: 8px;
    background: rgba(247, 243, 235, 0.03);
    border: 1px solid rgba(247, 243, 235, 0.09);
  }

  .concept-pill strong {
    display: block;
    font-family: var(--font-display);
    font-size: 0.95rem;
    color: #5cc0ff;
    margin-bottom: 0.25rem;
  }

  .concept-pill p {
    margin: 0;
    font-size: 0.84rem;
    color: #c2cbd8;
    line-height: 1.4;
  }

  .bs-quote {
    margin: 0;
    padding-top: 0.9rem;
    border-top: 1px solid rgba(247, 243, 235, 0.08);
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1rem;
    color: #f7f3eb;
  }

  .bs-quote span {
    display: inline-block;
    margin-left: 0.5rem;
    font-style: normal;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: #8492a6;
  }

  /* Videoteca */
  .videoteca-grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 1.4rem;
    margin-bottom: 1.75rem;
    align-items: start;
  }

  .reel-player-card {
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.9);
    border: 1px solid rgba(247, 243, 235, 0.12);
    padding: 1.15rem;
  }

  .reel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.75rem;
  }

  .reel-switcher {
    display: flex;
    gap: 0.4rem;
  }

  .reel-pill {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    padding: 0.28rem 0.65rem;
    border-radius: 999px;
    border: 1px solid rgba(247, 243, 235, 0.16);
    background: transparent;
    color: #c2cbd8;
    cursor: pointer;
  }

  .reel-pill.active {
    background: #5cc0ff;
    color: #060a10;
    border-color: #5cc0ff;
    font-weight: 600;
  }

  .reel-video {
    width: 100%;
    border-radius: 8px;
    background: #000;
    aspect-ratio: 16 / 10;
    display: block;
    margin-bottom: 0.75rem;
  }

  .reel-caption strong {
    display: block;
    font-family: var(--font-display);
    font-size: 1rem;
    color: #f7f3eb;
  }

  .reel-caption span {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: #8492a6;
  }

  .doctrine-links-col {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .doc-av-line {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 0.95rem 1.1rem;
    border-radius: 10px;
    background: rgba(13, 18, 28, 0.85);
    border: 1px solid rgba(247, 243, 235, 0.12);
    text-decoration: none;
    color: inherit;
    transition: border-color 0.2s ease;
  }

  .doc-av-line:hover {
    border-color: #5cc0ff;
  }

  .dal-year {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: #f0b94a;
    margin-bottom: 0.2rem;
  }

  .doc-av-line strong {
    display: block;
    font-family: var(--font-display);
    font-size: 0.98rem;
    color: #f7f3eb;
    margin-bottom: 0.2rem;
  }

  .doc-av-line p {
    margin: 0;
    font-size: 0.82rem;
    color: #c2cbd8;
  }

  .dal-arrow {
    font-family: var(--font-mono);
    color: #5cc0ff;
    font-size: 1rem;
  }

  /* Debate Strip */
  .debate-strip {
    padding: 1.15rem 1.4rem;
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.88);
    border: 1px solid rgba(247, 243, 235, 0.12);
  }

  .debate-strip-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.85rem;
  }

  .debate-strip-head span {
    font-family: var(--font-display);
    font-size: 1.05rem;
    color: #f7f3eb;
  }

  .debate-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
  }

  .debate-pill {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.38rem 0.78rem;
    border-radius: 999px;
    border: 1px solid rgba(247, 243, 235, 0.16);
    background: rgba(247, 243, 235, 0.04);
    color: #c2cbd8;
    cursor: pointer;
  }

  .debate-pill.active {
    background: rgba(92, 192, 255, 0.16);
    border-color: #5cc0ff;
    color: #f7f3eb;
  }

  .debate-strip-body {
    margin-top: 0.9rem;
    padding-top: 0.9rem;
    border-top: 1px solid rgba(247, 243, 235, 0.1);
  }

  .debate-attr {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #5cc0ff;
    margin-bottom: 0.35rem;
  }

  .debate-strip-body p {
    font-family: var(--font-serif);
    margin: 0 0 0.55rem;
    color: #f7f3eb;
    font-size: 0.94rem;
  }

  .debate-strip-body ul {
    margin: 0;
    padding-left: 1.15rem;
    color: #c2cbd8;
    font-size: 0.85rem;
  }

  @media (max-width: 900px) {
    .covers-shelf {
      grid-template-columns: repeat(2, 1fr);
    }

    .concept-pills,
    .videoteca-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

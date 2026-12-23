<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import type { Chapter, Perspective } from '../data/chapters';

  let { chapters }: { chapters: Chapter[] } = $props();

  let activeChapterId = $state<string | null>(null);
  let selectedTabId = $state<Perspective['id']>('doctrinaria');
  let cleanupFn: (() => void) | null = null;

  const activeChapter = $derived(
    chapters.find((c) => c.id === activeChapterId) ?? null
  );

  const activePerspective = $derived(
    activeChapter?.perspectives.find((p) => p.id === selectedTabId) ??
      activeChapter?.perspectives[0] ??
      null
  );

  function closeDrawer() {
    activeChapterId = null;
  }

  onMount(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ chapterId?: string }>).detail;
      if (detail?.chapterId) {
        activeChapterId = detail.chapterId;
        selectedTabId = 'doctrinaria';
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeChapterId) closeDrawer();
    };

    window.addEventListener('open-chapter-drawer', onOpen);
    window.addEventListener('keydown', onKeyDown);

    cleanupFn = () => {
      window.removeEventListener('open-chapter-drawer', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  onDestroy(() => {
    cleanupFn?.();
  });
</script>

{#if activeChapter}
  <div
    class="drawer-backdrop"
    role="presentation"
    onclick={(e) => {
      if (e.target === e.currentTarget) closeDrawer();
    }}
  >
    <aside
      class="drawer-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      style={`--drawer-accent: ${activeChapter.accentHex}`}
    >
      <header class="drawer-head">
        <div>
          <span class="drawer-code">
            {activeChapter.catalogCode} · {activeChapter.years}
          </span>
          <h2 id="drawer-title">{activeChapter.title}</h2>
        </div>
        <button
          type="button"
          class="drawer-close"
          onclick={closeDrawer}
          aria-label="Cerrar panel"
        >
          ✕
        </button>
      </header>

      <div class="drawer-body">
        {#if activeChapter.editorialNote}
          <div class="drawer-note">
            {activeChapter.editorialNote}
          </div>
        {/if}

        {#if activeChapter.keyQuotes}
          <section class="drawer-section">
            <h3>Veinte Verdades · Selección Documental</h3>
            <div class="drawer-verdades">
              {#each activeChapter.keyQuotes as q}
                <div class="drawer-verdad">
                  <span>{q.label}</span>
                  <p>{q.text}</p>
                </div>
              {/each}
            </div>
          </section>
        {/if}

        <section class="drawer-section">
          <h3>Fuentes Audiovisuales y Documentos Oficiales</h3>
          <div class="drawer-sources">
            {#each activeChapter.sources as src}
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                class="drawer-source-card"
              >
                <div class="ds-top">
                  <span class="ds-repo">{src.repository}</span>
                  <span class="ds-fmt">{src.format}</span>
                </div>
                <strong>{src.title}</strong>
                <p>{src.description}</p>
                <span class="ds-cta">Abrir en archivo oficial ↗</span>
              </a>
            {/each}
          </div>
        </section>

        <section class="drawer-section">
          <h3>Miradas y Debates Historiográficos</h3>
          <div class="drawer-tabs" role="tablist">
            {#each activeChapter.perspectives as p}
              <button
                type="button"
                role="tab"
                aria-selected={selectedTabId === p.id}
                class="drawer-tab"
                class:active={selectedTabId === p.id}
                onclick={() => (selectedTabId = p.id)}
              >
                {p.label}
              </button>
            {/each}
          </div>

          {#if activePerspective}
            <div class="drawer-debate" role="tabpanel">
              <span class="dd-attr">Fuente: {activePerspective.attribution}</span>
              <p class="dd-summary">{activePerspective.summary}</p>
              <ul>
                {#each activePerspective.points as pt}
                  <li>{pt}</li>
                {/each}
              </ul>
            </div>
          {/if}
        </section>
      </div>
    </aside>
  </div>
{/if}

<style>
  .drawer-backdrop {
    position: fixed;
    inset: 0;
    z-index: 70;
    background: rgba(9, 10, 12, 0.82);
    backdrop-filter: blur(6px);
    display: flex;
    justify-content: flex-end;
  }

  .drawer-panel {
    width: min(560px, 100vw);
    height: 100vh;
    height: 100dvh;
    background: var(--bg-elevated);
    border-left: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    color: var(--text-primary);
    box-shadow: -20px 0 60px rgba(0, 0, 0, 0.65);
    animation: slideIn 0.24s ease-out;
  }

  @keyframes slideIn {
    from {
      transform: translateX(32px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  .drawer-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    padding: 1.5rem 1.75rem 1.2rem;
    border-bottom: 1px solid var(--border-subtle);
  }

  .drawer-code {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--drawer-accent);
    margin-bottom: 0.3rem;
  }

  h2 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.45rem;
    line-height: 1.15;
  }

  .drawer-close {
    background: rgba(242, 236, 225, 0.06);
    border: 1px solid var(--border-strong);
    color: var(--text-primary);
    border-radius: var(--radius-sm);
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    cursor: pointer;
  }

  .drawer-close:hover {
    background: rgba(242, 236, 225, 0.14);
  }

  .drawer-body {
    padding: 1.5rem 1.75rem 2.5rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .drawer-note {
    padding: 0.9rem 1.1rem;
    border-left: 2px solid var(--accent-slate);
    background: rgba(138, 143, 152, 0.1);
    font-size: 0.88rem;
    color: var(--text-secondary);
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  }

  .drawer-section h3 {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--text-muted);
    margin: 0 0 0.85rem;
  }

  .drawer-verdades {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.7rem;
  }

  .drawer-verdad {
    padding: 0.8rem 0.9rem;
    border-radius: var(--radius-sm);
    background: rgba(111, 168, 201, 0.06);
    border: 1px solid rgba(111, 168, 201, 0.22);
  }

  .drawer-verdad span {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--accent-celeste);
    margin-bottom: 0.25rem;
  }

  .drawer-verdad p {
    margin: 0;
    font-family: var(--font-serif);
    font-size: 0.86rem;
    line-height: 1.4;
  }

  .drawer-sources {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .drawer-source-card {
    display: block;
    padding: 0.95rem 1.1rem;
    border-radius: var(--radius-sm);
    background: rgba(242, 236, 225, 0.025);
    border: 1px solid var(--border-subtle);
    text-decoration: none;
    color: inherit;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .drawer-source-card:hover {
    border-color: var(--drawer-accent);
    background: rgba(111, 168, 201, 0.08);
  }

  .ds-top {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    margin-bottom: 0.35rem;
  }

  .ds-repo {
    color: var(--accent-celeste);
  }

  .ds-fmt {
    color: var(--text-muted);
  }

  .drawer-source-card strong {
    display: block;
    font-size: 0.94rem;
    margin-bottom: 0.25rem;
  }

  .drawer-source-card p {
    margin: 0 0 0.45rem;
    font-size: 0.83rem;
    color: var(--text-secondary);
  }

  .ds-cta {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-gold);
  }

  .drawer-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin-bottom: 0.9rem;
  }

  .drawer-tab {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.38rem 0.75rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-subtle);
    background: rgba(242, 236, 225, 0.03);
    color: var(--text-secondary);
    cursor: pointer;
  }

  .drawer-tab.active {
    background: rgba(111, 168, 201, 0.14);
    border-color: var(--drawer-accent);
    color: var(--text-primary);
  }

  .drawer-debate {
    padding: 1rem 1.1rem;
    border-radius: var(--radius-sm);
    background: rgba(242, 236, 225, 0.025);
    border: 1px solid var(--border-subtle);
  }

  .dd-attr {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--drawer-accent);
    margin-bottom: 0.45rem;
  }

  .dd-summary {
    font-family: var(--font-serif);
    font-size: 0.96rem;
    margin: 0 0 0.6rem;
    color: var(--text-primary);
  }

  .drawer-debate ul {
    margin: 0;
    padding-left: 1.1rem;
    font-size: 0.86rem;
    color: var(--text-secondary);
  }

  .drawer-debate li {
    margin-bottom: 0.3rem;
  }

  @media (max-width: 640px) {
    .drawer-head {
      padding: 1.1rem 1.15rem;
    }

    h2 {
      font-size: 1.25rem;
    }

    .drawer-close {
      width: 40px;
      height: 40px;
    }

    .drawer-body {
      padding: 1.15rem 1.15rem 2rem;
      gap: 1.35rem;
    }
  }

  @media (max-width: 560px) {
    .drawer-verdades {
      grid-template-columns: 1fr;
    }
  }
</style>

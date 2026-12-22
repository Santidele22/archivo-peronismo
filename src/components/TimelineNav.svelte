<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { withBase } from '../utils/paths';
  import AmbientAudioControl from './AmbientAudioControl.svelte';

  interface ChapterNavItem {
    id: string;
    catalogCode: string;
    eraLabel: string;
    years: string;
    accentHex: string;
  }

  let { chapters }: { chapters: ChapterNavItem[] } = $props();

  let activeId = $state(chapters[0]?.id ?? '');
  let scrollProgress = $state(0);
  let menuOpen = $state(false);
  let cleanupFn: (() => void) | null = null;

  const activeChapter = $derived(
    chapters.find((c) => c.id === activeId) ?? chapters[0]
  );

  function openArchiveModal() {
    menuOpen = false;
    window.dispatchEvent(new CustomEvent('open-archive-modal'));
  }

  onMount(() => {
    let lastDispatchedEra = '';

    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;

      const sections = document.querySelectorAll<HTMLElement>('[data-chapter]');
      const triggerY = window.innerHeight * 0.4;
      let current = chapters[0]?.id ?? '';
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = sec.dataset.chapter || current;
        }
      });
      activeId = current;

      const firstSection = sections[0];
      const inHero = firstSection ? firstSection.getBoundingClientRect().top > window.innerHeight * 0.55 : true;
      const audioEra = inHero ? 'hero' : current;
      if (audioEra && audioEra !== lastDispatchedEra) {
        lastDispatchedEra = audioEra;
        window.dispatchEvent(new CustomEvent('archival-era-change', { detail: { eraId: audioEra } }));
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) menuOpen = false;
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    updateScroll();

    cleanupFn = () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  onDestroy(() => {
    cleanupFn?.();
  });
</script>

{#if menuOpen}
  <div class="mobile-backdrop" role="presentation" onclick={() => (menuOpen = false)}></div>
{/if}

<header class="top-nav">
  <div class="nav-progress" style="width: {scrollProgress}%"></div>
  <div class="nav-inner">
    <a href="#top" class="brand">
      <span class="brand-code">1930–Hoy</span>
      <span class="brand-title">Historia Viva</span>
    </a>

    <nav class="era-pills" aria-label="Capítulos históricos">
      {#each chapters as ch}
        <a
          href={`#${ch.id}`}
          class="era-pill"
          class:active={activeId === ch.id}
          style={`--pill-accent: ${ch.accentHex}`}
        >
          <span class="pill-years">{ch.years}</span>
        </a>
      {/each}
      <a href="#interactivo" class="era-pill">
        <span class="pill-years">Desafío</span>
      </a>
      <a href={withBase('/filosofia')} class="era-pill">
        <span class="pill-years">Ideas y Videos ↗</span>
      </a>
      <a href="#protagonistas" class="era-pill">
        <span class="pill-years">Protagonistas</span>
      </a>
    </nav>

    <div class="nav-actions">
      <AmbientAudioControl initialEra="hero" />

      <button type="button" class="archive-btn" onclick={openArchiveModal}>
        Fuentes Oficiales
      </button>

      <button
        type="button"
        class="mobile-menu-btn"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        onclick={() => (menuOpen = !menuOpen)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
    </div>
  </div>

  {#if menuOpen}
    <nav class="mobile-drawer" aria-label="Menú móvil">
      {#each chapters as ch}
        <a
          href={`#${ch.id}`}
          class="mobile-link"
          class:active={activeId === ch.id}
          style={`--pill-accent: ${ch.accentHex}`}
          onclick={() => (menuOpen = false)}
        >
          <span class="ml-code">{ch.years}</span>
          <span>{ch.eraLabel}</span>
        </a>
      {/each}
      <a href="#interactivo" class="mobile-link" onclick={() => (menuOpen = false)}>
        <span class="ml-code">QUIZ</span>
        <span>Desafío Histórico</span>
      </a>
      <a href={withBase('/filosofia')} class="mobile-link" onclick={() => (menuOpen = false)}>
        <span class="ml-code">ESPECIAL</span>
        <span>Ideas y Videos ↗</span>
      </a>
      <a href="#protagonistas" class="mobile-link" onclick={() => (menuOpen = false)}>
        <span class="ml-code">ARCHIVO</span>
        <span>Protagonistas</span>
      </a>
    </nav>
  {/if}
</header>

{#if activeChapter}
  <div class="floating-indicator" aria-live="polite">
    <span class="ind-code">{activeChapter.catalogCode}</span>
    <span class="ind-label">{activeChapter.eraLabel}</span>
    <span class="ind-years">{activeChapter.years}</span>
  </div>
{/if}

<style>
  .top-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 30;
    background: rgba(12, 17, 24, 0.84);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(243, 237, 226, 0.1);
  }

  .nav-progress {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, #d8a64a, #6cb4e8);
    transition: width 0.1s linear;
  }

  .nav-inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0.72rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    text-decoration: none;
    color: #f3ede2;
    white-space: nowrap;
  }

  .brand-code {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.2rem 0.45rem;
    border-radius: 4px;
    background: rgba(108, 180, 232, 0.14);
    color: #6cb4e8;
    border: 1px solid rgba(108, 180, 232, 0.3);
  }

  .brand-title {
    font-family: var(--font-display);
    font-size: 0.98rem;
    font-weight: 600;
  }

  .era-pills {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .era-pills::-webkit-scrollbar {
    display: none;
  }

  .era-pill {
    text-decoration: none;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    padding: 0.28rem 0.5rem;
    border-radius: 999px;
    color: #8492a6;
    border: 1px solid transparent;
    white-space: nowrap;
    transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
  }

  .era-pill:hover {
    color: #f3ede2;
  }

  .era-pill.active {
    color: #f3ede2;
    border-color: var(--pill-accent, #6cb4e8);
    background: rgba(243, 237, 226, 0.06);
  }

  .archive-btn {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    padding: 0.42rem 0.85rem;
    border-radius: 6px;
    border: 1px solid rgba(216, 166, 74, 0.45);
    background: rgba(216, 166, 74, 0.1);
    color: #f3ede2;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .archive-btn:hover {
    background: rgba(216, 166, 74, 0.22);
    border-color: #d8a64a;
  }

  .nav-actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .mobile-menu-btn {
    display: none;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 38px;
    border-radius: 6px;
    border: 1px solid rgba(243, 237, 226, 0.2);
    background: rgba(243, 237, 226, 0.06);
    color: #f3ede2;
    font-size: 1rem;
    cursor: pointer;
  }

  .mobile-backdrop {
    display: none;
  }

  .mobile-drawer {
    display: none;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.75rem 1.5rem 1rem;
    border-top: 1px solid rgba(243, 237, 226, 0.1);
    background: rgba(8, 11, 16, 0.96);
    max-height: calc(100dvh - 56px);
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  .mobile-link {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-height: 44px;
    padding: 0.55rem 0.75rem;
    border-radius: 8px;
    text-decoration: none;
    color: #c2cbd8;
    font-size: 0.88rem;
    border: 1px solid transparent;
  }

  .mobile-link.active {
    color: #f3ede2;
    border-color: var(--pill-accent, #6cb4e8);
    background: rgba(243, 237, 226, 0.06);
  }

  .ml-code {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #d8a64a;
    min-width: 78px;
  }

  .floating-indicator {
    position: fixed;
    right: 1.5rem;
    bottom: 1.5rem;
    z-index: 25;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.45rem 0.85rem;
    border-radius: 999px;
    background: rgba(12, 17, 24, 0.88);
    border: 1px solid rgba(243, 237, 226, 0.14);
    backdrop-filter: blur(8px);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: #b9c2cf;
    pointer-events: none;
  }

  .ind-code {
    color: #d8a64a;
  }

  .ind-label {
    color: #f3ede2;
  }

  @media (max-width: 1060px) {
    .era-pills {
      display: none;
    }

    .mobile-menu-btn {
      display: inline-flex;
    }

    .mobile-backdrop {
      display: block;
      position: fixed;
      inset: 0;
      z-index: 29;
      background: rgba(5, 8, 13, 0.62);
      backdrop-filter: blur(3px);
    }

    .mobile-drawer {
      display: flex;
    }

    .floating-indicator {
      right: 1rem;
      bottom: 1rem;
      font-size: 0.68rem;
    }
  }

  @media (max-width: 640px) {
    .nav-inner {
      padding: 0.65rem 1rem;
    }

    .mobile-drawer {
      padding: 0.65rem 1rem 0.9rem;
    }

    .archive-btn {
      font-size: 0.7rem;
      padding: 0.36rem 0.65rem;
    }

    .floating-indicator {
      display: none;
    }

    .ind-years {
      display: none;
    }
  }

  @media (max-width: 420px) {
    .brand-code {
      display: none;
    }
  }
</style>

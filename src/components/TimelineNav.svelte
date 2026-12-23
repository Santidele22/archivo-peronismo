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

<style>
  .top-nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 30;
    background: rgba(9, 10, 12, 0.92);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border-subtle);
  }

  .nav-progress {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent-gold), var(--accent-celeste));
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
    color: var(--text-primary);
    white-space: nowrap;
  }

  .brand-code {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    padding: 0.18rem 0.45rem;
    border-radius: var(--radius-sm);
    background: rgba(111, 168, 201, 0.12);
    color: var(--accent-celeste);
    border: 1px solid rgba(111, 168, 201, 0.32);
  }

  .brand-title {
    font-family: var(--font-display);
    font-size: 0.98rem;
    font-weight: 600;
  }

  .era-pills {
    display: flex;
    align-items: center;
    gap: 0.2rem;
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
    padding: 0.45rem 0.45rem;
    border: none;
    border-bottom: 2px solid transparent;
    color: var(--text-muted);
    white-space: nowrap;
    transition: color 0.2s ease, border-color 0.2s ease;
  }

  .era-pill:hover {
    color: var(--text-primary);
  }

  .era-pill.active {
    color: var(--text-primary);
    border-bottom-color: var(--pill-accent, var(--accent-gold));
  }

  .archive-btn {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.42rem 0.85rem;
    border-radius: var(--radius-sm);
    border: 1px solid rgba(201, 154, 69, 0.45);
    background: rgba(201, 154, 69, 0.08);
    color: var(--text-primary);
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }

  .archive-btn:hover {
    background: rgba(201, 154, 69, 0.18);
    border-color: var(--accent-gold);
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
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-strong);
    background: rgba(242, 236, 225, 0.05);
    color: var(--text-primary);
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
    border-top: 1px solid var(--border-subtle);
    background: rgba(9, 10, 12, 0.98);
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
    border-radius: var(--radius-sm);
    text-decoration: none;
    color: var(--text-secondary);
    font-size: 0.88rem;
    border: 1px solid transparent;
  }

  .mobile-link.active {
    color: var(--text-primary);
    border-color: var(--pill-accent, var(--accent-celeste));
    background: rgba(242, 236, 225, 0.05);
  }

  .ml-code {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--accent-gold);
    min-width: 78px;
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
      background: rgba(9, 10, 12, 0.68);
    }

    .mobile-drawer {
      display: flex;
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
  }

  @media (max-width: 420px) {
    .brand-code {
      display: none;
    }
  }
</style>

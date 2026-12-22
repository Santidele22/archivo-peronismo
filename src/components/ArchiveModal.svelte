<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import type { ArchivePortal } from '../data/chapters';

  let { portals }: { portals: ArchivePortal[] } = $props();

  let isOpen = $state(false);
  let cleanupFn: (() => void) | null = null;

  function closeModal() {
    isOpen = false;
  }

  onMount(() => {
    const onOpen = () => {
      isOpen = true;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeModal();
    };

    window.addEventListener('open-archive-modal', onOpen);
    window.addEventListener('keydown', onKeyDown);

    cleanupFn = () => {
      window.removeEventListener('open-archive-modal', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  onDestroy(() => {
    cleanupFn?.();
  });
</script>

{#if isOpen}
  <div
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-labelledby="archive-modal-title"
    onclick={(e) => {
      if (e.target === e.currentTarget) closeModal();
    }}
  >
    <div class="modal-card">
      <div class="modal-head">
        <div>
          <span class="modal-eyebrow">Repositorios Públicos Verificados</span>
          <h2 id="archive-modal-title">Fuentes Audiovisuales y Documentales Oficiales</h2>
        </div>
        <button type="button" class="close-btn" onclick={closeModal} aria-label="Cerrar ventana">
          ✕
        </button>
      </div>

      <p class="modal-intro">
        Para consultar discursos originales de Juan Domingo Perón y Eva Perón, rollos fílmicos de época,
        noticiarios cinematográficos y legislación oficial, accedé directamente a los archivos públicos argentinos:
      </p>

      <div class="portals-grid">
        {#each portals as portal}
          <a
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            class="portal-item"
          >
            <span class="portal-inst">{portal.institution}</span>
            <h3>{portal.name}</h3>
            <p class="portal-focus">{portal.focus}</p>
            <ul>
              {#each portal.materials as item}
                <li>{item}</li>
              {/each}
            </ul>
            <span class="portal-cta">Abrir repositorio oficial ↗</span>
          </a>
        {/each}
      </div>
    </div>
  </div>
{/if}

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 60;
    background: rgba(6, 9, 14, 0.82);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
  }

  .modal-card {
    width: 100%;
    max-width: 960px;
    max-height: 88vh;
    max-height: 90dvh;
    overflow-y: auto;
    overscroll-behavior: contain;
    background: #101722;
    border: 1px solid rgba(108, 180, 232, 0.3);
    border-radius: 14px;
    padding: 2rem;
    color: #f3ede2;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  }

  .modal-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  .modal-eyebrow {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #d8a64a;
    display: block;
    margin-bottom: 0.3rem;
  }

  h2 {
    margin: 0;
    font-family: var(--font-display);
    font-size: 1.65rem;
  }

  .close-btn {
    background: rgba(243, 237, 226, 0.08);
    border: 1px solid rgba(243, 237, 226, 0.16);
    color: #f3ede2;
    border-radius: 8px;
    width: 36px;
    height: 36px;
    cursor: pointer;
    font-size: 1rem;
  }

  .close-btn:hover {
    background: rgba(243, 237, 226, 0.16);
  }

  .modal-intro {
    font-family: var(--font-serif);
    color: #b9c2cf;
    margin: 0 0 1.5rem;
  }

  .portals-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 1rem;
  }

  .portal-item {
    display: flex;
    flex-direction: column;
    padding: 1.15rem;
    border-radius: 10px;
    background: rgba(243, 237, 226, 0.03);
    border: 1px solid rgba(243, 237, 226, 0.12);
    text-decoration: none;
    color: inherit;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .portal-item:hover {
    border-color: #6cb4e8;
    background: rgba(108, 180, 232, 0.08);
  }

  .portal-inst {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #6cb4e8;
    margin-bottom: 0.35rem;
  }

  .portal-item h3 {
    margin: 0 0 0.45rem;
    font-family: var(--font-display);
    font-size: 1.05rem;
  }

  .portal-focus {
    font-size: 0.85rem;
    color: #b9c2cf;
    margin: 0 0 0.7rem;
  }

  .portal-item ul {
    margin: 0 0 1rem;
    padding-left: 1.1rem;
    font-size: 0.82rem;
    color: #8492a6;
    flex-grow: 1;
  }

  .portal-cta {
    font-family: var(--font-mono);
    font-size: 0.76rem;
    color: #d8a64a;
  }

  @media (max-width: 640px) {
    .modal-backdrop {
      padding: 0.75rem;
    }

    .modal-card {
      padding: 1.25rem;
      max-height: 92dvh;
    }

    .close-btn {
      width: 40px;
      height: 40px;
      flex-shrink: 0;
    }

    h2 {
      font-size: 1.3rem;
    }

    .portals-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

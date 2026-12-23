<script lang="ts">
  let {
    text,
    hash = '',
    label = 'Compartir este dato:',
  }: {
    text: string;
    hash?: string;
    label?: string;
  } = $props();

  let copied = $state(false);
  let copyTimeout: ReturnType<typeof setTimeout> | null = null;

  function buildShareUrl(): string {
    return `${window.location.origin}${window.location.pathname}${hash}`;
  }

  function openWhatsApp() {
    const url = buildShareUrl();
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  async function copyLink() {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      copied = true;
      if (copyTimeout) clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        copied = false;
      }, 2000);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  }
</script>

<div class="share-bar">
  <span class="share-label">{label}</span>
  <div class="share-actions">
    <button type="button" class="share-btn whatsapp" onclick={openWhatsApp}>
      WhatsApp ↗
    </button>
    <button type="button" class="share-btn copy" onclick={copyLink}>
      {copied ? '¡Copiado! ✓' : 'Copiar link'}
    </button>
  </div>
</div>

<style>
  .share-bar {
    margin-top: 1.25rem;
    padding-top: 1rem;
    border-top: 1px solid var(--border-subtle);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .share-label {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--text-muted);
  }

  .share-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .share-btn {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.38rem 0.85rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-strong);
    background: var(--bg-elevated);
    color: var(--text-primary);
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
  }

  .share-btn.whatsapp {
    border-color: rgba(74, 158, 108, 0.45);
    color: #84c99e;
    background: rgba(74, 158, 108, 0.08);
  }

  .share-btn.whatsapp:hover {
    border-color: #5cb57f;
    background: rgba(74, 158, 108, 0.16);
  }

  .share-btn.copy:hover {
    border-color: var(--accent-celeste);
    background: rgba(111, 168, 201, 0.12);
    color: var(--accent-celeste);
  }

  @media (max-width: 480px) {
    .share-actions {
      width: 100%;
    }

    .share-btn {
      flex: 1;
      text-align: center;
      min-height: 40px;
    }
  }
</style>

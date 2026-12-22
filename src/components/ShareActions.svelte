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
    border-top: 1px solid rgba(247, 243, 235, 0.1);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .share-label {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: #8492a6;
  }

  .share-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .share-btn {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    padding: 0.38rem 0.85rem;
    border-radius: 999px;
    border: 1px solid rgba(247, 243, 235, 0.16);
    background: rgba(13, 18, 28, 0.85);
    color: #f7f3eb;
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
  }

  .share-btn.whatsapp {
    border-color: rgba(37, 211, 102, 0.42);
    color: #7ee8a2;
    background: rgba(37, 211, 102, 0.08);
  }

  .share-btn.whatsapp:hover {
    border-color: #25d366;
    background: rgba(37, 211, 102, 0.18);
  }

  .share-btn.copy:hover {
    border-color: #5cc0ff;
    background: rgba(92, 192, 255, 0.14);
    color: #5cc0ff;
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

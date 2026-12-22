<script lang="ts">
  import type { Perspective } from '../data/chapters';

  let {
    perspectives,
    accentHex = '#5cc0ff',
  }: {
    perspectives: Perspective[];
    accentHex?: string;
  } = $props();

  let selectedId = $state(perspectives[0]?.id ?? 'doctrinaria');
  let isExpanded = $state(false);

  const active = $derived(
    perspectives.find((p) => p.id === selectedId) ?? perspectives[0]
  );

  function selectTab(id: Perspective['id']) {
    selectedId = id;
    isExpanded = true;
  }
</script>

<div class="debates-box" style={`--debate-accent: ${accentHex}`}>
  <div class="debates-top">
    <div class="debates-label-group">
      <span class="debates-eyebrow">Miradas y Debates</span>
      <button
        type="button"
        class="toggle-btn"
        onclick={() => (isExpanded = !isExpanded)}
        aria-expanded={isExpanded}
      >
        {isExpanded ? 'Ocultar análisis ▲' : 'Ver lecturas contrastadas ▼'}
      </button>
    </div>

    <div class="tabs-row" role="tablist" aria-label="Perspectivas historiográficas">
      {#each perspectives as p}
        <button
          type="button"
          role="tab"
          aria-selected={selectedId === p.id}
          class="tab-btn"
          class:active={selectedId === p.id}
          onclick={() => selectTab(p.id)}
        >
          {p.label}
        </button>
      {/each}
    </div>
  </div>

  {#if isExpanded && active}
    <div class="debate-body" role="tabpanel">
      <div class="attribution-badge">
        <span>Fuente:</span> {active.attribution}
      </div>
      <p class="debate-summary">{active.summary}</p>
      <ul class="debate-points">
        {#each active.points as point}
          <li>{point}</li>
        {/each}
      </ul>
    </div>
  {/if}
</div>

<style>
  .debates-box {
    padding: 1.1rem 1.3rem;
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.88);
    border: 1px solid rgba(247, 243, 235, 0.12);
    backdrop-filter: blur(10px);
  }

  .debates-top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.85rem;
  }

  .debates-label-group {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .debates-eyebrow {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--debate-accent);
  }

  .toggle-btn {
    background: transparent;
    border: none;
    color: #8492a6;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    cursor: pointer;
    padding: 0;
  }

  .toggle-btn:hover {
    color: #f7f3eb;
  }

  .tabs-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .tab-btn {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    padding: 0.38rem 0.72rem;
    border-radius: 999px;
    border: 1px solid rgba(247, 243, 235, 0.14);
    background: rgba(247, 243, 235, 0.04);
    color: #c2cbd8;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .tab-btn:hover {
    color: #f7f3eb;
    border-color: rgba(247, 243, 235, 0.32);
  }

  .tab-btn.active {
    background: rgba(92, 192, 255, 0.16);
    border-color: var(--debate-accent);
    color: #f7f3eb;
  }

  .debate-body {
    margin-top: 1rem;
    padding-top: 0.9rem;
    border-top: 1px solid rgba(247, 243, 235, 0.1);
  }

  .attribution-badge {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: #c2cbd8;
    margin-bottom: 0.55rem;
  }

  .attribution-badge span {
    color: var(--debate-accent);
  }

  .debate-summary {
    font-family: var(--font-serif);
    font-size: 0.98rem;
    color: #f7f3eb;
    margin: 0 0 0.65rem;
    line-height: 1.5;
  }

  .debate-points {
    margin: 0;
    padding-left: 1.15rem;
    color: #c2cbd8;
    font-size: 0.87rem;
  }

  .debate-points li {
    margin-bottom: 0.3rem;
  }
</style>

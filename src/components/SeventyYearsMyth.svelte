<script lang="ts">
  import ShareActions from './ShareActions.svelte';

  interface EraSlice {
    id: string;
    label: string;
    years: string;
    approxYears: number;
    pct: number;
    color: string;
    summary: string;
  }

  const slices: EraSlice[] = [
    {
      id: 'clasico',
      label: 'Peronismo clásico y retorno',
      years: '1946–1955 · 1973–1976',
      approxYears: 12,
      pct: 15,
      color: '#6fa8c9',
      summary:
        'Primeras dos presidencias (derrocadas en 1955) y tercer gobierno tras 18 años de proscripción (interrumpido en 1976).',
    },
    {
      id: 'dictaduras',
      label: 'Dictaduras militares',
      years: '1955–1958 · 1966–1973 · 1976–1983',
      approxYears: 17,
      pct: 21,
      color: '#c4684f',
      summary:
        'Gobiernos de facto que proscribieron al peronismo durante 18 años y aplicaron planes económicos propios, incluida la última dictadura.',
    },
    {
      id: 'no-peronista',
      label: 'Democracia no peronista',
      years: '1958–1966 · 1983–1989 · 1999–2001 · 2015–2019 · 2023–Hoy',
      approxYears: 22,
      pct: 28,
      color: '#c99a45',
      summary:
        'Presidencias radicales, desarrollistas, Cambiemos (Macri 2015–2019) y La Libertad Avanza (Milei 2023–presente), con programas muy distintos entre sí.',
    },
    {
      id: 'giro-90',
      label: 'Giro neoliberal bajo el PJ',
      years: '1989–1999',
      approxYears: 10,
      pct: 13,
      color: '#8a8f98',
      summary:
        'Gobierno electo por el PJ que aplicó privatizaciones, convertibilidad y apertura comercial — eje del debate sobre si rompió o no con la doctrina.',
    },
    {
      id: 'siglo-xxi',
      label: 'Peronismo siglo XXI',
      years: '2001–2015 · 2019–2023',
      approxYears: 18,
      pct: 23,
      color: '#4f8db3',
      summary:
        'Incluye la transición de Duhalde, los tres mandatos de Néstor y Cristina (2003–2015) y el gobierno del Frente de Todos (Alberto Fernández, 2019–2023).',
    },
  ];

  let selectedId = $state<string>('all');

  const activeSlice = $derived(
    selectedId === 'all' ? null : (slices.find((s) => s.id === selectedId) ?? null)
  );
</script>

<section id="mito-70-anos" class="seventy-section" aria-label="Chequeo cronológico 1946-2026">
  <div class="container">
    <div class="seventy-head reveal-block">
      <span class="seventy-eyebrow">Chequeo Cronológico · 1946—2026</span>
      <h2>¿De verdad fueron «70 años de peronismo»?</h2>
      <p class="seventy-lead">
        Es una de las frases más repetidas en redes y discusiones. Como señala el historiador
        <strong>Felipe Pigna</strong> (<em>El Historiador</em>), si mirás la línea de tiempo real
        entre 1946 y 2026, la Argentina alternó gobiernos peronistas clásicos, 18 años de
        proscripción bajo dictaduras militares, presidencias no peronistas (radicales, Macri y
        Milei), el giro neoliberal de los 90 y los ciclos de 2003–2015 y 2019–2023.
      </p>
    </div>

    <div class="myth-score-strip reveal-block" aria-label="Resumen de años de gobierno 1946–2026">
      <div class="mss-item mss-nonperonist">
        <strong>~39 años (49%)</strong>
        <span>Dictaduras y gobiernos no peronistas</span>
      </div>
      <div class="mss-item mss-neoliberal">
        <strong>10 años (13%)</strong>
        <span>Neoliberalismo bajo el sello del PJ (los 90)</span>
      </div>
      <div class="mss-item mss-peronist">
        <strong>~30 años (38%)</strong>
        <span>Peronismo clásico y siglo XXI</span>
      </div>
    </div>

    <div class="seventy-bar-wrap reveal-block">
      <div class="seventy-bar" role="group" aria-label="Proporción de gobiernos entre 1946 y 2026">
        {#each slices as s}
          <button
            type="button"
            class="bar-seg"
            class:dimmed={selectedId !== 'all' && selectedId !== s.id}
            style={`width: ${s.pct}%; --seg-color: ${s.color}`}
            title={`${s.label} (${s.years})`}
            onclick={() => (selectedId = selectedId === s.id ? 'all' : s.id)}
          >
            <span class="seg-pct">{s.approxYears}a</span>
          </button>
        {/each}
      </div>
      <div class="bar-caption">
        <span>Tocá un bloque para aislar su período (1946–2026 ≈ 80 años)</span>
        {#if selectedId !== 'all'}
          <button type="button" class="reset-btn" onclick={() => (selectedId = 'all')}>
            Ver todos ↺
          </button>
        {/if}
      </div>
    </div>

    <div class="slices-grid">
      {#each slices as s}
        <button
          type="button"
          class="slice-card"
          class:active={selectedId === s.id}
          class:dimmed={selectedId !== 'all' && selectedId !== s.id}
          style={`--seg-color: ${s.color}`}
          onclick={() => (selectedId = selectedId === s.id ? 'all' : s.id)}
        >
          <span class="sc-dot" aria-hidden="true"></span>
          <span class="sc-years">{s.years}</span>
          <h3>{s.label}</h3>
          <p>{s.summary}</p>
          <strong class="sc-num">~{s.approxYears} años</strong>
        </button>
      {/each}
    </div>

    {#if activeSlice}
      <div class="slice-focus-banner">
        <strong>{activeSlice.label} ({activeSlice.years}):</strong> {activeSlice.summary}
      </div>
    {/if}

    <p class="seventy-balance">
      <strong>Qué esconde el latiguillo:</strong> Decir «70 años de peronismo» sirve para meter en
      la misma bolsa a tres dictaduras militares, gobiernos radicales, el neoliberalismo de los 90,
      Macri y Milei —y así borrar de la cuenta quién endeudó y desindustrializó el país. Discutir
      en serio empieza por no falsificar el calendario.
    </p>

    <ShareActions
      text="¿70 años de peronismo? Mirá la cuenta real 1946–2026 con datos y fuentes (casi la mitad fueron dictaduras o gobiernos no peronistas):"
      hash="#mito-70-anos"
      label="Compartir este gráfico:"
    />
  </div>
</section>

<style>
  .seventy-section {
    padding: 4.8rem 0;
    border-top: 1px solid var(--border-subtle);
    border-bottom: 1px solid var(--border-subtle);
    background: var(--bg-elevated);
    color: var(--text-primary);
  }

  .seventy-head {
    max-width: 74ch;
    margin-bottom: 2rem;
  }

  .seventy-eyebrow {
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
    font-size: clamp(1.85rem, 3.6vw, 2.8rem);
    line-height: 1.08;
    margin: 0 0 0.75rem;
    color: var(--text-primary);
  }

  .seventy-lead {
    font-family: var(--font-serif);
    font-size: 1.06rem;
    color: var(--text-secondary);
    margin: 0;
    line-height: 1.55;
  }

  .myth-score-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid var(--border-strong);
    border-bottom: 1px solid var(--border-subtle);
    margin-bottom: 1.75rem;
  }

  .mss-item {
    padding: 1.25rem 1.35rem;
    border-right: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }

  .mss-item:first-child {
    padding-left: 0;
  }

  .mss-item:last-child {
    border-right: none;
    padding-right: 0;
  }

  .mss-item strong {
    font-family: var(--font-display);
    font-size: clamp(1.7rem, 2.8vw, 2.35rem);
    line-height: 1.05;
  }

  .mss-item span {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-secondary);
    line-height: 1.35;
  }

  .mss-nonperonist strong {
    color: var(--accent-gold);
  }

  .mss-neoliberal strong {
    color: var(--accent-slate);
  }

  .mss-peronist strong {
    color: var(--accent-celeste);
  }

  .seventy-bar-wrap {
    margin-bottom: 1.85rem;
  }

  .seventy-bar {
    display: flex;
    height: 54px;
    border-radius: var(--radius-sm);
    overflow: hidden;
    border: 1px solid var(--border-strong);
    background: var(--bg-deep);
  }

  .bar-seg {
    border: none;
    background: var(--seg-color);
    color: #090a0c;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 1px solid rgba(9, 10, 12, 0.5);
    transition: opacity 0.25s ease, filter 0.25s ease;
  }

  .bar-seg:last-child {
    border-right: none;
  }

  .bar-seg.dimmed {
    opacity: 0.28;
  }

  .bar-seg:hover {
    filter: brightness(1.08);
  }

  .bar-caption {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.55rem;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-muted);
  }

  .reset-btn {
    background: transparent;
    border: 1px solid var(--border-accent);
    color: var(--accent-celeste);
    border-radius: var(--radius-sm);
    padding: 0.18rem 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    cursor: pointer;
  }

  .slices-grid {
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--border-subtle);
    border-bottom: 1px solid var(--border-subtle);
    margin-bottom: 1.65rem;
  }

  .slice-card {
    text-align: left;
    padding: 1rem 0.75rem;
    border: none;
    border-bottom: 1px solid var(--border-subtle);
    background: transparent;
    color: inherit;
    cursor: pointer;
    display: grid;
    grid-template-columns: 8px 180px 210px 1fr auto;
    align-items: baseline;
    gap: 1rem 1.25rem;
    transition: background-color 0.2s ease, opacity 0.25s ease;
  }

  .slice-card:last-child {
    border-bottom: none;
  }

  .slice-card:hover,
  .slice-card.active {
    background: var(--bg-midnight);
  }

  .slice-card.dimmed {
    opacity: 0.36;
  }

  .sc-dot {
    width: 8px;
    height: 14px;
    border-radius: 1px;
    background: var(--seg-color);
    align-self: center;
  }

  .sc-years {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-muted);
  }

  .slice-card h3 {
    font-family: var(--font-display);
    font-size: 1.06rem;
    margin: 0;
    color: var(--text-primary);
    line-height: 1.2;
  }

  .slice-card p {
    margin: 0;
    font-size: 0.84rem;
    color: var(--text-secondary);
    line-height: 1.44;
  }

  .sc-num {
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--seg-color);
    white-space: nowrap;
  }

  .slice-focus-banner {
    padding: 0.85rem 1.1rem;
    background: var(--bg-midnight);
    border-left: 2px solid var(--accent-celeste);
    font-size: 0.9rem;
    color: var(--text-primary);
    margin-bottom: 1.25rem;
  }

  .seventy-balance {
    margin: 0;
    padding: 0.25rem 0 0.25rem 1.1rem;
    border-left: 2px solid var(--accent-gold);
    font-size: 0.94rem;
    color: var(--text-secondary);
    line-height: 1.55;
  }

  .seventy-balance strong {
    color: var(--accent-gold);
  }

  @media (max-width: 860px) {
    .slice-card {
      grid-template-columns: 8px 1fr auto;
      gap: 0.45rem 0.75rem;
      padding: 1rem 0.5rem;
    }

    .sc-years {
      grid-column: 2;
    }

    .sc-num {
      grid-column: 3;
      grid-row: 1;
    }

    .slice-card h3 {
      grid-column: 2 / -1;
    }

    .slice-card p {
      grid-column: 2 / -1;
    }
  }

  @media (max-width: 640px) {
    .seventy-section {
      padding: 3.4rem 0;
    }

    .myth-score-strip {
      grid-template-columns: 1fr;
    }

    .mss-item {
      padding: 1rem 0;
      border-right: none;
      border-bottom: 1px solid var(--border-subtle);
    }

    .mss-item:last-child {
      border-bottom: none;
    }

    .bar-caption {
      flex-wrap: wrap;
      gap: 0.45rem;
    }
  }

  @media (max-width: 480px) {
    .bar-seg {
      font-size: 0.66rem;
      padding: 0;
      min-width: 0;
    }
  }
</style>

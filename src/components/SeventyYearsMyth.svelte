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
      color: '#5cc0ff',
      summary:
        'Primeras dos presidencias (derrocadas en 1955) y tercer gobierno tras 18 años de proscripción (interrumpido en 1976).',
    },
    {
      id: 'dictaduras',
      label: 'Dictaduras militares',
      years: '1955–1958 · 1966–1973 · 1976–1983',
      approxYears: 17,
      pct: 21,
      color: '#e07a5f',
      summary:
        'Gobiernos de facto que proscribieron al peronismo durante 18 años y aplicaron planes económicos propios, incluida la última dictadura.',
    },
    {
      id: 'no-peronista',
      label: 'Democracia no peronista',
      years: '1958–1966 · 1983–1989 · 1999–2001 · 2015–2019 · 2023–Hoy',
      approxYears: 22,
      pct: 28,
      color: '#f0b94a',
      summary:
        'Presidencias radicales, desarrollistas, Cambiemos (Macri 2015–2019) y La Libertad Avanza (Milei 2023–presente), con programas muy distintos entre sí.',
    },
    {
      id: 'giro-90',
      label: 'Giro neoliberal bajo el PJ',
      years: '1989–1999',
      approxYears: 10,
      pct: 13,
      color: '#94a3b8',
      summary:
        'Gobierno electo por el PJ que aplicó privatizaciones, convertibilidad y apertura comercial — eje del debate sobre si rompió o no con la doctrina.',
    },
    {
      id: 'siglo-xxi',
      label: 'Peronismo siglo XXI',
      years: '2001–2015 · 2019–2023',
      approxYears: 18,
      pct: 23,
      color: '#38bdf8',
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
          <div class="sc-top">
            <span class="sc-dot" aria-hidden="true"></span>
            <span class="sc-years">{s.years}</span>
            <strong class="sc-num">~{s.approxYears} años</strong>
          </div>
          <h3>{s.label}</h3>
          <p>{s.summary}</p>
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
    padding: 4.5rem 0;
    border-top: 1px solid rgba(247, 243, 235, 0.12);
    background: rgba(9, 13, 20, 0.94);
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
    color: #f0b94a;
    margin-bottom: 0.4rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.85rem, 3.6vw, 2.8rem);
    line-height: 1.08;
    margin: 0 0 0.75rem;
    color: #f7f3eb;
  }

  .seventy-lead {
    font-family: var(--font-serif);
    font-size: 1.06rem;
    color: #c2cbd8;
    margin: 0;
    line-height: 1.55;
  }

  .myth-score-strip {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
    margin-bottom: 1.25rem;
  }

  .mss-item {
    padding: 0.85rem 1rem;
    border-radius: 10px;
    background: rgba(13, 18, 28, 0.92);
    border: 1px solid rgba(247, 243, 235, 0.12);
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .mss-item strong {
    font-family: var(--font-display);
    font-size: 1.25rem;
    line-height: 1.15;
  }

  .mss-item span {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #c2cbd8;
    line-height: 1.35;
  }

  .mss-nonperonist {
    border-left: 3px solid #f0b94a;
  }

  .mss-nonperonist strong {
    color: #f0b94a;
  }

  .mss-neoliberal {
    border-left: 3px solid #94a3b8;
  }

  .mss-neoliberal strong {
    color: #94a3b8;
  }

  .mss-peronist {
    border-left: 3px solid #5cc0ff;
  }

  .mss-peronist strong {
    color: #5cc0ff;
  }

  .seventy-bar-wrap {
    margin-bottom: 1.6rem;
  }

  .seventy-bar {
    display: flex;
    height: 44px;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid rgba(247, 243, 235, 0.16);
    background: #06090e;
  }

  .bar-seg {
    border: none;
    background: var(--seg-color);
    color: #060a10;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 1px solid rgba(6, 10, 16, 0.45);
    transition: opacity 0.25s ease, filter 0.25s ease;
  }

  .bar-seg:last-child {
    border-right: none;
  }

  .bar-seg.dimmed {
    opacity: 0.28;
  }

  .bar-seg:hover {
    filter: brightness(1.1);
  }

  .bar-caption {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 0.55rem;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #8492a6;
  }

  .reset-btn {
    background: transparent;
    border: 1px solid rgba(92, 192, 255, 0.4);
    color: #5cc0ff;
    border-radius: 999px;
    padding: 0.18rem 0.65rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    cursor: pointer;
  }

  .slices-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 0.9rem;
    margin-bottom: 1.5rem;
  }

  .slice-card {
    text-align: left;
    padding: 1.05rem 1.1rem;
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.92);
    border: 1px solid rgba(247, 243, 235, 0.12);
    color: inherit;
    cursor: pointer;
    transition: border-color 0.2s ease, opacity 0.25s ease, transform 0.2s ease;
  }

  .slice-card:hover,
  .slice-card.active {
    border-color: var(--seg-color);
    transform: translateY(-2px);
  }

  .slice-card.dimmed {
    opacity: 0.42;
  }

  .sc-top {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem;
    margin-bottom: 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
  }

  .sc-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--seg-color);
    flex-shrink: 0;
  }

  .sc-years {
    color: #8492a6;
    flex-grow: 1;
  }

  .sc-num {
    color: var(--seg-color);
    white-space: nowrap;
  }

  .slice-card h3 {
    font-family: var(--font-display);
    font-size: 1.08rem;
    margin: 0 0 0.4rem;
    color: #f7f3eb;
    line-height: 1.2;
  }

  .slice-card p {
    margin: 0;
    font-size: 0.82rem;
    color: #c2cbd8;
    line-height: 1.42;
  }

  .slice-focus-banner {
    padding: 0.85rem 1.1rem;
    border-radius: 10px;
    background: rgba(92, 192, 255, 0.08);
    border-left: 3px solid #5cc0ff;
    font-size: 0.9rem;
    color: #f7f3eb;
    margin-bottom: 1.25rem;
  }

  .seventy-balance {
    margin: 0;
    padding: 1rem 1.2rem;
    border-radius: 10px;
    background: rgba(247, 243, 235, 0.03);
    border: 1px solid rgba(247, 243, 235, 0.1);
    font-size: 0.9rem;
    color: #c2cbd8;
    line-height: 1.5;
  }

  .seventy-balance strong {
    color: #f0b94a;
  }

  @media (max-width: 640px) {
    .seventy-section {
      padding: 3.2rem 0;
    }

    .myth-score-strip {
      grid-template-columns: 1fr;
    }

    .bar-caption {
      flex-wrap: wrap;
      gap: 0.45rem;
    }
  }

  @media (max-width: 520px) {
    .slices-grid {
      grid-template-columns: 1fr;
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

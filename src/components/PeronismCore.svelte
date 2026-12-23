<script lang="ts">
  import ShareActions from './ShareActions.svelte';
  import { withBase } from '../utils/paths';

  interface BannerPillar {
    code: string;
    title: string;
    stat: string;
    statLabel: string;
    detail: string;
    source: string;
  }

  const banners: BannerPillar[] = [
    {
      code: '01 · BANDERA',
      title: 'Justicia Social',
      stat: '~50%',
      statLabel: 'participación asalariada en el ingreso nacional (1948–1954)',
      detail:
        'Distribuir la riqueza que genera el trabajo y convertir necesidades básicas en derechos exigibles: Estatuto del Peón Rural (1944), aguinaldo (Decreto 33.302/45), vacaciones pagas y paritarias por rama.',
      source: 'InfoLEG · AGN · Gerchunoff & Llach',
    },
    {
      code: '02 · BANDERA',
      title: 'Independencia Económica',
      stat: '1946–47',
      statLabel: 'nacionalización del Banco Central y rescate de deuda externa',
      detail:
        'Producir en el país, cuidar el ahorro nacional y evitar que la deuda externa decida la política económica: IAME, SOMISA, YPF y Gas del Estado; en el siglo XXI, cancelación al FMI (2006), INVAP y ARSAT.',
      source: 'BCN · Archivo RTA · Casa Rosada',
    },
    {
      code: '03 · BANDERA',
      title: 'Soberanía Política',
      stat: 'Ley 13.010',
      statLabel: 'sufragio universal pleno con voto femenino (1947)',
      detail:
        'Decidir el rumbo nacional con autonomía frente a bloques hegemónicos: Tercera Posición en política exterior, Constitución de 1949 con derechos del trabajador y control soberano de recursos estratégicos.',
      source: 'InfoLEG · BCN · AGN',
    },
  ];
</script>

<section id="que-es-el-peronismo" class="core-section" aria-labelledby="peronism-core-title">
  <div class="container">
    <header class="core-head reveal-block">
      <div>
        <span class="core-eyebrow">El Eje en 60 Segundos · Qué es y qué disputa</span>
        <h2 id="peronism-core-title">¿Qué es el peronismo y por qué pelea?</h2>
        <p class="core-lead">
          No es solo un partido electoral: es un movimiento nacional y popular nacido en 1945 desde
          el mundo del trabajo, organizado alrededor de una regla concreta: el crecimiento económico
          solo sirve si se reparte y genera ascenso social.
        </p>
      </div>
      <blockquote class="core-quote">
        «Nadie se realiza en una comunidad que no se realiza.»
        <span>— Juan Domingo Perón · La Comunidad Organizada (Mendoza, 1949)</span>
      </blockquote>
    </header>

    <div class="banners-grid">
      {#each banners as banner}
        <article class="banner-card reveal-block">
          <span class="bc-code">{banner.code}</span>
          <h3>{banner.title}</h3>
          <div class="bc-stat-box">
            <strong class="bc-stat">{banner.stat}</strong>
            <span class="bc-stat-label">{banner.statLabel}</span>
          </div>
          <p class="bc-detail">{banner.detail}</p>
          <span class="bc-source">Fuentes: {banner.source}</span>
        </article>
      {/each}
    </div>

    <div class="conflict-box reveal-block">
      <div class="conflict-head">
        <span class="core-eyebrow">Qué disputa · El conflicto de fondo</span>
        <h3>Dos modelos de país en tensión permanente</h3>
      </div>

      <div class="conflict-grid">
        <article class="conflict-card model-primary">
          <span class="cc-tag">MODELO PRIMARIO-FINANCIERO</span>
          <h4>Un país para pocos</h4>
          <ul>
            <li>Exportación de materias primas sin valor agregado y renta financiera.</li>
            <li>Salarios bajos tratados como «costo» para competir.</li>
            <li>Endeudamiento externo recurrente y achicamiento del Estado y del mercado interno.</li>
          </ul>
        </article>

        <article class="conflict-card model-peronist">
          <span class="cc-tag">MODELO NACIONAL-INDUSTRIAL</span>
          <h4>Trabajo, industria y mercado interno</h4>
          <ul>
            <li>El salario como motor del consumo, el comercio y las pymes.</li>
            <li>Comunidad Organizada: Estado articulador junto a sindicatos, universidades y ciencia pública.</li>
            <li>Movilidad social ascendente de la fábrica a la universidad gratuita.</li>
          </ul>
        </article>
      </div>

      <p class="conflict-note">
        Por eso el peronismo fue proscripto 18 años y por eso cada ciclo de ajuste apunta a los
        mismos cuatro pilares: salario, sindicatos, industria nacional y educación pública.
      </p>
    </div>

    <div class="core-footer reveal-block">
      <div class="core-actions">
        <a href="#gestacion" class="btn-primary">Empezar la historia (1880–Hoy) ↓</a>
        <a href={withBase('/filosofia')} class="btn-secondary">
          Leer los 4 libros y ver los discursos ↗
        </a>
      </div>

      <ShareActions
        text="¿Qué es el peronismo, cuáles son sus 3 banderas y qué dos modelos de país están en disputa? Resumen con datos:"
        hash="#que-es-el-peronismo"
        label="Compartir este resumen:"
      />
    </div>
  </div>
</section>

<style>
  .core-section {
    padding: 5.2rem 0;
    border-bottom: 1px solid var(--border-subtle);
    background: var(--bg-deep);
    color: var(--text-primary);
  }

  .core-head {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 2.5rem;
    align-items: end;
    margin-bottom: 3rem;
  }

  .core-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: var(--accent-gold);
    margin-bottom: 0.45rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(2rem, 3.8vw, 2.95rem);
    line-height: 1.05;
    margin: 0 0 0.85rem;
    color: var(--text-primary);
  }

  .core-lead {
    font-family: var(--font-serif);
    font-size: clamp(1rem, 1.4vw, 1.12rem);
    line-height: 1.6;
    color: var(--text-secondary);
    margin: 0;
  }

  .core-quote {
    margin: 0;
    padding: 0.25rem 0 0.25rem 1.35rem;
    border-left: 2px solid var(--accent-gold);
    font-family: var(--font-serif);
    font-style: italic;
    font-size: clamp(1.12rem, 1.6vw, 1.32rem);
    line-height: 1.45;
    color: var(--text-primary);
  }

  .core-quote span {
    display: block;
    margin-top: 0.6rem;
    font-style: normal;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
  }

  .banners-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-top: 1px solid var(--border-strong);
    border-bottom: 1px solid var(--border-subtle);
    margin-bottom: 3rem;
  }

  .banner-card {
    padding: 1.75rem 1.5rem;
    border-right: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .banner-card:first-child {
    padding-left: 0;
  }

  .banner-card:last-child {
    border-right: none;
    padding-right: 0;
  }

  .bc-code {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--accent-gold);
    letter-spacing: 0.08em;
  }

  .banner-card h3 {
    font-family: var(--font-display);
    font-size: 1.42rem;
    margin: 0;
    color: var(--text-primary);
  }

  .bc-stat-box {
    padding: 0.4rem 0 0.6rem;
    border-bottom: 1px solid var(--border-subtle);
  }

  .bc-stat {
    display: block;
    font-family: var(--font-display);
    font-size: clamp(2.1rem, 3.2vw, 2.75rem);
    line-height: 1;
    color: var(--accent-celeste);
    margin-bottom: 0.35rem;
  }

  .bc-stat-label {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    line-height: 1.38;
    color: var(--text-muted);
  }

  .bc-detail {
    margin: 0;
    font-size: 0.9rem;
    line-height: 1.58;
    color: var(--text-secondary);
    flex-grow: 1;
  }

  .bc-source {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--text-muted);
    padding-top: 0.35rem;
  }

  .conflict-box {
    margin-bottom: 2rem;
  }

  .conflict-head {
    margin-bottom: 1.35rem;
  }

  .conflict-head h3 {
    font-family: var(--font-display);
    font-size: clamp(1.45rem, 2.5vw, 1.95rem);
    margin: 0;
    color: var(--text-primary);
  }

  .conflict-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    border-top: 1px solid var(--border-strong);
    border-bottom: 1px solid var(--border-subtle);
    margin-bottom: 1.25rem;
  }

  .conflict-card {
    padding: 1.65rem 1.75rem;
  }

  .conflict-card.model-primary {
    padding-left: 0;
    border-right: 1px solid var(--border-subtle);
  }

  .conflict-card.model-peronist {
    background: var(--bg-midnight);
    border-top: 2px solid var(--accent-celeste);
  }

  .cc-tag {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.08em;
    color: var(--text-muted);
    margin-bottom: 0.45rem;
  }

  .model-peronist .cc-tag {
    color: var(--accent-celeste);
  }

  .conflict-card h4 {
    font-family: var(--font-display);
    font-size: 1.28rem;
    margin: 0 0 0.85rem;
    color: var(--text-primary);
  }

  .conflict-card ul {
    margin: 0;
    padding-left: 1.1rem;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
    line-height: 1.48;
  }

  .model-peronist ul {
    color: var(--text-primary);
  }

  .conflict-note {
    margin: 0;
    padding-left: 1rem;
    border-left: 2px solid var(--accent-gold);
    font-family: var(--font-serif);
    font-size: 0.98rem;
    line-height: 1.55;
    color: var(--accent-gold);
  }

  .core-footer {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .core-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.85rem;
  }

  @media (max-width: 860px) {
    .core-head,
    .banners-grid,
    .conflict-grid {
      grid-template-columns: 1fr;
    }

    .core-head {
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .banner-card {
      padding: 1.35rem 0;
      border-right: none;
      border-bottom: 1px solid var(--border-subtle);
    }

    .banner-card:last-child {
      border-bottom: none;
    }

    .conflict-card.model-primary {
      padding: 1.25rem 0;
      border-right: none;
      border-bottom: 1px solid var(--border-subtle);
    }

    .conflict-card.model-peronist {
      padding: 1.35rem 1.25rem;
    }
  }

  @media (max-width: 640px) {
    .core-section {
      padding: 3.4rem 0;
    }

    .core-actions {
      flex-direction: column;
    }

    .core-actions a {
      width: 100%;
      justify-content: center;
      min-height: 46px;
    }
  }
</style>

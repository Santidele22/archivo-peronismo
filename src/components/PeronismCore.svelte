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
      <span class="core-eyebrow">El Eje en 60 Segundos · Qué es y qué disputa</span>
      <h2 id="peronism-core-title">¿Qué es el peronismo y por qué pelea?</h2>
      <p class="core-lead">
        No es solo un partido electoral: es un movimiento nacional y popular nacido en 1945 desde
        el mundo del trabajo, organizado alrededor de una regla concreta: el crecimiento económico
        solo sirve si se reparte y genera ascenso social.
      </p>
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
    padding: 4.5rem 0;
    border-bottom: 1px solid rgba(247, 243, 235, 0.1);
    background: linear-gradient(180deg, rgba(8, 11, 16, 0.94) 0%, rgba(11, 16, 25, 0.9) 100%);
  }

  .core-head {
    max-width: 760px;
    margin-bottom: 2.2rem;
  }

  .core-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #f0b94a;
    margin-bottom: 0.4rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 3.6vw, 2.75rem);
    line-height: 1.08;
    margin: 0 0 0.85rem;
    color: #f7f3eb;
  }

  .core-lead {
    font-family: var(--font-serif);
    font-size: clamp(1rem, 1.4vw, 1.12rem);
    line-height: 1.6;
    color: #c2cbd8;
    margin: 0 0 1.25rem;
  }

  .core-quote {
    margin: 0;
    padding: 0.95rem 1.2rem;
    border-left: 3px solid #5cc0ff;
    background: rgba(92, 192, 255, 0.06);
    border-radius: 0 10px 10px 0;
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.05rem;
    color: #f7f3eb;
  }

  .core-quote span {
    display: block;
    margin-top: 0.4rem;
    font-style: normal;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: #8492a6;
  }

  .banners-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.05rem;
    margin-bottom: 2.2rem;
  }

  .banner-card {
    padding: 1.35rem;
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.92);
    border: 1px solid rgba(247, 243, 235, 0.12);
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }

  .bc-code {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #f0b94a;
    letter-spacing: 0.06em;
  }

  .banner-card h3 {
    font-family: var(--font-display);
    font-size: 1.32rem;
    margin: 0;
    color: #f7f3eb;
  }

  .bc-stat-box {
    padding: 0.75rem 0.85rem;
    border-radius: 8px;
    background: rgba(92, 192, 255, 0.08);
    border-left: 2px solid #5cc0ff;
  }

  .bc-stat {
    display: block;
    font-family: var(--font-display);
    font-size: 1.55rem;
    line-height: 1.1;
    color: #5cc0ff;
    margin-bottom: 0.2rem;
  }

  .bc-stat-label {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    line-height: 1.35;
    color: #c2cbd8;
  }

  .bc-detail {
    margin: 0;
    font-size: 0.88rem;
    line-height: 1.55;
    color: #c2cbd8;
    flex-grow: 1;
  }

  .bc-source {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: #8492a6;
    padding-top: 0.5rem;
    border-top: 1px solid rgba(247, 243, 235, 0.08);
  }

  .conflict-box {
    padding: 1.65rem;
    border-radius: 14px;
    background: rgba(13, 18, 28, 0.92);
    border: 1px solid rgba(247, 243, 235, 0.12);
    margin-bottom: 1.75rem;
  }

  .conflict-head {
    margin-bottom: 1.25rem;
  }

  .conflict-head h3 {
    font-family: var(--font-display);
    font-size: clamp(1.35rem, 2.4vw, 1.8rem);
    margin: 0;
    color: #f7f3eb;
  }

  .conflict-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-bottom: 1.25rem;
  }

  .conflict-card {
    padding: 1.2rem 1.25rem;
    border-radius: 10px;
    background: rgba(247, 243, 235, 0.03);
    border: 1px solid rgba(247, 243, 235, 0.1);
  }

  .conflict-card.model-primary {
    border-left: 3px solid #8492a6;
  }

  .conflict-card.model-peronist {
    background: rgba(92, 192, 255, 0.07);
    border-color: rgba(92, 192, 255, 0.28);
    border-left: 3px solid #5cc0ff;
  }

  .cc-tag {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    color: #8492a6;
    margin-bottom: 0.35rem;
  }

  .model-peronist .cc-tag {
    color: #5cc0ff;
  }

  .conflict-card h4 {
    font-family: var(--font-display);
    font-size: 1.18rem;
    margin: 0 0 0.7rem;
    color: #f7f3eb;
  }

  .conflict-card ul {
    margin: 0;
    padding-left: 1.1rem;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    color: #c2cbd8;
    font-size: 0.88rem;
    line-height: 1.45;
  }

  .model-peronist ul {
    color: #f7f3eb;
  }

  .conflict-note {
    margin: 0;
    padding-top: 1rem;
    border-top: 1px solid rgba(247, 243, 235, 0.1);
    font-family: var(--font-serif);
    font-size: 0.96rem;
    line-height: 1.55;
    color: #f0b94a;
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

  @media (max-width: 820px) {
    .banners-grid,
    .conflict-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .core-section {
      padding: 3.2rem 0;
    }

    .conflict-box {
      padding: 1.2rem;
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

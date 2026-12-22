<script lang="ts">
  import ShareActions from './ShareActions.svelte';

  interface ImpactItem {
    year: string;
    title: string;
    before: string;
    after: string;
    todayAtStake: string;
    drawerChapterId?: string;
  }

  const items: ImpactItem[] = [
    {
      year: '1947 · Ley 13.010',
      title: 'Voto Femenino',
      before: 'Padrón nacional exclusivamente masculino.',
      after: 'Sufragio universal pleno desde 1951 e ingreso de mujeres al Congreso.',
      todayAtStake:
        'La igualdad política y de derechos sigue en disputa cada vez que se recortan políticas públicas de cuidado y participación.',
    },
    {
      year: '1949 · Decreto 29.337',
      title: 'Educación Superior',
      before: 'Universidad arancelada y acceso restringido.',
      after: 'Gratuidad universitaria y creación de la Universidad Obrera (hoy UTN).',
      todayAtStake:
        'El desfinanciamiento universitario y el debate por el arancelamiento vuelven a poner en juego el ascenso social de la primera generación universitaria.',
    },
    {
      year: '1946–1954 · Ramón Carrillo',
      title: 'Salud Pública',
      before: 'Red sanitaria fragmentada sin ministerio propio.',
      after: 'Primer Ministerio de Salud Pública y duplicación de camas hospitalarias.',
      todayAtStake:
        'El ajuste al sistema público y a los medicamentos empuja a que la salud vuelva a depender de lo que puedas pagar.',
    },
    {
      year: '1946–1955 · Reparto del Ingreso',
      title: 'El «Fifty-Fifty» Salarial',
      before: 'Salarios rezagados, sin convenios colectivos ni aguinaldo garantizado.',
      after: 'La participación de los trabajadores en el ingreso nacional rondó el 50% (con tensiones inflacionarias hacia 1950–1952).',
      todayAtStake:
        'Cada reforma flexibilizadora vuelve a presentar el salario, el aguinaldo y la indemnización como un «costo» a recortar.',
      drawerChapterId: 'primer-peronismo',
    },
    {
      year: '2003–2015 · Ciencia e Inclusión',
      title: 'Ciclo Siglo XXI',
      before: 'Colapso de 2001 y desempleo récord.',
      after: 'ARSAT-1 y 2, AUH, paritarias y universidades — con balance económico en disputa.',
      todayAtStake:
        'El recorte a CONICET, universidades y empresas tecnológicas públicas vuelve a plantear la misma disyuntiva: soberanía científica o reprimarización.',
      drawerChapterId: 'ciclo-2003-2015',
    },
  ];

  function openDebate(chapterId: string) {
    window.dispatchEvent(
      new CustomEvent('open-chapter-drawer', { detail: { chapterId } })
    );
  }
</script>

<section id="impacto-hoy" class="impact-strip">
  <div class="container">
    <div class="impact-head reveal-block">
      <span class="impact-eyebrow">Lo que hoy das por sentado · Antes y Después</span>
      <h2>Qué cambió en tu vida cotidiana</h2>
      <p class="impact-lead">
        Si hoy laburás en negro, sos monotributista o repartís en apps, capaz sentís que estos
        derechos quedaron lejos. No es prueba de que sobren: es prueba de que hay que defenderlos y
        ampliarlos al 40% que hoy quedó afuera.
      </p>
    </div>

    <div class="impact-grid">
      {#each items as item}
        <article class="impact-card reveal-block">
          <span class="ic-year">{item.year}</span>
          <h3>{item.title}</h3>

          <div class="ic-compare">
            <div class="ic-row before">
              <span class="ic-tag">Antes</span>
              <p>{item.before}</p>
            </div>
            <div class="ic-row after">
              <span class="ic-tag">Después</span>
              <p>{item.after}</p>
            </div>
            <div class="ic-row today">
              <span class="ic-tag">Hoy en juego</span>
              <p>{item.todayAtStake}</p>
            </div>
          </div>

          {#if item.drawerChapterId}
            <button
              type="button"
              class="ic-debate-btn"
              onclick={() => openDebate(item.drawerChapterId!)}
            >
              Ver balance crítico ↗
            </button>
          {/if}
        </article>
      {/each}
    </div>

    <ShareActions
      text="¿Que el aguinaldo, la universidad gratuita y la salud pública cayeron del cielo? Mirá el antes, el después y lo que hoy está en juego:"
      hash="#impacto-hoy"
      label="Pasalo al grupo:"
    />
  </div>
</section>

<style>
  .impact-strip {
    padding: 4.2rem 0;
    border-top: 1px solid rgba(247, 243, 235, 0.1);
    background: rgba(10, 14, 22, 0.85);
  }

  .impact-head {
    margin-bottom: 1.8rem;
  }

  .impact-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #f0b94a;
    margin-bottom: 0.35rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 3.2vw, 2.5rem);
    margin: 0;
    color: #f7f3eb;
  }

  .impact-lead {
    font-family: var(--font-serif);
    font-size: 1rem;
    color: #c2cbd8;
    max-width: 68ch;
    margin: 0.65rem 0 0;
    line-height: 1.5;
  }

  .impact-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(245px, 1fr));
    gap: 1rem;
  }

  .impact-card {
    padding: 1.25rem;
    border-radius: 12px;
    background: rgba(13, 18, 28, 0.92);
    border: 1px solid rgba(247, 243, 235, 0.12);
    display: flex;
    flex-direction: column;
    gap: 0.7rem;
  }

  .ic-year {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: #5cc0ff;
  }

  h3 {
    font-family: var(--font-display);
    font-size: 1.22rem;
    margin: 0;
    color: #f7f3eb;
  }

  .ic-compare {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
    flex-grow: 1;
  }

  .ic-row {
    padding: 0.65rem 0.75rem;
    border-radius: 8px;
  }

  .ic-row.before {
    background: rgba(247, 243, 235, 0.03);
    border-left: 2px solid #8492a6;
  }

  .ic-row.after {
    background: rgba(92, 192, 255, 0.08);
    border-left: 2px solid #5cc0ff;
  }

  .ic-row.today {
    background: rgba(240, 185, 74, 0.08);
    border-left: 2px solid #f0b94a;
  }

  .ic-tag {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.64rem;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #8492a6;
    margin-bottom: 0.18rem;
  }

  .ic-row.after .ic-tag {
    color: #5cc0ff;
  }

  .ic-row.today .ic-tag {
    color: #f0b94a;
  }

  .ic-row p {
    margin: 0;
    font-size: 0.84rem;
    color: #c2cbd8;
    line-height: 1.4;
  }

  .ic-row.after p {
    color: #f7f3eb;
  }

  .ic-debate-btn {
    align-self: flex-start;
    background: transparent;
    border: none;
    padding: 0;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: #f0b94a;
    cursor: pointer;
  }

  .ic-debate-btn:hover {
    text-decoration: underline;
  }

  @media (max-width: 640px) {
    .impact-strip {
      padding: 3.2rem 0;
    }

    .impact-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

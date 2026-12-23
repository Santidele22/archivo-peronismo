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

    <div class="impact-table">
      <div class="impact-thead" aria-hidden="true">
        <span>Hito / Ley</span>
        <span>Antes</span>
        <span>Después</span>
        <span>Hoy en juego</span>
      </div>

      {#each items as item}
        <article class="impact-row reveal-block">
          <div class="ir-head">
            <span class="ic-year">{item.year}</span>
            <h3>{item.title}</h3>
            {#if item.drawerChapterId}
              <button
                type="button"
                class="ic-debate-btn"
                onclick={() => openDebate(item.drawerChapterId!)}
              >
                Ver balance crítico ↗
              </button>
            {/if}
          </div>

          <div class="ir-cell before">
            <span class="ic-tag">Antes</span>
            <p>{item.before}</p>
          </div>

          <div class="ir-cell after">
            <span class="ic-tag">Después</span>
            <p>{item.after}</p>
          </div>

          <div class="ir-cell today">
            <span class="ic-tag">Hoy en juego</span>
            <p>{item.todayAtStake}</p>
          </div>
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
    padding: 4.5rem 0;
    border-top: 1px solid var(--border-subtle);
    background: var(--bg-elevated);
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
    color: var(--accent-gold);
    margin-bottom: 0.35rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.75rem, 3.2vw, 2.5rem);
    margin: 0;
    color: var(--text-primary);
  }

  .impact-lead {
    font-family: var(--font-serif);
    font-size: 1rem;
    color: var(--text-secondary);
    max-width: 68ch;
    margin: 0.65rem 0 0;
    line-height: 1.5;
  }

  .impact-table {
    border-top: 1px solid var(--border-strong);
    border-bottom: 1px solid var(--border-subtle);
  }

  .impact-thead {
    display: grid;
    grid-template-columns: 1.05fr 0.9fr 1.15fr 1.15fr;
    gap: 1.5rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--border-subtle);
    font-family: var(--font-mono);
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.09em;
    color: var(--text-muted);
  }

  .impact-row {
    display: grid;
    grid-template-columns: 1.05fr 0.9fr 1.15fr 1.15fr;
    gap: 1.5rem;
    padding: 1.45rem 0;
    border-bottom: 1px solid var(--border-subtle);
    align-items: start;
  }

  .impact-row:last-child {
    border-bottom: none;
  }

  .ir-head {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .ic-year {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--accent-gold);
  }

  h3 {
    font-family: var(--font-display);
    font-size: 1.28rem;
    margin: 0;
    color: var(--text-primary);
    line-height: 1.15;
  }

  .ir-cell .ic-tag {
    display: none;
    font-family: var(--font-mono);
    font-size: 0.64rem;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: var(--text-muted);
    margin-bottom: 0.2rem;
  }

  .ir-cell.after .ic-tag {
    color: var(--accent-celeste);
  }

  .ir-cell.today .ic-tag {
    color: var(--accent-gold);
  }

  .ir-cell p {
    margin: 0;
    font-size: 0.88rem;
    line-height: 1.5;
  }

  .ir-cell.before p {
    color: var(--text-muted);
  }

  .ir-cell.after p {
    color: var(--text-primary);
  }

  .ir-cell.today p {
    color: var(--text-secondary);
  }

  .ic-debate-btn {
    align-self: flex-start;
    margin-top: 0.35rem;
    background: transparent;
    border: none;
    padding: 0;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--accent-celeste);
    cursor: pointer;
  }

  .ic-debate-btn:hover {
    text-decoration: underline;
  }

  @media (max-width: 860px) {
    .impact-thead {
      display: none;
    }

    .impact-row {
      grid-template-columns: 1fr;
      gap: 0.85rem;
      padding: 1.35rem 0;
    }

    .ir-cell {
      padding-left: 0.85rem;
      border-left: 2px solid var(--border-subtle);
    }

    .ir-cell.after {
      border-left-color: var(--accent-celeste);
    }

    .ir-cell.today {
      border-left-color: var(--accent-gold);
    }

    .ir-cell .ic-tag {
      display: block;
    }
  }

  @media (max-width: 640px) {
    .impact-strip {
      padding: 3.2rem 0;
    }
  }
</style>

<script lang="ts">
  const questions = [
    {
      q: '¿Qué es el peronismo y cuál es su eje?',
      tag: 'EL EJE',
      href: '#que-es-el-peronismo',
    },
    {
      q: '¿De verdad gobernó el peronismo 70 años?',
      tag: 'MITO 01',
      href: '#mito-70-anos',
    },
    {
      q: '¿No fue puro populismo y regalar plata?',
      tag: 'MITO 02',
      href: '#primer-peronismo',
    },
    {
      q: '¿Qué me importa 1945 si hoy laburo en negro o en apps?',
      tag: 'MITO 03',
      href: '#impacto-hoy',
    },
    {
      q: '¿Cómo el mismo partido hizo lo opuesto en los 90?',
      tag: 'MITO 04',
      href: '#nota-transicion',
    },
    {
      q: '¿Y la inflación, Alberto y los últimos años?',
      tag: 'MITO 05',
      href: '#pendulo-actual',
    },
    {
      q: '¿Y el giro autoritario de 1973 y la Triple A?',
      tag: 'DEBATE 06',
      href: '#proscripcion-retorno',
    },
    {
      q: '¿Argentina era potencia en 1900 y la arruinó Perón?',
      tag: 'MITO 07',
      href: '#gestacion',
    },
  ];
</script>

<section id="objeciones" class="questions-bar" aria-label="Objeciones y mitos frecuentes">
  <div class="container">
    <div class="qb-inner">
      <span class="qb-label">¿Pensás que es chamuyo? Empezá por tu duda →</span>
      <div class="qb-list">
        {#each questions as item}
          <a href={item.href} class="qb-pill">
            <span class="qb-tag">{item.tag}</span>
            <span class="qb-text">{item.q}</span>
            <span class="qb-arrow" aria-hidden="true">→</span>
          </a>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .questions-bar {
    padding: 2.8rem 0;
    border-top: 1px solid var(--border-subtle);
    border-bottom: 1px solid var(--border-subtle);
    background: var(--bg-elevated);
  }

  .qb-inner {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .qb-label {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--accent-gold);
  }

  .qb-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    column-gap: 2.5rem;
    border-bottom: 1px solid var(--border-subtle);
  }

  .qb-pill {
    display: grid;
    grid-template-columns: 74px 1fr auto;
    align-items: baseline;
    gap: 0.75rem;
    padding: 0.95rem 0.25rem;
    border-top: 1px solid var(--border-subtle);
    text-decoration: none;
    color: var(--text-primary);
    font-family: var(--font-serif);
    font-size: 0.98rem;
    line-height: 1.38;
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  .qb-pill:hover {
    border-top-color: var(--accent-celeste);
    color: var(--accent-celeste);
  }

  .qb-tag {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    letter-spacing: 0.06em;
    color: var(--accent-gold);
  }

  .qb-arrow {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--accent-celeste);
    transition: transform 0.2s ease;
  }

  .qb-pill:hover .qb-arrow {
    transform: translateX(4px);
  }

  @media (max-width: 720px) {
    .qb-list {
      grid-template-columns: 1fr;
    }

    .qb-pill {
      grid-template-columns: 68px 1fr auto;
      font-size: 0.92rem;
    }
  }
</style>

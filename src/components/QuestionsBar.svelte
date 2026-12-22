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
          </a>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .questions-bar {
    padding: 1.4rem 0;
    border-top: 1px solid rgba(247, 243, 235, 0.1);
    border-bottom: 1px solid rgba(247, 243, 235, 0.1);
    background: rgba(11, 16, 25, 0.9);
    backdrop-filter: blur(8px);
  }

  .qb-inner {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }

  .qb-label {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #f0b94a;
    white-space: nowrap;
  }

  .qb-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
  }

  .qb-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.85rem;
    border-radius: 999px;
    background: rgba(247, 243, 235, 0.04);
    border: 1px solid rgba(247, 243, 235, 0.14);
    text-decoration: none;
    color: #f7f3eb;
    font-size: 0.82rem;
    transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
  }

  .qb-pill:hover {
    border-color: #5cc0ff;
    background: rgba(92, 192, 255, 0.14);
    transform: translateY(-1px);
  }

  .qb-tag {
    font-family: var(--font-mono);
    font-size: 0.66rem;
    color: #5cc0ff;
  }

  @media (max-width: 640px) {
    .qb-label {
      white-space: normal;
    }

    .qb-list {
      flex-wrap: nowrap;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      width: calc(100% + 2rem);
      margin: 0 -1rem;
      padding: 0 1rem 0.3rem;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
    }

    .qb-list::-webkit-scrollbar {
      display: none;
    }

    .qb-pill {
      flex: 0 0 auto;
      max-width: 265px;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.2rem;
      border-radius: 12px;
      padding: 0.65rem 0.85rem;
      line-height: 1.35;
      scroll-snap-align: start;
    }
  }
</style>

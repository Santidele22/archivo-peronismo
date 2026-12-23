<script lang="ts">
  import ShareActions from './ShareActions.svelte';

  interface TenseArgument {
    title: string;
    detail: string;
    source: string;
  }

  interface TenseStage {
    id: 'fueron' | 'son' | 'seran';
    code: string;
    label: string;
    timeframe: string;
    accent: string;
    headline: string;
    thesis: string;
    arguments: TenseArgument[];
    counterpoint: string;
    doctrinalReply: string;
  }

  const stages: TenseStage[] = [
    {
      id: 'fueron',
      code: '01 · PASADO',
      label: 'Fueron',
      timeframe: 'La memoria material · 1945–1955 y 2003–2015',
      accent: '#c99a45',
      headline: 'Cuando el ascenso social dejó de ser una promesa',
      thesis:
        'La frase no nació como eslogan de campaña: surgió de la memoria popular tras 1955 porque millones de familias pasaron, en una sola generación, de la informalidad y el alquiler precario a la casa propia, la universidad y las vacaciones pagas.',
      arguments: [
        {
          title: 'Reparto del ingreso y derechos laborales',
          detail:
            'Entre 1948 y 1954 la participación de los trabajadores en el ingreso nacional rondó el 50% («fifty-fifty»). Se instituyeron el aguinaldo (Decreto 33.302/45), las vacaciones pagas y los convenios colectivos.',
          source: 'InfoLEG · AGN',
        },
        {
          title: 'Ascenso social masivo',
          detail:
            'La gratuidad universitaria (Decreto 29.337/49) y la Universidad Obrera Nacional (hoy UTN) abrieron la educación superior a hijos de obreros, junto a la duplicación de camas hospitalarias con Ramón Carrillo y el turismo social.',
          source: 'BCN · Archivo sanitario',
        },
        {
          title: 'Reconstrucción tras 2001 (2003–2015)',
          detail:
            'Tras el colapso de la convertibilidad, se reabrieron las paritarias, se crearon la AUH y la moratoria previsional, se canceló la deuda con el FMI y se impulsaron CONICET, INVAP y los satélites ARSAT.',
          source: 'Archivo RTA · Casa Rosada',
        },
      ],
      counterpoint:
        'Historiadores económicos y críticos liberales señalan que la expansión del consumo chocó con crisis de balanza de pagos en 1950–1952, y que el ciclo 2011–2015 acumuló inflación persistente, cepo cambiario y estancamiento del empleo privado.',
      doctrinalReply:
        'La evidencia histórica es contundente: las crisis de balanza de pagos o la inflación de ciertos tramos se discuten con economía, pero ningún otro proyecto político generó una transferencia de ingresos y derechos de esa escala hacia las mayorías trabajadoras.',
    },
    {
      id: 'son',
      code: '02 · PRESENTE',
      label: 'Son',
      timeframe: 'Lo que hoy sigue en pie en tu vida cotidiana',
      accent: '#6fa8c9',
      headline: 'El piso de derechos que todavía usás todos los días',
      thesis:
        'Incluso quienes critican al peronismo suelen defender en su vida diaria instituciones, coberturas y libertades cívicas que se consolidaron a partir de ese ciclo histórico y hoy forman parte del sentido común argentino.',
      arguments: [
        {
          title: 'Piso de derechos laborales',
          detail:
            'El aguinaldo, la indemnización por despido, las licencias pagas, las paritarias por rama y el sistema de obras sociales siguen siendo la referencia legal de protección frente a la arbitrariedad.',
          source: 'Ley de Contrato de Trabajo / InfoLEG',
        },
        {
          title: 'Educación pública y ciudadanía',
          detail:
            'La universidad nacional gratuita y no arancelada, la igualdad política consagrada desde el voto femenino (Ley 13.010) y la previsión social entendida como derecho siguen vigentes como consenso mayoritario.',
          source: 'Ley 13.010 · Decreto 29.337',
        },
        {
          title: 'Tejido comunitario organizado',
          detail:
            'Sindicatos, centros de estudiantes, cooperativas, sociedades de fomento y clubes de barrio funcionan como red de contención concreta cada vez que la economía entra en crisis.',
          source: 'Historia social argentina',
        },
      ],
      counterpoint:
        'Sectores críticos advierten que más del 40% de los trabajadores actuales se desempeña en la informalidad o bajo regímenes precarios, quedando al margen de gran parte de las protecciones laborales clásicas.',
      doctrinalReply:
        'Que el 40% hoy labure en la informalidad no invalida el piso de derechos: demuestra que el mercado por sí solo no formaliza ni incluye, y que la bandera actual es extender esa cobertura a toda la clase trabajadora.',
    },
    {
      id: 'seran',
      code: '03 · FUTURO',
      label: 'Serán',
      timeframe: 'Un desafío abierto, no una profecía automática',
      accent: '#8bb8d4',
      headline: 'Solo serán si responde a los problemas de tu generación',
      thesis:
        'El tiempo futuro de la consigna no está garantizado por la historia ni por la mística: depende de la capacidad de actualizar sus respuestas para el siglo XXI y hacerse cargo de sus propias deudas.',
      arguments: [
        {
          title: 'Trabajo del siglo XXI',
          detail:
            'El desafío es ampliar derechos, cobertura previsional y salud a trabajadores de plataformas, monotributistas, freelancers y economía popular sin trabar la creación de empleo formal ni asfixiar a las pymes.',
          source: 'Debate laboral contemporáneo',
        },
        {
          title: 'Soberanía productiva y ecológica',
          detail:
            'Industrializar con valor agregado —energía, software, litio, agroindustria y ciencia— integrando la alerta ambiental que el propio Perón formuló en su Mensaje de 1972.',
          source: 'Mensaje Ambiental (1972) · BCN',
        },
        {
          title: 'Autocrítica y horizonte común',
          detail:
            'Recuperar credibilidad exige hacerse cargo de deudas reales: inflación crónica, pobreza estructural, calidad institucional y la contradicción histórica del giro neoliberal de los años 90 bajo el sello del PJ.',
          source: 'Balance historiográfico abierto',
        },
      ],
      counterpoint:
        'Analistas políticos señalan que sin renovación dirigencial, reglas claras ni estabilidad macroeconómica sostenida, el «serán» corre el riesgo de reducirse a pura nostalgia.',
      doctrinalReply:
        'El futuro no se hereda, se milita: actualizar la doctrina con orden macroeconómico, industrialización y nuevos derechos laborales es la única forma de volver a enamorar a las mayorías sin resignar las tres banderas.',
    },
  ];

  let activeId = $state<'fueron' | 'son' | 'seran'>('fueron');

  const activeStage = $derived(stages.find((s) => s.id === activeId) ?? stages[0]);
</script>

<section id="dias-mas-felices" class="hd-section" aria-label="Los días más felices: argumentos y debate">
  <div class="container">
    <header class="hd-head reveal-block">
      <span class="hd-eyebrow">Consigna y Evidencia · Análisis en Tres Tiempos</span>
      <h2 class="hd-quote">
        «Los días más felices
        <span class="t-fueron">fueron</span>,
        <span class="t-son">son</span> y
        <span class="t-seran">serán</span> peronistas»
      </h2>
      <p class="hd-lead">
        Popularizada en la memoria colectiva tras la proscripción de 1955 y el retorno de 1973,
        para muchos suena a consigna partidaria y para otros resume una experiencia concreta de
        movilidad social. Desarmemos sus tres tiempos con datos, derechos vigentes y preguntas abiertas.
      </p>
    </header>

    <div class="hd-tabs" role="tablist" aria-label="Tiempos de la consigna">
      {#each stages as st}
        <button
          type="button"
          role="tab"
          aria-selected={activeId === st.id}
          class="hd-tab"
          class:active={activeId === st.id}
          style={`--tab-accent: ${st.accent}`}
          onclick={() => (activeId = st.id)}
        >
          <span class="ht-code">{st.code}</span>
          <strong>{st.label}</strong>
          <span class="ht-sub">{st.timeframe}</span>
        </button>
      {/each}
    </div>

    {#if activeStage}
      <div class="hd-stage" role="tabpanel" style={`--stage-accent: ${activeStage.accent}`}>
        <div class="hs-top">
          <span class="hs-time">{activeStage.code} · {activeStage.timeframe}</span>
          <h3>{activeStage.headline}</h3>
          <p class="hs-thesis">{activeStage.thesis}</p>
        </div>

        <div class="hs-args">
          {#each activeStage.arguments as arg, idx}
            <article class="hs-arg-card">
              <div class="ha-head">
                <span class="ha-num">0{idx + 1}</span>
                <span class="ha-src">{arg.source}</span>
              </div>
              <h4>{arg.title}</h4>
              <p>{arg.detail}</p>
            </article>
          {/each}
        </div>

        <div class="hs-debate-grid">
          <div class="hs-counterpoint">
            <strong>La crítica habitual · Objeción histórica y actual</strong>
            <p>{activeStage.counterpoint}</p>
          </div>

          <div class="hs-doctrinal-close">
            <strong>Respuesta doctrinaria</strong>
            <p>{activeStage.doctrinalReply}</p>
          </div>
        </div>
      </div>
    {/if}

    <ShareActions
      text="«Los días más felices fueron, son y serán peronistas»: datos del pasado, derechos vigentes hoy y el desafío que viene:"
      hash="#dias-mas-felices"
      label="Compartir este argumento:"
    />
  </div>
</section>

<style>
  .hd-section {
    padding: 4.8rem 0;
    border-top: 1px solid var(--border-subtle);
    background: var(--bg-deep);
    scroll-margin-top: 4.5rem;
  }

  .hd-head {
    max-width: 78ch;
    margin-bottom: 2.2rem;
  }

  .hd-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--accent-gold);
    margin-bottom: 0.5rem;
  }

  .hd-quote {
    font-family: var(--font-display);
    font-size: clamp(1.9rem, 3.8vw, 3rem);
    line-height: 1.1;
    margin: 0 0 0.9rem;
    color: var(--text-primary);
  }

  .t-fueron {
    color: var(--accent-gold);
    font-style: italic;
  }

  .t-son {
    color: var(--accent-celeste);
    font-style: italic;
  }

  .t-seran {
    color: #8bb8d4;
    font-style: italic;
  }

  .hd-lead {
    font-family: var(--font-serif);
    font-size: 1.06rem;
    color: var(--text-secondary);
    margin: 0;
    line-height: 1.58;
  }

  .hd-tabs {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-bottom: 1px solid var(--border-subtle);
    margin-bottom: 2rem;
  }

  .hd-tab {
    text-align: left;
    padding: 1rem 1rem 1.1rem;
    border: none;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 0.28rem;
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  .hd-tab:first-child {
    padding-left: 0;
  }

  .hd-tab:hover {
    color: var(--text-primary);
  }

  .hd-tab.active {
    border-bottom-color: var(--tab-accent);
    color: var(--text-primary);
  }

  .ht-code {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--tab-accent);
  }

  .hd-tab strong {
    font-family: var(--font-display);
    font-size: clamp(1.5rem, 2.6vw, 2.2rem);
    color: inherit;
    line-height: 1.1;
  }

  .ht-sub {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-muted);
  }

  .hd-stage {
    padding: 0;
  }

  .hs-top {
    padding-bottom: 1.5rem;
    margin-bottom: 0;
    border-bottom: 1px solid var(--border-subtle);
  }

  .hs-time {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--stage-accent);
    margin-bottom: 0.35rem;
  }

  .hs-top h3 {
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 2.5vw, 1.95rem);
    margin: 0 0 0.55rem;
    color: var(--text-primary);
    line-height: 1.18;
  }

  .hs-thesis {
    font-family: var(--font-serif);
    font-size: 1.04rem;
    color: var(--text-secondary);
    margin: 0;
    max-width: 72ch;
    line-height: 1.55;
  }

  .hs-args {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    border-bottom: 1px solid var(--border-subtle);
    margin-bottom: 1.75rem;
  }

  .hs-arg-card {
    padding: 1.5rem 1.4rem;
    border-right: 1px solid var(--border-subtle);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .hs-arg-card:first-child {
    padding-left: 0;
  }

  .hs-arg-card:last-child {
    border-right: none;
    padding-right: 0;
  }

  .ha-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
  }

  .ha-num {
    color: var(--stage-accent);
    font-weight: 700;
  }

  .ha-src {
    color: var(--text-muted);
  }

  .hs-arg-card h4 {
    font-family: var(--font-display);
    font-size: 1.12rem;
    margin: 0;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .hs-arg-card p {
    margin: 0;
    font-size: 0.88rem;
    color: var(--text-secondary);
    line-height: 1.52;
  }

  .hs-debate-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    border-bottom: 1px solid var(--border-subtle);
  }

  .hs-counterpoint {
    padding: 1.35rem 1.5rem 1.35rem 0;
    border-top: 2px solid var(--accent-terracotta);
    border-right: 1px solid var(--border-subtle);
    font-size: 0.9rem;
    color: var(--text-secondary);
    line-height: 1.54;
  }

  .hs-counterpoint strong {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--accent-terracotta);
    margin-bottom: 0.45rem;
  }

  .hs-counterpoint p,
  .hs-doctrinal-close p {
    margin: 0;
  }

  .hs-doctrinal-close {
    padding: 1.35rem 1.5rem;
    background: var(--bg-midnight);
    border-top: 2px solid var(--accent-celeste);
    font-size: 0.9rem;
    color: var(--text-primary);
    line-height: 1.54;
  }

  .hs-doctrinal-close strong {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--accent-celeste);
    margin-bottom: 0.45rem;
  }

  @media (max-width: 900px) {
    .hd-tabs {
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
    }

    .hs-args,
    .hs-debate-grid {
      grid-template-columns: 1fr;
    }

    .hs-arg-card {
      padding: 1.25rem 0;
      border-right: none;
      border-bottom: 1px solid var(--border-subtle);
    }

    .hs-arg-card:last-child {
      border-bottom: none;
    }

    .hs-counterpoint {
      padding: 1.25rem 0;
      border-right: none;
    }

    .hs-doctrinal-close {
      padding: 1.25rem;
    }
  }

  @media (max-width: 640px) {
    .hd-section {
      padding: 3.4rem 0;
    }

    .hd-tab {
      padding: 0.75rem 0.5rem;
      align-items: center;
      text-align: center;
    }

    .hd-tab strong {
      font-size: 1.2rem;
    }

    .ht-sub {
      display: none;
    }
  }
</style>

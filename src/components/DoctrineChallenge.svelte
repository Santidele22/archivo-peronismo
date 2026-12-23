<script lang="ts">
  import { DOCTRINE_FLASHCARDS, HISTORY_QUIZ } from '../data/philosophy';
  import ShareActions from './ShareActions.svelte';

  let {
    initialMode = 'flashcards',
    eyebrow = '06 · Aprendizaje Dinámico',
    heading = 'Tarjetas Interactivas y Desafío Histórico',
    subtitle = `Tocá cada tarjeta para ver el significado doctrinario y su contexto crítico, o poné a prueba lo que sabés con el desafío de ${HISTORY_QUIZ.length} preguntas.`,
  }: {
    initialMode?: 'flashcards' | 'quiz';
    eyebrow?: string;
    heading?: string;
    subtitle?: string;
  } = $props();

  // svelte-ignore state_referenced_locally
  let activeMode = $state<'flashcards' | 'quiz'>(initialMode);
  let flippedMap = $state<Record<string, boolean>>({});

  // Quiz state
  let currentStep = $state(0);
  let selectedOption = $state<number | null>(null);
  let score = $state(0);
  let finished = $state(false);

  const currentQuestion = $derived(HISTORY_QUIZ[currentStep] ?? HISTORY_QUIZ[0]);
  const quizProgress = $derived(
    finished ? 100 : Math.round(((currentStep + (selectedOption !== null ? 1 : 0)) / HISTORY_QUIZ.length) * 100)
  );

  function toggleCard(id: string) {
    flippedMap = {
      ...flippedMap,
      [id]: !flippedMap[id],
    };
  }

  function chooseOption(idx: number) {
    if (selectedOption !== null) return;
    selectedOption = idx;
    if (idx === currentQuestion.correctIndex) {
      score += 1;
    }
  }

  function nextQuestion() {
    if (currentStep + 1 < HISTORY_QUIZ.length) {
      currentStep += 1;
      selectedOption = null;
    } else {
      finished = true;
    }
  }

  function restartQuiz() {
    currentStep = 0;
    selectedOption = null;
    score = 0;
    finished = false;
  }
</script>

<section id="interactivo" class="challenge-section">
  <div class="container">
    <header class="ch-head">
      <div>
        <span class="ch-eyebrow">{eyebrow}</span>
        <h2>{heading}</h2>
        <p class="ch-sub">{subtitle}</p>
      </div>

      <div class="mode-switch" role="tablist" aria-label="Modo de aprendizaje">
        <button
          type="button"
          role="tab"
          aria-selected={activeMode === 'flashcards'}
          class="mode-btn"
          class:active={activeMode === 'flashcards'}
          onclick={() => (activeMode = 'flashcards')}
        >
          Tarjetas ({DOCTRINE_FLASHCARDS.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeMode === 'quiz'}
          class="mode-btn"
          class:active={activeMode === 'quiz'}
          onclick={() => (activeMode = 'quiz')}
        >
          Desafío Histórico ({HISTORY_QUIZ.length})
        </button>
      </div>
    </header>

    {#if activeMode === 'flashcards'}
      <div class="flashcards-grid" role="tabpanel">
        {#each DOCTRINE_FLASHCARDS as card (card.id)}
          {@const isFlipped = Boolean(flippedMap[card.id])}
          <button
            type="button"
            class="flip-card"
            class:flipped={isFlipped}
            aria-pressed={isFlipped}
            onclick={() => toggleCard(card.id)}
          >
            <div class="flip-inner">
              <div class="flip-face flip-front">
                <div class="ff-top">
                  <span class="ff-tag">{card.tag}</span>
                  <span class="ff-year">{card.year}</span>
                </div>
                <blockquote>{card.quote}</blockquote>
                <div class="ff-bottom">
                  <span class="ff-author">{card.author}</span>
                  <span class="ff-hint">Tocá para girar ↻</span>
                </div>
              </div>

              <div class="flip-face flip-back">
                <div class="fb-block">
                  <span class="fb-label">Qué planteaba en la doctrina</span>
                  <p>{card.meaning}</p>
                </div>
                <div class="fb-block critic">
                  <span class="fb-label">Lectura crítica y contexto</span>
                  <p>{card.criticalNote}</p>
                </div>
                <span class="ff-hint">Volver al frente ↺</span>
              </div>
            </div>
          </button>
        {/each}
      </div>
    {:else}
      <div class="quiz-box" role="tabpanel">
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" style={`width: ${quizProgress}%`}></div>
        </div>

        {#if !finished}
          <div class="quiz-meta">
            <span>Pregunta {currentStep + 1} de {HISTORY_QUIZ.length}</span>
            <span>Aciertos: {score}</span>
          </div>

          <h3 class="quiz-q">{currentQuestion.question}</h3>

          <div class="quiz-options">
            {#each currentQuestion.options as opt, idx}
              {@const isSelected = selectedOption === idx}
              {@const isCorrect = idx === currentQuestion.correctIndex}
              <button
                type="button"
                class="quiz-opt"
                class:correct={selectedOption !== null && isCorrect}
                class:wrong={selectedOption !== null && isSelected && !isCorrect}
                disabled={selectedOption !== null}
                onclick={() => chooseOption(idx)}
              >
                <span class="opt-letter">{String.fromCharCode(65 + idx)}</span>
                <span>{opt}</span>
              </button>
            {/each}
          </div>

          {#if selectedOption !== null}
            <div class="quiz-feedback">
              <p>{currentQuestion.explanation}</p>
              <span class="qf-src">Fuente: {currentQuestion.source}</span>
              <button type="button" class="quiz-next-btn" onclick={nextQuestion}>
                {currentStep + 1 < HISTORY_QUIZ.length ? 'Siguiente pregunta →' : 'Ver resultado →'}
              </button>
            </div>
          {/if}
        {:else}
          <div class="quiz-result">
            <span class="qr-badge">Desafío completado</span>
            <h3>{score} de {HISTORY_QUIZ.length} respuestas correctas</h3>
            <p>
              Podés repasar los cuatro libros fundamentales, los debates de referentes o volver a intentar el desafío.
            </p>
            <button type="button" class="quiz-next-btn" onclick={restartQuiz}>
              Reiniciar desafío ↺
            </button>

            <ShareActions
              text={`Saqué ${score}/${HISTORY_QUIZ.length} en el desafío histórico sobre el peronismo (¿cuánto es dato y cuánto es meme?). Probá vos:`}
              hash="#interactivo"
              label="Desafiá a tus amigos:"
            />
          </div>
        {/if}
      </div>
    {/if}
  </div>
</section>

<style>
  .challenge-section {
    padding: 4.8rem 0 5.5rem;
    border-top: 1px solid var(--border-subtle);
    background: var(--bg-elevated);
    scroll-margin-top: 4.5rem;
  }

  .ch-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 1.25rem;
    margin-bottom: 2.2rem;
  }

  .ch-eyebrow {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--accent-gold);
    margin-bottom: 0.35rem;
  }

  h2 {
    font-family: var(--font-display);
    font-size: clamp(1.85rem, 3.5vw, 2.75rem);
    margin: 0 0 0.45rem;
    color: var(--text-primary);
    line-height: 1.08;
  }

  .ch-sub {
    font-family: var(--font-serif);
    color: var(--text-secondary);
    font-size: 1rem;
    margin: 0;
    max-width: 60ch;
  }

  .mode-switch {
    display: flex;
    gap: 1.25rem;
    border-bottom: 1px solid var(--border-subtle);
  }

  .mode-btn {
    font-family: var(--font-mono);
    font-size: 0.74rem;
    padding: 0.55rem 0.15rem;
    border: none;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease;
  }

  .mode-btn:hover {
    color: var(--text-primary);
  }

  .mode-btn.active {
    color: var(--text-primary);
    border-bottom-color: var(--accent-celeste);
    font-weight: 600;
  }

  /* 3D Flip Flashcards */
  .flashcards-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.2rem;
  }

  .flip-card {
    perspective: 1100px;
    background: transparent;
    border: none;
    padding: 0;
    text-align: left;
    cursor: pointer;
    min-height: 310px;
  }

  .flip-inner {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 310px;
    transform-style: preserve-3d;
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .flip-card.flipped .flip-inner {
    transform: rotateY(180deg);
  }

  .flip-face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    border-radius: var(--radius-md);
    padding: 1.35rem 1.4rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background: var(--bg-deep);
    border: 1px solid var(--border-subtle);
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.42);
  }

  .flip-front:hover {
    border-color: var(--border-accent);
  }

  .flip-back {
    transform: rotateY(180deg);
    background: var(--bg-surface-strong);
    border-color: var(--border-accent);
    gap: 0.7rem;
    overflow-y: auto;
  }

  .ff-top {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 0.7rem;
  }

  .ff-tag {
    color: var(--accent-celeste);
    text-transform: uppercase;
  }

  .ff-year {
    color: var(--accent-gold);
  }

  .flip-front blockquote {
    margin: 0.6rem 0;
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.12rem;
    line-height: 1.42;
    color: var(--text-primary);
  }

  .ff-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    padding-top: 0.75rem;
    border-top: 1px solid var(--border-subtle);
  }

  .ff-author {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-secondary);
  }

  .ff-hint {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--text-muted);
  }

  .fb-block {
    padding: 0.65rem 0.75rem;
    border-radius: var(--radius-sm);
    background: rgba(111, 168, 201, 0.08);
    border-left: 2px solid var(--accent-celeste);
  }

  .fb-block.critic {
    background: rgba(201, 154, 69, 0.08);
    border-left-color: var(--accent-gold);
  }

  .fb-label {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    text-transform: uppercase;
    color: var(--text-primary);
    margin-bottom: 0.2rem;
  }

  .fb-block p {
    margin: 0;
    font-size: 0.82rem;
    color: var(--text-secondary);
    line-height: 1.4;
  }

  /* Interactive Quiz */
  .quiz-box {
    max-width: 780px;
    padding: 1.9rem 2rem;
    border-radius: var(--radius-sm);
    background: var(--bg-midnight);
    border: 1px solid var(--border-subtle);
    border-top: 2px solid var(--accent-gold);
  }

  .quiz-progress-track {
    height: 3px;
    border-radius: 0;
    background: var(--border-subtle);
    overflow: hidden;
    margin-bottom: 1.25rem;
  }

  .quiz-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--accent-gold), var(--accent-celeste));
    transition: width 0.25s ease;
  }

  .quiz-meta {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--text-muted);
    margin-bottom: 0.75rem;
  }

  .quiz-q {
    font-family: var(--font-display);
    font-size: 1.42rem;
    margin: 0 0 1.25rem;
    color: var(--text-primary);
    line-height: 1.25;
  }

  .quiz-options {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .quiz-opt {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.85rem 1rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-subtle);
    background: rgba(242, 236, 225, 0.025);
    color: var(--text-primary);
    text-align: left;
    font-size: 0.94rem;
    cursor: pointer;
    transition: border-color 0.2s ease, background-color 0.2s ease;
  }

  .quiz-opt:hover:not(:disabled) {
    border-color: var(--accent-celeste);
    background: rgba(111, 168, 201, 0.1);
  }

  .quiz-opt.correct {
    border-color: #4ade80;
    background: rgba(74, 222, 128, 0.12);
  }

  .quiz-opt.wrong {
    border-color: var(--accent-terracotta);
    background: rgba(196, 104, 79, 0.14);
  }

  .opt-letter {
    width: 26px;
    height: 26px;
    border-radius: var(--radius-sm);
    background: rgba(242, 236, 225, 0.08);
    display: grid;
    place-items: center;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--accent-gold);
    flex-shrink: 0;
  }

  .quiz-feedback {
    margin-top: 1.25rem;
    padding: 1rem 1.15rem;
    border-radius: var(--radius-sm);
    background: rgba(111, 168, 201, 0.08);
    border-left: 2px solid var(--accent-celeste);
  }

  .quiz-feedback p {
    margin: 0 0 0.4rem;
    font-size: 0.92rem;
    color: var(--text-primary);
  }

  .qf-src {
    display: block;
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-muted);
    margin-bottom: 0.85rem;
  }

  .quiz-next-btn {
    padding: 0.65rem 1.15rem;
    border-radius: var(--radius-sm);
    border: none;
    background: var(--accent-celeste);
    color: var(--bg-deep);
    font-weight: 700;
    font-size: 0.86rem;
    cursor: pointer;
  }

  .quiz-result {
    text-align: center;
    padding: 1.5rem 0;
  }

  .qr-badge {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--accent-gold);
    margin-bottom: 0.5rem;
  }

  .quiz-result h3 {
    font-family: var(--font-display);
    font-size: 1.85rem;
    margin: 0 0 0.5rem;
    color: var(--text-primary);
  }

  .quiz-result p {
    color: var(--text-secondary);
    margin: 0 0 1.25rem;
  }

  @media (max-width: 960px) {
    .flashcards-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 620px) {
    .challenge-section {
      padding: 3.2rem 0 4rem;
      scroll-margin-top: 6rem;
    }

    .mode-switch {
      width: 100%;
    }

    .mode-btn {
      flex: 1;
      text-align: center;
    }

    .flashcards-grid {
      grid-template-columns: 1fr;
    }

    .flip-card,
    .flip-inner {
      min-height: 340px;
    }

    .flip-face {
      padding: 1.15rem;
    }

    .flip-front blockquote {
      font-size: 1.02rem;
    }

    .quiz-box {
      padding: 1.25rem 1.1rem;
    }

    .quiz-q {
      font-size: 1.2rem;
    }

    .quiz-opt {
      min-height: 48px;
      padding: 0.75rem 0.85rem;
      font-size: 0.88rem;
    }
  }

  @media (max-width: 480px) {
    .quiz-next-btn {
      width: 100%;
      min-height: 44px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .flip-inner {
      transition: none;
    }

    .flip-card.flipped .flip-front {
      display: none;
    }

    .flip-card.flipped .flip-back {
      transform: none;
    }
  }
</style>

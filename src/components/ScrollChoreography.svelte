<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  let cleanupFn: (() => void) | null = null;

  onMount(async () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stages = Array.from(document.querySelectorAll<HTMLElement>('.sticky-stage'));

    // Ensure initial photo and beat state are always visible even if reduced motion is on
    stages.forEach((stage) => {
      const photos = stage.querySelectorAll<HTMLElement>('.sticky-photo');
      const beats = stage.querySelectorAll<HTMLElement>('.story-beat');
      if (photos[0]) photos[0].classList.add('is-active');
      if (reducedMotion) {
        beats.forEach((b) => b.classList.add('is-focused'));
      } else if (beats[0]) {
        beats[0].classList.add('is-focused');
      }
    });

    if (reducedMotion) return;

    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');
    gsap.registerPlugin(ScrollTrigger);

    const triggers: any[] = [];

    // 1. Full-bleed banner background parallax
    const bgImages = gsap.utils.toArray<HTMLElement>('.parallax-bg-img');
    bgImages.forEach((img) => {
      const container = img.closest('.parallax-banner') || img.parentElement;
      if (!container) return;
      const tween = gsap.fromTo(
        img,
        { yPercent: -14, scale: 1.18 },
        {
          yPercent: 14,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 2. Floating hero portrait parallax
    const floats = gsap.utils.toArray<HTMLElement>('.parallax-float');
    floats.forEach((el) => {
      const speed = Number(el.dataset.speed ?? '40');
      const tween = gsap.fromTo(
        el,
        { y: speed },
        {
          y: -speed,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 3. Kinetic display year watermark
    const years = gsap.utils.toArray<HTMLElement>('.parallax-year');
    years.forEach((yr) => {
      const container = yr.closest('.parallax-banner') || yr.parentElement;
      if (!container) return;
      const tween = gsap.fromTo(
        yr,
        { xPercent: -8 },
        {
          xPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 4. Sticky photo crossfade + beat focus + in-frame progress per .sticky-stage
    stages.forEach((stage) => {
      const photos = Array.from(stage.querySelectorAll<HTMLElement>('.sticky-photo'));
      const beats = Array.from(stage.querySelectorAll<HTMLElement>('.story-beat'));
      const countEl = stage.querySelector<HTMLElement>('.sp-count');
      const pips = Array.from(stage.querySelectorAll<HTMLElement>('.sp-pip'));
      if (!photos.length || !beats.length) return;

      let lastPhotoIndex = 0;

      const activateBeat = (beatIndex: number, photoIndex: number) => {
        beats.forEach((b, i) => b.classList.toggle('is-focused', i === beatIndex));
        const clamped = Math.min(Math.max(photoIndex, 0), photos.length - 1);
        photos.forEach((p, i) => p.classList.toggle('is-active', i === clamped));
        if (countEl) {
          countEl.textContent = `0${clamped + 1} / 0${photos.length}`;
        }
        pips.forEach((pip, i) => pip.classList.toggle('is-active', i === clamped));
        if (clamped !== lastPhotoIndex) {
          lastPhotoIndex = clamped;
          window.dispatchEvent(new CustomEvent('archival-beat-change'));
        }
      };

      beats.forEach((beat, beatIdx) => {
        const photoIdx = Number(beat.dataset.photoIndex ?? '0');
        const st = ScrollTrigger.create({
          trigger: beat,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => activateBeat(beatIdx, photoIdx),
          onEnterBack: () => activateBeat(beatIdx, photoIdx),
        });
        triggers.push(st);
      });
    });

    // 5. Ken Burns slow zoom + pan on cinematic interludes (.ken-burns-img)
    const kbImages = gsap.utils.toArray<HTMLElement>('.ken-burns-img');
    kbImages.forEach((img) => {
      const container = img.closest('.cinema-interlude') || img.parentElement;
      if (!container) return;
      const tween = gsap.fromTo(
        img,
        { scale: 1.04, yPercent: -6 },
        {
          scale: 1.18,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 6. Kinetic headline entrance on cinema interludes
    const headlines = gsap.utils.toArray<HTMLElement>('.cinema-headline');
    headlines.forEach((hl) => {
      const tween = gsap.fromTo(
        hl,
        { opacity: 0, y: 36, letterSpacing: '0.04em' },
        {
          opacity: 1,
          y: 0,
          letterSpacing: '-0.03em',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: hl,
            start: 'top 82%',
            once: true,
          },
        }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    // 7. Crisp reveal blocks
    const blocks = gsap.utils.toArray<HTMLElement>('.reveal-block');
    blocks.forEach((el) => {
      const tween = gsap.fromTo(
        el,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
    });

    cleanupFn = () => {
      triggers.forEach((t) => t.kill());
    };
  });

  onDestroy(() => {
    cleanupFn?.();
  });
</script>

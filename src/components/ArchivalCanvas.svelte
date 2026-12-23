<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  let canvasEl: HTMLCanvasElement;
  let cleanupFn: (() => void) | null = null;

  interface DustMote {
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    alpha: number;
    phase: number;
  }

  function hexToRgb(hex: string): [number, number, number] {
    const clean = hex.replace('#', '');
    if (clean.length === 3) {
      const r = parseInt(clean[0] + clean[0], 16);
      const g = parseInt(clean[1] + clean[1], 16);
      const b = parseInt(clean[2] + clean[2], 16);
      return [r, g, b];
    }
    const num = parseInt(clean, 16);
    if (Number.isNaN(num)) return [111, 168, 201];
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  onMount(() => {
    const ctx = canvasEl.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.floor(width * dpr);
      canvasEl.height = Math.floor(height * dpr);
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const nearCount = isMobile ? 35 : 65;
    const farCount = isMobile ? 45 : 80;

    const makeMotes = (
      count: number,
      minR: number,
      maxR: number,
      maxAlpha: number,
      speedScale: number
    ): DustMote[] =>
      Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24 * speedScale,
        vy: (-0.08 - Math.random() * 0.16) * speedScale,
        radius: minR + Math.random() * (maxR - minR),
        alpha: maxAlpha * (0.45 + Math.random() * 0.55),
        phase: Math.random() * Math.PI * 2,
      }));

    const nearDust = makeMotes(nearCount, 1.1, 2.4, 0.36, 1.0);
    const farDust = makeMotes(farCount, 0.6, 1.4, 0.2, 0.55);

    // Smoothly interpolated primary beam RGB (starts warm bronze #c99a45)
    let currentRgb: [number, number, number] = [201, 154, 69];
    let targetRgb: [number, number, number] = [201, 154, 69];

    let observer: IntersectionObserver | null = null;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));

    if (!reducedMotion && sections.length && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const accentHex = (entry.target as HTMLElement).dataset.accent || '#6fa8c9';
            targetRgb = hexToRgb(accentHex);
          }
        },
        { rootMargin: '-35% 0px -35% 0px', threshold: 0 }
      );
      sections.forEach((sec) => observer?.observe(sec));
    }

    let rafId = 0;
    let startTime = performance.now();
    let isPaused = document.hidden;

    const drawBeam = (
      cx: number,
      cy: number,
      radius: number,
      rgb: [number, number, number],
      alpha: number
    ) => {
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
      grad.addColorStop(0, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`);
      grad.addColorStop(0.38, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha * 0.32})`);
      grad.addColorStop(1, `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawDustLayer = (motes: DustMote[], t: number, animate: boolean) => {
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (animate) {
          m.x += m.vx + Math.sin(t * 0.3 + m.phase) * 0.08;
          m.y += m.vy;

          if (m.x < -8) m.x = width + 8;
          else if (m.x > width + 8) m.x = -8;
          if (m.y < -8) m.y = height + 8;
          else if (m.y > height + 8) m.y = -8;
        }

        const twinkle = 0.8 + Math.sin(t * 1.1 + m.phase) * 0.2;
        ctx.fillStyle = `rgba(242, 236, 225, ${(m.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = (now: number) => {
      const t = (now - startTime) * 0.001;

      // Smoothly approach target era accent color
      currentRgb[0] += (targetRgb[0] - currentRgb[0]) * 0.035;
      currentRgb[1] += (targetRgb[1] - currentRgb[1]) * 0.035;
      currentRgb[2] += (targetRgb[2] - currentRgb[2]) * 0.035;

      const r = Math.round(currentRgb[0]);
      const g = Math.round(currentRgb[1]);
      const b = Math.round(currentRgb[2]);

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const primaryX = width >= 960 ? width * 0.68 : width * 0.5;
      const primaryY = height * 0.38;
      const primaryRadius = Math.max(width, height) * 0.58;
      const flicker = reducedMotion ? 0.065 : 0.065 + Math.sin(t * 1.9) * 0.01;

      drawBeam(primaryX, primaryY, primaryRadius, [r, g, b], flicker);

      const secondaryX = width >= 960 ? width * 0.26 : width * 0.5;
      const secondaryY = height * 0.68;
      const secondaryRadius = Math.max(width, height) * 0.44;
      drawBeam(secondaryX, secondaryY, secondaryRadius, [111, 168, 201], 0.035);

      drawDustLayer(farDust, t, !reducedMotion);
      drawDustLayer(nearDust, t, !reducedMotion);

      ctx.globalCompositeOperation = 'source-over';

      if (!reducedMotion && !isPaused) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onVisibilityChange = () => {
      isPaused = document.hidden;
      if (isPaused) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reducedMotion && !rafId) {
        startTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    renderFrame(performance.now());

    cleanupFn = () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
    };
  });

  onDestroy(() => {
    cleanupFn?.();
  });
</script>

<canvas bind:this={canvasEl} class="archival-canvas" aria-hidden="true"></canvas>

<style>
  .archival-canvas {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    opacity: 0.95;
  }
</style>

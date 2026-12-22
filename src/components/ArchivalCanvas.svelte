<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  let canvasEl: HTMLCanvasElement;
  let cleanupFn: (() => void) | null = null;

  onMount(async () => {
    const THREE = await import('three');
    const { gsap } = await import('gsap');
    const { ScrollTrigger } = await import('gsap/ScrollTrigger');

    gsap.registerPlugin(ScrollTrigger);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasEl,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);

    // Procedural radial soft-glow texture for projector beam & dust motes
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const ctx = glowCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.25)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
    }
    const glowTexture = new THREE.CanvasTexture(glowCanvas);

    // Volumetric projector light-beam planes
    const beamGroup = new THREE.Group();
    scene.add(beamGroup);

    const beamMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: new THREE.Color('#e5a93c'),
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const primaryBeam = new THREE.Sprite(beamMat);
    primaryBeam.scale.set(11, 7.5, 1);
    primaryBeam.position.set(width >= 960 ? 2.2 : 0, 0.6, -2.5);
    beamGroup.add(primaryBeam);

    const secondaryBeamMat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: new THREE.Color('#5cc0ff'),
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const secondaryBeam = new THREE.Sprite(secondaryBeamMat);
    secondaryBeam.scale.set(8, 5, 1);
    secondaryBeam.position.set(width >= 960 ? -2.4 : 0, -1.2, -3.5);
    beamGroup.add(secondaryBeam);

    // Dual-depth floating film-projector dust motes
    const nearCount = width < 768 ? 90 : 180;
    const farCount = width < 768 ? 110 : 220;

    const makeDustLayer = (count: number, spreadZ: number, size: number, opacity: number) => {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 16;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
        pos[i * 3 + 2] = (Math.random() - 0.5) * spreadZ - 1;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        map: glowTexture,
        color: 0xf7f3eb,
        size,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      return { points: new THREE.Points(geo, mat), geo, mat };
    };

    const nearDust = makeDustLayer(nearCount, 5, 0.09, 0.45);
    const farDust = makeDustLayer(farCount, 10, 0.05, 0.28);
    scene.add(nearDust.points);
    scene.add(farDust.points);

    // Era-reactive color temperature shifts via GSAP ScrollTrigger
    const triggers: any[] = [];
    const sections = gsap.utils.toArray<HTMLElement>('[data-chapter]');

    if (!reducedMotion) {
      sections.forEach((section) => {
        const accentHex = section.dataset.accent || '#5cc0ff';
        const targetColor = new THREE.Color(accentHex);

        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => shiftAtmosphere(targetColor),
          onEnterBack: () => shiftAtmosphere(targetColor),
        });
        triggers.push(st);
      });
    }

    function shiftAtmosphere(targetColor: any) {
      gsap.to(beamMat.color, {
        r: targetColor.r,
        g: targetColor.g,
        b: targetColor.b,
        duration: 1.2,
        ease: 'power2.out',
      });
    }

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      primaryBeam.position.x = w >= 960 ? 2.2 : 0;
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();
      if (!reducedMotion) {
        // Subtle projector flicker & drifting dust motes
        beamMat.opacity = 0.13 + Math.sin(t * 1.9) * 0.018;
        nearDust.points.rotation.y = t * 0.018;
        nearDust.points.position.y = Math.sin(t * 0.22) * 0.25;
        farDust.points.rotation.y = -t * 0.01;
        farDust.points.position.x = Math.cos(t * 0.15) * 0.2;
      }
      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    cleanupFn = () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      triggers.forEach((tr) => tr.kill());
      glowTexture.dispose();
      beamMat.dispose();
      secondaryBeamMat.dispose();
      nearDust.geo.dispose();
      nearDust.mat.dispose();
      farDust.geo.dispose();
      farDust.mat.dispose();
      renderer.dispose();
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

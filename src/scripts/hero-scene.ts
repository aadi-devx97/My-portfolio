import type * as Three from 'three';

let generation = 0;
let teardown: (() => void) | undefined;

export function destroyHeroScene() {
  generation += 1;
  teardown?.();
  teardown = undefined;
}

export async function initHeroScene() {
  destroyHeroScene();
  const current = generation;
  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const canvas = stage?.querySelector<HTMLCanvasElement>('canvas');
  if (!stage || !canvas) return;

  try {
    const THREE = await import('three');
    await document.fonts.load('700 62px "Sora Variable"').catch(() => undefined);
    if (current !== generation) return; // page changed while loading
    teardown = buildScene(THREE, stage, canvas);
  } catch {
    stage.classList.remove('is-live'); // no WebGL: the CSS artwork stays
  }
}

function buildScene(THREE: typeof Three, stage: HTMLElement, canvas: HTMLCanvasElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

  const scene = new THREE.Scene();
  const background = new THREE.Color();
  scene.background = background;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const owned: { dispose(): void }[] = [];
  const own = <T extends { dispose(): void }>(item: T) => (owned.push(item), item);

  // Soft coloured panels give the glass something to reflect
  const room = new THREE.Scene();
  room.background = new THREE.Color('#2b1a20');
  const panelShape = own(new THREE.PlaneGeometry(5, 3));
  ([['#ffd0a0', -6, 4, 3], ['#ff5c8a', 6, 1, 2], ['#ffffff', 0, 7, 1]] as const).forEach(([color, x, y, z]) => {
    const panel = new THREE.Mesh(panelShape, own(new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    room.add(panel);
  });
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = own(pmrem.fromScene(room, 0.02));
  scene.environment = environment.texture;
  pmrem.dispose();

  const art = new THREE.Group();
  scene.add(art);

  const canvasTexture = (width: number, height: number, draw: (c: CanvasRenderingContext2D) => void) => {
    const surface = document.createElement('canvas');
    surface.width = width;
    surface.height = height;
    const context = surface.getContext('2d');
    if (context) draw(context);
    const texture = own(new THREE.CanvasTexture(surface));
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  };

  // Glowing orbs behind the glass
  const orbs = ([
    [1.5, -1.6, 1.6, -3, '#FFC247', '#FF6A2B'],
    [1.15, 2, -1.3, -2.2, '#FF6A8A', '#C2185B'],
    [0.55, 1.9, 2.3, -1, '#FFD9A0', '#FF7A3D'],
  ] as const).map(([radius, x, y, z, from, to]) => {
    const map = canvasTexture(128, 128, (c) => {
      const gradient = c.createLinearGradient(0, 0, 128, 128);
      gradient.addColorStop(0, from);
      gradient.addColorStop(1, to);
      c.fillStyle = gradient;
      c.fillRect(0, 0, 128, 128);
    });
    const orb = new THREE.Mesh(
      own(new THREE.SphereGeometry(radius, 48, 48)),
      own(new THREE.MeshBasicMaterial({ map })),
    );
    orb.position.set(x, y, z);
    art.add(orb);
    return { orb, x, y };
  });

  // Rounded glass slabs
  const w = 4.2;
  const h = 1.45;
  const r = 0.35;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  shape.lineTo(w / 2, h / 2 - r);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  shape.lineTo(-w / 2, -h / 2 + r);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  const slabShape = own(new THREE.ExtrudeGeometry(shape, {
    depth: 0.22, bevelThickness: 0.08, bevelSize: 0.07, bevelSegments: 4, curveSegments: 16,
  }));
  slabShape.center();
  const glass = own(new THREE.MeshPhysicalMaterial({
    transmission: 1, thickness: 0.8, roughness: 0.16, ior: 1.4, clearcoat: 1, envMapIntensity: 1.1,
  }));
  const labelShape = own(new THREE.PlaneGeometry(2.6, 0.65));

  const slabs = ['Interface', 'API', 'Database'].map((text, index) => {
    const slab = new THREE.Group();
    slab.add(new THREE.Mesh(slabShape, glass));
    const material = own(new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false }));
    const label = new THREE.Mesh(labelShape, material);
    label.position.set(-0.45, 0, 0.24);
    slab.add(label);
    slab.position.set((index - 1) * 0.45, (1 - index) * 1.65, (1 - index) * 0.5);
    art.add(slab);
    return { slab, material, text };
  });

  // Page colour and label colour follow the theme
  const paintTheme = () => {
    const light = document.documentElement.dataset.theme !== 'dark';
    background.set(getComputedStyle(document.documentElement).getPropertyValue('--color-page').trim());
    // A faint glow keeps the slabs readable on the dark background
    glass.emissive.set('#ffd2c4');
    glass.emissiveIntensity = light ? 0 : 0.07;
    slabs.forEach(({ material, text }) => {
      material.map?.dispose();
      material.map = canvasTexture(512, 128, (c) => {
        c.font = '700 62px "Sora Variable", sans-serif';
        c.fillStyle = light ? '#2A1019' : '#FFF4EC';
        c.shadowColor = light ? '#fff' : 'rgba(60, 0, 20, .8)';
        c.shadowBlur = 14;
        c.fillText(text, 20, 86);
      });
      material.needsUpdate = true;
    });
  };

  let pointerX = 0;
  let pointerY = 0;
  let onScreen = true;

  const draw = (time = 0) => {
    const moving = !reduce.matches;
    const seconds = moving ? time / 1000 : 0;
    const scrolled = moving ? Math.min(window.scrollY / window.innerHeight, 1) : 0;
    art.rotation.set(-0.12 + (moving ? pointerY * 0.18 : 0), -0.42 + (moving ? pointerX * 0.35 : 0), 0.03);
    slabs.forEach(({ slab }, i) => {
      slab.position.y = (1 - i) * (1.65 + scrolled * 0.55) + (moving ? Math.sin(seconds + i * 1.4) * 0.09 : 0);
    });
    orbs.forEach(({ orb, x, y }, i) => {
      orb.position.x = x + (moving ? Math.cos(seconds * 0.6 + i * 2) * 0.18 : 0);
      orb.position.y = y + (moving ? Math.sin(seconds * 0.5 + i) * 0.14 : 0);
    });
    renderer.render(scene, camera);
  };

  // Animate only when visible; reduced motion gets one still frame
  const sync = () => {
    const animate = onScreen && !document.hidden && !reduce.matches;
    renderer.setAnimationLoop(animate ? draw : null);
    if (!animate) draw();
  };

  const resize = () => {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Move the camera so the whole object always fits the stage
    const visibleHeight = Math.max(7.2, 7.9 / camera.aspect);
    camera.position.z = visibleHeight / 2 / Math.tan((35 * Math.PI) / 360);
    camera.updateProjectionMatrix();
    draw();
  };

  const abort = new AbortController();
  const { signal } = abort;
  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX / window.innerWidth - 0.5;
    pointerY = event.clientY / window.innerHeight - 0.5;
  }, { passive: true, signal });
  document.addEventListener('visibilitychange', sync, { signal });
  reduce.addEventListener('change', sync, { signal });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    stage.classList.remove('is-live');
  }, { signal });
  canvas.addEventListener('webglcontextrestored', () => {
    stage.classList.add('is-live');
    resize();
  }, { signal });

  const themeWatcher = new MutationObserver(() => { paintTheme(); draw(); });
  themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const sizeWatcher = new ResizeObserver(resize);
  sizeWatcher.observe(stage);
  const viewWatcher = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); });
  viewWatcher.observe(stage);

  paintTheme();
  resize();
  stage.classList.add('is-live');
  sync();

  return () => {
    abort.abort();
    themeWatcher.disconnect();
    sizeWatcher.disconnect();
    viewWatcher.disconnect();
    renderer.setAnimationLoop(null);
    stage.classList.remove('is-live');
    owned.forEach((item) => item.dispose());
    renderer.dispose();
  };
}

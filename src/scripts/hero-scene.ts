import type { Material, Mesh, Object3D } from 'three';

let teardown: (() => void) | undefined;

export async function initHeroScene() {
  teardown?.();
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const canvas = document.querySelector<HTMLCanvasElement>('[data-hero-scene]');
  if (!hero || !canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    const THREE = await import('three');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 13);
    const group = new THREE.Group();
    scene.add(group);

    scene.add(new THREE.AmbientLight(0xffe9d9, 2.2));
    const light = new THREE.PointLight(0xff703c, 18, 30);
    light.position.set(4, 5, 8);
    scene.add(light);
    const fill = new THREE.PointLight(0xff3d7f, 10, 30);
    fill.position.set(-5, -3, 5);
    scene.add(fill);

    const labels = ['Interface', 'API', 'Database'];
    labels.forEach((label, index) => {
      const slab = new THREE.Group();
      const material = new THREE.MeshPhysicalMaterial({ color: 0xffd6bd, transmission: 0.72, transparent: true, opacity: 0.52, roughness: 0.18, thickness: 0.8, ior: 1.34, clearcoat: 1 });
      const panel = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.45, 0.3), material);
      slab.add(panel);
      const textureCanvas = document.createElement('canvas');
      textureCanvas.width = 768; textureCanvas.height = 192;
      const context = textureCanvas.getContext('2d');
      if (context) { context.font = '700 52px Sora, sans-serif'; context.fillStyle = '#fff4ec'; context.fillText(label, 50, 112); }
      const labelMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 0.875), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(textureCanvas), transparent: true }));
      labelMesh.position.set(-0.45, 0, 0.18);
      slab.add(labelMesh);
      slab.position.set((index - 1) * 0.4, (1 - index) * 1.65, (1 - index) * 0.28);
      slab.rotation.set(0.03 * index, -0.18, 0.02 * index);
      group.add(slab);
    });

    const resize = () => { const width = hero.clientWidth; const height = hero.clientHeight; renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); group.position.set(width > 760 ? width / 260 : 0, 0, 0); group.scale.setScalar(width > 760 ? Math.min(width / 1300, 1) : 0.66); };
    resize(); window.addEventListener('resize', resize);
    let pointerX = 0; let pointerY = 0; let visible = true; let frame = 0;
    const pointer = (event: PointerEvent) => { pointerX = (event.clientX / window.innerWidth - 0.5) * 0.34; pointerY = (event.clientY / window.innerHeight - 0.5) * 0.2; };
    window.addEventListener('pointermove', pointer, { passive: true });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.08 }); observer.observe(hero);
    const render = () => { if (visible) { group.rotation.y += (pointerX - group.rotation.y) * 0.025; group.rotation.x += (-pointerY - group.rotation.x) * 0.025; group.position.y = Math.sin(performance.now() * 0.00065) * 0.15; renderer.render(scene, camera); } frame = requestAnimationFrame(render); };
    render();
    teardown = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', pointer);
      scene.traverse((object: Object3D) => {
        const mesh = object as Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) mesh.material.forEach((item: Material) => item.dispose());
        else mesh.material?.dispose();
      });
      renderer.dispose();
    };
  } catch { canvas.hidden = true; }
}

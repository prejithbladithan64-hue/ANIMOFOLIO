import * as THREE from 'three';

/**
 * 5-Layer Spatial Forest Environment (Layers 1, 2 & 4)
 * Layer 1: Deep Three.js WebGL forest terrain & depth
 * Layer 2: Exponential atmospheric mist, golden/emerald lighting & restrained spores
 * Layer 3: Exact uploaded Bengal Tiger photograph (rendered seamlessly in HomePage.js)
 * Layer 4: Subtle pointer-responsive foreground vegetation silhouettes
 * Layer 5: Foreground typography & interactive controls
 */
export function mountHeroBiomeScene(container) {
  if (!container) return () => {};

  container.innerHTML = `
    <div style="position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(circle at 72% 45%, #0e2319 0%, #070e0b 72%);">
      <div id="af-hero-webgl-layer" style="position:absolute;inset:0;pointer-events:none;"></div>
      <div id="af-hero-fg-foliage" class="af-hero-fg-foliage" aria-hidden="true"></div>
    </div>
  `;

  const webglHost = document.getElementById('af-hero-webgl-layer');
  const fgFoliage = document.getElementById('af-hero-fg-foliage');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!webglHost || reducedMotion) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return () => {};
  }

  const isMobile = window.innerWidth < 768;
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || 680;
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  webglHost.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x070e0b, 0.056);

  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
  camera.position.set(0, 1.9, 10.5);

  const ambient = new THREE.AmbientLight(0x2ec486, 0.32);
  const keyLight = new THREE.DirectionalLight(0xf0ca78, 1.25);
  keyLight.position.set(6, 10, 6);
  const rimLight = new THREE.PointLight(0x1f6e4b, 1.7, 24);
  rimLight.position.set(-5, 3, -3);
  scene.add(ambient, keyLight, rimLight);

  // Layer 1: Deep forest terrain heightfield
  const terrainGeo = new THREE.PlaneGeometry(52, 52, 48, 48);
  terrainGeo.rotateX(-Math.PI / 2);
  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    pos.setY(i, Math.sin(x * 0.22) * 0.44 + Math.cos(z * 0.2) * 0.44 - 2.1);
  }
  terrainGeo.computeVertexNormals();
  const terrain = new THREE.Mesh(
    terrainGeo,
    new THREE.MeshStandardMaterial({ color: 0x0a1912, roughness: 0.94, metalness: 0.05, transparent: true, opacity: 0.78 })
  );
  scene.add(terrain);

  // Layer 2: Restrained environmental forest particles
  const particleCount = isMobile ? 55 : 110;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 22;
    pPos[i * 3 + 1] = Math.random() * 7.5 - 1.2;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 16;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ color: 0xf0ca78, size: 0.055, transparent: true, opacity: 0.68 })
  );
  scene.add(particles);

  let targetX = 0;
  let targetY = 0;
  const onPointerMove = (e) => {
    const nx = (e.clientX / window.innerWidth) - 0.5;
    const ny = (e.clientY / window.innerHeight) - 0.5;
    targetX = nx * 0.85;
    targetY = ny * 0.4;
    if (fgFoliage && !isMobile) {
      fgFoliage.style.transform = `translate3d(${-nx * 14}px, ${-ny * 10}px, 0)`;
    }
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const onResize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || 680;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  let rafId = 0;
  const clock = new THREE.Clock();
  const animate = () => {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const scrollFactor = Math.min(window.scrollY / 650, 1);

    particles.rotation.y = t * 0.02;
    particles.position.y = Math.sin(t * 0.35) * 0.1;

    camera.position.x += (targetX - camera.position.x) * 0.035;
    camera.position.y += (1.9 - targetY - scrollFactor * 0.75 - camera.position.y) * 0.035;
    camera.position.z += (10.5 - scrollFactor * 1.5 - camera.position.z) * 0.035;
    camera.lookAt(0, 0.2, 0);

    renderer.render(scene, camera);
  };
  animate();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    terrainGeo.dispose();
    pGeo.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === webglHost) {
      webglHost.removeChild(renderer.domElement);
    }
  };
}

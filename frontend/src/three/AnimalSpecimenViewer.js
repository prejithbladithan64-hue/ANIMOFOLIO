import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { getAnimalMedia } from '../data/animalMedia.js';
import { getLang } from '../i18n/translations.js';

/**
 * Genuine GLB/GLTF 3D Wildlife Specimen Viewer
 * Uses Three.js GLTFLoader + OrbitControls + AnimationMixer for real 3D models.
 * Never fakes 3D by rotating a flat 2D photograph: if no verified realistic
 * GLB model is available for a species, clearly states its unavailability
 * and displays the verified wildlife photograph instead.
 */
export function mountAnimalSpecimenViewer(container, animal) {
  if (!container || !animal) return () => {};

  const lang = getLang();
  const media = getAnimalMedia(animal.id);
  const glbUrl = media?.glbUrl || null;

  // Honest fallback: never rotate a 2D photograph as fake 3D
  if (!glbUrl) {
    container.innerHTML = `
      <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;padding:24px;background:radial-gradient(circle at 50% 35%, #12281e 0%, #070e0b 100%);">
        <div>
          <span class="af-badge af-badge-NT" style="margin-bottom:12px;">
            ${lang === 'ta' ? '3D GLB மாதிரி: இன்னும் கிடைக்கவில்லை' : '3D GLB MODEL: UNAVAILABLE'}
          </span>
          <h3 class="af-h3" style="margin-bottom:8px;">
            ${lang === 'ta' ? 'உண்மையான வனஉயிர் புகைப்படக் காட்சி' : 'Verified Wildlife Photography Mode'}
          </h3>
          <p style="font-size:0.9rem;color:var(--text-mist);line-height:1.6;">
            ${lang === 'ta'
              ? `${animal.commonName.ta} (${animal.scientificName}) இனத்திற்கான உரிமம் பெற்ற, உடற்கூறியல் துல்லியமான 3D GLB மாதிரி தற்போது கிடைக்கவில்லை. 2D புகைப்படத்தை 3D போல் சுழற்றாமல், உண்மையான வனஉயிர் புகைப்படம் காட்டப்படுகிறது.`
              : `No verified, anatomically accurate, licensed GLB/GLTF 3D model is currently available for ${animal.commonName.en} (${animal.scientificName}). Rather than rotating a 2D photograph as fake 3D, ANIMOFOLIO displays the verified wildlife photograph alongside the species' scientific dossier.`}
          </p>
        </div>

        <div style="margin-top:18px;padding:14px 16px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);font-size:0.82rem;color:var(--text-muted);">
          <div style="font-family:var(--font-mono);color:var(--accent-gold);margin-bottom:4px;">3D PIPELINE READY</div>
          <div>${lang === 'ta' ? 'ஆதரிக்கப்படும் வடிவம்: GLB / glTF 2.0 (PBR + AnimationMixer)' : 'Supported format: Optimised GLB / glTF 2.0 with PBR textures & AnimationMixer'}</div>
          <div style="font-family:var(--font-mono);font-size:0.74rem;margin-top:4px;">Firebase Storage path: models_3d/${animal.id}.glb</div>
        </div>
      </div>
    `;
    return () => {};
  }

  // Genuine GLB/GLTF 3D WebGL Renderer
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    container.innerHTML = `<div style="display:grid;place-items:center;height:100%;color:#b9c7bf;padding:24px;">WebGL unavailable on this device.</div>`;
    return () => {};
  }

  const w = container.clientWidth || 560;
  const h = container.clientHeight || 420;
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
  camera.position.set(2.8, 1.8, 4.2);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.8;
  controls.minDistance = 1.8;
  controls.maxDistance = 10;

  // Studio Lighting + Shadow Ground
  scene.add(new THREE.HemisphereLight(0xf4f1ea, 0x10241b, 0.85));
  const sun = new THREE.DirectionalLight(0xfff4dd, 2.1);
  sun.position.set(5, 8, 5);
  sun.castShadow = true;
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(4.5, 64),
    new THREE.ShadowMaterial({ opacity: 0.35 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  let mixer = null;
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  loader.setDRACOLoader(dracoLoader);
  loader.load(
    glbUrl,
    (gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.4 / maxDim;
      model.scale.setScalar(scale);

      const center = box.getCenter(new THREE.Vector3()).multiplyScalar(scale);
      model.position.set(-center.x, -box.min.y * scale, -center.z);
      model.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });
      scene.add(model);

      if (gltf.animations && gltf.animations.length > 0) {
        mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(gltf.animations[0]).play();
      }
    },
    undefined,
    () => {
      container.innerHTML = `<div style="display:grid;place-items:center;height:100%;color:#b9c7bf;padding:24px;">3D GLB asset failed to load.</div>`;
    }
  );

  const onResize = () => {
    const nw = container.clientWidth || 560;
    const nh = container.clientHeight || 420;
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh);
  };
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();
  let rafId = 0;
  const animate = () => {
    rafId = requestAnimationFrame(animate);
    const delta = clock.getDelta();
    if (mixer) mixer.update(delta);
    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    controls.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
  };
}

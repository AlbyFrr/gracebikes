import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

// Reusable temp objects for baking world transforms
const _wPos   = new THREE.Vector3();
const _wQuat  = new THREE.Quaternion();
const _wScale = new THREE.Vector3();

export default function Bike3D({ darkMode }) {
  const containerRef      = useRef(null);
  const partsRef          = useRef([]);
  const explodeTargetRef  = useRef(0);
  const explodeCurrentRef = useRef(0);
  const frameRef          = useRef(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded]             = useState(false);
  const [error, setError]               = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled       = true;
    renderer.shadowMap.type          = THREE.PCFSoftShadowMap;
    renderer.toneMapping             = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure     = 0.95;
    renderer.outputColorSpace        = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // ── Scene / Camera ────────────────────────────────────────────────────
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      32,
      container.clientWidth / container.clientHeight,
      0.01,
      200
    );
    camera.position.set(4.5, 2.5, 6.0);

    // ── Orbit Controls ────────────────────────────────────────────────────
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping  = true;
    controls.dampingFactor  = 0.06;
    controls.minDistance    = 2;
    controls.maxDistance    = 18;
    controls.maxPolarAngle  = Math.PI / 2.05;  // Prevent camera going below ground
    controls.target.set(0, 0.2, 0);
    controls.update();

    // ── Studio Environment for Reflections (no visible background) ────────
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    // Procedural neutral studio HDRI for clean metallic reflections
    const studioCanvas = document.createElement('canvas');
    studioCanvas.width = 256;
    studioCanvas.height = 128;
    const sCtx = studioCanvas.getContext('2d');
    const grad = sCtx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, '#e8e8e8');
    grad.addColorStop(0.4, '#888888');
    grad.addColorStop(0.5, '#555555');
    grad.addColorStop(0.6, '#333333');
    grad.addColorStop(1, '#111111');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 128);
    // Soft light panel reflections
    sCtx.fillStyle = 'rgba(255,255,255,0.7)';
    sCtx.fillRect(60, 8, 50, 30);
    sCtx.fillRect(150, 12, 60, 25);
    const studioTex = new THREE.CanvasTexture(studioCanvas);
    studioTex.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = studioTex;

    // ── Lighting ──────────────────────────────────────────────────────────
    // Key light — strong, warm white from upper-right
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.0);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    // Fill light — softer, cool-tinted from opposite side
    const fillLight = new THREE.DirectionalLight(0xd4e5f7, 1.5);
    fillLight.position.set(-6, 4, -3);
    scene.add(fillLight);

    // Rim/back light — edge highlight
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.2);
    rimLight.position.set(-2, 6, -8);
    scene.add(rimLight);

    // Ambient — soft overall fill
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);


    // ── Load GLB ──────────────────────────────────────────────────────────
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      '/ducati_v4r.glb',
      (gltf) => {
        const model = gltf.scene;

        // Force update of all world matrices
        model.updateMatrixWorld(true);

        // ── Fit to view ───────────────────────────────────────────────────
        const box    = new THREE.Box3().setFromObject(model);
        const centre = new THREE.Vector3();
        box.getCenter(centre);
        const maxDim = Math.max(...box.getSize(new THREE.Vector3()).toArray());
        const scale  = 3.2 / maxDim;
        model.scale.setScalar(scale);
        model.position.sub(centre.multiplyScalar(scale));
        model.position.y += 0.05;
        model.updateMatrixWorld(true);

        // ── Collect all meshes and their world positions ──────────────────
        const allMeshes = [];
        model.traverse((child) => {
          if (child.isMesh) allMeshes.push(child);
        });

        // ── Flat group — detach every mesh and re-add using world matrix ──
        const flatGroup = new THREE.Group();
        scene.add(flatGroup);

        // Model world centre (for computing outward direction)
        const scaledBox   = new THREE.Box3().setFromObject(model);
        const modelCentre = new THREE.Vector3();
        scaledBox.getCenter(modelCentre);

        const parts = [];
        allMeshes.forEach((mesh) => {
          mesh.castShadow    = true;
          mesh.receiveShadow = true;

          // Enhance material reflection settings
          if (mesh.material) {
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            materials.forEach((mat) => {
              if (mat.isMeshStandardMaterial) {
                mat.envMapIntensity = 2.5; // Boost environment reflections
                
                // If the material represents metallic elements, make them shine
                const name = mat.name.toLowerCase();
                if (name.includes('metal') || name.includes('chrome') || name.includes('silver') || name.includes('steel')) {
                  mat.metalness = 0.95;
                  mat.roughness = 0.1;
                } else if (name.includes('carbon') || name.includes('paint') || name.includes('body')) {
                  mat.roughness = 0.2;
                  mat.metalness = 0.5;
                }
                mat.needsUpdate = true;
              }
            });
          }

          // Bake world transform into local transform so detaching is safe
          mesh.getWorldPosition(_wPos);
          mesh.getWorldQuaternion(_wQuat);
          mesh.getWorldScale(_wScale);

          // Remove from original parent
          mesh.removeFromParent();

          // Re-add to flat group with baked world transform
          mesh.position.copy(_wPos);
          mesh.quaternion.copy(_wQuat);
          mesh.scale.copy(_wScale);
          flatGroup.add(mesh);

          // Explode direction = mesh world centre → away from model centre
          const meshBox    = new THREE.Box3().setFromObject(mesh);
          const meshCentre = new THREE.Vector3();
          meshBox.getCenter(meshCentre);
          const explodeVec = meshCentre.clone().sub(modelCentre).normalize();

          parts.push({
            mesh,
            origPos: mesh.position.clone(),  // now in flat-group local space
            explodeVec,
          });
        });

        partsRef.current = parts;
        setLoaded(true);
      },
      (prog) => {
        if (prog.total) setLoadProgress(Math.round((prog.loaded / prog.total) * 100));
      },
      (err) => {
        console.error('GLTFLoader error:', err);
        setError('Failed to load model');
      }
    );

    // ── Mouse events: enter = explode, leave = collapse ───────────────────
    const handleMouseEnter = () => { explodeTargetRef.current = 2.0; };
    const handleMouseLeave = () => { explodeTargetRef.current = 0;   };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    // ── Resize ────────────────────────────────────────────────────────────
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // ── Animation loop ────────────────────────────────────────────────────
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      controls.update();

      // Smooth spring lerp
      explodeCurrentRef.current +=
        (explodeTargetRef.current - explodeCurrentRef.current) * 0.04;

      const factor = explodeCurrentRef.current;

      partsRef.current.forEach(({ mesh, origPos, explodeVec }) => {
        mesh.position.set(
          origPos.x + explodeVec.x * factor * 0.6,
          origPos.y + explodeVec.y * factor * 0.6,
          origPos.z + explodeVec.z * factor * 0.6,
        );
      });

      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ───────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      controls.dispose();
      renderer.dispose();
      dracoLoader.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [darkMode]);

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[300px] select-none">

      {/* Loading progress bar */}
      {!loaded && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-zinc-950/60 backdrop-blur-sm rounded-[1.7rem]">
          <div className="w-48 h-1 bg-slate-700 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-slate-300 rounded-full transition-all duration-300"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
          <p className="text-slate-400 text-xs tracking-widest uppercase font-mono">
            Loading · {loadProgress}%
          </p>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}

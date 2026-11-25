"use client";

import { useEffect, useRef } from "react";

const SCRIPT_BASE = "/models/ca-motor";
const SCRIPTS = [
  "three.min.js",
  "OrbitControls.js",
  "logo-shapes.js",
  "paint-data.js",
  "model.js",
];

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Failed to load " + src));
    document.head.appendChild(s);
  });
}

export default function ScrollMotorShowcase() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let renderer: any = null;
    let controls: any = null;
    let canvas: any = null;
    let motorGroup: any = null;

    async function init() {
      const w = window as any;
      if (!w.createMotor) {
        for (const f of SCRIPTS) {
          await loadScript(`${SCRIPT_BASE}/${f}`);
          if (disposed) return;
        }
      }
      const THREE = w.THREE;
      const createMotor = w.createMotor;
      const stageRefValue = stageRef.current;
      if (!THREE || !createMotor || !stageRefValue) return;
      const stage: HTMLDivElement = stageRefValue;

      let PAINT_TEXTURES: any = null;
      try {
        PAINT_TEXTURES = (0, eval)("PAINT_TEXTURES");
      } catch {
        PAINT_TEXTURES = null;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        38,
        stage.clientWidth / Math.max(stage.clientHeight, 1),
        0.1,
        100
      );

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      canvas = renderer.domElement;
      canvas.style.position = "absolute";
      canvas.style.inset = "0";
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      canvas.style.touchAction = "pan-y";
      stage.appendChild(canvas);

      // Lighting: soft warm key from the Sun, generous cool fill to keep contrast gentle.
      const SUN_POS = new THREE.Vector3(7, 6, 4);
      scene.add(new THREE.HemisphereLight(0x44567a, 0x12161f, 1.2));
      const sunLight = new THREE.DirectionalLight(0xfff1cc, 1.3);
      sunLight.position.copy(SUN_POS);
      sunLight.target.position.set(0, 0, 0);
      scene.add(sunLight);
      scene.add(sunLight.target);
      const fill = new THREE.DirectionalLight(0x9fc0e8, 1.05);
      fill.position.set(-3, 1, 6);
      scene.add(fill);
      const fill2 = new THREE.DirectionalLight(0x6a8ab8, 0.7);
      fill2.position.set(-6, -2, 3);
      scene.add(fill2);

      const motor = createMotor(THREE);
      if (motor.red) {
        motor.red.color.set(0xb5270c);
        motor.red.color.convertSRGBToLinear();
      }
      motorGroup = motor.group;
      scene.add(motorGroup);

      // Starfield backdrop
      {
        const starCount = 2000;
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        const c = new THREE.Color();
        for (let i = 0; i < starCount; i++) {
          const r = 30 + Math.random() * 40;
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
          positions[i * 3 + 2] = r * Math.cos(phi);
          c.setHSL(0.55 + Math.random() * 0.15, Math.random() * 0.4, 0.75 + Math.random() * 0.25);
          colors[i * 3] = c.r;
          colors[i * 3 + 1] = c.g;
          colors[i * 3 + 2] = c.b;
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        const starMat = new THREE.PointsMaterial({
          size: 0.18,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          sizeAttenuation: true,
        });
        scene.add(new THREE.Points(starGeo, starMat));
      }

      // Sun (bright core + additive glow), placed in the background.
      {
        const sunGeo = new THREE.SphereGeometry(1.1, 32, 32);
        const sunMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
        const sun = new THREE.Mesh(sunGeo, sunMat);
        sun.position.copy(SUN_POS);
        scene.add(sun);

        const gc = document.createElement("canvas");
        gc.width = 256;
        gc.height = 256;
        const gctx = gc.getContext("2d")!;
        const grad = gctx.createRadialGradient(128, 128, 0, 128, 128, 128);
        grad.addColorStop(0, "rgba(255,243,196,0.9)");
        grad.addColorStop(0.3, "rgba(255,180,70,0.45)");
        grad.addColorStop(1, "rgba(255,160,40,0)");
        gctx.fillStyle = grad;
        gctx.fillRect(0, 0, 256, 256);
        const glowMat = new THREE.SpriteMaterial({
          map: new THREE.CanvasTexture(gc),
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const glow = new THREE.Sprite(glowMat);
        glow.scale.setScalar(4.5);
        glow.position.copy(SUN_POS);
        scene.add(glow);
      }

      // Earth (procedural blue planet) in the background.
      {
        const ec = document.createElement("canvas");
        ec.width = 512;
        ec.height = 256;
        const ectx = ec.getContext("2d")!;
        ectx.fillStyle = "#1557a8";
        ectx.fillRect(0, 0, 512, 256);
        const rnd = (a: number, b: number) => a + Math.random() * (b - a);
        for (let i = 0; i < 42; i++) {
          ectx.fillStyle =
            Math.random() < 0.8 ? "rgba(58,126,58,0.9)" : "rgba(150,118,72,0.9)";
          ectx.beginPath();
          ectx.ellipse(rnd(0, 512), rnd(0, 256), rnd(12, 55), rnd(8, 36), rnd(0, Math.PI), 0, Math.PI * 2);
          ectx.fill();
        }
        ectx.fillStyle = "rgba(255,255,255,0.35)";
        for (let i = 0; i < 18; i++) {
          ectx.beginPath();
          ectx.ellipse(rnd(0, 512), rnd(0, 256), rnd(10, 45), rnd(4, 12), 0, 0, Math.PI * 2);
          ectx.fill();
        }
        const earthTex = new THREE.CanvasTexture(ec);
        earthTex.wrapS = THREE.RepeatWrapping;

        const earthGeo = new THREE.SphereGeometry(1.5, 48, 48);
        const earthMat = new THREE.MeshStandardMaterial({
          map: earthTex,
          roughness: 0.65,
          metalness: 0.05,
          emissive: 0x0a2a50,
          emissiveIntensity: 0.25,
        });
        const earth = new THREE.Mesh(earthGeo, earthMat);
        earth.position.set(-8, -5, -10);
        scene.add(earth);

        const atmoGeo = new THREE.SphereGeometry(1.62, 48, 48);
        const atmoMat = new THREE.MeshBasicMaterial({
          color: 0x4a90d9,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
        });
        const atmo = new THREE.Mesh(atmoGeo, atmoMat);
        atmo.position.copy(earth.position);
        scene.add(atmo);
      }

      if (PAINT_TEXTURES) {
        const loader = new THREE.TextureLoader();
        if (PAINT_TEXTURES.normal) {
          loader.load(PAINT_TEXTURES.normal, (t: any) => {
            t.wrapS = t.wrapT = THREE.RepeatWrapping;
            motor.red.normalMap = t;
            motor.red.normalScale.set(0.65, 0.65);
            motor.red.needsUpdate = true;
          });
        }
        if (PAINT_TEXTURES.roughness) {
          loader.load(PAINT_TEXTURES.roughness, (t: any) => {
            t.wrapS = t.wrapT = THREE.RepeatWrapping;
            motor.red.roughnessMap = t;
            motor.red.roughness = 1;
            motor.red.needsUpdate = true;
          });
        }
      }

      controls = new THREE.OrbitControls(camera, canvas);
      canvas.style.touchAction = "pan-y";
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.enableZoom = false;
      camera.position.set(2.9, 2.1, 5.4);
      controls.target.set(0, 0, 0.1);
      controls.update();

      function resize() {
        const sw = stage.clientWidth;
        const sh = stage.clientHeight;
        renderer.setSize(sw, sh, false);
        camera.aspect = sw / Math.max(sh, 1);
        camera.updateProjectionMatrix();
      }
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(stage);

      let lastTime = performance.now();
      function tick() {
        if (disposed) return;
        const now = performance.now();
        const dt = (now - lastTime) / 1000;
        lastTime = now;
        if (motorGroup) motorGroup.rotation.y += dt * 0.25;
        controls.update();
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    }

    init().catch((e) => console.error("Motor viewer failed:", e));

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (renderer) {
        renderer.dispose();
        if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }
    };
  }, []);

  return (
    <section aria-label="液压马达三维模型展示">
      <div
        ref={stageRef}
        className="relative w-full h-screen overflow-hidden"
        style={{ background: "radial-gradient(ellipse at 50% 45%, #1a2233, #000000 72%)" }}
      />
    </section>
  );
}

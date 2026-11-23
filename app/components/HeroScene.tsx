"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

const COUNT = 9000; // partículas de la esfera / terreno
const SNOW = 1800; // nieve / polvo flotante

/* ---------------- Esfera -> terreno ---------------- */
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uIntro;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec2  uMouse;

  attribute vec3  aTarget;
  attribute float aRand;
  varying float vMix;

  float hash(vec3 p){
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x){
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }

  void main(){
    vec3 pos = mix(position, aTarget, uMorph);
    float n = noise(pos * 0.9 + uTime * 0.22);

    pos += normalize(position) * (n - 0.5) * mix(0.7, 0.0, uMorph);
    pos.z += (sin(aTarget.x * 0.8 + uTime * 0.7) * 0.4 + (n - 0.5) * 0.9) * uMorph;
    pos *= mix(0.15, 1.0, uIntro);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);

    vec4 clip = projectionMatrix * mv;
    vec2 ndc = clip.xy / clip.w;
    vec2 dir = ndc - uMouse;
    float push = smoothstep(0.4, 0.0, length(dir));
    mv.xy += normalize(dir + 0.00001) * push * 0.5 * (-mv.z / 6.0);

    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.0, uSize * uPixelRatio * (0.45 + aRand) * (1.0 + push * 1.2) / -mv.z);

    vMix = aRand * 0.55 + push;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3  uColorA;
  uniform vec3  uColorB;
  uniform float uOpacity;
  varying float vMix;

  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uColorA, uColorB, clamp(vMix, 0.0, 1.0));
    gl_FragColor = vec4(col, a * uOpacity);
    #include <colorspace_fragment>
  }
`;

/* ---------------- Nieve ---------------- */
const snowVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vSeed;

  void main(){
    vec3 p = position;
    float speed = 0.12 + aSeed * 0.35;
    p.y = mod(p.y + 7.0 - uTime * speed, 14.0) - 7.0;
    p.x += sin(uTime * 0.3 + aSeed * 20.0) * 0.35;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uPixelRatio * (1.0 + aSeed * 2.4) * (7.0 / -mv.z);
    vSeed = aSeed;
  }
`;

const snowFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vSeed;

  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d) * (0.2 + vSeed * 0.5);
    gl_FragColor = vec4(uColor, a * uOpacity);
    #include <colorspace_fragment>
  }
`;

type SceneRefs = {
  uniforms: Record<string, THREE.IUniform>;
  canvas: HTMLCanvasElement;
};

export default function HeroScene({ ready }: { ready: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneRefs | null>(null);

  /* ---------- Montaje ---------- */
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });
    const pixelRatio = Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );

    const readColor = (name: string, fallback: string) =>
      new THREE.Color(
        getComputedStyle(document.documentElement).getPropertyValue(name).trim() ||
          fallback,
      );

    /* --- Esfera / terreno --- */
    const positions = new Float32Array(COUNT * 3);
    const targets = new Float32Array(COUNT * 3);
    const rands = new Float32Array(COUNT);
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = golden * i;
      const R = 2.35 + (Math.random() - 0.5) * 0.1;

      positions[i * 3] = Math.cos(th) * r * R;
      positions[i * 3 + 1] = y * R;
      positions[i * 3 + 2] = Math.sin(th) * r * R;

      targets[i * 3] = (Math.random() - 0.5) * 20;
      targets[i * 3 + 1] = (Math.random() - 0.5) * 7;
      targets[i * 3 + 2] = 0;

      rands[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aTarget", new THREE.BufferAttribute(targets, 3));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(rands, 1));

    const uniforms: Record<string, THREE.IUniform> = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uIntro: { value: 0 },
      uSize: { value: 30 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 0.95 },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uColorA: { value: readColor("--color-3", "#3B82F6") },
      uColorB: { value: readColor("--color-1", "#F8FAFC") },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    scene.add(points);

    /* --- Nieve --- */
    const snowPos = new Float32Array(SNOW * 3);
    const snowSeed = new Float32Array(SNOW);
    for (let i = 0; i < SNOW; i++) {
      snowPos[i * 3] = (Math.random() - 0.5) * 22;
      snowPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      snowPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      snowSeed[i] = Math.random();
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
    snowGeo.setAttribute("aSeed", new THREE.BufferAttribute(snowSeed, 1));

    const snowUniforms: Record<string, THREE.IUniform> = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: 1 },
      uColor: { value: readColor("--color-1", "#F8FAFC") },
    };
    const snowMat = new THREE.ShaderMaterial({
      uniforms: snowUniforms,
      vertexShader: snowVertex,
      fragmentShader: snowFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const snow = new THREE.Points(snowGeo, snowMat);
    snow.frustumCulled = false;
    scene.add(snow);

    /* --- Estado --- */
    const state = { morph: 0, tx: 9, ty: 9, mx: 9, my: 9 };

    const layout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const aspect = w / h;
      renderer.setSize(w, h);
      camera.aspect = aspect;
      camera.position.z = aspect < 1 ? 9.5 : 6;
      camera.updateProjectionMatrix();
    };
    layout();

    const onMove = (e: MouseEvent) => {
      state.tx = (e.clientX / window.innerWidth) * 2 - 1;
      state.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onLeave = () => {
      state.tx = state.ty = state.mx = state.my = 9;
    };
    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", layout);

    /* Cambio de paleta en vivo */
    const observer = new MutationObserver(() => {
      uniforms.uColorA.value = readColor("--color-3", "#3B82F6");
      uniforms.uColorB.value = readColor("--color-1", "#F8FAFC");
      snowUniforms.uColor.value = readColor("--color-1", "#F8FAFC");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    /* --- Loop --- */
    const clock = new THREE.Clock();
    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      snowUniforms.uTime.value = t;

      if (state.tx === 9) {
        state.mx = state.tx;
        state.my = state.ty;
      } else {
        state.mx += (state.tx - state.mx) * 0.07;
        state.my += (state.ty - state.my) * 0.07;
      }
      uniforms.uMouse.value.set(state.mx, state.my);

      // la esfera se convierte en terreno durante el primer tramo de scroll
      const target = THREE.MathUtils.clamp(window.scrollY / (window.innerHeight * 1.3), 0, 1);
      const eased = target * target * (3 - 2 * target);
      state.morph += (eased - state.morph) * 0.06;
      uniforms.uMorph.value = state.morph;
      uniforms.uOpacity.value = 0.95 - state.morph * 0.6;
      snowUniforms.uOpacity.value = 1 - state.morph * 0.4;

      const mouseX = state.mx === 9 ? 0 : state.mx;
      const mouseY = state.my === 9 ? 0 : state.my;

      points.position.y = -state.morph * 1.2;
      points.rotation.y = t * 0.06 * (1 - state.morph) + mouseX * 0.14;
      points.rotation.x = -state.morph * 1.0 + mouseY * 0.07;

      camera.position.x += (mouseX * 0.25 - camera.position.x) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    render();

    sceneRef.current = { uniforms, canvas: renderer.domElement };

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", layout);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      snowGeo.dispose();
      snowMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
    };
  }, []);

  /* ---------- Entrada al terminar la carga ---------- */
  useEffect(() => {
    if (!ready || !sceneRef.current) return;
    const { uniforms, canvas } = sceneRef.current;
    const a = gsap.to(canvas, { opacity: 1, duration: 1.8, ease: "power2.out" });
    const b = gsap.to(uniforms.uIntro, { value: 1, duration: 3, ease: "power3.out" });
    return () => {
      a.kill();
      b.kill();
    };
  }, [ready]);

  return <div ref={mountRef} className="webgl" aria-hidden="true" />;
}
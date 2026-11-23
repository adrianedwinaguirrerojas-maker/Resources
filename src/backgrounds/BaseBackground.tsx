"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import "./styles/background.css";
import { createRenderer } from "./glUtil";
import type { BackgroundProps, UniformValue } from "./types";

/** Máximo de píxeles que se dibujan (en pantallas enormes baja la resolución en vez de ir lento). */
const MAX_PIXELS = 2_400_000;

export default function BaseBackground({
  fragment,
  uniforms = [],
  values,
  interactive = true,
  autoMove = true,
  paused = false,
  fixed = false,
  children,
  className,
  style,
}: BackgroundProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  // Valores por defecto de los uniforms + los que pase el usuario.
  const merged = useMemo(() => {
    const d: Record<string, UniformValue> = {};
    for (const u of uniforms) d[u.name] = u.value;
    return { ...d, ...(values ?? {}) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(uniforms), JSON.stringify(values)]);

  // El bucle de animación lee siempre lo último desde aquí (sin reiniciar WebGL).
  const live = useRef({ merged, interactive, autoMove, paused });
  live.current = { merged, interactive, autoMove, paused };

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root || !fragment) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      setError("WebGL no disponible en este navegador.");
      return;
    }

    let renderer: ReturnType<typeof createRenderer>;
    try {
      renderer = createRenderer(gl, fragment, uniforms);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      return;
    }

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    // ---- puntero (mouse o dedo) ----
    const target = { x: 0.5, y: 0.5 }; // última posición real del puntero
    let inside = false;
    let pressed = false;

    const onMove = (e: PointerEvent) => {
      if (!live.current.interactive) return;
      const r = canvas.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      if (inside) {
        target.x = x;
        target.y = y;
      }
    };
    const onDown = (e: PointerEvent) => {
      onMove(e);
      if (inside) pressed = true;
    };
    const onUp = (e: PointerEvent) => {
      pressed = false;
      if (e.pointerType === "touch") inside = false;
    };
    const onLeave = () => {
      inside = false;
      pressed = false;
    };

    // En la ventana (no en el canvas) para que funcione aunque haya contenido encima del fondo.
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("mouseleave", onLeave);

    // ---- bucle ----
    const mouse = { x: 0.5, y: 0.5 };
    const prev = { x: 0.5, y: 0.5 };
    let press = 0;
    let active = 0;
    let energy = 0;

    let raf = 0;
    let visible = true;
    let last = performance.now();
    let time = 0;
    let dpr = 1;

    const resize = () => {
      const cw = Math.max(1, canvas.clientWidth);
      const ch = Math.max(1, canvas.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELS / (cw * ch)));
      const w = Math.max(1, Math.round(cw * dpr));
      const h = Math.max(1, Math.round(ch * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // No gastar GPU cuando el fondo no se ve.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(root);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;

      const P = live.current;
      if (!P.paused) time += dt * (reduce ? 0.3 : 1);

      // A dónde "mira" el fondo: el puntero real, o un cursor invisible que pasea solo.
      let tx = target.x;
      let ty = target.y;
      const follow = P.interactive && inside;
      if (!follow && P.autoMove && !reduce) {
        tx = 0.5 + 0.3 * Math.sin(time * 0.31 + 1.0) + 0.1 * Math.sin(time * 0.77);
        ty = 0.5 + 0.26 * Math.sin(time * 0.43) + 0.08 * Math.sin(time * 1.1 + 2.0);
      }

      const k = 1 - Math.exp(-dt * 7);
      mouse.x += (tx - mouse.x) * k;
      mouse.y += (ty - mouse.y) * k;

      const speed = Math.hypot(mouse.x - prev.x, mouse.y - prev.y) / Math.max(dt, 1e-3);
      prev.x = mouse.x;
      prev.y = mouse.y;
      energy += (Math.min(1, speed * 0.8) - energy) * (1 - Math.exp(-dt * 4));
      press += ((pressed && P.interactive ? 1 : 0) - press) * (1 - Math.exp(-dt * 9));
      active += ((follow ? 1 : 0) - active) * (1 - Math.exp(-dt * 5));

      renderer.draw(
        canvas.width,
        canvas.height,
        time,
        { mouse: [mouse.x, mouse.y], press, active, energy },
        P.merged,
        dpr,
      );
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fragment, JSON.stringify(uniforms.map((u) => [u.name, u.kind]))]);

  return (
    <div
      ref={rootRef}
      className={`bg-bg${fixed ? " bg-bg--fixed" : ""}${className ? ` ${className}` : ""}`}
      style={style}
    >
      <canvas ref={canvasRef} className="bg-bg__canvas" />

      {children ? <div className="bg-bg__content">{children}</div> : null}

      {error && <p className="bg-bg__error">{error}</p>}
    </div>
  );
}

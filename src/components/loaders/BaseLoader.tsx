"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import "./styles/loader.css";
import { createRenderer } from "./glUtil";
import type { LoaderProps, UniformValue } from "./types";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export default function BaseLoader({
  fragment,
  uniforms = [],
  values,
  progress,
  autoPlay = true,
  duration = 6,
  loop = true,
  paused = false,
  title = "Syncing library",
  subtitle = "Preparing your files",
  showPercent = true,
  fullScreen = false,
  onComplete,
  className,
  style,
}: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const [error, setError] = useState<string | null>(null);

  // Valores por defecto de los uniforms + los que pase el usuario.
  const merged = useMemo(() => {
    const d: Record<string, UniformValue> = {};
    for (const u of uniforms) d[u.name] = u.value;
    return { ...d, ...(values ?? {}) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(uniforms), JSON.stringify(values)]);

  // El bucle de animación lee siempre lo último desde aquí (sin reiniciar WebGL).
  const live = useRef({ merged, progress, autoPlay, duration, loop, paused, onComplete });
  live.current = { merged, progress, autoPlay, duration, loop, paused, onComplete };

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

    let raf = 0;
    let visible = true;
    let last = performance.now();
    let time = 0;
    let auto = 0; // 0..1 del avance automático
    let hold = 0; // pausa al llegar a 100 antes de reiniciar
    let shown = live.current.progress !== undefined ? clamp01(live.current.progress / 100) : 0;
    let fired = false;
    let lastPct = -1;
    let zoom = 1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      // tamaño de los patrones (hex, gotas, barras) constante en píxeles CSS
      zoom = Math.min(8, Math.max(0.5, Math.sqrt(canvas.clientWidth * canvas.clientHeight) / 253));
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // No gastar GPU cuando el loader no se ve.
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
      time += dt;

      if (P.progress !== undefined) {
        // Progreso controlado: se acerca suavemente al valor pedido.
        const target = clamp01(P.progress / 100);
        shown += (target - shown) * (1 - Math.exp(-dt * 10));
        if (Math.abs(target - shown) < 0.0005) shown = target;
      } else if (P.autoPlay && !P.paused) {
        if (hold > 0) {
          hold -= dt;
          if (hold <= 0 && P.loop) {
            auto = 0;
            shown = 0;
          }
        } else {
          auto += dt / Math.max(0.2, P.duration);
          if (auto >= 1) {
            auto = 1;
            hold = 1.1;
          }
          // mezcla de lineal y ease-in-out para que no se sienta mecánico
          shown = 0.5 * auto + 0.5 * (0.5 - 0.5 * Math.cos(Math.PI * auto));
        }
      }

      const pct = Math.round(shown * 100);
      const text = `${pct}%`;
      if (percentRef.current && percentRef.current.textContent !== text) {
        percentRef.current.textContent = text;
      }
      if (pct !== lastPct) {
        lastPct = pct;
        root.setAttribute("aria-valuenow", String(pct));
      }

      if (shown >= 0.999 && !fired) {
        fired = true;
        P.onComplete?.();
      } else if (shown < 0.98) {
        fired = false;
      }

      renderer.draw(canvas.width, canvas.height, time, shown, P.merged, zoom);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fragment, JSON.stringify(uniforms.map((u) => [u.name, u.kind]))]);

  const initialPct = progress !== undefined ? Math.round(clamp01(progress / 100) * 100) : 0;

  return (
    <div
      ref={rootRef}
      role="progressbar"
      aria-label={title}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={initialPct}
      className={`lf-loader${fullScreen ? " lf-loader--full" : ""}${className ? ` ${className}` : ""}`}
      style={style}
    >
      <canvas ref={canvasRef} className="lf-loader__canvas" />

      <div className="lf-loader__content">
        <div className="lf-loader__text">
          <span className="lf-loader__title">{title}</span>
          {subtitle ? <span className="lf-loader__subtitle">{subtitle}</span> : null}
        </div>

        {showPercent && (
          <span ref={percentRef} className="lf-loader__percent">
            {initialPct}%
          </span>
        )}
      </div>

      {error && <p className="lf-loader__error">{error}</p>}
    </div>
  );
}

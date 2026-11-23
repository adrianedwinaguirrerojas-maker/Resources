"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { geoBounds, geoCentroid, geoOrthographic, geoPath } from "d3-geo";

import type { MapPreset } from "../BaseMap";
import {
  useCountries,
  WORLD_FILL,
  WORLD_STROKE,
  type WorldMapProps,
} from "./worldShared";

/** Valores por defecto (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoOrthographic",
  scale: 270,
  rotate: [70, -20, 0],
  fill: WORLD_FILL,
  stroke: WORLD_STROKE,
  ocean: null,
  markerColor: "#FFFFFF",
  variant: "globe",
};

const SIZE = 600;
const CENTER = SIZE / 2;
const RADIUS = 270;
const LIFT = 1.05; // el país en foco se proyecta un 5% más grande = "flota" sobre la esfera
const SPIN_DEG_PER_SEC = 10;
const DRAG_SENSITIVITY = 0.35;
const ANIM_MS = 900;
const MAX_ZOOM = 8;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

interface Tween {
  start: number;
  from: { lon: number; lat: number; k: number };
  to: { lon: number; lat: number; k: number };
}

/**
 * Globo 3D interactivo:
 *  - gira solo sobre su eje (`autoRotate`) y se puede arrastrar para girarlo
 *  - al pasar el cursor el país se levanta y brilla; los demás se oscurecen
 *  - al hacer click se hace zoom al país (click otra vez, en el mar o en "Volver" para salir)
 */
export default function MapMundoGlobo({
  width = "100%",
  fill = WORLD_FILL,
  stroke = WORLD_STROKE,
  autoRotate = true,
  geography,
  className = "",
  style,
}: WorldMapProps) {
  const uid = useId().replace(/:/g, "");
  const countries = useCountries(geography, false);

  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  /* Estado "vivo": se actualiza sin re-renderizar React (60 fps). */
  const rotation = useRef({ lon: preset.rotate![0], lat: preset.rotate![1], k: 1 });
  const tween = useRef<Tween | null>(null);
  const dragging = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const hoveredRef = useRef<number | null>(null);
  const selectedRef = useRef<number | null>(null);
  const autoRotateRef = useRef(autoRotate);
  hoveredRef.current = hovered;
  selectedRef.current = selected;
  autoRotateRef.current = autoRotate;

  const pathEls = useRef<(SVGPathElement | null)[]>([]);
  const liftEl = useRef<SVGPathElement | null>(null);
  const sphereEl = useRef<SVGCircleElement | null>(null);
  const shadeEl = useRef<SVGCircleElement | null>(null);
  const glowEl = useRef<SVGCircleElement | null>(null);

  const { projection, liftProjection, path, liftPath } = useMemo(() => {
    const proj = geoOrthographic().clipAngle(90).translate([CENTER, CENTER]);
    const liftProj = geoOrthographic().clipAngle(90).translate([CENTER, CENTER]);
    return {
      projection: proj,
      liftProjection: liftProj,
      path: geoPath(proj),
      liftPath: geoPath(liftProj),
    };
  }, []);

  /** Dibuja el frame actual tocando directamente el DOM. */
  const draw = useCallback(() => {
    const { lon, lat, k } = rotation.current;
    const r = RADIUS * k;

    projection.rotate([lon, lat, 0]).scale(r);
    liftProjection.rotate([lon, lat, 0]).scale(r * LIFT);

    for (const el of [sphereEl.current, shadeEl.current])
      el?.setAttribute("r", String(r));
    glowEl.current?.setAttribute("r", String(r * 1.06));

    countries.forEach((c, i) => {
      pathEls.current[i]?.setAttribute("d", path(c.feature) ?? "");
    });

    const focus = hoveredRef.current ?? selectedRef.current;
    if (liftEl.current) {
      liftEl.current.setAttribute(
        "d",
        focus !== null ? (liftPath(countries[focus]?.feature) ?? "") : "",
      );
    }
  }, [countries, projection, liftProjection, path, liftPath]);

  /* Primer dibujo cuando llegan los datos */
  useLayoutEffect(() => {
    draw();
  }, [draw]);

  /* Redibuja el país levantado cuando cambia el foco */
  const focus = hovered ?? selected;
  useLayoutEffect(() => {
    draw();
  }, [focus, draw]);

  /* Bucle de animación: giro automático + zoom suave */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let changed = false;

      if (tween.current) {
        const { start, from, to } = tween.current;
        const t = clamp((now - start) / ANIM_MS, 0, 1);
        const e = ease(t);
        const dLon = ((to.lon - from.lon + 540) % 360) - 180; // camino más corto
        rotation.current = {
          lon: from.lon + dLon * e,
          lat: from.lat + (to.lat - from.lat) * e,
          k: from.k + (to.k - from.k) * e,
        };
        if (t >= 1) tween.current = null;
        changed = true;
      } else if (
        autoRotateRef.current &&
        hoveredRef.current === null &&
        selectedRef.current === null &&
        !dragging.current
      ) {
        rotation.current.lon += SPIN_DEG_PER_SEC * dt;
        changed = true;
      }

      if (changed) draw();
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [draw]);

  /* ---------- zoom a un país ---------- */
  const flyTo = (index: number) => {
    const main = countries[index].main;
    const [clon, clat] = geoCentroid(main);
    const [[w, s], [e, n]] = geoBounds(main);
    const extent = Math.max(((e - w + 360) % 360) || 360, n - s, 1);

    setSelected(index);
    tween.current = {
      start: performance.now(),
      from: { ...rotation.current },
      to: { lon: -clon, lat: -clat, k: clamp(108 / extent, 1.3, MAX_ZOOM) },
    };
  };

  const reset = () => {
    setSelected(null);
    tween.current = {
      start: performance.now(),
      from: { ...rotation.current },
      to: { lon: rotation.current.lon, lat: rotation.current.lat, k: 1 },
    };
  };

  /* ---------- arrastrar para girar ---------- */
  const onPointerDown = (event: React.PointerEvent) => {
    if (event.button !== 0) return;
    dragging.current = { x: event.clientX, y: event.clientY, moved: false };
    tween.current = null;

    const move = (e: PointerEvent) => {
      const d = dragging.current;
      if (!d) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;

      if (!d.moved && Math.hypot(dx, dy) < 5) return;
      if (!d.moved) {
        d.moved = true;
        setHovered(null);
      }

      const sens = DRAG_SENSITIVITY / rotation.current.k;
      rotation.current.lon += dx * sens;
      rotation.current.lat = clamp(rotation.current.lat - dy * sens, -90, 90);
      d.x = e.clientX;
      d.y = e.clientY;
      draw();
    };

    const up = () => {
      suppressClick.current = !!dragging.current?.moved;
      dragging.current = null;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      // el click llega justo después del pointerup; se limpia el bloqueo después
      setTimeout(() => (suppressClick.current = false), 0);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const vars = {
    "--wm-fill": fill,
    "--wm-stroke": stroke,
    "--wm-k": rotation.current.k,
    width,
    ...style,
  } as CSSProperties;

  return (
    <div
      className={`wm wm-globe ${className}`.trim()}
      style={vars}
      data-focus={focus !== null ? "1" : undefined}
    >
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="wm-svg"
        role="img"
        aria-label="Globo terráqueo"
        onPointerDown={onPointerDown}
        onClick={(event) => {
          if (suppressClick.current) return;
          if (event.target === event.currentTarget || event.target === sphereEl.current)
            if (selected !== null) reset();
        }}
      >
        <defs>
          <radialGradient id={`shade-${uid}`} cx="36%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.6" />
          </radialGradient>
          <radialGradient id={`halo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="86%" className="wm-halo-in" stopOpacity="0.45" />
            <stop offset="100%" className="wm-halo-in" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          ref={glowEl}
          cx={CENTER}
          cy={CENTER}
          r={RADIUS * 1.06}
          fill={`url(#halo-${uid})`}
          pointerEvents="none"
        />
        <circle
          ref={sphereEl}
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          className="wm-sphere"
        />

        <g className="wm-countries">
          {countries.map((country, i) => (
            <path
              key={country.key}
              ref={(el) => {
                pathEls.current[i] = el;
              }}
              className={`wm-country${focus === i ? " is-focus" : ""}`}
              aria-label={country.name}
              onPointerEnter={() => {
                if (!dragging.current?.moved) setHovered(i);
              }}
              onPointerLeave={() => setHovered((h) => (h === i ? null : h))}
              onClick={(event) => {
                event.stopPropagation();
                if (suppressClick.current) return;
                if (selected === i) reset();
                else flyTo(i);
              }}
            />
          ))}
        </g>

        <circle
          ref={shadeEl}
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill={`url(#shade-${uid})`}
          pointerEvents="none"
        />

        {/* País en foco: se proyecta más grande, por eso parece flotar sobre el globo */}
        <path ref={liftEl} className="wm-lift wm-lift-globe" />
      </svg>

      {focus !== null && countries[focus] && (
        <span className="wm-label">{countries[focus].name}</span>
      )}

      {selected !== null && (
        <button type="button" className="wm-back" onClick={reset}>
          ← Volver
        </button>
      )}
    </div>
  );
}

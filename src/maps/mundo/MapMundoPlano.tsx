"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { geoNaturalEarth1, geoPath } from "d3-geo";

import type { MapPreset } from "../BaseMap";
import {
  useCountries,
  WORLD_FILL,
  WORLD_STROKE,
  type WorldMapProps,
} from "./worldShared";

/** Valores por defecto (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoNaturalEarth1",
  scale: 150,
  fill: WORLD_FILL,
  stroke: WORLD_STROKE,
  ocean: null,
  markerColor: "#FFFFFF",
  variant: "flat",
};

const W = 800;
const H = 440;
const MAX_ZOOM = 14;

interface View {
  k: number;
  x: number;
  y: number;
}

const HOME: View = { k: 1, x: 0, y: 0 };

/**
 * Mapa plano interactivo:
 *  - al pasar el cursor el país se levanta y brilla; los demás se oscurecen
 *  - al hacer click se hace zoom al país (click otra vez, en el mar o en "Volver" para salir)
 */
export default function MapMundoPlano({
  width = "100%",
  fill = WORLD_FILL,
  stroke = WORLD_STROKE,
  geography,
  className = "",
  style,
}: WorldMapProps) {
  const countries = useCountries(geography);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [view, setView] = useState<View>(HOME);

  /** Proyección ajustada al tamaño y rutas ya calculadas. */
  const { path, paths } = useMemo(() => {
    const projection = geoNaturalEarth1().fitExtent(
      [
        [8, 8],
        [W - 8, H - 8],
      ],
      {
        type: "FeatureCollection",
        features: countries.map((c) => c.feature),
      },
    );
    const p = geoPath(projection);
    return {
      path: p,
      paths: countries.map((c) => p(c.feature) ?? ""),
    };
  }, [countries]);

  const focus = hovered ?? selected;
  const focusCountry = focus !== null ? countries[focus] : null;

  /** Centro del país en el SVG (origen de la animación de "levantar"). */
  const liftOrigin = useMemo(() => {
    if (!focusCountry) return null;
    const [cx, cy] = path.centroid(focusCountry.main);
    return Number.isFinite(cx) ? { cx, cy } : { cx: W / 2, cy: H / 2 };
  }, [focusCountry, path]);

  const zoomTo = (index: number) => {
    const [[x0, y0], [x1, y1]] = path.bounds(countries[index].main);
    const bw = Math.max(x1 - x0, 1);
    const bh = Math.max(y1 - y0, 1);
    const k = Math.min(MAX_ZOOM, Math.max(1.2, 0.7 * Math.min(W / bw, H / bh)));
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;

    setSelected(index);
    setView({ k, x: W / 2 - k * cx, y: H / 2 - k * cy });
  };

  const reset = () => {
    setSelected(null);
    setView(HOME);
  };

  const vars = {
    "--wm-fill": fill,
    "--wm-stroke": stroke,
    "--wm-k": view.k,
    width,
    ...style,
  } as CSSProperties;

  return (
    <div
      className={`wm wm-flat ${className}`.trim()}
      style={vars}
      data-focus={focus !== null ? "1" : undefined}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="wm-svg"
        role="img"
        aria-label="Mapa del mundo"
        onClick={(event) => {
          if (event.target === event.currentTarget) reset();
        }}
      >
        <g
          className="wm-zoom"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) reset();
          }}
        >
          {countries.map((country, i) => (
            <path
              key={country.key}
              d={paths[i]}
              className={`wm-country${focus === i ? " is-focus" : ""}`}
              aria-label={country.name}
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered((h) => (h === i ? null : h))}
              onClick={(event) => {
                event.stopPropagation();
                if (selected === i) reset();
                else zoomTo(i);
              }}
            />
          ))}

          {/* Copia del país en foco: se levanta y brilla por encima de los demás */}
          {focusCountry && liftOrigin && (
            <path
              key={focusCountry.key}
              d={paths[focus as number]}
              className="wm-lift"
              style={{ transformOrigin: `${liftOrigin.cx}px ${liftOrigin.cy}px` }}
            />
          )}
        </g>
      </svg>

      {focusCountry && <span className="wm-label">{focusCountry.name}</span>}

      {selected !== null && (
        <button type="button" className="wm-back" onClick={reset}>
          ← Volver
        </button>
      )}
    </div>
  );
}

"use client";

import { useMemo } from "react";
import type { Feature, Geometry, GeoJsonObject } from "geojson";
import { geoArea } from "d3-geo";

import { useGeography, WORLD_URL } from "../BaseMap";
import { getFeatures } from "../rsm/core/utils";

/** Colores por defecto de los dos mapas del mundo. */
export const WORLD_FILL = "#2a0ae3";
export const WORLD_STROKE = "#ffffff";

/** Props comunes de MapMundoGlobo y MapMundoPlano. */
export interface WorldMapProps {
  /** Ancho en px o CSS ("100%", "50vw"). Por defecto ocupa todo su contenedor. */
  width?: number | string;
  /** Color de la tierra. */
  fill?: string;
  /** Color de las fronteras. */
  stroke?: string;
  /** Globo: gira solo sobre su eje. */
  autoRotate?: boolean;
  /** URL de un TopoJSON/GeoJSON, o el objeto ya cargado. */
  geography?: string | object;
  className?: string;
  style?: React.CSSProperties;
}

export interface WorldCountry {
  key: string;
  name: string;
  feature: Feature<Geometry>;
  /** El polígono más grande del país (evita que Alaska, Guayana, etc. estiren el zoom). */
  main: Feature<Geometry>;
}

function largestPolygon(f: Feature<Geometry>): Feature<Geometry> {
  const g = f.geometry;
  if (!g || g.type !== "MultiPolygon") return f;

  let best = g.coordinates[0];
  let bestArea = -1;

  for (const coords of g.coordinates) {
    const area = geoArea({ type: "Polygon", coordinates: coords });
    if (area > bestArea) {
      bestArea = area;
      best = coords;
    }
  }

  return { ...f, geometry: { type: "Polygon", coordinates: best } };
}

const NO_COUNTRIES: WorldCountry[] = [];

/** Descarga (una vez) y prepara los países. Quita la Antártida. */
export function useCountries(
  source: string | object = WORLD_URL,
  hideAntarctica = true,
): WorldCountry[] {
  const data = useGeography(source);

  return useMemo(() => {
    if (!data) return NO_COUNTRIES;

    const features = getFeatures(data as GeoJsonObject).filter(
      (f) => !(hideAntarctica && f.properties?.name === "Antarctica"),
    );

    return features.map((f, i) => ({
      key: `${f.id ?? f.properties?.name ?? "c"}-${i}`,
      name: String(f.properties?.name ?? ""),
      feature: f,
      main: largestPolygon(f),
    }));
  }, [data, hideAntarctica]);
}

"use client";

import {
  useEffect,
  useId,
  useMemo,
  useState,
  type SVGProps,
} from "react";
import type { Feature, Geometry, GeoJsonObject } from "geojson";
import { geoDistance } from "d3-geo";

import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker,
  Sphere,
  type ProjectionName,
} from "./rsm/core";
import { ZoomableGroup } from "./rsm/zoom";

/**
 * Datos del mundo (TopoJSON de world-atlas, basado en Natural Earth).
 * Se descargan una sola vez en el navegador. Puedes usar los tuyos con la prop `geography`.
 */
export const WORLD_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export interface MapMarker {
  name?: string;
  coordinates: [number, number];
  /** Color del punto. Si no lo pones, usa `markerColor`. */
  color?: string;
}

export interface MapProps
  extends Omit<
    SVGProps<SVGSVGElement>,
    "width" | "height" | "fill" | "stroke" | "scale" | "rotate" | "children"
  > {
  /** Ancho en px. El alto se ajusta solo. */
  width?: number;

  /** URL de un TopoJSON/GeoJSON, o el objeto ya cargado. */
  geography?: string | object;

  /** Tipo de proyección, por ejemplo "geoMercator" o "geoOrthographic" (globo). */
  projection?: ProjectionName;

  /** Punto central [longitud, latitud]. */
  center?: [number, number];

  /** Rotación [longitud, latitud, giro]. Se usa sobre todo en los globos. */
  rotate?: [number, number, number];

  /** Nivel de acercamiento. Más grande = más cerca. */
  scale?: number;

  /** Color de la tierra. */
  fill?: string;

  /** Color de las fronteras. */
  stroke?: string;

  /** Grosor de las fronteras. */
  strokeWidth?: number;

  /** Color del mar (fondo del mapa). Usa null para no dibujarlo. */
  ocean?: string | null;

  /** Dibuja las líneas de latitud y longitud. */
  graticule?: boolean;

  /** Puntos que se dibujan sobre el mapa. */
  markers?: MapMarker[];

  /** Color de los puntos. */
  markerColor?: string;

  /** Permite mover y hacer zoom con el mouse. */
  zoomable?: boolean;

  /** Oculta la Antártida (útil en proyecciones planas). */
  hideAntarctica?: boolean;
}

/** Valores por defecto de cada mapa. */
export interface MapPreset {
  projection: ProjectionName;
  scale: number;
  fill: string;
  stroke: string;
  ocean: string | null;
  markerColor: string;
  center?: [number, number];
  rotate?: [number, number, number];
  graticule?: boolean;
  hideAntarctica?: boolean;

  /** Solo para los mapas del mundo interactivos (globo / plano). */
  variant?: "globe" | "flat";
}

/* ---------- carga de datos (una sola descarga por URL) ---------- */

const cache = new Map<string, Promise<object>>();

export function useGeography(source: string | object): object | null {
  const [data, setData] = useState<object | null>(
    typeof source === "string" ? null : source,
  );

  useEffect(() => {
    if (typeof source !== "string") {
      setData(source);
      return;
    }

    let alive = true;
    let request = cache.get(source);

    if (!request) {
      request = fetch(source).then((response) => {
        if (!response.ok) throw new Error(response.statusText);
        return response.json() as Promise<object>;
      });
      cache.set(source, request);
      request.catch(() => cache.delete(source));
    }

    request.then((json) => alive && setData(json)).catch(() => undefined);

    return () => {
      alive = false;
    };
  }, [source]);

  return data;
}

const NO_DATA: GeoJsonObject[] = [];

const withoutAntarctica = (features: Feature<Geometry>[]) =>
  features.filter((feature) => feature.properties?.name !== "Antarctica");

export default function BaseMap({
  width = 480,
  geography = WORLD_URL,
  projection = "geoEqualEarth",
  center,
  rotate,
  scale,
  fill = "#38BDF8",
  stroke = "#0C4A6E",
  strokeWidth = 0.5,
  ocean = null,
  graticule = false,
  markers,
  markerColor = "#ffffff",
  zoomable = false,
  hideAntarctica = projection !== "geoOrthographic",
  style,
  ...rest
}: MapProps) {
  const id = useId().replace(/:/g, "");
  const data = useGeography(geography);

  const projectionConfig = useMemo(
    () => ({
      ...(center ? { center } : {}),
      ...(rotate ? { rotate } : {}),
      ...(scale ? { scale } : {}),
    }),
    // Los arreglos se comparan por su contenido
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [center?.[0], center?.[1], rotate?.[0], rotate?.[1], rotate?.[2], scale],
  );

  /** En los globos se ocultan los puntos que quedan en la cara de atrás. */
  const visibleMarkers =
    projection === "geoOrthographic"
      ? markers?.filter(
          (marker) =>
            geoDistance(marker.coordinates, [
              -(rotate?.[0] ?? 0),
              -(rotate?.[1] ?? 0),
            ]) < Math.PI / 2,
        )
      : markers;

  const content = (
    <>
      {ocean && (
        <Sphere
          id={`sphere-${id}`}
          fill={ocean}
          stroke={stroke}
          strokeWidth={strokeWidth}
        />
      )}

      {graticule && (
        <Graticule stroke={stroke} strokeWidth={0.4} strokeOpacity={0.45} />
      )}

      <Geographies
        geography={(data ?? NO_DATA) as GeoJsonObject}
        parseGeographies={hideAntarctica ? withoutAntarctica : undefined}
      >
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              tabIndex={-1}
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              style={{ outline: "none" }}
            />
          ))
        }
      </Geographies>

      {visibleMarkers?.map((marker, index) => (
        <Marker
          key={`${marker.name ?? "marker"}-${index}`}
          coordinates={marker.coordinates}
        >
          <circle
            r={5}
            fill={marker.color ?? markerColor}
            stroke={stroke}
            strokeWidth={1.2}
          />
        </Marker>
      ))}
    </>
  );

  return (
    <ComposableMap
      width={800}
      height={600}
      projection={projection}
      projectionConfig={projectionConfig}
      role="img"
      aria-label="Mapa"
      style={{ width, height: "auto", display: "block", ...style }}
      {...rest}
    >
      {zoomable ? <ZoomableGroup>{content}</ZoomableGroup> : content}
    </ComposableMap>
  );
}

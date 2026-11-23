"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoOrthographic",
  scale: 270,
  rotate: [160, 0, 0],
  fill: "#38BDF8",
  stroke: "#0C4A6E",
  ocean: "#082F49",
  markerColor: "#FFFFFF",
};

export default function MapGloboPacifico(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

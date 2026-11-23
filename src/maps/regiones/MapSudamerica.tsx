"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoMercator",
  scale: 330,
  center: [-60, -18],
  fill: "#FB923C",
  stroke: "#7C2D12",
  ocean: "#431407",
  markerColor: "#FFFFFF",
};

export default function MapSudamerica(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoMercator",
  scale: 290,
  center: [20, 3],
  fill: "#FB7185",
  stroke: "#881337",
  ocean: "#4C0519",
  markerColor: "#FFFFFF",
};

export default function MapAfrica(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

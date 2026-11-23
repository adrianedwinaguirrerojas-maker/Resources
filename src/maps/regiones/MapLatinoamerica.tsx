"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoMercator",
  scale: 300,
  center: [-72, -15],
  fill: "#38BDF8",
  stroke: "#0C4A6E",
  ocean: "#082F49",
  markerColor: "#FFFFFF",
};

export default function MapLatinoamerica(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

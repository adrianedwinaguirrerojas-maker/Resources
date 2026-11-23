"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoMercator",
  scale: 280,
  center: [-100, 45],
  fill: "#2DD4BF",
  stroke: "#134E4A",
  ocean: "#042F2E",
  markerColor: "#FFFFFF",
};

export default function MapNorteamerica(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

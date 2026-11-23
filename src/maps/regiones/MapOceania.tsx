"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoMercator",
  scale: 380,
  center: [150, -25],
  fill: "#34D399",
  stroke: "#064E3B",
  ocean: "#022C22",
  markerColor: "#FFFFFF",
};

export default function MapOceania(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

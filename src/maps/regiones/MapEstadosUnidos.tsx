"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoAlbers",
  scale: 1000,
  center: [-0.6, 38.7],
  rotate: [96, 0, 0],
  fill: "#FBBF24",
  stroke: "#78350F",
  ocean: "#451A03",
  markerColor: "#FFFFFF",
};

export default function MapEstadosUnidos(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

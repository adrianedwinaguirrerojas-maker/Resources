"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoAzimuthalEqualArea",
  scale: 95,
  fill: "#A78BFA",
  stroke: "#4C1D95",
  ocean: "#2E1065",
  markerColor: "#FFFFFF",
};

export default function MapMundoAzimutal(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

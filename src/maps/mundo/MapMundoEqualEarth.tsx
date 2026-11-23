"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoEqualEarth",
  scale: 155,
  fill: "#F472B6",
  stroke: "#831843",
  ocean: "#500724",
  markerColor: "#FFFFFF",
};

export default function MapMundoEqualEarth(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

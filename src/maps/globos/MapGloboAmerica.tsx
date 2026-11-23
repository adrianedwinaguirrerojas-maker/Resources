"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoOrthographic",
  scale: 270,
  rotate: [90, -15, 0],
  fill: "#FB7185",
  stroke: "#881337",
  ocean: "#4C0519",
  markerColor: "#FFFFFF",
};

export default function MapGloboAmerica(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

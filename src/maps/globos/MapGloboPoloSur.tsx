"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoOrthographic",
  scale: 270,
  rotate: [0, 90, 0],
  fill: "#FBBF24",
  stroke: "#78350F",
  ocean: "#451A03",
  markerColor: "#FFFFFF",
};

export default function MapGloboPoloSur(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

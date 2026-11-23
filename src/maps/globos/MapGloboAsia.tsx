"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoOrthographic",
  scale: 270,
  rotate: [-90, -25, 0],
  fill: "#FB923C",
  stroke: "#7C2D12",
  ocean: "#431407",
  markerColor: "#FFFFFF",
};

export default function MapGloboAsia(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoOrthographic",
  scale: 270,
  rotate: [0, -90, 0],
  fill: "#34D399",
  stroke: "#064E3B",
  ocean: "#022C22",
  markerColor: "#FFFFFF",
};

export default function MapGloboPoloNorte(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoEquirectangular",
  scale: 130,
  fill: "#34D399",
  stroke: "#064E3B",
  ocean: "#022C22",
  markerColor: "#FFFFFF",
};

export default function MapMundoEquirectangular(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

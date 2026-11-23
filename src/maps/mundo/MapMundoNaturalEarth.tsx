"use client";

import BaseMap, { type MapPreset, type MapProps } from "../BaseMap";

/** Valores por defecto de este mapa (la documentación los usa en sus controles). */
export const preset: MapPreset = {
  projection: "geoNaturalEarth1",
  scale: 150,
  fill: "#FBBF24",
  stroke: "#78350F",
  ocean: "#451A03",
  markerColor: "#FFFFFF",
};

export default function MapMundoNaturalEarth(props: MapProps) {
  return <BaseMap {...preset} {...props} />;
}

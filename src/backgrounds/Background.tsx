"use client";

import { backgroundCatalog } from "./catalog";
import type { BackgroundProps } from "./types";

export type BackgroundVariant =
  | "topo" | "waves" | "grid" | "rings"
  | "mesh" | "ink" | "blobs"
  | "dots" | "stars" | "cells";

/** Nombres alternativos que también funcionan en `variant`. */
const aliases: Record<string, BackgroundVariant> = {
  terrain: "topo", contour: "topo", relieve: "topo", mapa: "topo",
  lines: "waves", lineas: "waves", ondas: "waves",
  lens: "grid", lente: "grid", cuadricula: "grid",
  circles: "rings", ripples: "rings", anillos: "rings",
  gradient: "mesh", degradado: "mesh", aurora: "mesh",
  smoke: "ink", humo: "ink", tinta: "ink",
  metaballs: "blobs", gotas: "blobs", liquid: "blobs",
  halftone: "dots", puntos: "dots",
  space: "stars", estrellas: "stars", galaxy: "stars",
  voronoi: "cells", celdas: "cells",
};

/** Devuelve el nombre normalizado ("topo", "stars", ...) o null si no existe. */
export function getBackgroundType(name: string): BackgroundVariant | null {
  const key = name.toLowerCase().trim();
  const clean = aliases[key] ?? key;
  return backgroundCatalog.some((e) => e.id === clean) ? (clean as BackgroundVariant) : null;
}

type BackgroundComponentProps = BackgroundProps & {
  /** Estilo del fondo, por ejemplo "topo", "stars" o "voronoi". Por defecto "mesh". */
  variant?: BackgroundVariant | (string & {});
};

/**
 * Fondo genérico: elige el estilo con `variant`.
 *
 *   <div style={{ height: 400 }}>
 *     <Background variant="topo" />
 *   </div>
 *
 *   <Background variant="stars" fixed />     // fondo de toda la página
 *
 * Si el nombre no existe, usa el primer fondo del catálogo.
 */
export default function Background({ variant = "mesh", ...props }: BackgroundComponentProps) {
  const key = getBackgroundType(variant);
  const entry = backgroundCatalog.find((e) => e.id === key) ?? backgroundCatalog[0];
  const Component = entry.Component;
  return <Component {...props} />;
}

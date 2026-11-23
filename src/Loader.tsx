"use client";

import { loaderCatalog } from "./components/loaders/catalog";
import type { LoaderProps } from "./components/loaders/types";

export type LoaderVariant =
  | "slosh" | "drops" | "ripple" | "smoke"
  | "spring" | "sparks" | "plasma" | "aurora"
  | "hex" | "bars";

/** Nombres alternativos que también funcionan en `variant`. */
const aliases: Record<string, LoaderVariant> = {
  water: "slosh", liquid: "slosh", agua: "slosh", liquido: "slosh",
  droplets: "drops", gotas: "drops",
  waves: "ripple", ondas: "ripple",
  humo: "smoke",
  fire: "spring", flames: "spring", fuego: "spring",
  neon: "sparks", chispas: "sparks",
  "northern-lights": "aurora",
  hexagon: "hex", hexagons: "hex", honeycomb: "hex",
  equalizer: "bars", eq: "bars", barras: "bars",
};

/** Devuelve el nombre normalizado ("smoke", "hex", ...) o null si no existe. */
export function getLoaderType(name: string): LoaderVariant | null {
  const key = name.toLowerCase().trim();
  const clean = aliases[key] ?? key;
  return loaderCatalog.some((e) => e.id === clean) ? (clean as LoaderVariant) : null;
}

type LoaderComponentProps = LoaderProps & {
  /** Estilo del loader, por ejemplo "smoke", "hex" o "fire". Por defecto "slosh". */
  variant?: LoaderVariant | (string & {});
};

/**
 * Loader genérico: elige el estilo con `variant`.
 *
 *   <Loader variant="smoke" progress={42} />
 *   <Loader variant="hex" fullScreen />          // pantalla de carga
 *
 * Si el nombre no existe, usa el primer loader del catálogo.
 */
export default function Loader({ variant = "slosh", ...props }: LoaderComponentProps) {
  const key = getLoaderType(variant);
  const entry = loaderCatalog.find((e) => e.id === key) ?? loaderCatalog[0];
  const Component = entry.Component;
  return <Component {...props} />;
}

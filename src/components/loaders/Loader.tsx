"use client";

import { loaderCatalog } from "./catalog";
import type { LoaderProps } from "./types";

export type LoaderVariant =
  | "slosh" | "drops" | "ripple" | "smoke"
  | "spring" | "sparks" | "plasma" | "aurora"
  | "hex" | "bars";

/**
 * Loader genérico: elige el estilo con `variant`.
 *
 *   <Loader variant="smoke" progress={42} />
 *   <Loader variant="hex" fullScreen />          // pantalla de carga
 */
export default function Loader({ variant = "slosh", ...props }: LoaderProps & { variant?: LoaderVariant }) {
  const entry = loaderCatalog.find((e) => e.id === variant) ?? loaderCatalog[0];
  const Component = entry.Component;
  return <Component {...props} />;
}

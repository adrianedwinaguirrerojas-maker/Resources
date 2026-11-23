import { lazy, type ComponentType, type LazyExoticComponent, type SVGProps } from "react";
import * as direccion from "./direccion";
import * as interfaz from "./interfaz";
import * as editor from "./editor";
import * as archivos from "./archivos";
import * as graficos from "./graficos";
import * as comunicacion from "./comunicacion";
import * as negocio from "./negocio";
import * as dispositivos from "./dispositivos";
import * as desarrollo from "./desarrollo";
import * as marcas from "./marcas";
import * as objetos from "./objetos";
import {
  animatedCategories,
  animatedRegistry,
  animatedSets,
  type AnimatedIconComponent,
  type AnimatedSet,
} from "./animated/registry";

export { animatedCategories, animatedSets };
export type { AnimatedIconComponent, AnimatedSet };

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;
export type IconVariant = "line" | "solid" | "duo" | "animated";

interface BaseEntry {
  /** Identificador único (clave de React y de selección). */
  id: string;
  /** Nombre del componente, por ejemplo "IconHeartLine" o "HeartIcon". */
  name: string;
  /** Nombre corto para mostrar en la grilla. */
  label: string;
  /** Carpeta/categoría principal, por ejemplo "interfaz". */
  category: string;
  /** Todas las categorías a las que pertenece (filtros). */
  categories: string[];
  /** Palabras clave extra para la búsqueda. */
  keywords: string;
}

export interface StaticIconEntry extends BaseEntry {
  animated?: false;
  variant: "line" | "solid" | "duo";
  component: IconComponent;
}

export interface AnimatedIconEntry extends BaseEntry {
  animated: true;
  variant: "animated";
  set: AnimatedSet;
  /** Componente con carga diferida (úsalo dentro de <Suspense>). */
  component: LazyExoticComponent<AnimatedIconComponent>;
  /** Carga el componente real, sin Suspense. */
  load: () => Promise<AnimatedIconComponent>;
  seconds: number;
  /** Ruta de importación para el código de ejemplo. */
  importPath: string;
}

export type IconEntry = StaticIconEntry | AnimatedIconEntry;

export const iconCategories: { id: string; label: string; color: string }[] = [
  { id: "direccion", label: "Navigation", color: "#3B82F6" },
  { id: "interfaz", label: "Interface", color: "#8B5CF6" },
  { id: "editor", label: "Editor", color: "#F59E0B" },
  { id: "archivos", label: "Files", color: "#14B8A6" },
  { id: "graficos", label: "Charts & Data", color: "#10B981" },
  { id: "comunicacion", label: "Communication", color: "#EC4899" },
  { id: "negocio", label: "Business", color: "#F97316" },
  { id: "dispositivos", label: "Devices", color: "#06B6D4" },
  { id: "desarrollo", label: "Development", color: "#6366F1" },
  { id: "marcas", label: "Brands", color: "#EF4444" },
  { id: "objetos", label: "Objects", color: "#84CC16" },
];

const groups: Record<string, Record<string, IconComponent>> = {
  direccion,
  interfaz,
  editor,
  archivos,
  graficos,
  comunicacion,
  negocio,
  dispositivos,
  desarrollo,
  marcas,
  objetos,
};

const staticCatalog: StaticIconEntry[] = Object.entries(groups).flatMap(
  ([category, mod]) =>
    Object.entries(mod).map(([name, component]) => ({
      id: name,
      name,
      label: name.replace(/^Icon/, ""),
      category,
      categories: [category],
      keywords: "",
      variant: (name.endsWith("Line")
        ? "line"
        : name.endsWith("Solid")
          ? "solid"
          : "duo") as StaticIconEntry["variant"],
      component,
    })),
);

const setModules = Object.fromEntries(
  animatedSets.map((s) => [s.id, s.module]),
) as Record<AnimatedSet, string>;

/** Íconos animados (Lucide + Hugeicons) con carga diferida. */
const animatedCatalog: AnimatedIconEntry[] = animatedRegistry.map((meta) => ({
  id: meta.id,
  name: meta.name,
  label: meta.name.replace(/Icon$/, ""),
  category: meta.categories[0] ?? "a-otros",
  categories: meta.categories,
  keywords: meta.keywords,
  animated: true as const,
  variant: "animated" as const,
  set: meta.set,
  seconds: meta.seconds,
  importPath: setModules[meta.set],
  load: meta.load,
  component: lazy(() => meta.load().then((component) => ({ default: component }))),
}));

export const iconCatalog: IconEntry[] = [...staticCatalog, ...animatedCatalog];

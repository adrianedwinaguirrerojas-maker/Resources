import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { templateSources } from "./sources.generated";
import type { ZipEntry } from "./zip";

export interface TemplateComponentProps {
  /** Elemento que hace scroll. Si no lo pasas, se usa la ventana (página normal). */
  scrollRoot?: HTMLElement | null;
  className?: string;
}

export interface TemplateEntry {
  id: string;
  /** Nombre del componente, por ejemplo "NoirTemplate". */
  componentName: string;
  name: string;
  description: string;
  tags: string[];
  /** Paquetes de npm que necesita. */
  deps: string[];
  /** Colores de la plantilla [fondo, texto, acento] (para el degradado de la tarjeta). */
  colors: [string, string, string];
  Component: LazyExoticComponent<ComponentType<TemplateComponentProps>>;
  /** Código fuente: nombre de archivo → contenido. */
  files: Record<string, string>;
  note?: string;
}

const pick = (id: string) => templateSources[id] ?? {};

export const templateCatalog: TemplateEntry[] = [
  {
    id: "noir",
    componentName: "NoirTemplate",
    name: "NOIR — Creative Studio",
    description:
      "A black and midnight blue creative agency featuring an animated rotating hero background, services, scroll-triggered counters, and interactive project cards.",
    tags: ["Agency", "Light", "Counters"],
    deps: ["gsap"],
    colors: ["#ffffff", "#0b0b0b", "#0f2a5c"],
    Component: lazy(() => import("./noir/NoirTemplate")),
    files: pick("noir"),
  },
  {
    id: "nova",
    componentName: "NovaTemplate",
    name: "NOVA Bank — Digital Banking",
    description:
      "A dark fintech landing page featuring a floating bank card that reacts to mouse movement, solutions, security features, and a mobile menu.",
    tags: ["Fintech", "Dark", "Responsive"],
    deps: ["gsap"],
    colors: ["#070b18", "#e8eefc", "#5b8def"],
    Component: lazy(() => import("./nova/NovaTemplate")),
    files: pick("nova"),
  },
  {
    id: "verdant",
    componentName: "VerdantTemplate",
    name: "VERDANT — Business & Strategy",
    description:
      "A green-themed consulting website featuring scroll-triggered text animations, services, a step-by-step process, projects, and a call to action.",
    tags: ["Consulting", "Light", "Responsive"],
    deps: ["gsap"],
    colors: ["#f6f7f1", "#1d2b22", "#3f7a4a"],
    Component: lazy(() => import("./verdant/VerdantTemplate")),
    files: pick("verdant"),
    note: "Uses Unsplash images (internet connection required). You can replace them with your own images.",
  },
  {
    id: "magnus",
    componentName: "MagnusTemplate",
    name: "MAGNUS — Creative Studio",
    description:
      "A dark landing page featuring smooth scrolling with Lenis, a custom cursor, magnetic buttons, 3D tilt cards, and oversized scrolling typography.",
    tags: ["Agency", "Dark", "Smooth Scroll"],
    deps: ["gsap", "lenis"],
    colors: ["#0a0a0a", "#f3f1ec", "#8d8d8d"],
    Component: lazy(() => import("./magnus/MagnusTemplate")),
    files: pick("magnus"),
  },
  {
    id: "studio",
    componentName: "StudioTemplate",
    name: "STUDIO. — Creative Loader",
    description:
      "A loading screen with a 0–100 counter and expanding circles, followed by a full-screen hero featuring orbs, a background grid, and an oversized cursor.",
    tags: ["Agency", "Dark", "Loader"],
    deps: ["gsap"],
    colors: ["#050505", "#ffffff", "#6b6b6b"],
    Component: lazy(() => import("./studio/StudioTemplate")),
    files: pick("studio"),
  },
  {
    id: "monochrome",
    componentName: "MonochromeTemplate",
    name: "VOID — Black & White",
    description:
      "A minimalist full-screen hero featuring an opening and closing circle, with a title that inverts its colors on hover.",
    tags: ["Minimal", "Dark", "Hero"],
    deps: ["gsap"],
    colors: ["#000000", "#ffffff", "#9a9a9a"],
    Component: lazy(() => import("./monochrome/MonochromeTemplate")),
    files: pick("monochrome"),
  },
];
/* ------------------------------------------------------------------ */
/* Generated text (installation, page example, README, zip)            */
/* ------------------------------------------------------------------ */

export const installCommand = (t: TemplateEntry) =>
  `npm install ${t.deps.join(" ")}`;

export const pageExample = (t: TemplateEntry) =>
  `import ${t.componentName} from "./${t.componentName}";

export default function Page() {
  return <${t.componentName} />;
}
`;

export const readmeText = (t: TemplateEntry) => {
  const tsx = `${t.componentName}.tsx`;
  const css = `${t.id}.css`;

  return `# ${t.name}

${t.description}

Template built with React + CSS (no .html files).

## Installation

1. Install the dependencies:

   ${installCommand(t)}

2. Copy this folder into your project, for example: components/templates/${t.id}/

3. Use it on a page (see page.tsx):

   import ${t.componentName} from "@/components/templates/${t.id}/${t.componentName}";

## Files

- ${tsx} → The component: JSX markup + GSAP animations
- ${css} → Styles. All selectors start with .tpl-${t.id}, so they won't affect the rest of your website
- page.tsx → Example page for Next.js (App Router)

## Notes

- This is a client component ("use client").
- If you place it inside another scrollable container, pass scrollRoot={element}.
- Fonts are loaded from Google Fonts (at the beginning of the .css file).${t.note ? `\n- ${t.note}` : ""}
`;
};

/** Files included in a template's .zip (inside a folder named after its ID). */
export function zipEntriesFor(t: TemplateEntry): ZipEntry[] {
  return [
    ...Object.entries(t.files).map(([name, content]) => ({
      name: `${t.id}/${name}`,
      content,
    })),
    { name: `${t.id}/page.tsx`, content: pageExample(t) },
    { name: `${t.id}/README.md`, content: readmeText(t) },
  ];
}

/** All templates bundled together, with a general guide. */
export function zipEntriesForAll(): ZipEntry[] {
  const deps = Array.from(new Set(templateCatalog.flatMap((t) => t.deps)));

  const guide = `# Web Templates (React + CSS)

${templateCatalog.map((t) => `- ${t.id}/  →  ${t.name}`).join("\n")}

Install all dependencies once:

   npm install ${deps.join(" ")}

Each folder includes its component (.tsx), styles (.css), an example page (page.tsx), and its README.md.
`;

  return [
    { name: "README.md", content: guide },
    ...templateCatalog.flatMap(zipEntriesFor),
  ];
}

/** All code from a template in a single text (for "Copy All Code"). */
export function allCodeText(t: TemplateEntry): string {
  return Object.entries(t.files)
    .map(([name, content]) => `/* ===== ${name} ===== */\n${content}`)
    .join("\n\n");
}

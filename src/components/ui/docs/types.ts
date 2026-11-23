import type { ReactNode } from "react";

export type UiDocCategory =
  | "actions"
  | "selection"
  | "inputs"
  | "containers"
  | "navigation"
  | "feedback"
  | "data"
  | "layout";

export const uiDocCategories: {
  id: UiDocCategory;
  label: string;
  emoji: string;
  hint: string;
}[] = [
  { id: "actions", label: "Action", emoji: "🎯", hint: "Trigger actions" },
  {
    id: "selection",
    label: "Selection",
    emoji: "✅",
    hint: "Choose options or toggle states",
  },
  {
    id: "inputs",
    label: "Text input",
    emoji: "⌨️",
    hint: "Enter information",
  },
  {
    id: "containers",
    label: "Containment",
    emoji: "📦",
    hint: "Group and display content",
  },
  {
    id: "navigation",
    label: "Navigation",
    emoji: "🧭",
    hint: "Move around the app",
  },
  {
    id: "feedback",
    label: "Feedback",
    emoji: "💬",
    hint: "Communicate states or results",
  },
  {
    id: "data",
    label: "Data",
    emoji: "📊",
    hint: "Display structured data",
  },
  { id: "layout", label: "Layout", emoji: "🧱", hint: "Structure the page" },
];

export interface UiDocSection {
  title: string;
  /** What shows in the preview (the code is generated from this). */
  node: ReactNode;
  /** Custom code, only for cases where the generated one doesn’t work (hooks, state). */
  code?: string;
  /** How the preview is laid out. */
  layout?: "row" | "stack" | "center" | "wide";
  note?: string;
  /** Alto fijo de la vista previa (px), para componentes grandes. */
  height?: number;
}

/** [name, type, default value, description] */
export type UiDocProp = [string, string, string, string];

export interface UiDocEntry {
  id: string;
  name: string;
  category: UiDocCategory;
  description: string;
  sections: UiDocSection[];
  props: UiDocProp[];
  /** Small preview for the list card (by default, the first section). */
  thumb?: ReactNode;
  /** Nombres que acepta en vez del principal. */
  aliases?: string[];
}

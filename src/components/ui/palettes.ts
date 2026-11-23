export type UiPalette = "ocean" | "sunset" | "forest" | "lavender" | "sand";
export type UiMode = "light" | "dark";

export interface UiPaletteInfo {
  id: UiPalette;
  label: string;
  /** frío / cálido / natural: para describir la paleta */
  tone: string;
  /** colores de muestra: [primario, secundario, acento] en modo claro */
  swatch: [string, string, string];
}

export const uiPalettes: UiPaletteInfo[] = [
  { id: "ocean", label: "Ocean", tone: "Cool", swatch: ["#1565a8", "#0e9aa7", "#e8a23c"] },
  { id: "sunset", label: "Sunset", tone: "Warm", swatch: ["#c9481d", "#e69a1f", "#6a4fb0"] },
  { id: "forest", label: "Forest", tone: "Natural", swatch: ["#2a7a56", "#8a9f1f", "#c4733a"] },
  { id: "lavender", label: "Lavender", tone: "Cool + warm accent", swatch: ["#5650d4", "#1faaa0", "#ee8456"] },
  { id: "sand", label: "Sand", tone: "Warm + cool accent", swatch: ["#9a5b24", "#2f8481", "#d3a02c"] },
];

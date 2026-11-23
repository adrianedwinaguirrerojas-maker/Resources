"use client";

import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { UiMode, UiPalette } from "./palettes";

interface ThemeValue {
  palette?: UiPalette;
  mode?: UiMode;
}

const ThemeContext = createContext<ThemeValue>({});

export const useUiTheme = () => useContext(ThemeContext);

export interface UiThemeProps {
  /** ocean (por defecto) · sunset · forest · lavender · sand */
  palette?: UiPalette;
  /** light (por defecto) · dark */
  mode?: UiMode;
  /** Pinta el fondo de la paleta y ocupa todo el alto disponible. */
  fill?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Aplica una paleta a todo lo que lleva dentro.
 *
 *   <UiTheme palette="sunset" mode="dark">…</UiTheme>
 *
 * Sin <UiTheme> los componentes usan la paleta Océano claro.
 */
export function UiTheme({ palette = "ocean", mode = "light", fill, children, className, style }: UiThemeProps) {
  return (
    <ThemeContext.Provider value={{ palette, mode }}>
      <div
        data-ui-palette={palette}
        data-ui-mode={mode}
        className={`ui-theme${fill ? " ui-theme--fillo" : ""}${className ? ` ${className}` : ""}`}
        style={style}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
UiTheme.displayName = "UiTheme";

/**
 * Dibuja `children` fuera del flujo (en <body>) pero conservando la paleta del <UiTheme> más cercano.
 * Lo usan Modal, Drawer, Popover, Tooltip, Menús y Toasts.  ui-portal ui-theme
 */
export function UiPortal({ children }: { children: ReactNode }) {
  const { palette, mode } = useUiTheme();
  if (typeof document === "undefined") return null;
  return createPortal(
    <div  data-ui-palette={palette} data-ui-mode={mode}>
      {children}
    </div>,
    document.body,
  );
}

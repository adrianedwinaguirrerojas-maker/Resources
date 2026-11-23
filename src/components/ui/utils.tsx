"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MutableRefObject,
  type Ref,
  type RefObject,
} from "react";

/** Une nombres de clase ignorando valores vacíos. */
export function cx(...parts: unknown[]) {
  return parts
    .filter((p): p is string => typeof p === "string" && p.length > 0)
    .join(" ");
}

export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Une varias refs en una. */
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") ref(node);
      else (ref as MutableRefObject<T | null>).current = node;
    }
  };
}

/** Estado "controlado o no": si pasas `value` manda tu valor, si no, el componente guarda el suyo. */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (v: T) => void,
): [T, (v: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const set = useCallback(
    (v: T) => {
      if (!controlled) setInner(v);
      onChange?.(v);
    },
    [controlled, onChange],
  );
  return [current, set];
}

export const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

/** Cierra al hacer clic fuera de los elementos indicados. */
export function useClickOutside(
  refs: Array<RefObject<HTMLElement | null>>,
  handler: () => void,
  enabled = true,
) {
  const saved = useRef(handler);
  saved.current = handler;
  useEffect(() => {
    if (!enabled) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (refs.some((r) => r.current?.contains(t))) return;
      saved.current();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);
}

export function useEscape(handler: () => void, enabled = true) {
  const saved = useRef(handler);
  saved.current = handler;
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") saved.current();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [enabled]);
}

let scrollLocks = 0;
/** Bloquea el scroll de la página mientras `active` sea true (modales y paneles). */
export function useLockScroll(active: boolean) {
  useEffect(() => {
    if (!active) return;
    scrollLocks++;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      scrollLocks--;
      if (scrollLocks <= 0) document.body.style.overflow = prev;
    };
  }, [active]);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Mantiene el foco dentro del contenedor (Tab / Shift+Tab) y lo devuelve al cerrar. */
export function useFocusTrap(
  ref: RefObject<HTMLElement | null>,
  active: boolean,
) {
  useEffect(() => {
    if (!active) return;
    const root = ref.current;
    if (!root) return;
    const previous = document.activeElement as HTMLElement | null;
    const items = () =>
      Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE));
    const first = items()[0];
    (first ?? root).focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const list = items();
      if (list.length === 0) {
        e.preventDefault();
        return;
      }
      const a = list[0];
      const z = list[list.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    root.addEventListener("keydown", onKey);
    return () => {
      root.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
}

export type Placement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

interface FloatingOptions {
  anchorRef: RefObject<HTMLElement | null>;
  floatingRef: RefObject<HTMLElement | null>;
  open: boolean;
  placement?: Placement;
  offset?: number;
  /** El menú mide lo mismo que el elemento al que está pegado. */
  matchWidth?: boolean;
}

/** Posiciona un elemento flotante junto a otro, y lo voltea si no cabe. */
export function useFloating({
  anchorRef,
  floatingRef,
  open,
  placement = "bottom-start",
  offset = 8,
  matchWidth = false,
}: FloatingOptions) {
  const [pos, setPos] = useState<{
    top: number;
    left: number;
    side: string;
  } | null>(null);

  const update = useCallback(() => {
    const a = anchorRef.current;
    const f = floatingRef.current;
    if (!a || !f) return;
    const ar = a.getBoundingClientRect();
    if (matchWidth) f.style.width = `${ar.width}px`;
    const fw = f.offsetWidth;
    const fh = f.offsetHeight;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let [side, align = "center"] = placement.split("-") as [string, string?];
    const space: Record<string, number> = {
      top: ar.top,
      bottom: vh - ar.bottom,
      left: ar.left,
      right: vw - ar.right,
    };
    const opposite: Record<string, string> = {
      top: "bottom",
      bottom: "top",
      left: "right",
      right: "left",
    };
    const need = (side === "top" || side === "bottom" ? fh : fw) + offset;
    if (space[side] < need && space[opposite[side]] > space[side])
      side = opposite[side];

    let top: number;
    let left: number;
    if (side === "top" || side === "bottom") {
      top = side === "bottom" ? ar.bottom + offset : ar.top - fh - offset;
      left =
        align === "start"
          ? ar.left
          : align === "end"
            ? ar.right - fw
            : ar.left + ar.width / 2 - fw / 2;
    } else {
      left = side === "right" ? ar.right + offset : ar.left - fw - offset;
      top =
        align === "start"
          ? ar.top
          : align === "end"
            ? ar.bottom - fh
            : ar.top + ar.height / 2 - fh / 2;
    }
    left = clamp(left, 8, Math.max(8, vw - fw - 8));
    top = clamp(top, 8, Math.max(8, vh - fh - 8));
    setPos((p) =>
      p && p.top === top && p.left === left && p.side === side
        ? p
        : { top, left, side },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placement, offset, matchWidth]);

  useIsoLayoutEffect(() => {
    if (!open) {
      setPos(null);
      return;
    }
    update();
    const on = () => update();
    window.addEventListener("resize", on);
    window.addEventListener("scroll", on, true);
    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(on) : null;
    if (floatingRef.current) ro?.observe(floatingRef.current);
    return () => {
      window.removeEventListener("resize", on);
      window.removeEventListener("scroll", on, true);
      ro?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, update]);

  const style: CSSProperties = pos
    ? { position: "fixed", top: pos.top, left: pos.left }
    : { position: "fixed", top: 0, left: 0, visibility: "hidden" };

  return { style, side: pos?.side ?? placement.split("-")[0] };
}

/** Nombre visible en la documentación (sobrevive a la minificación de Next.js). */
export function named<T extends object>(component: T, name: string): T {
  (component as { displayName?: string }).displayName = name;
  return component;
}

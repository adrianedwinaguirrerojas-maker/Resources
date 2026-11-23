"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { Children, Fragment, isValidElement } from "react";
import { cx, named } from "./utils";

type Space = number | string;
const px = (v?: Space) => (typeof v === "number" ? `${v}px` : v);

/* ---------- Container ---------- */
export interface UiContainerProps {
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /** Espacio a los lados en px. */
  padding?: number;
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export const UiContainer = named(function UiContainer({ size = "lg", padding = 24, as: Tag = "div", children, className, style }: UiContainerProps) {
  return (
    <Tag className={cx("ui-container", `ui-container--${size}`, className)} style={{ paddingInline: padding, ...style }}>
      {children}
    </Tag>
  );
}, "UiContainer");

/* ---------- Grid ---------- */
export interface UiGridProps {
  /** Número de columnas. Si lo omites, se acomodan solas según `minChildWidth`. */
  columns?: number;
  /** Ancho mínimo de cada hijo cuando las columnas son automáticas. */
  minChildWidth?: number;
  gap?: Space;
  rowGap?: Space;
  align?: CSSProperties["alignItems"];
  /** En celular pasa a una sola columna (por defecto sí). */
  collapse?: boolean;
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export const UiGrid = named(function UiGrid({ columns, minChildWidth = 240, gap = 16, rowGap, align, collapse = true, as: Tag = "div", children, className, style }: UiGridProps) {
  return (
    <Tag
      className={cx("ui-grid", columns && collapse && "ui-grid--collapse", className)}
      style={{
        gridTemplateColumns: columns ? `repeat(${columns}, minmax(0, 1fr))` : `repeat(auto-fit, minmax(min(100%, ${minChildWidth}px), 1fr))`,
        gap: px(gap),
        rowGap: px(rowGap),
        alignItems: align,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}, "UiGrid");

export interface UiGridItemProps {
  /** Cuántas columnas ocupa. */
  span?: number;
  rowSpan?: number;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export const UiGridItem = named(function UiGridItem({ span, rowSpan, children, className, style }: UiGridItemProps) {
  return (
    <div className={cx("ui-grid__item", className)} style={{ gridColumn: span ? `span ${span}` : undefined, gridRow: rowSpan ? `span ${rowSpan}` : undefined, ...style }}>
      {children}
    </div>
  );
}, "UiGridItem");

/* ---------- Stack / Flex ---------- */
export interface UiStackProps {
  direction?: "column" | "row";
  gap?: Space;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  wrap?: boolean;
  /** Elemento que se pone entre cada hijo (por ejemplo <UiDivider />). */
  divider?: ReactNode;
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export const UiStack = named(function UiStack({ direction = "column", gap = 12, align, justify, wrap, divider, as: Tag = "div", children, className, style }: UiStackProps) {
  const kids = Children.toArray(children);
  return (
    <Tag className={cx("ui-stack", className)} style={{ flexDirection: direction, gap: px(gap), alignItems: align, justifyContent: justify, flexWrap: wrap ? "wrap" : undefined, ...style }}>
      {divider
        ? kids.map((k, i) => (
            <Fragment key={isValidElement(k) && k.key != null ? k.key : i}>
              {k}
              {i < kids.length - 1 && divider}
            </Fragment>
          ))
        : kids}
    </Tag>
  );
}, "UiStack");

/** Como UiStack, pero en fila por defecto. */
export const UiFlex = named(function UiFlex(props: UiStackProps) {
  return <UiStack direction="row" {...props} />;
}, "UiFlex");

/* ---------- Box ---------- */
export interface UiBoxProps {
  /** Relleno en px (o texto CSS). */
  p?: Space;
  px?: Space;
  py?: Space;
  m?: Space;
  mx?: Space;
  my?: Space;
  /** Color de fondo de la paleta: "surface", "surface2", "primary-soft", "secondary-soft", "accent-soft", "primary"… */
  bg?: string;
  /** Color de texto de la paleta: "text", "muted", "primary"… */
  color?: string;
  radius?: "none" | "sm" | "md" | "lg" | "full";
  border?: boolean;
  shadow?: "sm" | "md" | "lg";
  w?: Space;
  h?: Space;
  as?: ElementType;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

const radii = { none: "0", sm: "var(--ui-radius-sm)", md: "var(--ui-radius)", lg: "var(--ui-radius-lg)", full: "999px" };

export const UiBox = named(function UiBox({ p, px: padX, py: padY, m, mx, my, bg, color, radius, border, shadow, w, h, as: Tag = "div", children, className, style }: UiBoxProps) {
  return (
    <Tag
      className={cx("ui-box", border && "has-border", className)}
      style={{
        padding: px(p),
        paddingInline: px(padX),
        paddingBlock: px(padY),
        margin: px(m),
        marginInline: px(mx),
        marginBlock: px(my),
        background: bg ? `var(--ui-${bg})` : undefined,
        color: color ? `var(--ui-${color})` : undefined,
        borderRadius: radius ? radii[radius] : undefined,
        boxShadow: shadow ? `var(--ui-shadow-${shadow})` : undefined,
        width: px(w),
        height: px(h),
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}, "UiBox");

/* ---------- AspectRatio ---------- */
export interface UiAspectRatioProps {
  /** Ancho / alto, por ejemplo 16/9 o 1. */
  ratio?: number;
  rounded?: boolean;
  children?: ReactNode;
  className?: string;
}

export const UiAspectRatio = named(function UiAspectRatio({ ratio = 16 / 9, rounded, children, className }: UiAspectRatioProps) {
  return (
    <div className={cx("ui-ratio", rounded && "is-rounded", className)} style={{ aspectRatio: String(ratio) }}>
      {children}
    </div>
  );
}, "UiAspectRatio");

/* ---------- Spacer ---------- */
export interface UiSpacerProps {
  /** Tamaño en px. Si lo omites, ocupa todo el espacio libre (empuja lo demás). */
  size?: number;
  axis?: "horizontal" | "vertical";
}

export const UiSpacer = named(function UiSpacer({ size, axis = "horizontal" }: UiSpacerProps) {
  return (
    <span
      aria-hidden="true"
      className="ui-spacer"
      style={size == null ? { flex: 1 } : axis === "horizontal" ? { width: size, flexShrink: 0 } : { height: size, flexShrink: 0, display: "block" }}
    />
  );
}, "UiSpacer");

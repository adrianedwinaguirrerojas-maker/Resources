"use client";
import type { CSSProperties, ReactNode } from "react";
import "./styles/svgWrapper.css";

type Shape = "rectangle" | "square" | "circle";

interface SvgWrapperProps {
  children: ReactNode;
  shape?: Shape;
  width?: number | string;
  height?: number | string;
  borderRadius?: number | string;
  border?: string;
  boxShadow?: string;
  opacity?: number;
  rotate?: number;
  scale?: number;
  className?: string;
  style?: CSSProperties;
  id?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  cursor?: CSSProperties["cursor"];
  ariaLabel?: string;
}

export default function SvgWrapper({
  children,
  shape = "rectangle",
  width = 150,
  height,
  borderRadius,
  border,
  boxShadow,
  opacity,
  rotate,
  scale,
  className = "",
  style,
  id,
  onClick,
  onMouseEnter,
  onMouseLeave,
  cursor,
  ariaLabel,
}: SvgWrapperProps) {
  const finalHeight =
    height ??
    (shape === "rectangle"
      ? typeof width === "number"
        ? Math.round(width * (20 / 30))
        : "auto"
      : width);

  const finalBorderRadius =
    shape === "circle"
      ? "50%"
      : (borderRadius ?? (shape === "rectangle" ? "8px" : "0"));

  const transform = [
    rotate !== undefined ? `rotate(${rotate}deg)` : "",
    scale !== undefined ? `scale(${scale})` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      id={id}
      className={`svg-shape-${shape} ${className}`.trim()}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      aria-label={ariaLabel}
      style={{
        width,
        height: finalHeight,
        borderRadius: finalBorderRadius,
        overflow: "hidden",
        border,
        boxShadow,
        opacity,
        cursor,
        transform: transform || undefined,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        ...style,
      }}
    >
      <div className="svg-wrapper-content">{children}</div>
    </div>
  );
}
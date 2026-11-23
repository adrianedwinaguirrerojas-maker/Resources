import * as React from "react";

export type BrandIconProps = React.SVGProps<SVGSVGElement>;

/**
 * Crea un componente de icono de marca a partir del contenido de un SVG.
 * - Tamaño por defecto: 1em (se adapta al texto). Sobrescribe con width/height.
 * - Cualquier prop de <svg> (className, style, fill, onClick...) se aplica al icono.
 */
export function createBrandIcon(
  displayName: string,
  viewBox: string,
  markup: string,
  rootProps: BrandIconProps = {},
) {
  const Icon = React.forwardRef<SVGSVGElement, BrandIconProps>(function BrandIcon(props, ref) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={viewBox}
        width="1em"
        height="1em"
        role="img"
        aria-label={displayName.replace(/^Brand/, "")}
        {...rootProps}
        {...props}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    );
  });
  Icon.displayName = displayName;
  return Icon;
}

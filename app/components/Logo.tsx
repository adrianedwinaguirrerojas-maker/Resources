/** Logo de Resources — opción A (hexágono con cubo interior). Usa currentColor. */

const hexV = (r: number, i: number): [number, number] => {
  const a = ((-90 + 60 * i) * Math.PI) / 180;
  return [50 + r * Math.cos(a), 50 + r * Math.sin(a)];
};
const pts = (r: number) =>
  [0, 1, 2, 3, 4, 5].map((i) => hexV(r, i).map((n) => n.toFixed(2)).join(",")).join(" ");

const R_OUT = 45;
const R_IN = R_OUT * 0.41;

const spokes = [0, 1, 2, 3, 4, 5]
  .map((i) => {
    const [x1, y1] = hexV(R_OUT, i);
    const [x2, y2] = hexV(R_IN, i);
    return `M${x1.toFixed(2)} ${y1.toFixed(2)}L${x2.toFixed(2)} ${y2.toFixed(2)}`;
  })
  .join("");

const ypath = [5, 1, 3]
  .map((i) => {
    const [x, y] = hexV(R_IN, i);
    return `M50 50L${x.toFixed(2)} ${y.toFixed(2)}`;
  })
  .join("");

export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={5.5}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <polygon points={pts(R_OUT)} />
      <polygon points={pts(R_IN)} />
      <path d={spokes + ypath} />
    </svg>
  );
}

export default function Logo({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <LogoMark size={size} />
      <span className="logo-text">Resources</span>
    </span>
  );
}

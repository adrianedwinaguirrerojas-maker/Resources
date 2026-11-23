import {
  Children,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

/**
 * Convierte un elemento de React en el código JSX que lo escribiría.
 * Así el código de ejemplo de la documentación siempre coincide con lo que se ve.
 */

const pad = (n: number) => "  ".repeat(n);

function nameOf(type: unknown): string {
  if (type === Fragment) return "";
  if (typeof type === "string") return type;
  const t = type as {
    displayName?: string;
    name?: string;
    render?: { displayName?: string; name?: string };
  };
  return (
    t.displayName ||
    t.name ||
    t.render?.displayName ||
    t.render?.name ||
    "Component"
  );
}

const isIdent = (k: string) => /^[A-Za-z_$][\w$]*$/.test(k);

function lit(v: unknown, ind: number): string {
  if (v === null || v === undefined) return String(v);
  if (typeof v === "string") return JSON.stringify(v);
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (typeof v === "function") return "() => {}";
  if (v instanceof Date)
    return `new Date(${v.getFullYear()}, ${v.getMonth()}, ${v.getDate()})`;
  if (isValidElement(v)) return jsx(v, ind);
  if (Array.isArray(v)) {
    if (v.length === 0) return "[]";
    // listas largas de objetos: se muestran 3 y el resto queda como comentario
    const long =
      v.length > 4 &&
      v.every((x) => x && typeof x === "object" && !isValidElement(x));
    if (long) {
      const shown = v
        .slice(0, 3)
        .map((x) => pad(ind + 1) + lit(x, ind + 1) + ",");
      return `[\n${shown.join("\n")}\n${pad(ind + 1)}// … ${v.length - 3} more\n${pad(ind)}]`;
    }
    const items = v.map((x) => lit(x, ind + 1));
    const one = `[${items.join(", ")}]`;
    if (one.length < 64 && !one.includes("\n")) return one;
    return `[\n${items.map((i) => pad(ind + 1) + i).join(",\n")},\n${pad(ind)}]`;
  }
  if (typeof v === "object") {
    const entries = Object.entries(v as Record<string, unknown>).filter(
      ([, x]) => x !== undefined,
    );
    if (entries.length === 0) return "{}";
    const parts = entries.map(
      ([k, x]) => `${isIdent(k) ? k : JSON.stringify(k)}: ${lit(x, ind + 1)}`,
    );
    const one = `{ ${parts.join(", ")} }`;
    if (one.length < 64 && !one.includes("\n")) return one;
    return `{\n${parts.map((p) => pad(ind + 1) + p).join(",\n")},\n${pad(ind)}}`;
  }
  return String(v);
}

function attr(k: string, v: unknown, ind: number): string {
  if (typeof v === "string")
    return /["\n]/.test(v) ? `${k}={${JSON.stringify(v)}}` : `${k}="${v}"`;
  if (v === true) return k;
  return `${k}={${lit(v, ind)}}`;
}

function flat(children: ReactNode): ReactNode[] {
  return Children.toArray(children).filter(
    (c) => c !== null && c !== undefined && typeof c !== "boolean",
  );
}

export function jsx(el: ReactElement, ind = 0): string {
  const { children, ...props } = (el.props ?? {}) as Record<string, unknown>;
  const name = nameOf(el.type);
  const attrs = Object.entries(props)
    .filter(([k, v]) => v !== undefined && v !== null && k !== "key")
    .map(([k, v]) => attr(k, v, ind + 1));
  const kids = flat(children as ReactNode);

  const oneLineOpen = `<${name}${attrs.length ? " " + attrs.join(" ") : ""}`;
  const multiAttrs =
    oneLineOpen.length > 78 || attrs.some((a) => a.includes("\n"));
  const open = multiAttrs
    ? `<${name}\n${attrs.map((a) => pad(ind + 1) + a).join("\n")}\n${pad(ind)}`
    : oneLineOpen;

  if (kids.length === 0)
    return `${open}${multiAttrs ? "/>" : " />"}`.replace(/^< /, "<");

  const simple =
    kids.length === 1 &&
    (typeof kids[0] === "string" || typeof kids[0] === "number");
  if (
    simple &&
    !String(kids[0]).includes("\n") &&
    open.length + String(kids[0]).length < 90
  ) {
    return `${open}>${escapeText(String(kids[0]))}</${name}>`;
  }
  const body = kids
    .map(
      (k) =>
        pad(ind + 1) +
        (isValidElement(k) ? jsx(k, ind + 1) : escapeText(String(k))),
    )
    .join("\n");
  return `${open}>\n${body}\n${pad(ind)}</${name}>`;
}

const escapeText = (s: string) =>
  /[{}<>]/.test(s) ? `{${JSON.stringify(s)}}` : s;

/** Código JSX de un nodo (puede ser un elemento, un texto o una lista). */
export function codeOf(node: ReactNode): string {
  // si todo viene envuelto en <>…</>, it is shown without the wrapper
  if (isValidElement(node) && node.type === Fragment)
    node = (node.props as { children?: ReactNode }).children;
  const parts = flat(node);
  // varios elementos a la vez: se envuelven en <>…</> so the code is valid JSX
  if (parts.length > 1) {
    const body = parts
      .map((n) => pad(1) + (isValidElement(n) ? jsx(n, 1) : String(n)))
      .join("\n");
    return `<>\n${body}\n</>`;
  }
  return parts
    .map((n) => (isValidElement(n) ? jsx(n, 0) : String(n)))
    .join("\n");
}

/** Nombres Ui... que aparecen en un código (para armar la línea de import). */
export function uiNamesIn(code: string): string[] {
  const set = new Set<string>();
  const regex = /\b(Ui[A-Z][A-Za-z]+|useUi[A-Z][A-Za-z]+)\b/g;

  let m: RegExpExecArray | null;

  while ((m = regex.exec(code)) !== null) {
    set.add(m[1]);
  }

  return [...set].sort();
}

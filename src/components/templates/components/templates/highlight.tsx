import type { ReactNode } from "react";

/** Resaltado de sintaxis muy simple (sin librerías) para TSX y CSS. */

const TS_RE =
  /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(import|from|export|default|const|let|var|return|function|if|else|for|while|new|typeof|as|interface|type|extends|void|null|undefined|true|false|async|await|of|in|break|continue)\b|(<\/?[A-Za-z][\w.]*)|\b(\d+(?:\.\d+)?)\b/g;

const CSS_RE =
  /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|vh|vw|vmin|%|s|ms|deg|fr)?\b)|([a-zA-Z-]+)(?=\s*:\s)/g;

const TS_CLASSES = [
  "tk-comment",
  "tk-string",
  "tk-keyword",
  "tk-tag",
  "tk-number",
];
const CSS_CLASSES = [
  "tk-comment",
  "tk-string",
  "tk-keyword",
  "tk-number",
  "tk-number",
  "tk-prop",
];

export function highlight(code: string, file: string): ReactNode[] {
  const isCss = file.endsWith(".css");
  const re = new RegExp((isCss ? CSS_RE : TS_RE).source, "g");
  const classes = isCss ? CSS_CLASSES : TS_CLASSES;
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (let m = re.exec(code); m; m = re.exec(code)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const group = m.findIndex((g, i) => i > 0 && g !== undefined) - 1;
    out.push(
      <span key={key++} className={classes[group] ?? ""}>
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
    if (m[0].length === 0) re.lastIndex++;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

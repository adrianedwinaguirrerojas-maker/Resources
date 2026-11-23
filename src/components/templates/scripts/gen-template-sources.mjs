#!/usr/bin/env node
/**
 * Genera components/templates/sources.generated.ts
 *
 * Lee los archivos reales de cada plantilla (components/templates/<id>/*.tsx y *.css) y los guarda
 * como texto, para que la galería pueda mostrar el código, copiarlo y armar el .zip.
 *
 * Uso (desde la raíz del proyecto):
 *   node scripts/gen-template-sources.mjs
 *   node scripts/gen-template-sources.mjs src/components/templates     # otra ruta
 *
 * Ejecútalo de nuevo cada vez que edites una plantilla.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const dir = resolve(process.argv[2] ?? "components/templates");
const sources = {};

for (const entry of readdirSync(dir).sort()) {
  const folder = join(dir, entry);
  if (!statSync(folder).isDirectory()) continue;
  const files = readdirSync(folder)
    .filter((f) => /\.(tsx|ts|css)$/.test(f))
    .sort((a, b) => Number(/\.css$/.test(a)) - Number(/\.css$/.test(b)) || a.localeCompare(b));
  if (files.length === 0) continue;
  sources[entry] = Object.fromEntries(files.map((f) => [f, readFileSync(join(folder, f), "utf8").replace(/\r\n/g, "\n")]));
}

const out = `// AUTO-GENERADO por scripts/gen-template-sources.mjs — no lo edites a mano.
// Contiene el código de cada plantilla como texto (para mostrarlo, copiarlo y descargarlo en .zip).

export const templateSources: Record<string, Record<string, string>> = ${JSON.stringify(sources, null, 2)};
`;

writeFileSync(join(dir, "sources.generated.ts"), out);
const total = Object.values(sources).reduce((n, f) => n + Object.keys(f).length, 0);
console.log(`✔ ${Object.keys(sources).length} plantillas, ${total} archivos → ${join(dir, "sources.generated.ts")}`);

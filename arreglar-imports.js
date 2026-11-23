const fs = require("fs");
const path = require("path");

const base = path.join(__dirname, "src");
const archivos = ["brand-icon.tsx", "index.ts"];
const rxImport = /^import (\w+) from "(\.\/brand-icons\/[^/"]+)\/([^"]+)";/;
const rxExport = /^export \{ default as (\w+) \} from "(\.\/brand-icons\/[^/"]+)\/([^"]+)";/;

let total = 0;
for (const nombre of archivos) {
  const ruta = path.join(base, nombre);
  const lineas = fs.readFileSync(ruta, "utf8").split("\n");
  const nuevas = lineas.map((l) => {
    const fin = l.endsWith("\r") ? "\r" : "";
    const t = l.replace(/\r$/, "");
    let m = t.match(rxImport);
    if (m && !fs.existsSync(path.join(base, m[2], m[3] + ".tsx"))) {
      total++;
      return `import { ${m[1]} } from "${m[2]}/${m[1]}";` + fin;
    }
    m = t.match(rxExport);
    if (m && !fs.existsSync(path.join(base, m[2], m[3] + ".tsx"))) {
      total++;
      return `export { ${m[1]} } from "${m[2]}/${m[1]}";` + fin;
    }
    return l;
  });
  fs.writeFileSync(ruta, nuevas.join("\n"));
}
console.log("Líneas corregidas:", total);
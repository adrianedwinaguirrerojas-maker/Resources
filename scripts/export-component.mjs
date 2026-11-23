#!/usr/bin/env node
/**
 * export-component.mjs
 * ---------------------------------------------------------------
 * Empaqueta TODO lo relacionado con un componente (o varios) en un
 * ZIP listo para compartir con contribuyentes:
 *
 *   <nombre>.zip
 *   ├── README.md   (generado automáticamente)
 *   ├── src/        código fuente de la librería (solo lo necesario)
 *   └── app/        páginas de la web donde se ve (solo lo necesario)
 *
 * Los archivos se copian TAL CUAL (byte a byte, misma ruta relativa).
 * Única excepción: src/index.ts se regenera con solo los exports
 * de lo exportado, para que la librería compile por sí sola.
 *
 * Uso:   npm run export backgrounds
 *        npm run export -- --list
 * Sin dependencias externas (solo Node 18+).
 * ---------------------------------------------------------------
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { builtinModules } from 'node:module';
import { fileURLToPath } from 'node:url';
import { components, shell, settings } from './components.config.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/* ============================== utilidades ============================== */

const c = {
  b: (s) => `\x1b[1m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
  g: (s) => `\x1b[32m${s}\x1b[0m`,
  y: (s) => `\x1b[33m${s}\x1b[0m`,
  r: (s) => `\x1b[31m${s}\x1b[0m`,
  cy: (s) => `\x1b[36m${s}\x1b[0m`,
};
const die = (msg) => { console.error(c.r(`✖ ${msg}`)); process.exit(1); };
const toPosix = (p) => p.split(path.sep).join('/');
const fmtSize = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`;
const norm = (s) => s.trim().toLowerCase().replace(/[\s_]+/g, '-');

/* ============================== argumentos ============================== */

function parseArgs(argv) {
  const o = { names: [], list: false, all: false, out: null, root: null, shell: true, notes: false, dry: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    switch (a) {
      case '--list': case '-l': o.list = true; break;
      case '--all': o.all = true; break;
      case '--out': case '-o': o.out = argv[++i]; break;
      case '--root': o.root = argv[++i]; break;
      case '--no-shell': o.shell = false; break;
      case '--include-notes': o.notes = true; break;
      case '--dry-run': o.dry = true; break;
      case '--help': case '-h': o.help = true; break;
      default:
        if (a.startsWith('-')) die(`Opción desconocida: ${a}  (usa --help)`);
        o.names.push(a);
    }
  }
  return o;
}

function printHelp() {
  console.log(`
${c.b('export-component')} — empaqueta un componente (src + app + README) en un ZIP

${c.b('Uso')}
  npm run export <componente> [<otro> …]
  npm run export -- --list

${c.b('Ejemplos')}
  npm run export backgrounds
  npm run export loaders shaders          ${c.dim('# varios en un solo zip')}
  npm run export -- --all                 ${c.dim('# un zip por cada componente')}
  npm run export -- backgrounds --dry-run ${c.dim('# solo muestra qué incluiría')}

${c.b('Opciones')}  ${c.dim('(si usas npm, ponlas después de "--")')}
  -l, --list           Lista los componentes disponibles
      --all            Exporta cada componente en su propio zip
  -o, --out <dir>      Carpeta de salida (por defecto ./exports)
      --root <dir>     Raíz del proyecto (por defecto, la carpeta que contiene scripts/)
      --no-shell       No incluir layout/estilos globales de la web ni tsup.config.ts
      --include-notes  Incluir archivos .txt de notas (por defecto se omiten; LICENSE* siempre se incluye)
      --dry-run        No crea el zip, solo muestra el resultado
  -h, --help           Esta ayuda
`);
}

/* ============================ resolución de archivos ============================ */

const SCRIPT_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs']);
const TRY_EXTS = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css', '.json'];
const IGNORED_DIRS = new Set(['node_modules', 'dist', '.next', '.git']);
const IGNORED_FILES = new Set(['.DS_Store', 'Thumbs.db', 'desktop.ini']);
const BUILTINS = new Set(builtinModules);

function isIgnored(abs, ctx) {
  const rel = path.relative(ctx.root, abs);
  const segs = rel.split(path.sep);
  if (segs.some((s) => IGNORED_DIRS.has(s))) return true;
  const base = path.basename(abs);
  if (IGNORED_FILES.has(base)) return true;
  if (!ctx.notes && path.extname(base).toLowerCase() === '.txt' && !/^licen[sc]e/i.test(base)) return true;
  return false;
}

const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
const isDir = (p) => { try { return fs.statSync(p).isDirectory(); } catch { return false; } };

function walk(dir, ctx, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const abs = path.join(dir, e.name);
    if (e.isDirectory()) { if (!isIgnored(abs, ctx)) walk(abs, ctx, out); }
    else if (e.isFile() && !isIgnored(abs, ctx)) out.push(abs);
  }
  return out;
}

function resolveRelative(fromFile, spec) {
  const clean = spec.split('?')[0].split('#')[0];
  const base = path.resolve(path.dirname(fromFile), clean);
  const cands = [base, ...TRY_EXTS.map((e) => base + e), ...TRY_EXTS.map((e) => path.join(base, 'index' + e))];
  return cands.find(isFile) ?? null;
}

function extractSpecs(file, text) {
  const ext = path.extname(file).toLowerCase();
  const specs = new Set();
  if (ext === '.css') {
    for (const m of text.matchAll(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"]/g)) specs.add(m[1]);
  } else if (SCRIPT_EXTS.has(ext)) {
    for (const m of text.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\s*\(\s*)['"]([^'"]+)['"]/g)) specs.add(m[1]);
  }
  return specs;
}

function packageName(spec) {
  if (spec.startsWith('node:')) return null;
  const parts = spec.split('/');
  const name = spec.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0];
  if (!/^(@[a-z0-9._~-]+\/)?[a-z0-9._~-]+$/i.test(name)) return null;
  return BUILTINS.has(name) ? null : name;
}

/* ============================ recolección ============================ */

/**
 * Parte de los archivos "semilla" y sigue los imports relativos
 * (de forma transitiva) para sumar todo lo que realmente se necesita.
 */
function collect(seedAbsPaths, ctx) {
  const files = new Set();
  const queue = [];
  const external = new Map();     // paquete npm -> Set(archivos que lo usan)
  const unresolved = [];          // imports relativos que no se encontraron
  const outside = new Set();      // dependencias fuera de src/ y app/
  const missingSeeds = [];

  const add = (abs) => {
    if (files.has(abs) || isIgnored(abs, ctx)) return;
    const rel = path.relative(ctx.root, abs);
    const top = rel.split(path.sep)[0];
    if (top !== settings.srcDirName && top !== settings.appDirName) { outside.add(toPosix(rel)); return; }
    files.add(abs);
    queue.push(abs);
  };

  for (const s of seedAbsPaths) {
    if (isDir(s)) walk(s, ctx).forEach(add);
    else if (isFile(s)) add(s);
    else missingSeeds.push(toPosix(path.relative(ctx.root, s)));
  }

  while (queue.length) {
    const file = queue.pop();
    const ext = path.extname(file).toLowerCase();
    if (ext !== '.css' && !SCRIPT_EXTS.has(ext)) continue;
    let text;
    try { text = fs.readFileSync(file, 'utf8'); } catch { continue; }
    for (const spec of extractSpecs(file, text)) {
      if (spec.startsWith('.')) {
        const target = resolveRelative(file, spec);
        if (target) add(target);
        else unresolved.push({ from: toPosix(path.relative(ctx.root, file)), spec });
      } else {
        const pkg = packageName(spec);
        if (!pkg) continue;
        if (!external.has(pkg)) external.set(pkg, new Set());
        external.get(pkg).add(toPosix(path.relative(ctx.root, file)));
      }
    }
  }
  return { files, external, unresolved, outside, missingSeeds };
}

/* ============================ index.ts filtrado ============================ */

/**
 * Toma src/index.ts y conserva SOLO las sentencias import/export cuyo
 * destino está incluido en el paquete. Cada sentencia se copia literal.
 */
function buildFilteredIndex(ctx, fileSet, titles) {
  const indexAbs = path.join(ctx.srcDir, 'index.ts');
  if (!isFile(indexAbs) || fileSet.has(indexAbs)) return null;
  const text = fs.readFileSync(indexAbs, 'utf8').replace(/\r\n/g, '\n');
  const re = /^(?:import\s*['"]([^'"]+)['"]|(?:import|export)\b[^'";]*?\bfrom\s*['"]([^'"]+)['"])[ \t]*;?/gm;
  const kept = [];
  for (const m of text.matchAll(re)) {
    const spec = m[1] ?? m[2];
    if (!spec.startsWith('.')) continue;
    const target = resolveRelative(indexAbs, spec);
    if (target && fileSet.has(target)) kept.push(m[0].trimEnd());
  }
  if (!kept.length) return null;
  const header = [
    '// ARCHIVO GENERADO por scripts/export-component.mjs',
    `// Contiene solo los import/export de: ${titles.join(', ')}.`,
    '// El resto de sentencias del index.ts original se omitieron a propósito.',
    '',
  ].join('\n');
  return Buffer.from(header + '\n' + kept.join('\n') + '\n', 'utf8');
}

/* ============================ ZIP (sin dependencias) ============================ */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let v = n;
    for (let k = 0; k < 8; k++) v = v & 1 ? 0xedb88320 ^ (v >>> 1) : v >>> 1;
    t[n] = v >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(d) {
  const year = Math.max(d.getFullYear(), 1980);
  const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const date = ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  return { time, date };
}

function makeZip(entries) {
  const chunks = [];
  const central = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, 'utf8');
    const raw = e.data;
    let method = 0;
    let body = raw;
    if (raw.length > 0) {
      const def = zlib.deflateRawSync(raw, { level: 9 });
      if (def.length < raw.length) { method = 8; body = def; }
    }
    const crc = crc32(raw);
    const { time, date } = dosDateTime(e.mtime ?? new Date());

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0x0800, 6);          // nombres en UTF-8
    lh.writeUInt16LE(method, 8);
    lh.writeUInt16LE(time, 10);
    lh.writeUInt16LE(date, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(body.length, 18);
    lh.writeUInt32LE(raw.length, 22);
    lh.writeUInt16LE(name.length, 26);
    lh.writeUInt16LE(0, 28);
    chunks.push(lh, name, body);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0x0800, 8);
    ch.writeUInt16LE(method, 10);
    ch.writeUInt16LE(time, 12);
    ch.writeUInt16LE(date, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(body.length, 20);
    ch.writeUInt32LE(raw.length, 24);
    ch.writeUInt16LE(name.length, 28);
    ch.writeUInt32LE(offset, 42);
    central.push(ch, name);

    offset += lh.length + name.length + body.length;
  }
  const cdSize = central.reduce((n, b) => n + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cdSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, ...central, end]);
}

/* ============================ README automático ============================ */

function renderTree(paths, maxDepth = 3) {
  const lines = [];
  const rec = (list, depth, indent) => {
    const dirs = new Map();
    const direct = [];
    for (const segs of list) {
      if (segs.length === 1) direct.push(segs[0]);
      else { if (!dirs.has(segs[0])) dirs.set(segs[0], []); dirs.get(segs[0]).push(segs.slice(1)); }
    }
    for (const [name, sub] of [...dirs].sort((a, b) => a[0].localeCompare(b[0]))) {
      if (depth + 1 >= maxDepth) lines.push(`${indent}${name}/   (${sub.length} archivos)`);
      else { lines.push(`${indent}${name}/`); rec(sub, depth + 1, indent + '  '); }
    }
    if (direct.length > 12) lines.push(`${indent}… ${direct.length} archivos sueltos`);
    else direct.sort().forEach((f) => lines.push(`${indent}${f}`));
  };
  rec(paths.map((p) => p.split('/')), 0, '');
  return lines.join('\n');
}

function buildReadme(info) {
  const { titles, selected, srcPaths, appPaths, external, usesInternalPkg, unresolved, outside, missingSeeds,
          generatedIndex, shellOn, notesOn, keywordNames, cmd, date } = info;
  const nSrc = srcPaths.length, nApp = appPaths.length;
  const L = [];
  L.push(`# ${titles.join(' + ')} — paquete para contribuyentes`);
  L.push('');
  L.push(`> Generado automáticamente el ${date} con \`${cmd}\`.`);
  L.push('> Contiene **solo** los archivos relacionados con este componente, con la misma ruta y contenido que en el proyecto original.');
  L.push('');
  L.push('## 1. ¿Qué contiene?');
  L.push('');
  L.push('| Componente | Dónde se ve en la web | Descripción |');
  L.push('|---|---|---|');
  for (const s of selected) L.push(`| **${s.title}** | ${s.route ? `\`${s.route}\`${s.menu && !s.menu.startsWith('(') ? ` (menú «${s.menu}»)` : ''}` : '—'} | ${s.description} |`);
  L.push('');
  L.push('```');
  L.push('.');
  L.push('├── README.md        ← este archivo');
  L.push(`├── src/             ← código fuente de la librería (${nSrc} archivos)`);
  L.push(`└── app/             ← páginas de la web donde se visualiza (${nApp} archivos)`);
  L.push('```');
  L.push('');
  L.push('### Árbol resumido');
  L.push('');
  L.push('```');
  L.push('src/');
  L.push(renderTree(srcPaths.map((p) => p.replace(/^src\//, '')), 3).replace(/^/gm, '  '));
  L.push('app/');
  L.push(renderTree(appPaths.map((p) => p.replace(/^app\//, '')), 3).replace(/^/gm, '  '));
  L.push('```');
  L.push('');
  L.push('## 2. ¿Cómo funciona?');
  L.push('');
  L.push('El proyecto original tiene dos partes que trabajan juntas:');
  L.push('');
  L.push('1. **`src/` — la librería.** Aquí vive el código de los componentes (React/TypeScript), sus catálogos, estilos y documentación.');
  if (generatedIndex) L.push('   `src/index.ts` es el punto de entrada: expone solo los componentes de este paquete. (Se **regenera** al exportar: el original tiene los exports de todas las familias).');
  L.push('   Se compila con **tsup** (`src/tsup.config.ts`) y produce `dist/index.js` y `dist/index.css`.');
  L.push(`2. **\`app/\` — la web (Next.js, App Router).** Cada carpeta \`pagina-N\` es una página que importa la librería ya compilada${usesInternalPkg ? ` desde el paquete \`${settings.internalPackage}\`` : ''} y su CSS (\`${settings.internalPackage}/dist/index.css\`) para mostrar una galería con búsqueda, filtros y documentación de cada pieza.`);
  L.push('');
  L.push('Por eso, **si cambias algo en `src/` tienes que volver a compilar la librería** para verlo en la web.');
  L.push('');
  L.push('## 3. Cómo probarlo');
  L.push('');
  L.push('1. Copia las carpetas `src/` y `app/` de este zip sobre tu copia del proyecto (mismas rutas; reemplaza los archivos).');
  L.push('2. Instala las dependencias (ver sección 4).');
  L.push('3. Compila la librería:');
  L.push('   ```bash');
  L.push('   npx tsup');
  L.push('   ```');
  L.push(`4. Asegúrate de que la web resuelve el paquete \`${settings.internalPackage}\` hacia esa librería compilada (\`npm link\`, workspace o dependencia local, como en el proyecto original).`);
  L.push('5. Levanta la web y abre la ruta del componente:');
  L.push('   ```bash');
  L.push('   npm run dev');
  L.push('   ```');
  const routes = selected.filter((s) => s.route).map((s) => `\`http://localhost:3000${s.route}\``);
  if (routes.length) L.push(`   → ${routes.join(' · ')}`);
  L.push('');
  L.push('## 4. Dependencias npm detectadas');
  L.push('');
  if (external.length) {
    L.push('Detectadas automáticamente a partir de los `import` (revisa versiones en el `package.json` del proyecto original):');
    L.push('');
    for (const p of external) L.push(`- \`${p}\``);
  } else L.push('_No se detectaron dependencias externas._');
  L.push('');
  L.push('## 5. Cómo contribuir');
  L.push('');
  L.push('- Edita los archivos **manteniendo la estructura de carpetas** (no muevas ni renombres rutas existentes).');
  L.push('- Si agregas un archivo nuevo, ponlo dentro de la carpeta del componente y expórtalo desde el `index.ts` de su subcarpeta.');
  L.push('- Al terminar, devuelve las carpetas `src/` y `app/` modificadas (o solo los archivos que cambiaste, con su ruta).');
  L.push('');
  L.push('## 6. Notas de este paquete');
  L.push('');
  if (generatedIndex) L.push('- `src/index.ts` está filtrado (ver sección 2); el resto de archivos son copia exacta.');
  if (shellOn) L.push('- Se incluyen `app/layout.tsx`, `app/globals.css`, `app/favicon.ico`, `src/tsup.config.ts` y `src/global.d.ts` para que la web se pueda abrir y la librería compilar.');
  else L.push('- Se exportó con `--no-shell`: no incluye layout/estilos globales ni la configuración de tsup.');
  if (!notesOn) L.push('- Los archivos `.txt` de notas internas se omitieron (los `LICENSE*` sí se conservan).');
  if (keywordNames.length) L.push(`- ⚠️ Búsqueda por palabra clave (no están en \`components.config.mjs\`): ${keywordNames.map((n) => `\`${n}\``).join(', ')}. Revisa que no falte nada.`);
  if (missingSeeds.length) L.push(`- ⚠️ Rutas de la configuración que no existen en el proyecto: ${missingSeeds.map((m) => `\`${m}\``).join(', ')}.`);
  if (outside.length) L.push(`- ⚠️ Dependencias fuera de \`src/\` y \`app/\` que NO se incluyeron: ${outside.slice(0, 10).map((m) => `\`${m}\``).join(', ')}${outside.length > 10 ? '…' : ''}.`);
  if (unresolved.length) {
    L.push(`- ⚠️ Imports relativos que no se pudieron resolver (suelen ser ejemplos de código dentro de textos): ${unresolved.length}.`);
    for (const u of unresolved.slice(0, 8)) L.push(`  - \`${u.from}\` → \`${u.spec}\``);
    if (unresolved.length > 8) L.push(`  - … y ${unresolved.length - 8} más`);
  }
  L.push('');
  L.push('## 7. Volver a generar este paquete');
  L.push('');
  L.push('```bash');
  L.push(cmd);
  L.push('```');
  L.push('');
  return L.join('\n') + '\n';
}

/* ============================ búsqueda de familias ============================ */

function findFamily(name) {
  const n = norm(name);
  for (const [key, def] of Object.entries(components)) {
    if (norm(key) === n || (def.aliases ?? []).some((a) => norm(a) === n)) return key;
  }
  return null;
}

/* ============================ exportación ============================ */

function exportOne(names, opts, ctx) {
  const selected = [];
  const keywordNames = [];
  const seeds = [];

  for (const name of names) {
    const key = findFamily(name);
    if (key) {
      const def = components[key];
      selected.push({ key, ...def });
      def.src.forEach((p) => seeds.push(path.join(ctx.srcDir, p)));
      def.app.forEach((p) => seeds.push(path.join(ctx.appDir, p)));
    } else {
      // Modo de respaldo: cualquier archivo cuya ruta contenga la palabra.
      const needle = name.toLowerCase();
      const hits = [...walk(ctx.srcDir, ctx), ...walk(ctx.appDir, ctx)]
        .filter((f) => toPosix(path.relative(ctx.root, f)).toLowerCase().includes(needle));
      if (!hits.length) {
        const names = Object.keys(components).join(', ');
        die(`"${name}" no coincide con ningún componente ni con ninguna ruta.\n  Disponibles: ${names}\n  (usa --list para ver detalles)`);
      }
      keywordNames.push(name);
      hits.forEach((h) => seeds.push(h));
      selected.push({ key: name, title: name, route: null, description: 'Archivos cuya ruta contiene esta palabra (modo palabra clave).' });
    }
  }
  if (opts.shell) {
    shell.src.forEach((p) => seeds.push(path.join(ctx.srcDir, p)));
    shell.app.forEach((p) => seeds.push(path.join(ctx.appDir, p)));
  }

  const { files, external, unresolved, outside, missingSeeds } = collect(seeds, ctx);
  if (!files.size) die('No se encontró ningún archivo para exportar.');

  // Entradas del zip: archivos reales
  const entries = [...files]
    .map((abs) => ({ name: toPosix(path.relative(ctx.root, abs)), abs }))
    .sort((a, b) => a.name.localeCompare(b.name));

  // index.ts filtrado
  const idx = buildFilteredIndex(ctx, files, selected.map((s) => s.title));
  const generatedIndex = !!idx;
  const allPaths = entries.map((e) => e.name);
  if (generatedIndex) allPaths.push('src/index.ts');

  const srcPaths = allPaths.filter((p) => p.startsWith('src/')).sort();
  const appPaths = allPaths.filter((p) => p.startsWith('app/')).sort();

  const extNames = [...external.keys()].filter((p) => p !== settings.internalPackage).sort();
  const usesInternalPkg = external.has(settings.internalPackage);

  const zipName = (opts.zipName ?? names.map(norm).join('+')) + '.zip';
  const cmd = `npm run export ${names.join(' ')}${opts.shell ? '' : ' -- --no-shell'}`;
  const date = new Date().toISOString().slice(0, 10);

  const readme = buildReadme({
    titles: selected.map((s) => s.title), selected, srcPaths, appPaths, external: extNames, usesInternalPkg,
    unresolved, outside: [...outside], missingSeeds, generatedIndex, shellOn: opts.shell, notesOn: opts.notes,
    keywordNames, cmd, date,
  });

  const zipEntries = [
    { name: 'README.md', data: Buffer.from(readme, 'utf8'), mtime: new Date() },
    ...entries.map((e) => ({ name: e.name, data: fs.readFileSync(e.abs), mtime: fs.statSync(e.abs).mtime })),
  ];
  if (generatedIndex) zipEntries.push({ name: 'src/index.ts', data: idx, mtime: new Date() });
  zipEntries.sort((a, b) => (a.name === 'README.md' ? -1 : b.name === 'README.md' ? 1 : a.name.localeCompare(b.name)));

  const totalBytes = zipEntries.reduce((n, e) => n + e.data.length, 0);
  console.log(`\n${c.b('▸ ' + selected.map((s) => s.title).join(' + '))}`);
  console.log(`  src/  ${c.cy(String(srcPaths.length).padStart(5))} archivos`);
  console.log(`  app/  ${c.cy(String(appPaths.length).padStart(5))} archivos`);
  console.log(`  npm   ${extNames.length ? extNames.join(', ') : '—'}`);
  if (keywordNames.length) console.log(c.y(`  ⚠ modo palabra clave para: ${keywordNames.join(', ')}`));
  if (missingSeeds.length) console.log(c.y(`  ⚠ rutas de la config que no existen: ${missingSeeds.join(', ')}`));
  if (outside.size) console.log(c.y(`  ⚠ dependencias fuera de src/app no incluidas: ${[...outside].slice(0, 5).join(', ')}`));
  if (unresolved.length) console.log(c.dim(`  · ${unresolved.length} imports relativos sin resolver (ver README)`));

  if (opts.dry) {
    console.log(c.dim('\n  --dry-run: archivos que se incluirían:'));
    zipEntries.forEach((e) => console.log(c.dim('   ' + e.name)));
    return null;
  }

  fs.mkdirSync(ctx.outDir, { recursive: true });
  const outPath = path.join(ctx.outDir, zipName);
  const zip = makeZip(zipEntries);
  fs.writeFileSync(outPath, zip);
  console.log(c.g(`  ✔ ${path.relative(process.cwd(), outPath) || outPath}`) + c.dim(`  (${zipEntries.length} archivos, ${fmtSize(totalBytes)} → ${fmtSize(zip.length)})`));
  return outPath;
}

/* ============================ main ============================ */

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) return printHelp();

  const root = path.resolve(opts.root ?? path.join(__dirname, '..'));
  const ctx = {
    root,
    srcDir: path.join(root, settings.srcDirName),
    appDir: path.join(root, settings.appDirName),
    outDir: path.resolve(opts.out ?? path.join(root, 'exports')),
    notes: opts.notes,
  };
  if (!isDir(ctx.srcDir)) die(`No encuentro la carpeta "${settings.srcDirName}/" en ${root}. Usa --root <dir>.`);
  if (!isDir(ctx.appDir)) die(`No encuentro la carpeta "${settings.appDirName}/" en ${root}. Usa --root <dir>.`);

  if (opts.list) {
    console.log(`\n${c.b('Componentes disponibles')}  ${c.dim('(npm run export <nombre>)')}\n`);
    for (const [key, def] of Object.entries(components)) {
      const seeds = [...def.src.map((p) => path.join(ctx.srcDir, p)), ...def.app.map((p) => path.join(ctx.appDir, p))];
      const { files } = collect(seeds, ctx);
      console.log(`  ${c.g(key.padEnd(14))} ${def.description}`);
      console.log(c.dim(`  ${''.padEnd(14)} ${files.size} archivos · ${def.route ?? ''} · alias: ${(def.aliases ?? []).join(', ')}`));
    }
    console.log(c.dim('\n  Cualquier otra palabra se busca como texto dentro de las rutas de src/ y app/.\n'));
    return;
  }

  if (opts.all) {
    for (const key of Object.keys(components)) exportOne([key], opts, ctx);
    return console.log();
  }
  if (!opts.names.length) {
    printHelp();
    console.log(c.y('Indica al menos un componente, por ejemplo:  npm run export backgrounds\n'));
    return process.exit(1);
  }
  exportOne(opts.names, opts, ctx);
  console.log();
}

main();

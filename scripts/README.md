# export-component — empaquetar un componente para contribuyentes

Genera un ZIP con **solo** los archivos relacionados con un componente:

```
backgrounds.zip
├── README.md   (generado automáticamente: qué es, cómo funciona, cómo probarlo)
├── src/        código fuente de la librería (solo lo necesario)
└── app/        páginas de la web donde se visualiza (solo lo necesario)
```

Los archivos se copian tal cual (mismo contenido y misma ruta). Única excepción:
`src/index.ts` se regenera con solo los exports de lo exportado.

## Instalación (1 minuto)

1. Copia la carpeta `scripts/` a la raíz del proyecto (al lado de `src/` y `app/`).
2. En tu `package.json` agrega:

```json
"scripts": {
  "export": "node scripts/export-component.mjs",
  "export:list": "node scripts/export-component.mjs --list"
}
```

Requiere Node 18+. No necesita instalar nada más.

## Uso

```bash
npm run export:list                 # ver componentes disponibles
npm run export backgrounds          # -> exports/backgrounds.zip
npm run export loaders shaders      # varios en un solo zip
npm run export -- --all             # un zip por cada componente
npm run export -- backgrounds --dry-run   # solo muestra qué incluiría
```

Las opciones (las que empiezan con `--`) van después de `--` cuando usas npm.

| Opción | Qué hace |
|---|---|
| `--list`, `-l` | Lista los componentes |
| `--all` | Un zip por cada componente |
| `--out <dir>` | Carpeta de salida (por defecto `./exports`) |
| `--root <dir>` | Raíz del proyecto (por defecto, la carpeta que contiene `scripts/`) |
| `--no-shell` | Sin layout/estilos globales ni `tsup.config.ts` |
| `--include-notes` | Incluye los `.txt` de notas (se omiten por defecto; `LICENSE*` siempre se incluye) |
| `--dry-run` | No crea el zip |

Componentes incluidos: `backgrounds`, `loaders`, `shaders`, `icons`, `file-icons`,
`social-icons`, `brand-icons`, `flags`, `maps`, `ui`, `templates`
(también funcionan alias como `fondos`, `banderas`, `iconos`, `mapas`, `marcas`…).

## Cómo decide qué incluir

1. Parte de las rutas "semilla" de `components.config.mjs` (carpetas en `src/` y páginas en `app/`).
2. Sigue automáticamente los `import` relativos (y `@import` de CSS) de cada archivo, de forma
   transitiva, para sumar tipos, utilidades y estilos que falten.
3. Detecta los paquetes npm usados y los lista en el README del zip.
4. Si escribes algo que no es un componente de la config, busca esa palabra dentro de las
   rutas de `src/` y `app/` (modo palabra clave, con aviso).

## Agregar un componente nuevo

Edita `scripts/components.config.mjs` y añade una entrada:

```js
'mi-componente': {
  title: 'Mi componente',
  aliases: ['mio'],
  route: '/pagina-15',
  description: 'Qué es.',
  src: ['mi-componente', 'MiComponenteDocumentation.tsx', 'styles/miComponente.css'],
  app: ['pagina-15'],
},
```

No hace falta listar dependencias: se detectan solas.

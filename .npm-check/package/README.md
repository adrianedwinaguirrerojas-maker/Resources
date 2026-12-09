# Resources (`page` v1.0.0)

Librería de componentes y recursos visuales para React (`page`), acompañada de una aplicación web de galería y documentación construida en Next.js.

## Catálogo de Recursos Incluidos

La librería organiza sus componentes en **11 familias** principales, cada una con su propia ruta de visualización y documentación dentro de la aplicación web:

| Familia | Ruta Web | Menú en Sidebar | Descripción |
| :--- | :--- | :--- | :--- |
| **Backgrounds** | `/pagina-14` | Backgrounds | Fondos animados WebGL (`fluid`, `lines`, `points`) y galería. |
| **Loaders** | `/pagina-13` | Upload | Pantallas de carga de 0 a 100 % (`fluid`, `energy`, `pattern`). |
| **Image Filters (Shaders)** | `/pagina-12` | Image Filters | Shaders WebGL (`color`, `blur`, `distortion`) y galería. |
| **Maps (World)** | `/pagina-11` | World | Mapas del mundo, regiones y globos basados en `react-simple-maps` y `d3-geo`. |
| **Brand Icons** | `/pagina-10` | Brands | Logotipos de marcas por categoría (automotriz, IA, pagos, desarrollo, software, etc.). |
| **Social Media Icons** | `/pagina-9` | Social Media Icons | Íconos de redes sociales y plataformas de mensajería. |
| **Web Templates** | `/pagina-7` | HTML, CSS and JavaScript Pages | 6 plantillas web completas en React + CSS + GSAP (`noir`, `nova`, `verdant`, `magnus`, `studio`, `monochrome`). |
| **Flags** | `/pagina-5` | Flags | Banderas SVG en formatos `1x1` y `4x3` organizadas por continente, con `SvgWrapper` y `AnimatedSvg`. |
| **File Icons** | `/pagina-4` | File Icons | 62 íconos de tipos de archivo (`documents`, `spreadsheets`, `code`, `media`, `archives`, etc.). |
| **Icons** | `/pagina-3` | Icons | Íconos de interfaz estáticos y animados. |
| **UI Components** | `/pagina-2` | Components | Componentes de interfaz (botones, selectores, campos, tablas, calendario) y sistema de temas CSS. |

*(Adicionalmente, la ruta `/pagina-1` enlaza a la sección de GitHub del proyecto).*

---

## Estructura del Proyecto

```text
├── src/                        # Código fuente de la librería de componentes
│   ├── index.ts                # Punto de entrada principal (exporta toda la librería)
│   ├── Flags/                  # Banderas SVG (1x1 y 4x3)
│   ├── backgrounds/            # Fondos WebGL (fluid/, lines/, points/)
│   ├── brand-icons/            # Logotipos de marcas por categoría
│   ├── components/             # loaders/, shaders/, templates/, ui/, button/, select/
│   ├── file-icons/             # 62 íconos de tipos de archivo
│   ├── icons/                  # Íconos de interfaz estáticos y animated/
│   ├── maps/                   # Componentes de mapas geográficos
│   ├── social-icons/           # Íconos de redes sociales
│   └── styles/                 # Hojas de estilo globales y por familia
├── app/                        # Aplicación web en Next.js (galería y documentación)
│   ├── page.tsx                # Landing page principal (temas Navy y Light)
│   ├── layout.tsx              # Layout raíz
│   ├── components/             # Sidebar, HeroScene, SmoothScroll, Logo, Art
│   └── pagina-1 ... pagina-14/ # Páginas de cada categoría del catálogo
├── public/                     # Recursos estáticos públicos (img.jpg)
├── scripts/                    # CLI para exportar componentes individuales
│   ├── export-component.mjs    # Empaquetador por familia con resolución de imports
│   └── components.config.mjs   # Configuración del catálogo exportable
├── package.json                # Configuración del paquete "page" v1.0.0
├── tsconfig.json               # Configuración de TypeScript
├── tsup.config.ts              # Configuración de compilación (ESM + CJS + d.ts)
└── arreglar-imports.js         # Utilidad para normalizar imports/exports de marcas

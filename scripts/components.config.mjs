/**
 * components.config.mjs
 * ---------------------------------------------------------------
 * Catálogo de "familias" de componentes que se pueden exportar.
 *
 * Cada familia dice DÓNDE están sus archivos "semilla":
 *   - src : rutas relativas a  <raíz>/src
 *   - app : rutas relativas a  <raíz>/app
 *
 * Una ruta puede ser una carpeta (se copia entera) o un archivo.
 * No hace falta listar TODO: el script además sigue los `import`
 * relativos de cada archivo y añade automáticamente las
 * dependencias (tipos, utilidades, CSS, etc.).
 *
 * ¿Agregaste una familia nueva? Añade una entrada aquí y listo.
 * ---------------------------------------------------------------
 */

export const components = {
  backgrounds: {
    title: 'Backgrounds',
    aliases: ['background', 'fondos', 'fondo'],
    menu: 'Backgrounds',
    route: '/pagina-14',
    description: 'Fondos animados WebGL (líneas, fluidos, puntos), galería y documentación.',
    src: [
      'backgrounds',
      'styles/background.css',
      'styles/backgroundDocumentation.css',
    ],
    app: ['pagina-14'],
  },

  loaders: {
    title: 'Loaders',
    aliases: ['loader', 'cargadores', 'pantallas-de-carga', 'carga'],
    menu: 'Upload',
    route: '/pagina-13',
    description: 'Pantallas de carga 0-100 % (fluid, energy, pattern), galería y documentación.',
    src: [
      'components/loaders',
      'Loader.tsx',
      'styles/loaderDocumentation.css',
    ],
    app: ['pagina-13'],
  },

  shaders: {
    title: 'Shaders',
    aliases: ['shader'],
    menu: '(pagina-12)',
    route: '/pagina-12',
    description: 'Shaders WebGL (color, blur, distortion), galería y documentación.',
    src: [
      'components/shaders',
      'ShaderGallery.tsx',
      'ShaderDocumentation.tsx',
      'styles/shaderDocumentation.css',
    ],
    app: ['pagina-12'],
  },

  icons: {
    title: 'Icons',
    aliases: ['icon', 'iconos', 'icono'],
    menu: 'Icons',
    route: '/pagina-3',
    description: 'Íconos de interfaz (con y sin animación), sección y documentación.',
    src: [
      'icons',
      'IconDocumentation.tsx',
      'IconsSection.tsx',
      'GlowSvg.tsx',
      'styles/iconAnimation.css',
      'styles/iconDocumentation.css',
      'styles/iconsSection.css',
    ],
    app: ['pagina-3'],
  },

  'file-icons': {
    title: 'File Icons',
    aliases: ['fileicons', 'file-icon', 'archivos'],
    menu: 'File Icons',
    route: '/pagina-4',
    description: 'Íconos de tipos de archivo (documentos, código, audio, video…).',
    src: [
      'file-icons',
      'file-icon.tsx',
      'FileIconDocumentation.tsx',
      'file-icon-documentation',
      'styles/fileIconDocumentation.css',
    ],
    app: ['pagina-4'],
  },

  'social-icons': {
    title: 'Social Media Icons',
    aliases: ['social', 'redes', 'redes-sociales', 'socialicons'],
    menu: 'Social Media Icons',
    route: '/pagina-9',
    description: 'Íconos de redes sociales y mensajería.',
    src: [
      'social-icons',
      'social-icon.tsx',
      'SocialIconDocumentation.tsx',
      'styles/socialIconDocumentation.css',
    ],
    app: ['pagina-9'],
  },

  'brand-icons': {
    title: 'Brands',
    aliases: ['brands', 'brand', 'marcas', 'brandicons'],
    menu: 'Brands',
    route: '/pagina-10',
    description: 'Logotipos de marcas por categoría (tecnología, pagos, IA, diseño…).',
    src: [
      'brand-icons',
      'brand-icon.tsx',
      'BrandIconDocumentation.tsx',
      'styles/brandIconDocumentation.css',
    ],
    app: ['pagina-10'],
  },

  flags: {
    title: 'Flags',
    aliases: ['flag', 'banderas', 'bandera'],
    menu: 'Flags',
    route: '/pagina-5',
    description: 'Banderas SVG (1x1 y 4x3) por continente, con SvgWrapper y documentación.',
    src: [
      'Flags',
      'SvgWrapper.tsx',
      'AnimatedSvg.tsx',
      'SvgDocumentation.tsx',
      'styles/styleD.css',
      'styles/svgWrapper.css',
    ],
    app: ['pagina-5'],
  },

  maps: {
    title: 'Maps',
    aliases: ['map', 'mapas', 'mapa', 'world', 'mundo'],
    menu: 'World',
    route: '/pagina-11',
    description: 'Mapas (mundo, regiones, globos) basados en react-simple-maps.',
    src: [
      'maps',
      'MapDocumentation.tsx',
      'WorldMapDocumentation.tsx',
      'styles/mapDocumentation.css',
    ],
    app: ['pagina-11'],
  },

  ui: {
    title: 'UI Components',
    aliases: ['components', 'componentes', 'interfaz'],
    menu: 'Components',
    route: '/pagina-2',
    description: 'Componentes de interfaz (botones, campos, tabla, calendario…) y su tema.',
    src: [
      'components/ui',
      'components/button',
      'components/select',
      'styles/theme.css',
      'styles/base.css',
      'styles/actions.css',
      'styles/selection.css',
      'styles/inputs.css',
      'styles/containers.css',
      'styles/navigation.css',
      'styles/feedback.css',
      'styles/data.css',
      'styles/layout.css',
    ],
    app: ['pagina-2'],
  },

  templates: {
    title: 'Web Templates',
    aliases: ['template', 'plantillas', 'plantilla'],
    menu: 'Web Templates',
    route: '/pagina-7',
    description: 'Plantillas web completas y su galería.',
    src: [
      'components/templates',
      'styles/theme.css',
      'styles/base.css',
    ],
    app: ['pagina-7'],
  },
};

/**
 * "Cascarón" de la web: lo mínimo para que las páginas de app/ se
 * puedan abrir (layout + estilos globales). Se añade siempre salvo
 * que se use --no-shell.  El Sidebar ya entra solo porque cada
 * página lo importa.
 */
export const shell = {
  src: ['tsup.config.ts', 'global.d.ts'],
  app: ['layout.tsx', 'globals.css', 'favicon.ico'],
};

export const settings = {
  srcDirName: 'src',
  appDirName: 'app',
  /** Paquete interno: la librería compilada desde src/ que las páginas importan. */
  internalPackage: 'page',
};

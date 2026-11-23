export { default as TemplateGallery } from "./TemplateGallery";
export { default as TemplateViewer } from "./TemplateViewer";
export { templateCatalog, installCommand, pageExample, zipEntriesFor, zipEntriesForAll } from "./catalog";
export type { TemplateEntry, TemplateComponentProps } from "./catalog";
export { createZip, downloadBlob } from "./zip";
export type { ZipEntry } from "./zip";

// Las plantillas se cargan solo cuando se abren (lazy): importa la que quieras directamente, por ejemplo
//   import NoirTemplate from "./noir/NoirTemplate";

# File Icons

62 íconos de archivo, cada uno es un componente suelto (como `FlagAntarctica`).

## Carpetas
- `documents/` → .pdf, .doc, .docx, .txt, .rtf, .md, .odt, .epub
- `spreadsheets/` → .xls, .xlsx, .csv, .ods
- `presentations/` → .ppt, .pptx, .key, .odp
- `images/` → .png, .jpg, .jpeg, .gif, .svg, .webp, .bmp, .ico
- `audio/` → .mp3, .wav, .flac, .aac, .ogg
- `video/` → .mp4, .mov, .avi, .mkv, .webm
- `archives/` → .zip, .rar, .7z, .tar, .gz
- `code/` → .html, .css, .js, .ts, .jsx, .tsx, .json, .xml, .yaml, .py, .java, .php, .sh, .sql
- `design/` → .psd, .ai, .fig, .sketch
- `other/` → .ttf, .otf, .exe, .iso, .empty

## Cómo usarlos

Un ícono suelto:

```tsx
import FilePdf from "@/components/file-icons/documents/file-pdf";

<FilePdf className="size-12" />
```

Por tipo o por nombre de archivo (elige solo el ícono correcto):

```tsx
import { FileIcon } from "@/components/file-icons";

<FileIcon type="xlsx" className="size-12" />
<FileIcon fileName="informe-final.pdf" className="size-12" />
```

Para verlos todos juntos, usa `demo/file-icons-demo.tsx`.

## Nota
Copia la carpeta `file-icons` dentro de `components/` de tu proyecto Next.js.
Para cambiar el tamaño usa `className` (Tailwind) o `width` / `height`.

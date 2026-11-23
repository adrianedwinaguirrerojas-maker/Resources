"use client";

import FileIcon from "../../file-icon";

const groups: { title: string; types: string[] }[] = [
  { title: "Documentos", types: ["pdf", "doc", "docx", "txt", "rtf", "md", "odt", "epub"] },
  { title: "Hojas de cálculo", types: ["xls", "xlsx", "csv", "ods"] },
  { title: "Presentaciones", types: ["ppt", "pptx", "key", "odp"] },
  { title: "Imágenes", types: ["png", "jpg", "jpeg", "gif", "svg", "webp", "bmp", "ico"] },
  { title: "Audio", types: ["mp3", "wav", "flac", "aac", "ogg"] },
  { title: "Video", types: ["mp4", "mov", "avi", "mkv", "webm"] },
  { title: "Comprimidos", types: ["zip", "rar", "7z", "tar", "gz"] },
  { title: "Código", types: ["html", "css", "js", "ts", "jsx", "tsx", "json", "xml", "yaml", "py", "java", "php", "sh", "sql"] },
  { title: "Diseño", types: ["psd", "ai", "fig", "sketch"] },
  { title: "Otros", types: ["ttf", "otf", "exe", "iso", "empty"] },
];

export default function FileIconsDemo() {
  return (
    <div className="flex flex-col gap-8 p-6">
      {groups.map((group) => (
        <section key={group.title}>
          <h2 className="mb-3 text-lg font-semibold">{group.title}</h2>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-6 md:grid-cols-8">
            {group.types.map((type) => (
              <div key={type} className="flex flex-col items-center gap-1">
                <FileIcon type={type} className="size-12" />
                <span className="text-xs text-gray-500">.{type}</span>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

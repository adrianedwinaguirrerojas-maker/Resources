
"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from "react";
import gsap from "gsap";

import "./fileicons.css";
import Sidebar from "../components/Sidebar";
import "@resourcess/resources/dist/index.css";

import {
  FilePdf,
  FileDoc,
  FileDocx,
  FileTxt,
  FileRtf,
  FileMd,
  FileOdt,
  FileEpub,
  FileXls,
  FileXlsx,
  FileCsv,
  FileOds,
  FilePpt,
  FilePptx,
  FileKey,
  FileOdp,
  FilePng,
  FileJpg,
  FileJpeg,
  FileGif,
  FileSvg,
  FileWebp,
  FileBmp,
  FileIco,
  FileMp3,
  FileWav,
  FileFlac,
  FileAac,
  FileOgg,
  FileMp4,
  FileMov,
  FileAvi,
  FileMkv,
  FileWebm,
  FileZip,
  FileRar,
  File7z,
  FileTar,
  FileGz,
  FileHtml,
  FileCss,
  FileJs,
  FileTs,
  FileJsx,
  FileTsx,
  FileJson,
  FileXml,
  FileYaml,
  FilePy,
  FileJava,
  FilePhp,
  FileSh,
  FileSql,
  FilePsd,
  FileAi,
  FileFig,
  FileSketch,
  FileTtf,
  FileOtf,
  FileExe,
  FileIso,
  FileEmpty,
  FileIconDocumentation,
} from "@resourcess/resources";

type Category =
  | "Documentos"
  | "Hojas de cálculo"
  | "Presentaciones"
  | "Imágenes"
  | "Audio"
  | "Video"
  | "Comprimidos"
  | "Código"
  | "Diseño"
  | "Otros";

interface FileType {
  name: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  iconName: string;
}

const fileTypes: Record<Category, FileType[]> = {
  Documentos: [
    { name: ".pdf", icon: FilePdf, iconName: "FilePdf" },
    { name: ".doc", icon: FileDoc, iconName: "FileDoc" },
    { name: ".docx", icon: FileDocx, iconName: "FileDocx" },
    { name: ".txt", icon: FileTxt, iconName: "FileTxt" },
    { name: ".rtf", icon: FileRtf, iconName: "FileRtf" },
    { name: ".md", icon: FileMd, iconName: "FileMd" },
    { name: ".odt", icon: FileOdt, iconName: "FileOdt" },
    { name: ".epub", icon: FileEpub, iconName: "FileEpub" },
  ],

  "Hojas de cálculo": [
    { name: ".xls", icon: FileXls, iconName: "FileXls" },
    { name: ".xlsx", icon: FileXlsx, iconName: "FileXlsx" },
    { name: ".csv", icon: FileCsv, iconName: "FileCsv" },
    { name: ".ods", icon: FileOds, iconName: "FileOds" },
  ],

  Presentaciones: [
    { name: ".ppt", icon: FilePpt, iconName: "FilePpt" },
    { name: ".pptx", icon: FilePptx, iconName: "FilePptx" },
    { name: ".key", icon: FileKey, iconName: "FileKey" },
    { name: ".odp", icon: FileOdp, iconName: "FileOdp" },
  ],

  Imágenes: [
    { name: ".png", icon: FilePng, iconName: "FilePng" },
    { name: ".jpg", icon: FileJpg, iconName: "FileJpg" },
    { name: ".jpeg", icon: FileJpeg, iconName: "FileJpeg" },
    { name: ".gif", icon: FileGif, iconName: "FileGif" },
    { name: ".svg", icon: FileSvg, iconName: "FileSvg" },
    { name: ".webp", icon: FileWebp, iconName: "FileWebp" },
    { name: ".bmp", icon: FileBmp, iconName: "FileBmp" },
    { name: ".ico", icon: FileIco, iconName: "FileIco" },
  ],

  Audio: [
    { name: ".mp3", icon: FileMp3, iconName: "FileMp3" },
    { name: ".wav", icon: FileWav, iconName: "FileWav" },
    { name: ".flac", icon: FileFlac, iconName: "FileFlac" },
    { name: ".aac", icon: FileAac, iconName: "FileAac" },
    { name: ".ogg", icon: FileOgg, iconName: "FileOgg" },
  ],

  Video: [
    { name: ".mp4", icon: FileMp4, iconName: "FileMp4" },
    { name: ".mov", icon: FileMov, iconName: "FileMov" },
    { name: ".avi", icon: FileAvi, iconName: "FileAvi" },
    { name: ".mkv", icon: FileMkv, iconName: "FileMkv" },
    { name: ".webm", icon: FileWebm, iconName: "FileWebm" },
  ],

  Comprimidos: [
    { name: ".zip", icon: FileZip, iconName: "FileZip" },
    { name: ".rar", icon: FileRar, iconName: "FileRar" },
    { name: ".7z", icon: File7z, iconName: "File7z" },
    { name: ".tar", icon: FileTar, iconName: "FileTar" },
    { name: ".gz", icon: FileGz, iconName: "FileGz" },
  ],

  Código: [
    { name: ".html", icon: FileHtml, iconName: "FileHtml" },
    { name: ".css", icon: FileCss, iconName: "FileCss" },
    { name: ".js", icon: FileJs, iconName: "FileJs" },
    { name: ".ts", icon: FileTs, iconName: "FileTs" },
    { name: ".jsx", icon: FileJsx, iconName: "FileJsx" },
    { name: ".tsx", icon: FileTsx, iconName: "FileTsx" },
    { name: ".json", icon: FileJson, iconName: "FileJson" },
    { name: ".xml", icon: FileXml, iconName: "FileXml" },
    { name: ".yaml", icon: FileYaml, iconName: "FileYaml" },
    { name: ".py", icon: FilePy, iconName: "FilePy" },
    { name: ".java", icon: FileJava, iconName: "FileJava" },
    { name: ".php", icon: FilePhp, iconName: "FilePhp" },
    { name: ".sh", icon: FileSh, iconName: "FileSh" },
    { name: ".sql", icon: FileSql, iconName: "FileSql" },
  ],

  Diseño: [
    { name: ".psd", icon: FilePsd, iconName: "FilePsd" },
    { name: ".ai", icon: FileAi, iconName: "FileAi" },
    { name: ".fig", icon: FileFig, iconName: "FileFig" },
    { name: ".sketch", icon: FileSketch, iconName: "FileSketch" },
  ],

  Otros: [
    { name: ".ttf", icon: FileTtf, iconName: "FileTtf" },
    { name: ".otf", icon: FileOtf, iconName: "FileOtf" },
    { name: ".exe", icon: FileExe, iconName: "FileExe" },
    { name: ".iso", icon: FileIso, iconName: "FileIso" },
    { name: "Empty", icon: FileEmpty, iconName: "FileEmpty" },
  ],
};

const categories = Object.keys(fileTypes) as Category[];

export default function FileIconsPage() {
  const [category, setCategory] = useState<Category>("Documentos");
  const [selectedFile, setSelectedFile] = useState<FileType | null>(null);
  const [search, setSearch] = useState("");

  const contentRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  const filesOfCategory = fileTypes[category].filter((file) =>
    file.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  // Animación de entrada una sola vez.
  // No se repite al buscar ni cambiar de categoría.
  useEffect(() => {
    if (hasAnimated.current || !contentRef.current) return;

    hasAnimated.current = true;

    const context = gsap.context(() => {
      gsap.from(".fileicons-intro", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "all",
      });

      gsap.from(".fileicons-categories, .fileicons-search, .fileicons-grid", {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        delay: 0.12,
        ease: "power2.out",
        clearProps: "all",
      });
    }, contentRef);

    return () => context.revert();
  }, []);

  if (selectedFile) {
    return (
      <div className="layout fileicons-page">
        <Sidebar />

        <main className="content fileicons-content" ref={contentRef}>
          <div className="fileicons-detail-intro">
            <button
              type="button"
              className="fileicons-back"
              onClick={() => setSelectedFile(null)}
            >
              <span aria-hidden="true">←</span>
              Back to file icons
            </button>

            <span className="fileicons-eyebrow">FILE ICON LIBRARY</span>
            <h1>{selectedFile.name}</h1>
            <p>
              Customize the appearance and explore how to use this file icon
              in your project.
            </p>
          </div>

          <FileIconDocumentation
            icon={selectedFile.icon}
            iconName={selectedFile.iconName}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="layout fileicons-page">
      <Sidebar />

      <main className="content fileicons-content" ref={contentRef}>
        <header className="fileicons-intro">
          <span className="fileicons-eyebrow">PAGE / ICON LIBRARY</span>

          <h1>
            File <span>Icons.</span>
          </h1>

          <p>
            Explore file icons by category. Select any icon to preview it,
            customize its appearance, and view the usage examples.
          </p>

          <div className="fileicons-stats" aria-label="Library information">
            <div className="fileicons-stat">
              <strong>
                {Object.values(fileTypes).reduce(
                  (total, files) => total + files.length,
                  0,
                )}
              </strong>
              <span>File icons</span>
            </div>

            <div className="fileicons-stat">
              <strong>{categories.length}</strong>
              <span>Categories</span>
            </div>

            <div className="fileicons-stat">
              <strong>SVG</strong>
              <span>Vector format</span>
            </div>
          </div>
        </header>

        <section
          className="fileicons-library"
          aria-label="File icon collection"
        >
          <div className="fileicons-section-heading">
            <div>
              <span className="fileicons-eyebrow">BROWSE LIBRARY</span>
              <h2>Explore file types</h2>
            </div>

            <span className="fileicons-count">
              {filesOfCategory.length} items
            </span>
          </div>

          <div
            className="fileicons-categories"
            aria-label="File categories"
          >
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={category === item ? "active" : ""}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="fileicons-search">
            <span className="fileicons-search-icon" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </span>

            <input
              type="search"
              placeholder="Search file types, e.g. .pdf..."
              aria-label="Search file types"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                className="fileicons-clear"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                Clear
              </button>
            )}
          </div>

          <div className="fileicons-grid">
            {filesOfCategory.length === 0 ? (
              <div className="fileicons-empty">
                <span className="fileicons-empty-symbol">?</span>
                <h3>No icons found</h3>
                <p>
                  Try another search term or select a different category.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch("")}
                >
                  Clear search
                </button>
              </div>
            ) : (
              filesOfCategory.map((file) => {
                const Icon = file.icon;

                return (
                  <button
                    type="button"
                    key={file.name}
                    className="fileicons-card"
                    onClick={() => setSelectedFile(file)}
                    aria-label={`Open ${file.name} icon documentation`}
                  >
                    <span className="fileicons-card-index">
                      {file.iconName}
                    </span>

                    <span className="fileicons-card-icon">
                      <Icon
                        width={64}
                        height={64}
                        aria-hidden="true"
                      />
                    </span>

                    <span className="fileicons-card-footer">
                      <span className="fileicons-card-name">
                        {file.name}
                      </span>

                      <span
                        className="fileicons-card-arrow"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </section>

        <footer className="fileicons-footer">
          <span>PAGE — FILE ICONS</span>
          <span>Designed for developers.</span>
        </footer>
      </main>
    </div>
  );
}

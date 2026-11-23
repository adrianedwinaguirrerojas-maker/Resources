"use client";

import type { ComponentType, SVGProps } from "react";
import FilePdf from "./file-icons/documents/file-pdf";
import FileDoc from "./file-icons/documents/file-doc";
import FileDocx from "./file-icons/documents/file-docx";
import FileTxt from "./file-icons/documents/file-txt";
import FileRtf from "./file-icons/documents/file-rtf";
import FileMd from "./file-icons/documents/file-md";
import FileOdt from "./file-icons/documents/file-odt";
import FileEpub from "./file-icons/documents/file-epub";
import FileXls from "./file-icons/spreadsheets/file-xls";
import FileXlsx from "./file-icons/spreadsheets/file-xlsx";
import FileCsv from "./file-icons/spreadsheets/file-csv";
import FileOds from "./file-icons/spreadsheets/file-ods";
import FilePpt from "./file-icons/presentations/file-ppt";
import FilePptx from "./file-icons/presentations/file-pptx";
import FileKey from "./file-icons/presentations/file-key";
import FileOdp from "./file-icons/presentations/file-odp";
import FilePng from "./file-icons/images/file-png";
import FileJpg from "./file-icons/images/file-jpg";
import FileJpeg from "./file-icons/images/file-jpeg";
import FileGif from "./file-icons/images/file-gif";
import FileSvg from "./file-icons/images/file-svg";
import FileWebp from "./file-icons/images/file-webp";
import FileBmp from "./file-icons/images/file-bmp";
import FileIco from "./file-icons/images/file-ico";
import FileMp3 from "./file-icons/audio/file-mp3";
import FileWav from "./file-icons/audio/file-wav";
import FileFlac from "./file-icons/audio/file-flac";
import FileAac from "./file-icons/audio/file-aac";
import FileOgg from "./file-icons/audio/file-ogg";
import FileMp4 from "./file-icons/video/file-mp4";
import FileMov from "./file-icons/video/file-mov";
import FileAvi from "./file-icons/video/file-avi";
import FileMkv from "./file-icons/video/file-mkv";
import FileWebm from "./file-icons/video/file-webm";
import FileZip from "./file-icons/archives/file-zip";
import FileRar from "./file-icons/archives/file-rar";
import File7z from "./file-icons/archives/file-7z";
import FileTar from "./file-icons/archives/file-tar";
import FileGz from "./file-icons/archives/file-gz";
import FileHtml from "./file-icons/code/file-html";
import FileCss from "./file-icons/code/file-css";
import FileJs from "./file-icons/code/file-js";
import FileTs from "./file-icons/code/file-ts";
import FileJsx from "./file-icons/code/file-jsx";
import FileTsx from "./file-icons/code/file-tsx";
import FileJson from "./file-icons/code/file-json";
import FileXml from "./file-icons/code/file-xml";
import FileYaml from "./file-icons/code/file-yaml";
import FilePy from "./file-icons/code/file-py";
import FileJava from "./file-icons/code/file-java";
import FilePhp from "./file-icons/code/file-php";
import FileSh from "./file-icons/code/file-sh";
import FileSql from "./file-icons/code/file-sql";
import FilePsd from "./file-icons/design/file-psd";
import FileAi from "./file-icons/design/file-ai";
import FileFig from "./file-icons/design/file-fig";
import FileSketch from "./file-icons/design/file-sketch";
import FileTtf from "./file-icons/other/file-ttf";
import FileOtf from "./file-icons/other/file-otf";
import FileExe from "./file-icons/other/file-exe";
import FileIso from "./file-icons/other/file-iso";
import FileEmpty from "./file-icons/other/file-empty";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const icons: Record<string, IconComponent> = {
  "pdf": FilePdf,
  "doc": FileDoc,
  "docx": FileDocx,
  "txt": FileTxt,
  "rtf": FileRtf,
  "md": FileMd,
  "odt": FileOdt,
  "epub": FileEpub,
  "xls": FileXls,
  "xlsx": FileXlsx,
  "csv": FileCsv,
  "ods": FileOds,
  "ppt": FilePpt,
  "pptx": FilePptx,
  "key": FileKey,
  "odp": FileOdp,
  "png": FilePng,
  "jpg": FileJpg,
  "jpeg": FileJpeg,
  "gif": FileGif,
  "svg": FileSvg,
  "webp": FileWebp,
  "bmp": FileBmp,
  "ico": FileIco,
  "mp3": FileMp3,
  "wav": FileWav,
  "flac": FileFlac,
  "aac": FileAac,
  "ogg": FileOgg,
  "mp4": FileMp4,
  "mov": FileMov,
  "avi": FileAvi,
  "mkv": FileMkv,
  "webm": FileWebm,
  "zip": FileZip,
  "rar": FileRar,
  "7z": File7z,
  "tar": FileTar,
  "gz": FileGz,
  "html": FileHtml,
  "css": FileCss,
  "js": FileJs,
  "ts": FileTs,
  "jsx": FileJsx,
  "tsx": FileTsx,
  "json": FileJson,
  "xml": FileXml,
  "yaml": FileYaml,
  "py": FilePy,
  "java": FileJava,
  "php": FilePhp,
  "sh": FileSh,
  "sql": FileSql,
  "psd": FilePsd,
  "ai": FileAi,
  "fig": FileFig,
  "sketch": FileSketch,
  "ttf": FileTtf,
  "otf": FileOtf,
  "exe": FileExe,
  "iso": FileIso,
  "empty": FileEmpty,
};

const aliases: Record<string, string> = {
  htm: "html", mjs: "js", cjs: "js", yml: "yaml", markdown: "md", text: "txt",
  tif: "bmp", tiff: "bmp", jfif: "jpg", tgz: "gz", "7zip": "7z", bash: "sh",
  m4a: "aac", mpeg: "mp4", wmv: "avi", rtfd: "rtf",
};

/** Devuelve el tipo ("pdf", "png", ...) a partir de un nombre de archivo como "informe.PDF". */
export function getFileIconType(fileName: string): string {
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";
  const clean = aliases[ext] ?? ext;
  return icons[clean] ? clean : "empty";
}

interface FileIconProps extends SVGProps<SVGSVGElement> {
  /** Tipo de archivo, por ejemplo "pdf" o "xlsx". */
  type?: string;
  /** Alternativa: el nombre del archivo, por ejemplo "foto.png". */
  fileName?: string;
}

export default function FileIcon({ type, fileName, ...props }: FileIconProps) {
  const key = type ? (aliases[type.toLowerCase()] ?? type.toLowerCase()) : fileName ? getFileIconType(fileName) : "empty";
  const Icon = icons[key] ?? icons.empty;
  return <Icon {...props} />;
}

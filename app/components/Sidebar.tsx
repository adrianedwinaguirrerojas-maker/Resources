"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  FaUpload,
  FaPalette,
  FaIcons,
  FaFileAlt,
  FaShareAlt,
  FaTrademark,
  FaFlag,
  FaGlobeAmericas,
  FaCube,
  FaLayerGroup,
  FaCode,
  FaWpforms,
  FaSlidersH,
  FaBookOpen,
  FaGithub,
} from "react-icons/fa";

import Logo from "./Logo";
import "./sidebar.css";
import { FaGift } from "react-icons/fa";
import { FaTag } from "react-icons/fa";

export default function Sidebar() {
  const pathname = usePathname();

  const paginas = [
    {
      nombre: "Upload",
      ruta: "/pagina-13",
      icono: FaUpload,
    },
    {
      nombre: "Backgrounds",
      ruta: "/pagina-14",
      icono: FaPalette,
    },
    {
      nombre: "Icons",
      ruta: "/pagina-3",
      icono: FaIcons,
    },
    {
      nombre: "File Icons",
      ruta: "/pagina-4",
      icono: FaFileAlt,
    },
    {
      nombre: "Social Media Icons",
      ruta: "/pagina-9",
      icono: FaShareAlt,
    },
    {
      nombre: "Brands",
      ruta: "/pagina-10",
      icono: FaTrademark,
    },
    {
      nombre: "Flags",
      ruta: "/pagina-5",
      icono: FaFlag,
    },
    {
      nombre: "World",
      ruta: "/pagina-11",
      icono: FaGlobeAmericas,
    },
    {
      nombre: "Components",
      ruta: "/pagina-2",
      icono: FaCube,
    },
    {
      nombre: "Web Templates",
      ruta: "/pagina-7",
      icono: FaCode,
    },
    {
      nombre: "Image Filters",
      ruta: "/pagina-12",
      icono: FaSlidersH,
    },
    {
      nombre: "Gift",
      ruta: "/pagina-15",
      icono: FaGift,
    },
    {
      nombre: "Version",
      ruta: "/pagina-16",
      icono: FaTag,
    },
    {
      nombre: "GitHub",
      ruta: "/pagina-1",
      icono: FaGithub,
    },
    
  ];

  return (
    <aside className="sidebar">
      <Link href="/" className="sidebar-brand" aria-label="Resources home">
        <Logo size={30} />
      </Link>

      <nav className="sidebar-nav">
        {paginas.map((pagina) => {
          const isActive =
            pathname === pagina.ruta ||
            (pathname === "/" && pagina.ruta === "/pagina-13");

          const Icono = pagina.icono;

          return (
            <Link
              key={pagina.ruta}
              href={pagina.ruta}
              className={isActive ? "sidebar-link active" : "sidebar-link"}
            >
              <Icono className="sidebar-icon" />

              <span>{pagina.nombre}</span>
            </Link>
          );
        })}
      </nav>

      <div>
        <Link href="/">Back to Home</Link>
      </div>
    </aside>
  );
}

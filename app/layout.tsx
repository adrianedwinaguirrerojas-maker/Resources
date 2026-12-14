import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

// Geist Mono eliminada: no se usaba y era una descarga extra.
// Si nada en globals.css ni en otras páginas usa Geist, borra también esta
// y mueve Montserrat aquí para cargar una sola fuente.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Resources — Everything you build with, in one place",
  description:
    "Free open source library of icons, flags, maps, backgrounds, components and more.",
  icons: {
    icon: "/icon.svg",
  },
};

// Se ejecuta antes del primer pintado: si el loader ya se vio en esta sesión,
// lo oculta desde el HTML (ver `.loaded .loader` en aurora.css).
const earlyScript = `try{if(sessionStorage.getItem("rs-loaded"))document.documentElement.classList.add("loaded")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: earlyScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
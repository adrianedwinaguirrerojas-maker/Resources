"use client";

import type { SVGProps } from "react";

export default function FileSketch(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img" aria-label="Archivo SKETCH" {...props}>
      <path d="M10 3h20l10 10v30a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="#D0D5DD" strokeWidth="1.5" />
      <path d="M30 3v8a2 2 0 0 0 2 2h8z" fill="#EAECF0" stroke="#D0D5DD" strokeWidth="1.5" strokeLinejoin="round" />
      <g fill="none" stroke="#98A2B3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8l5.5 8.5L21 22l-5.5-5.5z"/><circle cx="21" cy="16" r="1.2"/></g>
      <rect x="4" y="27" width="28" height="13" rx="3" fill="#F79009" />
      <text x="18" y="36.3" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="5.0" fontWeight="700" fill="#fff">SKETCH</text>
    </svg>
  );
}

"use client";

import type { SVGProps } from "react";

export default function FileJpeg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img" aria-label="Archivo JPEG" {...props}>
      <path d="M10 3h20l10 10v30a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="#D0D5DD" strokeWidth="1.5" />
      <path d="M30 3v8a2 2 0 0 0 2 2h8z" fill="#EAECF0" stroke="#D0D5DD" strokeWidth="1.5" strokeLinejoin="round" />
      <g fill="none" stroke="#98A2B3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="13" y="9" width="16" height="13" rx="2"/><circle cx="18" cy="13.5" r="1.4"/><path d="M13 19.5l4.5-3.5 3 2.5 3-3 5.5 4.5"/></g>
      <rect x="4" y="27" width="28" height="13" rx="4" fill="#2E90FA" />
      <text x="18" y="36.3" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="6.6" fontWeight="700" fill="#fff">JPEG</text>
    </svg>
  );
}

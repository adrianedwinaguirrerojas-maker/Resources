"use client";

import type { SVGProps } from "react";

export default function FileSql(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img" aria-label="Archivo SQL" {...props}>
      <path d="M10 3h20l10 10v30a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="#D0D5DD" strokeWidth="1.5" />
      <path d="M30 3v8a2 2 0 0 0 2 2h8z" fill="#EAECF0" stroke="#D0D5DD" strokeWidth="1.5" strokeLinejoin="round" />
      <g fill="none" stroke="#98A2B3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="21" cy="11.5" rx="7" ry="2.5"/><path d="M14 11.5v9c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-9M14 16c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5"/></g>
      <rect x="4" y="27" width="28" height="13" rx="1.5" fill="#0E7090" />
      <text x="18" y="36.3" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="7.5" fontWeight="700" fill="#fff">SQL</text>
    </svg>
  );
}

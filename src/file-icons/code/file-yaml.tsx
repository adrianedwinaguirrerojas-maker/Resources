"use client";

import type { SVGProps } from "react";

export default function FileYaml(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img" aria-label="Archivo YAML" {...props}>
      <path d="M10 3h20l10 10v30a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="#D0D5DD" strokeWidth="1.5" />
      <path d="M30 3v8a2 2 0 0 0 2 2h8z" fill="#EAECF0" stroke="#D0D5DD" strokeWidth="1.5" strokeLinejoin="round" />
      <g fill="none" stroke="#B42318" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 10l-5 6 5 6M25 10l5 6-5 6"/></g>
      <rect x="4" y="27" width="28" height="13" rx="1.5" fill="#B42318" />
      <text x="18" y="36.3" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="6.6" fontWeight="700" fill="#fff">YAML</text>
    </svg>
  );
}

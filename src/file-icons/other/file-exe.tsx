"use client";

import type { SVGProps } from "react";

export default function FileExe(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" role="img" aria-label="Archivo EXE" {...props}>
      <path d="M10 3h20l10 10v30a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" stroke="#D0D5DD" strokeWidth="1.5" />
      <path d="M30 3v8a2 2 0 0 0 2 2h8z" fill="#EAECF0" stroke="#D0D5DD" strokeWidth="1.5" strokeLinejoin="round" />
      <g fill="none" stroke="#98A2B3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="13" y="9" width="16" height="13" rx="2"/><path d="M13 13.5h16"/></g><circle cx="16" cy="11.3" r=".9" fill="#98A2B3"/><circle cx="19" cy="11.3" r=".9" fill="#98A2B3"/>
      <rect x="4" y="27" width="28" height="13" rx="2" fill="#475467" />
      <text x="18" y="36.3" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="7.5" fontWeight="700" fill="#fff">EXE</text>
    </svg>
  );
}

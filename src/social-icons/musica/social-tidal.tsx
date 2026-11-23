"use client";

import type { SVGProps } from "react";

export default function SocialTidal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Tidal"
      {...props}
    >
      <rect x="3" y="3" width="42" height="42" rx="13" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
      <path transform="translate(11.76 11.76) scale(1.02)" fill="#000000" d="M12.012 3.992L8.008 7.996 4.004 3.992 0 7.996 4.004 12l4.004-4.004L12.012 12l-4.004 4.004 4.004 4.004 4.004-4.004L12.012 12l4.004-4.004-4.004-4.004zM16.042 7.996l3.979-3.979L24 7.996l-3.979 3.979z" />
    </svg>
  );
}

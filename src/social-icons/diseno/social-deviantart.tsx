"use client";

import type { SVGProps } from "react";

export default function SocialDeviantArt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="DeviantArt"
      {...props}
    >
      <rect x="2" y="2" width="44" height="44" rx="9" fill="#05CC47" />
      <path transform="translate(12.0 12.0) scale(1.0)" fill="#FFFFFF" d="M19.207 4.794l.23-.43V0H15.07l-.436.44-2.058 3.925-.646.436H4.58v5.993h4.04l.36.436-4.175 7.98-.24.43V24H8.93l.436-.44 2.07-3.925.644-.436h7.35v-5.993h-4.05l-.36-.438 4.186-7.977z" />
    </svg>
  );
}

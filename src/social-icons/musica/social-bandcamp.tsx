"use client";

import type { SVGProps } from "react";

export default function SocialBandcamp(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Bandcamp"
      {...props}
    >
      <rect x="2" y="2" width="44" height="44" rx="22" fill="#408294" fillOpacity="0.14" />
      <path transform="translate(12.48 12.48) scale(0.96)" fill="#408294" d="M0 18.75l7.437-13.5H24l-7.438 13.5H0z" />
    </svg>
  );
}

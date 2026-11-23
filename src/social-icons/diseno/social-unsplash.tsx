"use client";

import type { SVGProps } from "react";

export default function SocialUnsplash(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Unsplash"
      {...props}
    >
      <rect x="2" y="2" width="44" height="44" rx="9" fill="#000000" fillOpacity="0.14" />
      <path transform="translate(12.48 12.48) scale(0.96)" fill="#000000" d="M7.5 6.75V0h9v6.75h-9zm9 3.75H24V24H0V10.5h7.5v6.75h9V10.5z" />
    </svg>
  );
}

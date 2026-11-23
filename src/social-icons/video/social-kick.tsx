"use client";

import type { SVGProps } from "react";

export default function SocialKick(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Kick"
      {...props}
    >
      <rect x="2" y="2" width="44" height="44" rx="22" fill="#53FC19" />
      <path transform="translate(12.96 12.96) scale(0.92)" fill="#111111" d="M1.333 0h8v5.333H12V2.667h2.667V0h8v8H20v2.667h-2.667v2.666H20V16h2.667v8h-8v-2.667H12v-2.666H9.333V24h-8Z" />
    </svg>
  );
}

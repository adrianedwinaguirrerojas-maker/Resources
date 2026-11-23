"use client";

import type { SVGProps } from "react";

export default function SocialTwitch(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Twitch"
      {...props}
    >
      <rect x="2" y="2" width="44" height="44" rx="22" fill="#9146FF" fillOpacity="0.14" />
      <path transform="translate(11.76 11.76) scale(1.02)" fill="#9146FF" d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
    </svg>
  );
}

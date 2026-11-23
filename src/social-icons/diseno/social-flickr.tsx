"use client";

import type { SVGProps } from "react";

export default function SocialFlickr(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Flickr"
      {...props}
    >
      <rect x="3" y="3" width="42" height="42" rx="8" fill="#FFFFFF" stroke="#0063DC" strokeWidth="2" />
      <path transform="translate(12.96 12.96) scale(0.92)" fill="#0063DC" d="M5.334 6.666C2.3884 6.666 0 9.055 0 12c0 2.9456 2.3884 5.334 5.334 5.334 2.9456 0 5.332-2.3884 5.332-5.334 0-2.945-2.3864-5.334-5.332-5.334zm13.332 0c-2.9456 0-5.332 2.389-5.332 5.334 0 2.9456 2.3864 5.334 5.332 5.334C21.6116 17.334 24 14.9456 24 12c0-2.945-2.3884-5.334-5.334-5.334Z" />
    </svg>
  );
}

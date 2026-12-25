import React from "react";

export function BrandMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="veil-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#323437" />
          <stop offset="1" stopColor="#1B1D20" />
        </linearGradient>
        <linearGradient id="veil-fg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D4D7DA" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1024" height="1024" rx="230" fill="url(#veil-bg)" />
      <g transform="translate(512 512) scale(0.92) translate(-512 -504)">
        <g transform="scale(5.333333) translate(-23.04 -10.56)" fill="url(#veil-fg)">
          <path d="M124.416 51.264L73.344 68.736V102.336C73.344 126.528 86.784 144 105.6 154.752L113.664 135.936C100.224 127.872 92.16 117.12 92.16 100.992V82.176L117.696 72.768L124.416 51.264Z" />
          <path d="M139.2 56.64L164.736 66.048V100.992C164.736 125.184 151.296 144 123.072 158.784L131.136 131.904C140.544 122.496 145.92 111.744 145.92 99.648V80.832L132.48 75.456L139.2 56.64Z" />
        </g>
      </g>
    </svg>
  );
}

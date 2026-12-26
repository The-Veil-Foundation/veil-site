"use client";

import React, { useEffect, useRef, useState } from "react";

interface DeviceMockupProps {
  src: string;
  alt: string;
  theme?: "dark" | "light";
}

interface StageImageProps {
  src: string;
  alt: string;
  theme?: "dark" | "light";
  aspectClass: string;
  roundedClass?: string;
  surfaceClass?: string;
  imgClass?: string;
}

export function StageImage({
  src,
  alt,
  theme = "dark",
  aspectClass,
  roundedClass = "",
  surfaceClass,
  imgClass = "block w-full h-full object-cover",
}: StageImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const isLoaded = loadedSrc === src;

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoadedSrc(src);
    }
  }, [src]);

  const bg =
    surfaceClass ?? (theme === "light" ? "bg-[#f4f5f8]" : "bg-[#0d0f14]");
  const ringTrack =
    theme === "light" ? "border-black/10" : "border-white/10";
  const ringArc =
    theme === "light" ? "border-t-black/60" : "border-t-white/75";

  return (
    <div className={`relative w-full overflow-hidden ${aspectClass} ${roundedClass} ${bg}`}>
      {!isLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span
            className={`h-6 w-6 rounded-full border-2 ${ringTrack} ${ringArc} animate-spin`}
          />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setLoadedSrc(src)}
        className={`${imgClass} transition-opacity duration-200 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

/**
 * Realistic Google Pixel 9 / 10 Pro hardware mockup:
 * - Matte aluminum rail with subtle metallic highlight
 * - Symmetrical ultra-thin display bezel
 * - Centered top punch-hole front camera lens
 * - Pixel signature right-side Power button above Volume rocker
 */
export function PixelMockup({ src, alt, theme = "dark" }: DeviceMockupProps) {
  const shadow =
    theme === "light"
      ? "0 32px 64px -18px rgba(0, 0, 0, 0.24), 0 8px 20px -6px rgba(0, 0, 0, 0.12)"
      : "0 36px 80px -18px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.06)";

  return (
    <div className="relative inline-block select-none" style={{ width: "min(292px, 78vw)" }}>
      {/* Pixel right-side hardware buttons: Power (top) + Volume rocker (below) */}
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-[128px] h-[36px] w-[3px] rounded-r-sm"
        style={{
          background: "linear-gradient(180deg, #52545c 0%, #2c2e34 50%, #484a52 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-[184px] h-[68px] w-[3px] rounded-r-sm"
        style={{
          background: "linear-gradient(180deg, #52545c 0%, #2c2e34 50%, #484a52 100%)",
        }}
      />

      {/* Outer Pixel metallic chassis */}
      <div
        className="relative rounded-[42px] p-[2.5px]"
        style={{
          background:
            "linear-gradient(145deg, #5e6068 0%, #2a2c32 28%, #1d1f24 65%, #4a4c54 100%)",
          boxShadow: shadow,
        }}
      >
        {/* Inner black glass bezel */}
        <div className="relative rounded-[39.5px] bg-[#0a0a0c] p-[8px]">
          {/* Subtle top speaker slit */}
          <div
            aria-hidden="true"
            className="absolute top-[3px] left-1/2 -translate-x-1/2 h-[2px] w-[38px] rounded-full bg-[#1c1d21]"
          />

          {/* Display viewport */}
          <div className="relative rounded-[32px] overflow-hidden bg-black">
            <StageImage
              src={src}
              alt={alt}
              theme={theme}
              aspectClass="aspect-[1080/2400]"
            />

            {/* Pixel centered punch-hole camera */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[10px] left-1/2 -translate-x-1/2 flex items-center justify-center h-[12px] w-[12px] rounded-full bg-[#070709] ring-1 ring-white/10"
            >
              <div
                className="h-[5px] w-[5px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, #2b3f6b 0%, #0d1324 55%, #000000 100%)",
                }}
              />
            </div>

            {/* Subtle glass edge sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/[0.06]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Realistic iPhone 17 Pro hardware mockup:
 * - Titanium frame with fine chamfered metallic rim
 * - Left: Action button + Volume Up / Volume Down
 * - Right: Side button + recessed Camera Control
 * - Authentic iPhone 17 Dynamic Island pill in the status bar center
 */
export function IPhone17Mockup({ src, alt, theme = "dark" }: DeviceMockupProps) {
  const shadow =
    theme === "light"
      ? "0 32px 64px -18px rgba(0, 0, 0, 0.24), 0 8px 20px -6px rgba(0, 0, 0, 0.12)"
      : "0 36px 80px -18px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.06)";

  return (
    <div className="relative inline-block select-none" style={{ width: "min(292px, 78vw)" }}>
      {/* Left side: Action button + Volume Up + Volume Down */}
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-[104px] h-[24px] w-[3px] rounded-l-sm"
        style={{
          background: "linear-gradient(180deg, #62646c 0%, #32343a 55%, #55575f 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-[146px] h-[44px] w-[3px] rounded-l-sm"
        style={{
          background: "linear-gradient(180deg, #62646c 0%, #32343a 55%, #55575f 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-[200px] h-[44px] w-[3px] rounded-l-sm"
        style={{
          background: "linear-gradient(180deg, #62646c 0%, #32343a 55%, #55575f 100%)",
        }}
      />

      {/* Right side: Power / Side button + Camera Control */}
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-[154px] h-[64px] w-[3px] rounded-r-sm"
        style={{
          background: "linear-gradient(180deg, #62646c 0%, #32343a 55%, #55575f 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-[2.5px] top-[348px] h-[46px] w-[2.5px] rounded-r-sm"
        style={{
          background: "linear-gradient(180deg, #4a4c54 0%, #26282d 50%, #44464e 100%)",
        }}
      />

      {/* Outer iPhone 17 Pro Titanium frame */}
      <div
        className="relative rounded-[48px] p-[2.5px]"
        style={{
          background:
            "linear-gradient(145deg, #74767e 0%, #34363c 25%, #202226 60%, #5a5c64 100%)",
          boxShadow: shadow,
        }}
      >
        {/* Ultra-thin Pro black border */}
        <div className="relative rounded-[45.5px] bg-[#060608] p-[7px]">
          {/* Display viewport */}
          <div className="relative rounded-[39px] overflow-hidden bg-black">
            <StageImage
              src={src}
              alt={alt}
              theme={theme}
              aspectClass="aspect-[1206/2622]"
            />

            {/* iPhone 17 Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[10px] left-1/2 -translate-x-1/2 flex items-center justify-end pr-[7px] h-[22px] w-[78px] rounded-full bg-[#050507] ring-1 ring-white/[0.06]"
            >
              <div
                className="h-[8px] w-[8px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 35% 35%, #2a3e6e 0%, #0d1428 55%, #000000 100%)",
                }}
              />
            </div>

            {/* Subtle inner OLED glass edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[39px] ring-1 ring-inset ring-white/[0.06]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

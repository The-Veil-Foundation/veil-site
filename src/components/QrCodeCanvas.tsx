"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrCodeCanvas({
  value,
  size = 184,
  label,
}: {
  value: string;
  size?: number;
  label?: string;
}) {
  const [svgDataUrl, setSvgDataUrl] = useState<string>("");

  useEffect(() => {
    let cancelled = false;
    if (!value) {
      setSvgDataUrl("");
      return;
    }
    QRCode.toDataURL(value, {
      width: size * 2,
      margin: 2,
      color: {
        dark: "#090a0c",
        light: "#ffffff",
      },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (!cancelled) setSvgDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setSvgDataUrl("");
      });
    return () => {
      cancelled = true;
    };
  }, [value, size]);

  if (!svgDataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className="rounded-xl bg-white/10 animate-pulse"
        aria-label={label || "QR code"}
      />
    );
  }

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div className="rounded-2xl bg-white p-2.5 shadow-sm border border-black/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={svgDataUrl}
          width={size}
          height={size}
          alt={label || "QR code"}
          className="block rounded-lg"
        />
      </div>
      {label ? <span className="text-xs text-[var(--fg-muted)]">{label}</span> : null}
    </div>
  );
}

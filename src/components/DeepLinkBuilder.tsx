"use client";

import React, { useMemo, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { useSite } from "./SiteProvider";
import { QrCodeCanvas } from "./QrCodeCanvas";

export function DeepLinkBuilder() {
  const { lang } = useSite();
  const [subUrl, setSubUrl] = useState("https://panel.example.com/sub/my-profile");
  const [copied, setCopied] = useState<"link" | "html" | null>(null);

  const deepLink = useMemo(() => {
    const trimmed = subUrl.trim();
    if (!trimmed) return "";
    if (/^(vless|vmess|trojan|ss|hysteria2|hy2|tuic|anytls|wireguard):\/\//i.test(trimmed)) {
      return trimmed;
    }
    return `veil://add/${trimmed}`;
  }, [subUrl]);

  const htmlSnippet = useMemo(() => {
    if (!deepLink) return "";
    return `<a href="${deepLink}">Open in Veil</a>`;
  }, [deepLink]);

  const copyText = async (text: string, kind: "link" | "html") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="veil-panel rounded-2xl p-5 sm:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="sub-url-input" className="block text-[13px] text-[var(--fg-muted)]">
              {lang === "ru"
                ? "URL подписки (https://...) или ссылка сервера (vless://, hysteria2://...)"
                : "Subscription URL (https://...) or server link (vless://, hysteria2://...)"}
            </label>
            <input
              id="sub-url-input"
              type="text"
              value={subUrl}
              onChange={(e) => setSubUrl(e.target.value)}
              placeholder="https://panel.example.com/sub/..."
              className="w-full rounded-lg bg-[var(--surface-2)] border border-[var(--border-strong)] px-3.5 py-2.5 font-mono text-[13px] text-[var(--fg)]"
            />
          </div>

          {deepLink ? (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12.5px] text-[var(--fg-muted)]">
                  <span>{lang === "ru" ? "Ссылка для Veil" : "Veil deep link"}</span>
                  <div className="flex items-center gap-3">
                    <a href={deepLink} className="inline-flex items-center gap-1 text-[var(--fg)] hover:opacity-75">
                      <span>{lang === "ru" ? "Открыть" : "Open"}</span>
                      <ExternalLink size={12} />
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(deepLink, "link")}
                      className="inline-flex items-center gap-1 text-[var(--fg)] hover:opacity-75 cursor-pointer"
                    >
                      {copied === "link" ? <Check size={12} /> : <Copy size={12} />}
                      <span>
                        {copied === "link"
                          ? lang === "ru"
                            ? "Скопировано"
                            : "Copied"
                          : lang === "ru"
                            ? "Копировать"
                            : "Copy"}
                      </span>
                    </button>
                  </div>
                </div>
                <code className="block rounded-lg veil-inset px-3.5 py-2.5 font-mono text-[12.5px] break-all">
                  {deepLink}
                </code>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[12.5px] text-[var(--fg-muted)]">
                  <span>{lang === "ru" ? "HTML для Remnawave / панели" : "HTML snippet (Remnawave / panel)"}</span>
                  <button
                    type="button"
                    onClick={() => copyText(htmlSnippet, "html")}
                    className="inline-flex items-center gap-1 text-[var(--fg)] hover:opacity-75 cursor-pointer"
                  >
                    {copied === "html" ? <Check size={12} /> : <Copy size={12} />}
                    <span>
                      {copied === "html"
                        ? lang === "ru"
                          ? "Скопировано"
                          : "Copied"
                        : lang === "ru"
                          ? "Копировать"
                          : "Copy"}
                    </span>
                  </button>
                </div>
                <code className="block rounded-lg veil-inset px-3.5 py-2.5 font-mono text-[12px] text-[var(--fg-muted)] break-all">
                  {htmlSnippet}
                </code>
              </div>
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-4 flex flex-col items-center justify-center lg:border-l lg:border-[var(--border)] lg:pl-6 py-2">
          {deepLink ? (
            <QrCodeCanvas
              value={deepLink}
              size={164}
              label={lang === "ru" ? "Сканировать в Veil" : "Scan inside Veil"}
            />
          ) : (
            <p className="text-[13px] text-[var(--fg-faint)]">
              {lang === "ru" ? "Введите ссылку" : "Enter a URL"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

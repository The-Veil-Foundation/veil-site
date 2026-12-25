"use client";

import React, { useMemo, useState } from "react";
import { useSite } from "./SiteProvider";
import {
  ROUTING_PRESETS,
  evaluateRoutingRules,
  type RoutingPreset,
  type RuleAction,
} from "@/lib/protocols";
import { t } from "@/lib/i18n";

const SAMPLE_TARGETS = [
  "gosuslugi.ru",
  "youtube.com",
  "doubleclick.net",
  "192.168.1.1",
  "sberbank.ru",
  "github.com",
  "baidu.com",
];

function ActionTag({ action, lang }: { action: RuleAction; lang: "en" | "ru" }) {
  if (action === "direct") {
    return (
      <span
        className="inline-block rounded px-2 py-0.5 text-[11px] font-mono font-medium"
        style={{ backgroundColor: "var(--ok-soft)", color: "var(--ok)" }}
      >
        {lang === "ru" ? "DIRECT" : "DIRECT"}
      </span>
    );
  }
  if (action === "block") {
    return (
      <span
        className="inline-block rounded px-2 py-0.5 text-[11px] font-mono font-medium"
        style={{ backgroundColor: "var(--danger-soft)", color: "var(--danger)" }}
      >
        BLOCK
      </span>
    );
  }
  return (
    <span className="inline-block rounded px-2 py-0.5 text-[11px] font-mono font-medium bg-[var(--surface-2)] text-[var(--fg)] border border-[var(--border-strong)]">
      PROXY
    </span>
  );
}

export function RoutingPlayground() {
  const { lang } = useSite();
  const [presetId, setPresetId] = useState<RoutingPreset["id"]>("bypass-ru");
  const [target, setTarget] = useState("gosuslugi.ru");
  const [adBlock, setAdBlock] = useState(true);

  const preset = useMemo(
    () => ROUTING_PRESETS.find((p) => p.id === presetId) ?? ROUTING_PRESETS[0],
    [presetId],
  );

  const result = useMemo(
    () => evaluateRoutingRules(target, preset.rules, adBlock),
    [target, preset.rules, adBlock],
  );

  return (
    <div className="veil-panel rounded-2xl overflow-hidden">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-1">
          {ROUTING_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={`px-2.5 py-1 rounded-md text-[12.5px] whitespace-nowrap transition-colors cursor-pointer ${
                presetId === p.id
                  ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-2)]"
              }`}
            >
              {t(p.label, lang)}
            </button>
          ))}
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={adBlock}
          onClick={() => setAdBlock((v) => !v)}
          className="inline-flex items-center gap-2.5 text-[12.5px] text-[var(--fg-muted)] hover:text-[var(--fg)] whitespace-nowrap shrink-0 cursor-pointer select-none transition-colors"
        >
          <span
            className={`relative inline-flex h-[18px] w-[32px] items-center rounded-full transition-colors ${
              adBlock ? "bg-[var(--fg)]" : "bg-[var(--surface-2)] border border-[var(--border-strong)]"
            }`}
          >
            <span
              className={`inline-block h-[12px] w-[12px] rounded-full transition-transform ${
                adBlock
                  ? "translate-x-[17px] bg-[var(--bg)]"
                  : "translate-x-[2px] bg-[var(--fg-muted)]"
              }`}
            />
          </span>
          <span>{lang === "ru" ? "Блокировать рекламу" : "Block ads"}</span>
        </button>
      </div>

      {/* Input row */}
      <div className="px-5 py-4 border-b border-[var(--border)] space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder={lang === "ru" ? "Домен или IP, например youtube.com" : "Domain or IP, e.g. youtube.com"}
            className="flex-1 rounded-lg bg-[var(--surface-2)] border border-[var(--border-strong)] px-3.5 py-2 font-mono text-[13.5px] text-[var(--fg)] placeholder:text-[var(--fg-faint)]"
          />
          <div className="flex items-center gap-2.5 text-[13px] shrink-0">
            <span className="text-[var(--fg-muted)]">
              {lang === "ru" ? "Результат:" : "Result:"}
            </span>
            <ActionTag action={result.matchedRule.action} lang={lang} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {SAMPLE_TARGETS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setTarget(sample)}
              className={`rounded px-2 py-0.5 font-mono text-[12px] transition-colors cursor-pointer ${
                target.trim().toLowerCase() === sample
                  ? "bg-[var(--surface-hover)] text-[var(--fg)]"
                  : "text-[var(--fg-faint)] hover:text-[var(--fg-muted)]"
              }`}
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      {/* Ordered rules list */}
      <div className="divide-y divide-[var(--border)]">
        {preset.rules.map((rule, idx) => {
          const isMatched = idx === result.matchedIndex;
          const isSkippedAds = rule.matcher === "geosite:category-ads-all" && !adBlock;
          return (
            <div
              key={rule.id}
              className={`flex items-center justify-between gap-4 px-5 py-3 text-[13.5px] transition-colors ${
                isMatched ? "bg-[var(--surface-2)]" : ""
              } ${isSkippedAds ? "opacity-35 line-through" : ""}`}
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono text-[11.5px] text-[var(--fg-faint)] w-4 shrink-0">
                  {idx + 1}
                </span>
                <span className={`font-mono text-[13px] truncate ${isMatched ? "text-[var(--fg)] font-medium" : "text-[var(--fg-muted)]"}`}>
                  {rule.matcher}
                </span>
                <span className="hidden sm:inline text-[12.5px] text-[var(--fg-faint)] truncate">
                  {t(rule.note, lang)}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {isMatched ? (
                  <span className="text-[11.5px] text-[var(--fg-muted)] hidden md:inline">
                    {lang === "ru" ? "совпало" : "matched"}
                  </span>
                ) : null}
                <ActionTag action={rule.action} lang={lang} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

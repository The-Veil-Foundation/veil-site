"use client";

import React, { useMemo, useState } from "react";
import { ArrowDownToLine, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { useSite } from "./SiteProvider";
import { formatBytes, type ChangelogEntry } from "@/lib/releases";
import type { Lang } from "@/lib/i18n";

type RepoFilter = "all" | "macos" | "android" | "core";

function formatReleaseDate(iso: string, lang: Lang): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(lang === "ru" ? "ru-RU" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

/**
 * Many veil-android releases contain both `### Русский` and `### English` sections.
 * Automatically pick the section matching the visitor's active language so the changelog
 * reads natively without duplicating both languages.
 */
function pickLocalizedBody(body: string, lang: Lang): string {
  if (!body) return "";
  const ruMatch = body.match(/(?:^|\n)#{2,3}\s+Русский\s*\n([\s\S]*?)(?=\n#{2,3}\s+English\b|$)/i);
  const enMatch = body.match(/(?:^|\n)#{2,3}\s+English\s*\n([\s\S]*?)(?=\n#{2,3}\s+Русский\b|$)/i);
  if (ruMatch && enMatch) {
    return (lang === "ru" ? ruMatch[1] : enMatch[1]).trim();
  }
  return body.trim();
}

type Block =
  | { kind: "heading"; text: string }
  | { kind: "bullet"; text: string }
  | { kind: "paragraph"; text: string };

function parseMarkdownBlocks(raw: string): Block[] {
  const lines = raw.split(/\r?\n/);
  const blocks: Block[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("<!--") || line === "---") continue;

    if (/^#{1,4}\s+/.test(line)) {
      blocks.push({ kind: "heading", text: line.replace(/^#{1,4}\s+/, "").trim() });
    } else if (/^[-*•]\s+/.test(line)) {
      blocks.push({ kind: "bullet", text: line.replace(/^[-*•]\s+/, "").trim() });
    } else {
      blocks.push({ kind: "paragraph", text: line });
    }
  }

  return blocks;
}

function renderInline(text: string): React.ReactNode[] {
  // Tokenize **bold**, `code`, [label](url), and bare https://... URLs
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^)]+\)|https?:\/\/[^\s)]+)/g;
  const parts = text.split(pattern);

  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[var(--fg)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="font-mono text-[12px] px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--fg)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const mdLink = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (mdLink) {
      return (
        <a
          key={i}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="veil-link"
        >
          {mdLink[1]}
        </a>
      );
    }
    if (/^https?:\/\//.test(part)) {
      const prMatch = part.match(/\/pull\/(\d+)$/);
      const cmpMatch = part.match(/\/compare\/(.+)$/);
      const label = prMatch
        ? `#${prMatch[1]}`
        : cmpMatch
          ? cmpMatch[1]
          : part.replace(/^https?:\/\//, "");
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="veil-link font-mono text-[12.5px]"
        >
          {label}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

const PREVIEW_BLOCK_LIMIT = 5;

export function ReleasesClient({ entries }: { entries: ChangelogEntry[] }) {
  const { lang } = useSite();
  const [filter, setFilter] = useState<RepoFilter>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(
    () => (filter === "all" ? entries : entries.filter((e) => e.repo === filter)),
    [entries, filter],
  );

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs: { id: RepoFilter; label: string }[] = [
    { id: "all", label: lang === "ru" ? "Все" : "All" },
    { id: "macos", label: "macOS" },
    { id: "android", label: "Android" },
    { id: "core", label: "veil-core" },
  ];

  return (
    <div className="veil-container py-14 sm:py-20 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <h1 className="text-[30px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.1]">
            {lang === "ru" ? "Релизы и чейнжлог" : "Releases & changelog"}
          </h1>
          <p className="text-[15.5px] text-[var(--fg-muted)] leading-relaxed">
            {lang === "ru"
              ? "Полная история изменений и прямые файлы сборок напрямую из GitHub Releases."
              : "Full release notes and direct binary downloads synced from GitHub Releases."}
          </p>
        </div>

        <div className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-md text-[13px] transition-colors cursor-pointer ${
                filter === tab.id
                  ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
        {filtered.map((entry, entryIdx) => {
          const localized = pickLocalizedBody(entry.body, lang);
          const blocks = parseMarkdownBlocks(localized);
          const isLatestOfView = entryIdx === 0;
          const isExpanded = expandedIds[entry.id] ?? isLatestOfView;
          const hasOverflow = blocks.length > PREVIEW_BLOCK_LIMIT;
          const visibleBlocks = isExpanded ? blocks : blocks.slice(0, PREVIEW_BLOCK_LIMIT);

          return (
            <article
              key={entry.id}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              <div className="lg:col-span-3 space-y-1.5">
                <div className="font-display text-[17px] font-semibold tracking-tight">
                  {entry.tag}
                </div>
                <div className="text-[13.5px] text-[var(--fg-muted)]">{entry.repoName}</div>
                {entry.publishedAt ? (
                  <time
                    dateTime={entry.publishedAt}
                    className="block font-mono text-[12px] text-[var(--fg-faint)]"
                  >
                    {formatReleaseDate(entry.publishedAt, lang)}
                  </time>
                ) : null}
                <div className="pt-1.5">
                  <a
                    href={entry.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12.5px] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  >
                    <span>{lang === "ru" ? "Открыть на GitHub" : "View on GitHub"}</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-9 space-y-5">
                {visibleBlocks.length > 0 ? (
                  <div className="space-y-2.5 text-[14.5px] text-[var(--fg-muted)] leading-relaxed">
                    {visibleBlocks.map((block, idx) => {
                      if (block.kind === "heading") {
                        return (
                          <div
                            key={idx}
                            className="pt-2 first:pt-0 font-semibold text-[var(--fg)] text-[14.5px]"
                          >
                            {block.text}
                          </div>
                        );
                      }
                      if (block.kind === "bullet") {
                        return (
                          <div key={idx} className="flex items-start gap-2.5">
                            <span className="text-[var(--fg-faint)] select-none mt-0.5">—</span>
                            <span className="min-w-0 break-words">{renderInline(block.text)}</span>
                          </div>
                        );
                      }
                      return (
                        <p key={idx} className="break-words">
                          {renderInline(block.text)}
                        </p>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[14px] text-[var(--fg-faint)]">
                    {lang === "ru"
                      ? "Подробности релиза доступны на GitHub."
                      : "Full release details available on GitHub."}
                  </p>
                )}

                {hasOverflow ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleExpand(entry.id)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--fg)] hover:opacity-75 transition-opacity cursor-pointer"
                    >
                      {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      <span>
                        {isExpanded
                          ? lang === "ru"
                            ? "Свернуть чейнжлог"
                            : "Collapse changelog"
                          : lang === "ru"
                            ? `Показать весь чейнжлог (ещё ${blocks.length - PREVIEW_BLOCK_LIMIT})`
                            : `Read full changelog (${blocks.length - PREVIEW_BLOCK_LIMIT} more)`}
                      </span>
                    </button>
                  </div>
                ) : null}

                {entry.assets.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {entry.assets.map((asset) => (
                      <a
                        key={asset.name}
                        href={asset.url}
                        className="inline-flex items-center gap-2 rounded-lg veil-panel hover:border-[var(--border-strong)] px-3 py-1.5 text-[12px] font-mono transition-colors"
                      >
                        <ArrowDownToLine size={12} />
                        <span>{asset.name}</span>
                        {asset.size > 0 ? (
                          <span className="text-[var(--fg-faint)]">
                            {formatBytes(asset.size, lang)}
                          </span>
                        ) : null}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

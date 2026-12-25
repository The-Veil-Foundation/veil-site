"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bus, Clock, MapPin } from "lucide-react";
import { useSite } from "./SiteProvider";

type Direction = "to-zapadnaya" | "to-bitumnoe";

const STOPS_TO_ZAPADNAYA = [
  "п. Битумное (Крымнефтесбыт)",
  "РКБ им. Семашко (новый медцентр)",
  "Канон",
  "Агроуниверситет (Аграрное)",
  "пгт Молодёжное",
  "ул. Мисхор",
  "Рыбацкая деревня",
  "Ашан",
  "Рынок «Привоз»",
  "пл. Московская",
  "пл. Куйбышева",
  "пл. Ленина",
  "к/т «Спутник»",
  "Новоромановка",
  "АС «Западная»",
];

// Schedule 06:10 – 19:55 (~30 min interval)
const DEPARTURES: Record<Direction, string[]> = {
  "to-zapadnaya": [
    "06:10", "06:40", "07:10", "07:40", "08:10", "08:40",
    "09:10", "09:40", "10:10", "10:40", "11:10", "11:40",
    "12:10", "12:40", "13:10", "13:40", "14:10", "14:40",
    "15:10", "15:40", "16:10", "16:40", "17:10", "17:40",
    "18:10", "18:40", "19:10", "19:40", "19:55",
  ],
  "to-bitumnoe": [
    "06:25", "06:55", "07:25", "07:55", "08:25", "08:55",
    "09:25", "09:55", "10:25", "10:55", "11:25", "11:55",
    "12:25", "12:55", "13:25", "13:55", "14:25", "14:55",
    "15:25", "15:55", "16:25", "16:55", "17:25", "17:55",
    "18:25", "18:55", "19:25", "19:55",
  ],
};

function getCrimeaMinutesNow(): { minutes: number; formatted: string } {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Europe/Simferopol",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const formatted = fmt.format(now);
  const [h, m] = formatted.split(":").map(Number);
  return { minutes: (h || 0) * 60 + (m || 0), formatted };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function Bus55Client() {
  const { lang } = useSite();
  const [direction, setDirection] = useState<Direction>("to-zapadnaya");
  const [crimeaTime, setCrimeaTime] = useState<{ minutes: number; formatted: string } | null>(null);

  useEffect(() => {
    setCrimeaTime(getCrimeaMinutesNow());
    const id = setInterval(() => setCrimeaTime(getCrimeaMinutesNow()), 30_000);
    return () => clearInterval(id);
  }, []);

  const times = DEPARTURES[direction];
  const stops = useMemo(
    () => (direction === "to-zapadnaya" ? STOPS_TO_ZAPADNAYA : [...STOPS_TO_ZAPADNAYA].reverse()),
    [direction]
  );

  const nextBus = useMemo(() => {
    if (!crimeaTime) return null;
    const found = times.find((t) => toMinutes(t) >= crimeaTime.minutes);
    if (found) {
      return { time: found, diffMin: toMinutes(found) - crimeaTime.minutes, tomorrow: false };
    }
    return {
      time: times[0],
      diffMin: 24 * 60 - crimeaTime.minutes + toMinutes(times[0]),
      tomorrow: true,
    };
  }, [crimeaTime, times]);

  return (
    <div className="veil-container py-14 sm:py-20 space-y-12 max-w-4xl">
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
        >
          <ArrowLeft size={14} />
          <span>{lang === "ru" ? "На главную" : "Back to home"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center justify-center px-3.5 py-1 rounded-xl bg-[var(--accent-bg)] text-[var(--accent-fg)] font-display font-bold text-[22px]">
            55
          </span>
          <h1 className="text-[30px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08]">
            {lang === "ru" ? "Автобус № 55 · Крым" : "Bus #55 · Crimea"}
          </h1>
        </div>

        <p className="text-[15.5px] text-[var(--fg-muted)] leading-relaxed">
          {lang === "ru"
            ? "Симферополь: п. Битумное (Крымнефтесбыт) ↔ АС «Западная». Ежедневно с 06:10 до 19:55, средний интервал — ~30 минут."
            : "Simferopol: Bitumnoe (Krymneftesbyt) ↔ Zapadnaya Bus Station. Daily 06:10 – 19:55, ~30 min interval."}
        </p>
      </div>

      {/* Live status + direction toggle */}
      <div className="veil-panel rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] self-start">
            <button
              type="button"
              onClick={() => setDirection("to-zapadnaya")}
              className={`px-3.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                direction === "to-zapadnaya"
                  ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {lang === "ru" ? "Битумное → АС «Западная»" : "Bitumnoe → Zapadnaya"}
            </button>
            <button
              type="button"
              onClick={() => setDirection("to-bitumnoe")}
              className={`px-3.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                direction === "to-bitumnoe"
                  ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {lang === "ru" ? "АС «Западная» → Битумное" : "Zapadnaya → Bitumnoe"}
            </button>
          </div>

          {crimeaTime ? (
            <div className="inline-flex items-center gap-2 font-mono text-[13px] text-[var(--fg-muted)]">
              <Clock size={14} />
              <span>
                {lang === "ru" ? `Симферополь: ${crimeaTime.formatted}` : `Simferopol: ${crimeaTime.formatted}`}
              </span>
            </div>
          ) : null}
        </div>

        {nextBus ? (
          <div className="border-t border-[var(--border)] pt-5 flex flex-wrap items-baseline justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[12.5px] uppercase tracking-wider text-[var(--fg-faint)] font-mono">
                {nextBus.tomorrow
                  ? lang === "ru"
                    ? "Следующий рейс (завтра)"
                    : "Next departure (tomorrow)"
                  : lang === "ru"
                    ? "Ближайший рейс"
                    : "Next departure"}
              </div>
              <div className="font-display text-[32px] sm:text-[38px] font-semibold tracking-tight">
                {nextBus.time}
              </div>
            </div>
            <div className="font-mono text-[13.5px] text-[var(--fg-muted)]">
              {nextBus.diffMin === 0
                ? lang === "ru"
                  ? "отправляется сейчас"
                  : "departing now"
                : nextBus.diffMin < 60
                  ? lang === "ru"
                    ? `через ${nextBus.diffMin} мин`
                    : `in ${nextBus.diffMin} min`
                  : lang === "ru"
                    ? `через ${Math.floor(nextBus.diffMin / 60)} ч ${nextBus.diffMin % 60} мин`
                    : `in ${Math.floor(nextBus.diffMin / 60)}h ${nextBus.diffMin % 60}m`}
            </div>
          </div>
        ) : null}

        {/* Departure grid */}
        <div className="border-t border-[var(--border)] pt-6 space-y-3">
          <div className="flex items-center gap-2 text-[13px] text-[var(--fg-muted)]">
            <Bus size={14} />
            <span>
              {lang === "ru"
                ? "Ориентировочное время отправления с конечной"
                : "Estimated departure times from terminus"}
            </span>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {times.map((t) => {
              const isNext = nextBus && !nextBus.tomorrow && nextBus.time === t;
              const isPast = crimeaTime ? toMinutes(t) < crimeaTime.minutes : false;
              return (
                <div
                  key={t}
                  className={`font-mono text-center py-2 rounded-lg text-[13.5px] border ${
                    isNext
                      ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] border-transparent font-semibold"
                      : isPast
                        ? "border-[var(--border)] text-[var(--fg-faint)] opacity-55"
                        : "border-[var(--border)] text-[var(--fg)]"
                  }`}
                >
                  {t}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Stops */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-[var(--fg-muted)]" />
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">
            {lang === "ru" ? "Основные остановки маршрута" : "Key route stops"}
          </h2>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 border-t border-[var(--border)] pt-6">
          {stops.map((stop, idx) => (
            <li key={stop} className="flex items-baseline gap-3 text-[14.5px]">
              <span className="font-mono text-[12px] text-[var(--fg-faint)] w-5 shrink-0">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className={idx === 0 || idx === stops.length - 1 ? "font-medium text-[var(--fg)]" : "text-[var(--fg-muted)]"}>
                {stop}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Footer note */}
      <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[var(--fg-muted)]">
        <p className="max-w-xl leading-relaxed">
          {lang === "ru"
            ? "Перевозчик: ГУП РК «Крымтроллейбус» / «Горавтотранс». Фактическое время может сдвигаться из-за пробок — проверяйте автобус на карте в реальном времени."
            : "Operated by Krymtrolleybus / Goravtotrans. Actual times may shift with traffic — check live map tracking before heading out."}
        </p>
        <div className="flex items-center gap-4 shrink-0">
          <a
            href="https://yandex.ru/maps/146/simferopol/routes/bus_55/"
            target="_blank"
            rel="noopener noreferrer"
            className="veil-link inline-flex items-center gap-1"
          >
            <span>Яндекс Карты</span>
            <ArrowRight size={12} />
          </a>
          <a
            href="https://2gis.ru/simferopol/search/%D0%B0%D0%B2%D1%82%D0%BE%D0%B1%D1%83%D1%81%2055"
            target="_blank"
            rel="noopener noreferrer"
            className="veil-link inline-flex items-center gap-1"
          >
            <span>2ГИС</span>
            <ArrowRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}

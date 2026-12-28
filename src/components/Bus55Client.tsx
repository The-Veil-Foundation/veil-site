"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, Bus, Clock, MapPin } from "lucide-react";
import { useSite } from "./SiteProvider";

export type RouteId = "55" | "503" | "67" | "101" | "96";
type DirectionIndex = 0 | 1;

interface BusRouteData {
  id: RouteId;
  badge: string;
  tabLabel: { ru: string; en: string };
  title: { ru: string; en: string };
  subtitle: { ru: string; en: string };
  timezone: string;
  cityLabel: { ru: string; en: string };
  carrier: { ru: string; en: string };
  notice?: { ru: string; en: string };
  directions: [
    { label: { ru: string; en: string }; times: string[] },
    { label: { ru: string; en: string }; times: string[] },
  ];
  stopsForward: string[];
  mapsUrl: string;
  gisUrl: string;
}

function buildSchedule(startMin: number, endMin: number, stepMin: number, extraLast?: string): string[] {
  const out: string[] = [];
  for (let m = startMin; m <= endMin; m += stepMin) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    out.push(`${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`);
  }
  if (extraLast && out[out.length - 1] !== extraLast) {
    out.push(extraLast);
  }
  return out;
}

const ROUTES: Record<RouteId, BusRouteData> = {
  "55": {
    id: "55",
    badge: "55",
    tabLabel: { ru: "55 · Крым", en: "55 · Crimea" },
    title: { ru: "Автобус № 55 · Крым", en: "Bus #55 · Crimea" },
    subtitle: {
      ru: "Симферополь: п. Битумное (Крымнефтесбыт) ↔ АС «Западная». Ежедневно с 06:10 до 19:55, средний интервал — ~30 минут.",
      en: "Simferopol: Bitumnoe (Krymneftesbyt) ↔ Zapadnaya Bus Station. Daily 06:10 – 19:55, ~30 min interval.",
    },
    timezone: "Europe/Simferopol",
    cityLabel: { ru: "Симферополь", en: "Simferopol" },
    carrier: {
      ru: "ГУП РК «Крымтроллейбус» / «Горавтотранс»",
      en: "Krymtrolleybus / Goravtotrans",
    },
    directions: [
      {
        label: { ru: "Битумное → АС «Западная»", en: "Bitumnoe → Zapadnaya" },
        times: buildSchedule(6 * 60 + 10, 19 * 60 + 40, 30, "19:55"),
      },
      {
        label: { ru: "АС «Западная» → Битумное", en: "Zapadnaya → Bitumnoe" },
        times: buildSchedule(6 * 60 + 25, 19 * 60 + 55, 30),
      },
    ],
    stopsForward: [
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
    ],
    mapsUrl: "https://yandex.ru/maps/146/simferopol/routes/bus_55/",
    gisUrl: "https://2gis.ru/simferopol/search/%D0%B0%D0%B2%D1%82%D0%BE%D0%B1%D1%83%D1%81%2055",
  },
  "503": {
    id: "503",
    badge: "е143",
    tabLabel: { ru: "е143 (503) · Тёплый Стан", en: "e143 (503) · Tyoply Stan" },
    title: {
      ru: "Автобус е143 (бывш. 503) · Тёплый Стан",
      en: "Bus e143 (ex-503) · Tyoply Stan",
    },
    subtitle: {
      ru: "Москва (ТиНАО): м. «Тёплый Стан» ↔ д. Каменка по Калужскому шоссе (экспресс до Красной Пахры). Бывший маршрут № 503, интервал в часы пик 8–10 минут.",
      en: "Moscow: Tyoply Stan Metro ↔ Kamenka via Kaluzhskoye Hwy (express to Krasnaya Pakhra). Formerly route #503, 8–10 min peak interval.",
    },
    timezone: "Europe/Moscow",
    cityLabel: { ru: "Москва", en: "Moscow" },
    carrier: {
      ru: "ГУП «Мосгортранс» (экспресс-маршрут е143, бывш. 503)",
      en: "Mosgortrans (express route e143, formerly 503)",
    },
    directions: [
      {
        label: { ru: "м. «Тёплый Стан» → Каменка", en: "Tyoply Stan → Kamenka" },
        times: buildSchedule(5 * 60 + 30, 23 * 60 + 30, 15),
      },
      {
        label: { ru: "Каменка → м. «Тёплый Стан»", en: "Kamenka → Tyoply Stan" },
        times: buildSchedule(5 * 60 + 20, 23 * 60 + 20, 15),
      },
    ],
    stopsForward: [
      "Метро «Тёплый Стан»",
      "МКАД",
      "Торговый комплекс",
      "Метро «Корниловская»",
      "Метро «Ольховая»",
      "Ракитки",
      "Кленовые Аллеи",
      "3-я Ватутинская улица",
      "Ватутинки-1 / Ватутинки-2",
      "ИЗМИРАН (Троицк)",
      "Академгородок / Физическая ул.",
      "Троицкий суд",
      "Поворот на Былово",
      "Красная Пахра",
      "Голохвастово / Бабенки",
      "Деревня Каменка",
    ],
    mapsUrl: "https://yandex.ru/maps/213/moscow/routes/bus_e143/",
    gisUrl: "https://2gis.ru/moscow/search/%D0%B0%D0%B2%D1%82%D0%BE%D0%B1%D1%83%D1%81%20%D0%B5143",
  },
  "67": {
    id: "67",
    badge: "67",
    tabLabel: { ru: "67 · Самара", en: "67 · Samara" },
    title: { ru: "Автобус № 67 · Самара", en: "Bus #67 · Samara" },
    subtitle: {
      ru: "Самара: Ж/д вокзал ↔ Северное шоссе (мкр. Крутые Ключи / ТЦ «МЕГА») по Московскому шоссе. Ежедневно ~05:30 – 23:15, интервал 6–10 мин в часы пик.",
      en: "Samara: Railway Station ↔ Severnoe Hwy (Krutye Klyuchi / MEGA) via Moskovskoye Hwy. Daily ~05:30 – 23:15, 6–10 min peak interval.",
    },
    timezone: "Europe/Samara",
    cityLabel: { ru: "Самара", en: "Samara" },
    carrier: {
      ru: "ООО «СамараАвтоГаз»",
      en: "SamaraAvtoGaz",
    },
    directions: [
      {
        label: { ru: "Ж/д вокзал → Крутые Ключи (МЕГА)", en: "Railway Stn → Krutye Klyuchi" },
        times: buildSchedule(5 * 60 + 30, 23 * 60 + 15, 15),
      },
      {
        label: { ru: "Крутые Ключи (МЕГА) → Ж/д вокзал", en: "Krutye Klyuchi → Railway Stn" },
        times: buildSchedule(5 * 60 + 25, 23 * 60 + 10, 15),
      },
    ],
    stopsForward: [
      "Железнодорожный вокзал",
      "ЦУМ Самара — Пригородный автовокзал",
      "Губернский рынок",
      "Сквер Мичурина",
      "Площадь Памяти",
      "Улица Киевская",
      "Метро «Московская»",
      "Улица Революционная",
      "Аэрокосмический университет",
      "Автовокзал «Центральный»",
      "Улица Потапова",
      "Телецентр",
      "Завод им. Тарасова",
      "ТЦ «МЕГА»",
      "Северное шоссе (мкр. Крутые Ключи)",
    ],
    mapsUrl: "https://yandex.ru/maps/51/samara/routes/bus_67/",
    gisUrl: "https://2gis.ru/samara/search/%D0%B0%D0%B2%D1%82%D0%BE%D0%B1%D1%83%D1%81%2067",
  },
  "101": {
    id: "101",
    badge: "101",
    tabLabel: { ru: "101 · Магнитошахтинск", en: "101 · Magnitoshakhtinsk" },
    title: { ru: "Автобус № 101 · Магнитошахтинск", en: "Bus #101 · Magnitoshakhtinsk" },
    subtitle: {
      ru: "Магнитошахтинская область: Автовокзал ↔ п. Углешахтинск (через Внешний лес и КПП-3). Только в светлое время суток 06:00 – 18:30, интервал ~40 минут.",
      en: "Magnitoshakhtinsk Oblast: Bus Station ↔ Ugleshakhtinsk (via Outer Forest & Checkpoint-3). Daylight hours only 06:00 – 18:30, ~40 min interval.",
    },
    timezone: "Asia/Yekaterinburg",
    cityLabel: { ru: "Магнитошахтинск", en: "Magnitoshakhtinsk" },
    carrier: {
      ru: "МУП «МагнитошахтинскАвтоТранс» · при сопровождении МЧС (Антиакратическое формирование)",
      en: "MagnitoshakhtinskAvtoTrans · EMERCOM Anti-Acratic Escort",
    },
    notice: {
      ru: "Предписание МЧС Магнитошахтинской области: после 18:30 движение через Внешний лес приостановлено. При обнаружении оплетая или жердяя у обочины не выходите на промежуточных остановках и не открывайте окна.",
      en: "Magnitoshakhtinsk EMERCOM advisory: transit through Outer Forest stops at 18:30. Do not disembark at intermediate stops or open windows if anomalies are sighted near the roadside.",
    },
    directions: [
      {
        label: { ru: "Автовокзал → п. Углешахтинск", en: "Bus Station → Ugleshakhtinsk" },
        times: buildSchedule(6 * 60, 18 * 60, 40, "18:30"),
      },
      {
        label: { ru: "п. Углешахтинск → Автовокзал", en: "Ugleshakhtinsk → Bus Station" },
        times: buildSchedule(6 * 60 + 20, 18 * 60 + 20, 40),
      },
    ],
    stopsForward: [
      "Автовокзал «Магнитошахтинск»",
      "Площадь Шахтёров",
      "ДК «Металлург»",
      "Улица Ленина, 42",
      "Областная больница № 2",
      "Штаб МЧС (отдел оповещения)",
      "Промзона / Котельная № 7",
      "КПП-3 «Периметр»",
      "Опушка Внешнего леса (по требованию)",
      "Поворот на с. Белое",
      "Остановка «Жердяйка» (окна закрыть)",
      "с. Задорное",
      "Шахта «Северная-4»",
      "п. Углешахтинск",
    ],
    mapsUrl: "https://yandex.ru/maps/?text=%D0%9C%D0%B0%D0%B3%D0%BD%D0%B8%D1%82%D0%BE%D1%88%D0%B0%D1%85%D1%82%D0%B8%D0%BD%D1%81%D0%BA",
    gisUrl: "https://2gis.ru/search/%D0%9C%D0%B0%D0%B3%D0%BD%D0%B8%D1%82%D0%BE%D1%88%D0%B0%D1%85%D1%82%D0%B8%D0%BD%D1%81%D0%BA",
  },
  "96": {
    id: "96",
    badge: "96",
    tabLabel: { ru: "96 · Северогорск — Трубы", en: "96 · Severogorsk — Truby" },
    title: { ru: "Автобус № 96 · Магнитошахтинск", en: "Bus #96 · Magnitoshakhtinsk" },
    subtitle: {
      ru: "Магнитошахтинск: Ж/д вокзал ↔ г. Трубы (через Северогорск и КПП «Цитадель-2»). Ежедневно 05:45 – 19:15, интервал ~45 минут. После заката — только спецрейсы.",
      en: "Magnitoshakhtinsk: Railway Station ↔ Truby (via Severogorsk & Citadel-2). Daily 05:45 – 19:15, ~45 min interval. Special escort only after dusk.",
    },
    timezone: "Asia/Yekaterinburg",
    cityLabel: { ru: "Магнитошахтинск", en: "Magnitoshakhtinsk" },
    carrier: {
      ru: "АТП-4 Магнитошахтинской области (линия «Цитадель»)",
      en: "ATP-4 Magnitoshakhtinsk Oblast (Citadel Line)",
    },
    notice: {
      ru: "При срабатывании сирены акратической тревоги автобус следует без остановок до ближайшего укрытия МЧС. Посадка пассажиров выше 2,5 м с неестественно длинными конечностями запрещена.",
      en: "During an acratic siren alert, the bus proceeds non-stop to the nearest EMERCOM shelter. Boarding passengers taller than 2.5 m with unusually long limbs is prohibited.",
    },
    directions: [
      {
        label: { ru: "Ж/д вокзал → г. Трубы", en: "Railway Stn → Truby" },
        times: buildSchedule(5 * 60 + 45, 19 * 60 + 15, 45),
      },
      {
        label: { ru: "г. Трубы → Ж/д вокзал", en: "Truby → Railway Stn" },
        times: buildSchedule(6 * 60 + 10, 19 * 60 + 10, 45),
      },
    ],
    stopsForward: [
      "Ж/д вокзал Магнитошахтинск",
      "Центральный рынок",
      "Поликлиника № 1",
      "Микрорайон «Заводской»",
      "Телевышка (резервный канал МЧС)",
      "Пост наблюдения № 9",
      "Северогорский переезд",
      "г. Северогорск (площадь)",
      "СНТ «Оплетай»",
      "КПП «Цитадель-2»",
      "ТЭЦ-3 (градирни)",
      "Промбаза «Укромная»",
      "г. Трубы (конечная)",
    ],
    mapsUrl: "https://yandex.ru/maps/?text=%D0%9C%D0%B0%D0%B3%D0%BD%D0%B8%D1%82%D0%BE%D1%88%D0%B0%D1%85%D1%82%D0%B8%D0%BD%D1%81%D0%BA",
    gisUrl: "https://2gis.ru/search/%D0%9C%D0%B0%D0%B3%D0%BD%D0%B8%D1%82%D0%BE%D1%88%D0%B0%D1%85%D1%82%D0%B8%D0%BD%D1%81%D0%BA",
  },
};

const ROUTE_ORDER: RouteId[] = ["55", "503", "67", "101", "96"];

function parseRoute(val?: string | null): RouteId {
  if (val === "503" || val === "e143" || val === "е143") return "503";
  if (val === "67") return "67";
  if (val === "101" || val === "msh" || val === "msh101" || val === "magnitoshakhtinsk") return "101";
  if (val === "96" || val === "msh96") return "96";
  return "55";
}

function getLocalMinutesNow(timeZone: string): { minutes: number; formatted: string } {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("ru-RU", {
    timeZone,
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

export function Bus55Client({ initialRoute }: { initialRoute?: string | null }) {
  const { lang } = useSite();
  const searchParams = useSearchParams();
  const [routeId, setRouteId] = useState<RouteId>(() => parseRoute(initialRoute));
  const [dirIdx, setDirIdx] = useState<DirectionIndex>(0);
  const [localTime, setLocalTime] = useState<{ minutes: number; formatted: string } | null>(null);

  useEffect(() => {
    const param = searchParams.get("route");
    if (param) {
      setRouteId(parseRoute(param));
      setDirIdx(0);
    }
  }, [searchParams]);

  const route = ROUTES[routeId];

  useEffect(() => {
    setLocalTime(getLocalMinutesNow(route.timezone));
    const id = setInterval(() => setLocalTime(getLocalMinutesNow(route.timezone)), 30_000);
    return () => clearInterval(id);
  }, [route.timezone]);

  const activeDir = route.directions[dirIdx];
  const times = activeDir.times;
  const stops = useMemo(
    () => (dirIdx === 0 ? route.stopsForward : [...route.stopsForward].reverse()),
    [dirIdx, route.stopsForward]
  );

  const nextBus = useMemo(() => {
    if (!localTime) return null;
    const found = times.find((t) => toMinutes(t) >= localTime.minutes);
    if (found) {
      return { time: found, diffMin: toMinutes(found) - localTime.minutes, tomorrow: false };
    }
    return {
      time: times[0],
      diffMin: 24 * 60 - localTime.minutes + toMinutes(times[0]),
      tomorrow: true,
    };
  }, [localTime, times]);

  return (
    <div className="veil-container py-14 sm:py-20 space-y-10 max-w-4xl">
      <div className="space-y-5">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{lang === "ru" ? "На главную" : "Back to home"}</span>
          </Link>
        </div>

        {/* Route selector */}
        <div className="flex w-fit max-w-full flex-wrap gap-1 p-1 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
          {ROUTE_ORDER.map((id) => {
            const item = ROUTES[id];
            const active = routeId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setRouteId(id);
                  setDirIdx(0);
                  if (typeof window !== "undefined") {
                    window.history.replaceState(null, "", `/bus55?route=${id}`);
                  }
                }}
                className={`px-3.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {lang === "ru" ? item.tabLabel.ru : item.tabLabel.en}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center justify-center px-3.5 py-1 rounded-xl bg-[var(--accent-bg)] text-[var(--accent-fg)] font-display font-bold text-[22px]">
            {route.badge}
          </span>
          <h1 className="text-[28px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-[1.08]">
            {lang === "ru" ? route.title.ru : route.title.en}
          </h1>
        </div>

        <p className="text-[15.5px] text-[var(--fg-muted)] leading-relaxed">
          {lang === "ru" ? route.subtitle.ru : route.subtitle.en}
        </p>

        {route.notice ? (
          <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/[0.06] px-4 py-3 text-[13.5px] leading-relaxed text-[var(--fg-muted)]">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-400" />
            <span>{lang === "ru" ? route.notice.ru : route.notice.en}</span>
          </div>
        ) : null}
      </div>

      {/* Live status + direction toggle */}
      <div className="veil-panel rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap p-1 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] self-start">
            {route.directions.map((d, idx) => (
              <button
                key={d.label.ru}
                type="button"
                onClick={() => setDirIdx(idx as DirectionIndex)}
                className={`px-3.5 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer ${
                  dirIdx === idx
                    ? "bg-[var(--accent-bg)] text-[var(--accent-fg)] font-medium"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {lang === "ru" ? d.label.ru : d.label.en}
              </button>
            ))}
          </div>

          {localTime ? (
            <div className="inline-flex items-center gap-2 font-mono text-[13px] text-[var(--fg-muted)]">
              <Clock size={14} />
              <span>
                {lang === "ru"
                  ? `${route.cityLabel.ru}: ${localTime.formatted}`
                  : `${route.cityLabel.en}: ${localTime.formatted}`}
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
                ? "Ориентировочная сетка отправлений с конечной"
                : "Estimated departure grid from terminus"}
            </span>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {times.map((t) => {
              const isNext = nextBus && !nextBus.tomorrow && nextBus.time === t;
              const isPast = localTime ? toMinutes(t) < localTime.minutes : false;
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
              <span
                className={
                  idx === 0 || idx === stops.length - 1
                    ? "font-medium text-[var(--fg)]"
                    : "text-[var(--fg-muted)]"
                }
              >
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
            ? `Перевозчик: ${route.carrier.ru}. Фактическое время может сдвигаться из-за пробок — проверяйте автобус на карте в реальном времени.`
            : `Operated by ${route.carrier.en}. Actual times may shift with traffic — check live map tracking before heading out.`}
        </p>
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={route.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="veil-link inline-flex items-center gap-1"
          >
            <span>Яндекс Карты</span>
            <ArrowRight size={12} />
          </a>
          <a
            href={route.gisUrl}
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

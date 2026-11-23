
"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { UiIcon } from "./UiIcon";
import type { UiTone } from "./selection";
import { cx, named, useControllable } from "./utils";

export interface UiCalendarMarker {
  /** Fecha del evento (Date o texto "2026-10-25"). */
  date: Date | string;
  tone?: UiTone;
  /** Texto accesible / tooltip del evento. */
  label?: string;
}

export interface UiCalendarProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  /** Mes que se muestra al inicio (por defecto el de la fecha elegida o el actual). */
  defaultMonth?: Date;
  min?: Date;
  max?: Date;
  /** Puntitos de color bajo los días con eventos. */
  markers?: UiCalendarMarker[];
  /** 1 = lunes (por defecto) · 0 = domingo */
  weekStartsOn?: 0 | 1;
  locale?: string;
  className?: string;
}

const toDate = (d: Date | string) =>
  typeof d === "string"
    ? new Date(d.length === 10 ? `${d}T00:00:00` : d)
    : d;

export const sameDay = (
  a?: Date | null,
  b?: Date | null,
) =>
  !!a &&
  !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

const addMonths = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth() + n, 1);

export const UiCalendar = named(function UiCalendar({
  value,
  defaultValue = null,
  onChange,
  defaultMonth,
  min,
  max,
  markers = [],
  weekStartsOn = 1,
  locale = "en-US",
  className,
}: UiCalendarProps) {
  const [selected, setSelected] = useControllable<Date | null>(
    value,
    defaultValue,
    (d) => d && onChange?.(d),
  );

  const [month, setMonth] = useState(() =>
    startOfDay(defaultMonth ?? selected ?? new Date()),
  );

  const [focus, setFocus] = useState<Date>(() =>
    startOfDay(selected ?? defaultMonth ?? new Date()),
  );

  const keyboard = useRef(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => startOfDay(new Date()), []);

  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  }).format(month);

  const weekdays = useMemo(() => {
    const base = new Date(2024, 0, 7 + weekStartsOn);

    return Array.from({ length: 7 }, (_, i) =>
      new Intl.DateTimeFormat(locale, {
        weekday: "short",
      }).format(addDays(base, i)),
    );
  }, [locale, weekStartsOn]);

  // Genera seis semanas para mantener una cuadrícula uniforme.
  const days = useMemo(() => {
    const first = new Date(
      month.getFullYear(),
      month.getMonth(),
      1,
    );

    const offset =
      (first.getDay() - weekStartsOn + 7) % 7;

    const start = addDays(first, -offset);

    return Array.from({ length: 42 }, (_, i) =>
      addDays(start, i),
    );
  }, [month, weekStartsOn]);

  const isDisabled = (d: Date) =>
    (min && d < startOfDay(min)) ||
    (max && d > startOfDay(max)) ||
    false;

  const markerMap = useMemo(() => {
    const map = new Map<string, UiCalendarMarker[]>();

    for (const m of markers) {
      const d = toDate(m.date);

      if (Number.isNaN(d.getTime())) continue;

      const k = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

      map.set(k, [...(map.get(k) ?? []), m]);
    }

    return map;
  }, [markers]);

  // Al navegar con el teclado, mueve el foco real al día.
  useEffect(() => {
    if (!keyboard.current) return;

    keyboard.current = false;

    gridRef.current
      ?.querySelector<HTMLElement>('button[tabindex="0"]')
      ?.focus();
  }, [focus, month]);

  const goto = (d: Date) => {
    keyboard.current = true;
    setFocus(d);

    if (
      d.getMonth() !== month.getMonth() ||
      d.getFullYear() !== month.getFullYear()
    ) {
      setMonth(startOfDay(d));
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, Date> = {
      ArrowLeft: addDays(focus, -1),
      ArrowRight: addDays(focus, 1),
      ArrowUp: addDays(focus, -7),
      ArrowDown: addDays(focus, 7),
      PageUp: new Date(
        focus.getFullYear(),
        focus.getMonth() - 1,
        focus.getDate(),
      ),
      PageDown: new Date(
        focus.getFullYear(),
        focus.getMonth() + 1,
        focus.getDate(),
      ),
    };

    if (map[e.key]) {
      e.preventDefault();
      goto(map[e.key]);
    }
  };

  const pick = (d: Date) => {
    if (isDisabled(d)) return;

    setSelected(d);
    setFocus(d);

    if (
      d.getMonth() !== month.getMonth() ||
      d.getFullYear() !== month.getFullYear()
    ) {
      setMonth(startOfDay(d));
    }
  };

  return (
    <div className={cx("ui-cal", className)}>
      <div className="ui-cal__head">
        <button
          type="button"
          className="ui-cal__nav"
          aria-label="Previous month"
          onClick={() => setMonth(addMonths(month, -1))}
        >
          <UiIcon name="chevron-left" size={18} />
        </button>

        <div className="ui-cal__title" aria-live="polite">
          {monthLabel}
        </div>

        <button
          type="button"
          className="ui-cal__nav"
          aria-label="Next month"
          onClick={() => setMonth(addMonths(month, 1))}
        >
          <UiIcon name="chevron-right" size={18} />
        </button>
      </div>

      <div className="ui-cal__week" aria-hidden="true">
        {weekdays.map((w, i) => (
          <span key={i}>
            {w.replace(".", "").slice(0, 3)}
          </span>
        ))}
      </div>

      <div
        ref={gridRef}
        className="ui-cal__grid"
        role="grid"
        aria-label={monthLabel}
        onKeyDown={onKeyDown}
      >
        {days.map((d) => {
          const outside =
            d.getMonth() !== month.getMonth();

          const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
          const ms = markerMap.get(key);
          const isSel = sameDay(d, selected);

          // Compatible con versiones de TypeScript
          // cuyos tipos no incluyen dateStyle.
          const accessibleDate = new Intl.DateTimeFormat(
            locale,
            {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            },
          ).format(d);

          const markerLabel = ms
            ?.map((m) => m.label)
            .filter(Boolean)
            .join(", ");

          return (
            <button
              key={key}
              type="button"
              role="gridcell"
              tabIndex={sameDay(d, focus) ? 0 : -1}
              aria-selected={isSel}
              aria-current={
                sameDay(d, today) ? "date" : undefined
              }
              aria-label={
                accessibleDate +
                (markerLabel ? `. ${markerLabel}` : "")
              }
              disabled={isDisabled(d)}
              title={markerLabel || undefined}
              className={cx(
                "ui-cal__day",
                outside && "is-outside",
                isSel && "is-selected",
                sameDay(d, today) && "is-today",
              )}
              onClick={() => pick(d)}
            >
              <span>{d.getDate()}</span>

              {ms && (
                <span
                  className="ui-cal__dots"
                  aria-hidden="true"
                >
                  {ms.slice(0, 3).map((m, i) => (
                    <i
                      key={i}
                      className={`ui-tone--${m.tone ?? "accent"}`}
                    />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}, "UiCalendar");

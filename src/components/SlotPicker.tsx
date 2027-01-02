"use client";

import { useState, useSyncExternalStore } from "react";
import { SLOT_EVENT, type SlotChoice } from "@/lib/slot-event";
import { formatTime, nextDay, type Day } from "@/lib/slots";

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 30_000);
  return () => clearInterval(timer);
};
// The snapshot is a string, so it only changes when the day or the times do.
const getDay = () => JSON.stringify(nextDay(new Date()));
const getServerDay = () => null;

// Shown in the built HTML until the visitor's clock is known.
const fallback: Day = { date: "", label: "", times: ["09:00", "12:45", "15:45", "19:30"] };

/** Sample times for the next open day. Choosing one fills in the booking form. */
export function SlotPicker() {
  const snapshot = useSyncExternalStore(subscribe, getDay, getServerDay);
  const day = snapshot ? (JSON.parse(snapshot) as Day) : fallback;
  const [picked, setPicked] = useState("");
  const time = day.times.includes(picked) ? picked : day.times[2];

  function choose() {
    if (!day.date) return;
    const detail: SlotChoice = { date: day.date, time };
    window.dispatchEvent(new CustomEvent(SLOT_EVENT, { detail }));
  }

  return (
    <>
      <div className="flex min-h-7 items-center justify-between">
        <p className="font-display text-lg font-bold">Next available</p>
        {day.label && (
          <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-dark">
            {day.label}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-muted">Check-up &amp; cleaning · 45 min</p>
      <div role="group" aria-label="Sample time slots" className="mt-5 grid grid-cols-2 gap-3">
        {day.times.map((slot) => (
          <button
            key={slot}
            type="button"
            aria-pressed={slot === time}
            onClick={() => setPicked(slot)}
            className={`min-h-12 rounded-xl border px-4 text-sm font-semibold transition-colors ${
              slot === time
                ? "border-brand bg-brand text-white"
                : "border-line text-ink hover:border-brand hover:text-brand"
            }`}
          >
            {formatTime(slot)}
          </button>
        ))}
      </div>
      <a
        href="#booking"
        onClick={choose}
        className="mt-5 flex min-h-12 items-center justify-center rounded-full bg-brand font-semibold text-white hover:bg-brand-dark"
      >
        Book {formatTime(time)}
      </a>
    </>
  );
}

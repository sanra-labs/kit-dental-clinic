// Opening hours in Indian time, whatever the visitor's own time zone.
// India has no daylight saving, so a fixed offset is safe.
const INDIA_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const VISIT_MINUTES = 45;
const AFTERNOON = 12 * 60;
const EVENING = 17 * 60;

// Start times, in minutes since midnight, that finish before closing.
const WEEKDAY = { first: 9 * 60, last: 19 * 60 + 30 };
const SUNDAY = { first: 10 * 60, last: 13 * 60 };

export type Period = "Morning" | "Afternoon" | "Evening";
export type Day = { date: string; label: string; times: string[] };

/** Today's date (YYYY-MM-DD) and minutes since midnight in India. */
export function indiaTime(now: Date) {
  const shifted = new Date(now.getTime() + INDIA_OFFSET_MS);
  return {
    date: shifted.toISOString().slice(0, 10),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
  };
}

const isSunday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay() === 0;

const toMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** "17:30" becomes "5:30 pm". */
export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${hours < 12 ? "am" : "pm"}`;
}

export function periodOf(time: string): Period {
  const at = toMinutes(time);
  return at < AFTERNOON ? "Morning" : at < EVENING ? "Afternoon" : "Evening";
}

/** Start times on a date. For today, only times that are still ahead. */
export function timesFor(date: string, now: { date: string; minutes: number }) {
  const { first, last } = isSunday(date) ? SUNDAY : WEEKDAY;
  const times: string[] = [];
  for (let at = first; at <= last; at += VISIT_MINUTES) {
    if (date !== now.date || at > now.minutes) times.push(toTime(at));
  }
  return times;
}

/** Parts of the day a visitor can ask for. Sunday has no evening. */
export function periodsFor(date: string, now: { date: string; minutes: number }) {
  return [...new Set(timesFor(date, now).map(periodOf))];
}

const spread = (times: string[]) =>
  [0, 1, 2, 3].map((i) => times[Math.round((i * (times.length - 1)) / 3)]);

/** Four sample times: today while at least four are left, otherwise tomorrow. */
export function nextDay(now: Date): Day {
  const today = indiaTime(now);
  const left = timesFor(today.date, today);
  if (left.length >= 4) return { date: today.date, label: "Today", times: spread(left) };
  const next = new Date(`${today.date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const date = next.toISOString().slice(0, 10);
  return { date, label: "Tomorrow", times: spread(timesFor(date, today)) };
}

import assert from "node:assert/strict";
import { test } from "node:test";
import { formatTime, indiaTime, nextDay, periodOf, periodsFor, timesFor } from "./slots.ts";

// 28 Dec 2026 is a Monday, 3 Jan 2027 is a Sunday.
const at = (iso: string) => new Date(`${iso}+05:30`);

test("offers four times today while enough are left", () => {
  assert.deepEqual(nextDay(at("2026-12-28T07:00:00")), {
    date: "2026-12-28",
    label: "Today",
    times: ["09:00", "12:45", "15:45", "19:30"],
  });
  assert.equal(nextDay(at("2026-12-28T17:00:00")).label, "Today");
});

test("moves to tomorrow late in the day", () => {
  const day = nextDay(at("2026-12-28T22:45:00"));
  assert.equal(day.label, "Tomorrow");
  assert.equal(day.date, "2026-12-29");
  assert.equal(day.times.length, 4);
});

test("Sunday closes at 2 pm", () => {
  assert.equal(timesFor("2027-01-03", indiaTime(at("2027-01-02T10:00:00"))).at(-1), "13:00");
  assert.deepEqual(periodsFor("2027-01-03", indiaTime(at("2027-01-02T10:00:00"))), [
    "Morning",
    "Afternoon",
  ]);
  assert.deepEqual(new Set(nextDay(at("2027-01-02T21:00:00")).times).size, 4);
});

test("today only offers parts of the day still ahead", () => {
  assert.deepEqual(periodsFor("2026-12-28", indiaTime(at("2026-12-28T17:10:00"))), ["Evening"]);
  assert.deepEqual(periodsFor("2026-12-28", indiaTime(at("2026-12-28T21:00:00"))), []);
});

test("uses the date in India and readable times", () => {
  assert.equal(indiaTime(new Date("2026-12-28T20:00:00Z")).date, "2026-12-29");
  assert.equal(formatTime("17:30"), "5:30 pm");
  assert.equal(formatTime("12:00"), "12:00 pm");
  assert.equal(periodOf("17:00"), "Evening");
});

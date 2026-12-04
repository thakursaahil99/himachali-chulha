import { site, dayOrder, fmtTime, type DayKey } from "@/config/site";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const WEEKDAY: Record<string, DayKey> = {
  Mon: "mon", Tue: "tue", Wed: "wed", Thu: "thu", Fri: "fri", Sat: "sat", Sun: "sun",
};

/** Current weekday + minutes-since-midnight in the restaurant's timezone. */
export function nowInRestaurantTz(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: site.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: WEEKDAY[get("weekday")] ?? "mon", minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenStatus =
  | { open: true; label: string; detail: string; dhamNow: boolean }
  | { open: false; label: string; detail: string; dhamNow: false };

export function getOpenStatus(date = new Date()): OpenStatus {
  const { day, minutes } = nowInRestaurantTz(date);
  const today = site.hours[day];

  if (today.open && today.close) {
    const o = toMin(today.open);
    const c = toMin(today.close);
    if (minutes >= o && minutes < c) {
      const dO = toMin(site.dhamHours.open);
      const dC = toMin(site.dhamHours.close);
      const dhamNow = minutes >= dO && minutes < dC;
      const closingSoon = c - minutes <= 60;
      return {
        open: true,
        label: closingSoon ? "Open · closing soon" : "Open now",
        detail: dhamNow ? `Dham on till ${fmtTime(site.dhamHours.close)}` : `until ${fmtTime(today.close)}`,
        dhamNow,
      };
    }
    if (minutes < o) {
      return { open: false, label: "Closed", detail: `opens at ${fmtTime(today.open)}`, dhamNow: false };
    }
  }

  // Find the next open day.
  const idx = dayOrder.indexOf(day);
  for (let i = 1; i <= 7; i++) {
    const next = dayOrder[(idx + i) % 7];
    const h = site.hours[next];
    if (h.open) {
      const when = i === 1 ? "tomorrow" : next.charAt(0).toUpperCase() + next.slice(1);
      return { open: false, label: "Closed", detail: `opens ${when} ${fmtTime(h.open)}`, dhamNow: false };
    }
  }
  return { open: false, label: "Closed", detail: "", dhamNow: false };
}

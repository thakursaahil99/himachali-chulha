"use client";

import { useEffect, useState } from "react";
import { site, dayOrder, dayNames, fmtTime, type DayKey } from "@/config/site";
import { nowInRestaurantTz } from "@/lib/hours";

/** Hours table with today's row highlighted (in restaurant time). */
export function HoursTable() {
  const [today, setToday] = useState<DayKey | null>(null);
  useEffect(() => setToday(nowInRestaurantTz().day), []);

  return (
    <table className="hours-table">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {dayOrder.map((d) => {
          const h = site.hours[d];
          return (
            <tr key={d} className={d === today ? "is-today" : undefined} aria-current={d === today ? "date" : undefined}>
              <th scope="row">{dayNames[d]}</th>
              <td>{h.open && h.close ? `${fmtTime(h.open)} – ${fmtTime(h.close)}` : "Closed"}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

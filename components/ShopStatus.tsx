"use client";
import { useEffect, useState } from "react";
import { dayNames, hours } from "@/lib/shop";

// Current weekday and minute in India, whatever the visitor's timezone.
function indiaNow() {
  const d = new Date(Date.now() + 330 * 60_000);
  return { day: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
}
function useNow() {
  const [now, setNow] = useState<ReturnType<typeof indiaNow> | null>(null);
  useEffect(() => {
    setNow(indiaNow());
    const t = setInterval(() => setNow(indiaNow()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}
const clock = (m: number) => `${((Math.floor(m / 60) + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "am" : "pm"}`;

function status(day: number, min: number) {
  const today = hours[day];
  if (today && min >= today[0] && min < today[1]) return { open: true, text: `Open now, until ${clock(today[1])}` };
  for (let i = today && min < today[0] ? 0 : 1; i <= 7; i++) {
    const next = hours[(day + i) % 7];
    if (next) {
      const when = i === 0 ? "today" : i === 1 ? "tomorrow" : `on ${dayNames[(day + i) % 7]}`;
      return { open: false, text: `Closed now. Opens ${when} at ${clock(next[0])}` };
    }
  }
  return { open: false, text: "Closed" };
}

export function OpenBadge() {
  const now = useNow();
  if (!now) return <p className="status">Closed on Fridays</p>;
  const s = status(now.day, now.min);
  return <p className={`status ${s.open ? "open" : "closed"}`}>{s.text}</p>;
}

export function HoursTable() {
  const now = useNow();
  return (
    <table className="hours">
      <caption>Shop timings</caption>
      <tbody>
        {[1, 2, 3, 4, 5, 6, 0].map((d) => (
          <tr key={d} className={now?.day === d ? "today" : undefined}>
            <th scope="row">{dayNames[d]}{now?.day === d ? " (today)" : ""}</th>
            <td>{hours[d] ? `${clock(hours[d]![0])} to ${clock(hours[d]![1])}` : "Closed"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

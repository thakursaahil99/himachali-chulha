"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { site, waLink, fmtTime } from "@/config/site";
import { track } from "@/lib/analytics";
import { nowInRestaurantTz } from "@/lib/hours";
import { WhatsApp } from "@/components/Icons";

type Kind = "booking" | "catering";

/** Half-hour slots between opening and 1 hour before close. */
function timeSlots() {
  const h = site.hours.mon;
  if (!h.open || !h.close) return [];
  const [oh, om] = h.open.split(":").map(Number);
  const [ch, cm] = h.close.split(":").map(Number);
  const out: string[] = [];
  for (let t = oh * 60 + om; t <= ch * 60 + cm - 60; t += 30) {
    out.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
  }
  return out;
}

const todayISO = () => {
  const d = new Date(new Date().toLocaleString("en-US", { timeZone: site.timeZone }));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const fmtDate = (iso: string) =>
  iso ? new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) : "";

/**
 * A form that doesn't need a backend: it composes a neat WhatsApp message
 * from the fields and opens WhatsApp with it prefilled. The restaurant just
 * replies to confirm.
 */
export function WhatsAppForm({ kind }: { kind: Kind }) {
  const slots = useMemo(timeSlots, []);
  const [minDate, setMinDate] = useState("");
  const [nowMin, setNowMin] = useState(-1);
  useEffect(() => {
    setMinDate(todayISO());
    setNowMin(nowInRestaurantTz().minutes);
  }, []);

  const [f, setF] = useState({
    name: "",
    guests: kind === "booking" ? "2" : "30",
    date: "",
    time: kind === "booking" ? "13:00" : "",
    occasion: kind === "booking" ? "" : "Family function",
    firstVisit: false,
    note: "",
  });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target instanceof HTMLInputElement && e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const message = useMemo(() => {
    const lines =
      kind === "booking"
        ? [
            `Hi ${site.name}! I'd like to book a table.`,
            `• Name: ${f.name || "—"}`,
            `• Guests: ${f.guests}`,
            `• Date: ${fmtDate(f.date) || "Today"}`,
            `• Time: ${f.time ? fmtTime(f.time) : "—"}`,
            f.occasion && `• Occasion: ${f.occasion}`,
            f.firstVisit && `• It's our first visit: claiming "${site.offer.code}" 🎉`,
            f.note && `• Note: ${f.note}`,
          ]
        : [
            `Hi ${site.name}! I'd like a catering / group Dham quote.`,
            `• Name: ${f.name || "—"}`,
            `• Event: ${f.occasion}`,
            `• Guests: ${f.guests}`,
            `• Date: ${fmtDate(f.date) || "TBD"}`,
            f.note && `• Details: ${f.note}`,
          ];
    return lines.filter(Boolean).join("\n");
  }, [f, kind]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    track("whatsapp_click", { label: kind === "booking" ? "booking_form" : "catering_form", location: "form", guests: f.guests });
    window.open(waLink(message), "_blank", "noopener");
  };

  const isToday = f.date === "" || f.date === minDate;

  return (
    <form className="wa-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor={`${kind}-name`}>Your name</label>
        <input id={`${kind}-name`} required autoComplete="name" value={f.name} onChange={set("name")} placeholder="e.g. Ankita" />
      </div>

      {kind === "catering" && (
        <div className="field">
          <label htmlFor="catering-occasion">Type of event</label>
          <select id="catering-occasion" value={f.occasion} onChange={set("occasion")}>
            {["Family function", "Wedding / engagement", "Corporate lunch", "Birthday / anniversary", "Puja / religious function", "Something else"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      )}

      <div className="field-row">
        <div className="field">
          <label htmlFor={`${kind}-guests`}>{kind === "booking" ? "People" : "Guests (approx.)"}</label>
          {kind === "booking" ? (
            <select id="booking-guests" value={f.guests} onChange={set("guests")}>
              {["1", "2", "3", "4", "5", "6", "7", "8", "10", "12", "15", "20+"].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          ) : (
            <input id="catering-guests" type="number" min={10} step={5} value={f.guests} onChange={set("guests")} inputMode="numeric" />
          )}
        </div>
        <div className="field">
          <label htmlFor={`${kind}-date`}>Date</label>
          <input id={`${kind}-date`} type="date" min={minDate || undefined} value={f.date} onChange={set("date")} />
        </div>
        {kind === "booking" && (
          <div className="field">
            <label htmlFor="booking-time">Time</label>
            <select id="booking-time" value={f.time} onChange={set("time")}>
              {slots.map((s) => {
                const [h, mm] = s.split(":").map(Number);
                const past = isToday && h * 60 + mm < nowMin;
                return (
                  <option key={s} value={s} disabled={past}>
                    {fmtTime(s)}
                    {h * 60 + mm >= 12 * 60 && h * 60 + mm < 16 * 60 ? " · Dham" : ""}
                  </option>
                );
              })}
            </select>
          </div>
        )}
      </div>

      {kind === "booking" && (
        <>
          <div className="field">
            <label htmlFor="booking-occasion">Occasion (optional)</label>
            <input id="booking-occasion" value={f.occasion} onChange={set("occasion")} placeholder="Birthday, anniversary, just hungry…" />
          </div>
          <label className="check">
            <input type="checkbox" checked={f.firstVisit} onChange={set("firstVisit")} />
            <span>
              It's our first visit. Claim the free <strong>{site.offer.item}</strong> (“{site.offer.code}”)
            </span>
          </label>
        </>
      )}

      <div className="field">
        <label htmlFor={`${kind}-note`}>{kind === "booking" ? "Anything we should know? (optional)" : "Tell us about the event"}</label>
        <textarea
          id={`${kind}-note`}
          rows={3}
          value={f.note}
          onChange={set("note")}
          placeholder={kind === "booking" ? "High chair, allergies, window seat…" : "Venue, budget per plate, timings, live counters…"}
        />
      </div>

      <details className="wa-preview">
        <summary>Preview your message</summary>
        <pre>{message}</pre>
      </details>

      <button type="submit" className="button button-wa button-block">
        {kind === "booking" ? "Send booking on WhatsApp" : "Get a quote on WhatsApp"} <WhatsApp />
      </button>
      <p className="form-fine">Opens WhatsApp with your details filled in. We reply to confirm.</p>
    </form>
  );
}

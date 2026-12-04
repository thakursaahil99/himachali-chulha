"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { menu, type MenuItem } from "@/data/menu";
import { photos } from "@/data/photos";
import { site, waLink } from "@/config/site";
import { track } from "@/lib/analytics";
import { DishTags } from "@/components/DishTags";
import { ArrowRight, WhatsApp } from "@/components/Icons";
import { PattalSvg } from "./Pattal";

/* ───────────────────────── data ───────────────────────── */

type Fn = { id: string; icon: string; title: string; hi: string; text: string; guests: number; picks: string[] };

/** Occasions. `picks` = the "suggested plate" for that occasion (first item sits in the centre). */
const FUNCTIONS: Fn[] = [
  { id: "wedding", icon: "💍", title: "Wedding", hi: "Byah ki Dham", text: "The original pahadi wedding feast.", guests: 150,
    picks: ["tudkiya-bhath", "chana-madra", "rajma-madra", "sepu-badi", "kaddu-khatta", "kale-chane-khatta", "mittha"] },
  { id: "family", icon: "🏡", title: "Family function", hi: "Mundan · griha pravesh", text: "Feed the whole khandaan the hill way.", guests: 50,
    picks: ["tudkiya-bhath", "chana-madra", "kaddu-khatta", "aloo-palda", "siddu", "mittha"] },
  { id: "puja", icon: "🪔", title: "Puja / Jagran", hi: "Satvik bhog", text: "Fully veg, satvik Dham with respect.", guests: 40,
    picks: ["tudkiya-bhath", "chana-madra", "kaddu-khatta", "kale-chane-khatta", "mittha", "gulgule"] },
  { id: "birthday", icon: "🎂", title: "Birthday / Party", hi: "Janamdin", text: "Pahadi bites the kids and elders both love.", guests: 25,
    picks: ["siddu", "babru", "paneer-pizza", "pahadi-maggi", "gulgule", "buransh"] },
  { id: "office", icon: "💼", title: "Office lunch", hi: "Team ki thali", text: "Team lunches people actually talk about.", guests: 30,
    picks: ["tudkiya-bhath", "rajma-madra", "aloo-palda", "babru", "kangra-chai"] },
  { id: "dinein", icon: "🍽️", title: "Just us", hi: "Dine-in / takeaway", text: "Build your own plate for today.", guests: 2,
    picks: ["siddu", "sepu-badi", "babru", "kahwa"] },
];

type Item = MenuItem & { cat: string; catLabel: string };
const ITEMS: Item[] = menu.flatMap((c) =>
  c.items.filter((i) => i.id !== "dham").map((i) => ({ ...i, cat: c.id, catLabel: c.label })),
);
const BY_ID = Object.fromEntries(ITEMS.map((i) => [i.id, i])) as Record<string, Item>;
const CATS = [{ id: "all", label: "All" }, ...menu.map((c) => ({ id: c.id, label: c.label }))];

const MAX = 12;
const rupee = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Where item `i` of `n` sits on the plate (percent of plate size). First item = centre, rest in a ring. */
function slot(i: number, n: number) {
  if (i === 0) return { x: 50, y: 50, s: n === 1 ? 36 : 30 };
  const ring = n - 1;
  const a = ((-90 + ((i - 1) * 360) / ring) * Math.PI) / 180;
  const r = 34;
  return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a), s: ring > 8 ? 16 : 18 };
}

/* ───────────────────────── plate ───────────────────────── */

function Plate({
  ids,
  landed,
  onRemove,
  plateRef,
  className = "",
}: {
  ids: string[];
  landed: Set<string>;
  onRemove?: (id: string) => void;
  plateRef?: React.Ref<HTMLDivElement>;
  className?: string;
}) {
  const count = ids.filter((id) => landed.has(id)).length;
  return (
    <div className={`pb-plate ${className}`} ref={plateRef}>
      <m.div
        className="pb-pattal"
        animate={{ rotate: count * 8 }}
        transition={{ type: "spring", stiffness: 60, damping: 12 }}
      >
        <PattalSvg />
      </m.div>
      {ids.length === 0 && (
        <div className="pb-plate-empty">
          <span>🍃</span>
          Pattal khaali hai
        </div>
      )}
      <AnimatePresence>
        {ids.map((id, i) => {
          const it = BY_ID[id];
          const p = slot(i, ids.length);
          const on = landed.has(id);
          return (
            <m.div
              key={id}
              className={`pb-katori${i === 0 ? " is-center" : ""}`}
              style={{ left: `${p.x - p.s / 2}%`, top: `${p.y - p.s / 2}%`, width: `${p.s}%` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={on ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              exit={{ scale: 0, opacity: 0, rotate: -40, transition: { duration: 0.25 } }}
              transition={{ type: "spring", stiffness: 420, damping: 17 }}
              title={it.name}
            >
              {it.image && photos[it.image] ? (
                <Image src={photos[it.image]} alt={it.name} fill sizes="140px" />
              ) : (
                <span className="pb-katori-fallback">{it.name[0]}</span>
              )}
              {onRemove && (
                <button type="button" className="pb-katori-x" aria-label={`Remove ${it.name}`} onClick={() => onRemove(id)}>
                  ×
                </button>
              )}
            </m.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/* ───────────────────────── builder ───────────────────────── */

type Flight = { key: number; id: string; from: { x: number; y: number; w: number }; to: { x: number; y: number; w: number } };
type Step = "fn" | "items" | "done";

const STEPS: { id: Step; label: string }[] = [
  { id: "fn", label: "Occasion" },
  { id: "items", label: "Fill your pattal" },
  { id: "done", label: "Done" },
];

export function PlateBuilder() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<Step>("fn");
  const [fnId, setFnId] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [picked, setPicked] = useState<string[]>([]);
  const [landed, setLanded] = useState<Set<string>>(new Set());
  const [flights, setFlights] = useState<Flight[]>([]);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [toast, setToast] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", date: "", note: "" });

  const pickedRef = useRef<string[]>([]);
  const plateRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const seq = useRef(0);
  const timers = useRef<number[]>([]);

  const fn = FUNCTIONS.find((f) => f.id === fnId) ?? null;
  const commit = (next: string[]) => {
    pickedRef.current = next;
    setPicked(next);
  };

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const goto = (s: Step) => {
    setStep(s);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
  };

  const land = (id: string) => setLanded((s) => new Set(s).add(id));

  const add = (id: string, fromEl: Element | null) => {
    const cur = pickedRef.current;
    if (cur.includes(id)) return;
    if (cur.length >= MAX) {
      setToast(`Pattal bhar gayi! Max ${MAX} items.`);
      return;
    }
    const next = [...cur, id];
    commit(next);
    setLanded((s) => {
      const n = new Set(s);
      n.delete(id);
      return n;
    });

    const plate = plateRef.current;
    const img = BY_ID[id].image;
    if (reduce || !plate || !fromEl || !img) {
      land(id);
      return;
    }
    const pr = plate.getBoundingClientRect();
    const fr = fromEl.getBoundingClientRect();
    const w = Math.min(fr.width, fr.height, 160);
    const p = slot(next.length - 1, next.length);
    const tw = (pr.width * p.s) / 100;
    const from = { x: fr.left + fr.width / 2 - w / 2, y: fr.top + fr.height / 2 - w / 2, w };
    const to = { x: pr.left + (pr.width * p.x) / 100 - w / 2, y: pr.top + (pr.height * p.y) / 100 - w / 2, w: tw };
    setFlights((f) => [...f, { key: ++seq.current, id, from, to }]);
  };

  const remove = (id: string) => {
    commit(pickedRef.current.filter((x) => x !== id));
    setLanded((s) => {
      const n = new Set(s);
      n.delete(id);
      return n;
    });
  };

  const toggle = (id: string, el: Element | null) => (pickedRef.current.includes(id) ? remove(id) : add(id, el));

  const fillSuggested = (btn: HTMLElement) => {
    if (!fn) return;
    fn.picks
      .filter((id) => !pickedRef.current.includes(id))
      .forEach((id, i) => {
        const t = window.setTimeout(() => {
          const card = document.querySelector(`[data-item="${id}"] .pb-card-img`);
          const r = card?.getBoundingClientRect();
          const visible = r && r.bottom > 0 && r.top < window.innerHeight;
          add(id, visible ? card! : btn);
        }, i * 260);
        timers.current.push(t);
      });
  };

  const clearAll = () => {
    commit([]);
    setLanded(new Set());
  };

  const chooseFn = (f: Fn) => {
    setFnId(f.id);
    setGuests(f.guests);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter(
      (i) =>
        (cat === "all" || i.cat === cat) &&
        (!q || [i.name, i.description, i.catLabel, ...(i.options ?? [])].join(" ").toLowerCase().includes(q)),
    );
  }, [query, cat]);

  const perPlate = picked.reduce((s, id) => s + BY_ID[id].price, 0);
  const total = perPlate * Math.max(1, guests);
  const stepIdx = STEPS.findIndex((s) => s.id === step);

  const message = useMemo(() => {
    const lines = [
      `Hi ${site.name}! I built my pattal on your website 🍃`,
      fn && `• Occasion: ${fn.title} (${fn.hi})`,
      `• Guests: ${guests}`,
      form.date && `• Date: ${new Date(`${form.date}T12:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}`,
      form.name && `• Name: ${form.name}`,
      `• My plate:`,
      ...picked.map((id, i) => `   ${i + 1}. ${BY_ID[id].name} (${rupee(BY_ID[id].price)})`),
      `• Per plate (menu prices): ${rupee(perPlate)}`,
      guests > 1 && `• Estimate for ${guests}: ${rupee(total)}`,
      form.note && `• Note: ${form.note}`,
      `Please confirm availability and the final price.`,
    ];
    return lines.filter(Boolean).join("\n");
  }, [fn, guests, form, picked, perPlate, total]);

  const send = () => {
    track("whatsapp_click", { label: "plate_builder", location: "order", guests, items: picked.length });
    window.open(waLink(message), "_blank", "noopener");
  };

  const guestStep = guests >= 20 ? 10 : 1;
  const GuestStepper = (
    <div className="pb-guests">
      <span>Guests</span>
      <div>
        <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - guestStep))}>
          −
        </button>
        <input
          type="number"
          min={1}
          inputMode="numeric"
          aria-label="Number of guests"
          value={guests}
          onChange={(e) => setGuests(Math.max(1, Math.min(5000, Number(e.target.value) || 1)))}
        />
        <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(5000, g + guestStep))}>
          +
        </button>
      </div>
    </div>
  );

  return (
    <div className="pb" ref={topRef} id="builder">
      {/* progress */}
      <ol className="pb-steps" aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s.id} className={i < stepIdx ? "is-done" : i === stepIdx ? "is-current" : ""} aria-current={i === stepIdx ? "step" : undefined}>
            <span>{i < stepIdx ? "✓" : i + 1}</span>
            {s.label}
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait" initial={false}>
        {/* ───── STEP 1: occasion ───── */}
        {step === "fn" && (
          <m.section
            key="fn"
            className="pb-fn"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            aria-labelledby="pb-fn-title"
          >
            <header className="pb-head">
              <p className="pb-kicker">Step 1 of 3</p>
              <h2 id="pb-fn-title">
                Kis mauke ki <em>Dham</em> hai?
              </h2>
              <p>Pick the occasion. We&apos;ll suggest a plate for it, and you can change anything.</p>
            </header>
            <div className="pb-fn-grid" role="radiogroup" aria-label="Occasion">
              {FUNCTIONS.map((f, i) => (
                <m.button
                  type="button"
                  role="radio"
                  aria-checked={fnId === f.id}
                  key={f.id}
                  className={`pb-fn-card${fnId === f.id ? " is-active" : ""}`}
                  onClick={() => chooseFn(f)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="pb-fn-icon" aria-hidden="true">
                    {f.icon}
                  </span>
                  <strong>{f.title}</strong>
                  <small>{f.hi}</small>
                  <span className="pb-fn-text">{f.text}</span>
                  <span className="pb-fn-check" aria-hidden="true">
                    ✓
                  </span>
                </m.button>
              ))}
            </div>
            <div className={`pb-fn-bar${fn ? " is-ready" : ""}`}>
              {GuestStepper}
              <button type="button" className="button button-red" disabled={!fn} onClick={() => goto("items")}>
                {fn ? `Next: fill the ${fn.title.toLowerCase()} plate` : "Pick an occasion first"} <ArrowRight />
              </button>
            </div>
          </m.section>
        )}

        {/* ───── STEP 2: items ───── */}
        {step === "items" && (
          <m.section
            key="items"
            className="pb-items"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            aria-label="Choose items"
          >
            <aside className="pb-panel" aria-label="Your plate">
              <div className="pb-panel-top">
                <button type="button" className="pb-fn-chip" onClick={() => goto("fn")}>
                  <span aria-hidden="true">{fn?.icon}</span> {fn?.title} <em>change</em>
                </button>
                <span className="pb-count">
                  {picked.length}/{MAX}
                </span>
              </div>
              <Plate ids={picked} landed={landed} onRemove={remove} plateRef={plateRef} />
              <div className="pb-panel-info">
                <div className="pb-sum">
                  <div>
                    <span>Per plate</span>
                    <strong>{rupee(perPlate)}</strong>
                  </div>
                  {guests > 1 && (
                    <div>
                      <span>× {guests} guests</span>
                      <strong>{rupee(total)}</strong>
                    </div>
                  )}
                </div>
                <button type="button" className="button button-red button-block pb-done-btn" disabled={!picked.length} onClick={() => goto("done")}>
                  {picked.length ? "Done, plate ready" : "Add items to your plate"} <ArrowRight />
                </button>
                {picked.length > 0 && (
                  <button type="button" className="pb-clear" onClick={clearAll}>
                    Clear plate
                  </button>
                )}
              </div>
            </aside>

            <div className="pb-browse">
              <header className="pb-head pb-head-sm">
                <p className="pb-kicker">Step 2 of 3</p>
                <h2>
                  Apni <em>pattal</em> sajao
                </h2>
              </header>

              <div className="pb-tools">
                <label className="pb-search">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                  <span className="sr-only">Search dishes</span>
                  <input
                    type="search"
                    placeholder="Search: madra, siddu, chai…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  {query && (
                    <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
                      ×
                    </button>
                  )}
                </label>
                {fn && (
                  <button type="button" className="pb-suggest" onClick={(e) => fillSuggested(e.currentTarget)}>
                    ✨ Suggested {fn.title.toLowerCase()} plate
                  </button>
                )}
              </div>

              <div className="pb-cats" role="tablist" aria-label="Categories">
                {CATS.map((c) => (
                  <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} className={cat === c.id ? "is-active" : ""} onClick={() => setCat(c.id)}>
                    {c.label}
                  </button>
                ))}
              </div>

              <ul className="pb-grid">
                <AnimatePresence initial={false}>
                  {results.map((it) => {
                    const on = picked.includes(it.id);
                    return (
                      <m.li
                        key={it.id}
                        data-item={it.id}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.25 }}
                      >
                        <button
                          type="button"
                          className={`pb-card${on ? " is-on" : ""}`}
                          aria-pressed={on}
                          onClick={(e) => toggle(it.id, e.currentTarget.querySelector(".pb-card-img"))}
                        >
                          <span className="pb-card-img">
                            {it.image && photos[it.image] && <Image src={photos[it.image]} alt="" fill sizes="(max-width: 600px) 45vw, 220px" />}
                            <span className="pb-card-add" aria-hidden="true">
                              {on ? "✓" : "+"}
                            </span>
                          </span>
                          <span className="pb-card-body">
                            <span className="pb-card-row">
                              <strong>{it.name}</strong>
                              <span className="pb-price">{rupee(it.price)}</span>
                            </span>
                            <span className="pb-card-desc">{it.description}</span>
                            <DishTags item={it} />
                          </span>
                        </button>
                      </m.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
              {results.length === 0 && (
                <p className="pb-empty">
                  &ldquo;{query}&rdquo; nahi mila. Try <button type="button" onClick={() => setQuery("madra")}>madra</button> or{" "}
                  <button type="button" onClick={() => { setQuery(""); setCat("all"); }}>see everything</button>.
                </p>
              )}
            </div>
          </m.section>
        )}

        {/* ───── STEP 3: done ───── */}
        {step === "done" && (
          <m.section
            key="done"
            className="pb-done"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            aria-labelledby="pb-done-title"
          >
            {!reduce && (
              <div className="pb-confetti" aria-hidden="true">
                {Array.from({ length: 22 }, (_, i) => (
                  <m.span
                    key={i}
                    style={{ left: `${(i * 47) % 100}%` }}
                    initial={{ y: -40, opacity: 0, rotate: 0 }}
                    animate={{ y: 520, opacity: [0, 1, 1, 0], rotate: (i % 2 ? 1 : -1) * (180 + i * 20) }}
                    transition={{ duration: 2.4 + (i % 5) * 0.3, delay: (i % 7) * 0.12, ease: "easeIn" }}
                  >
                    {i % 3 === 0 ? "🌼" : "🍃"}
                  </m.span>
                ))}
              </div>
            )}
            <div className="pb-done-plate">
              <m.div initial={{ scale: 0.7, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 90, damping: 12 }}>
                <Plate ids={picked} landed={new Set(picked)} className="is-big" />
              </m.div>
            </div>
            <div className="pb-receipt">
              <p className="pb-kicker">Step 3 of 3</p>
              <h2 id="pb-done-title">
                Wah! Pattal <em>taiyaar</em> hai.
              </h2>
              <p className="pb-receipt-meta">
                <span>
                  {fn?.icon} {fn?.title}
                </span>
                <span>👥 {guests} {guests === 1 ? "guest" : "guests"}</span>
              </p>
              <ol className="pb-bill">
                {picked.map((id) => (
                  <li key={id}>
                    <span>{BY_ID[id].name}</span>
                    <i />
                    <span>{rupee(BY_ID[id].price)}</span>
                  </li>
                ))}
              </ol>
              <div className="pb-totals">
                <div>
                  <span>Per plate</span>
                  <strong>{rupee(perPlate)}</strong>
                </div>
                {guests > 1 && (
                  <div className="is-grand">
                    <span>Estimate for {guests}</span>
                    <strong>{rupee(total)}</strong>
                  </div>
                )}
              </div>
              <p className="pb-fine">Menu prices. Group &amp; catering rates are usually lower, and we confirm the final price on WhatsApp.</p>

              <div className="pb-form">
                <div className="field">
                  <label htmlFor="pb-name">Your name</label>
                  <input id="pb-name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ankita" />
                </div>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="pb-date">Date</label>
                    <input id="pb-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                  </div>
                  {GuestStepper}
                </div>
                <div className="field">
                  <label htmlFor="pb-note">Anything else? (optional)</label>
                  <input id="pb-note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Venue, timing, less spicy…" />
                </div>
              </div>

              <button type="button" className="button button-wa button-block" onClick={send}>
                <WhatsApp /> Send my plate on WhatsApp <ArrowRight />
              </button>
              <div className="pb-done-links">
                <button type="button" onClick={() => goto("items")}>← Edit plate</button>
                <button
                  type="button"
                  onClick={() => {
                    clearAll();
                    setFnId(null);
                    goto("fn");
                  }}
                >
                  Start over
                </button>
              </div>
            </div>
          </m.section>
        )}
      </AnimatePresence>

      {/* items flying onto the plate */}
      <div className="pb-flights" aria-hidden="true">
        {flights.map((f) => {
          const it = BY_ID[f.id];
          const midX = (f.from.x + f.to.x) / 2;
          const midY = Math.min(f.from.y, f.to.y) - 90;
          return (
            <m.div
              key={f.key}
              className="pb-flight"
              style={{ width: f.from.w, height: f.from.w }}
              initial={{ x: f.from.x, y: f.from.y, scale: 1, rotate: 0 }}
              animate={{ x: [f.from.x, midX, f.to.x], y: [f.from.y, midY, f.to.y], scale: [1, 0.85, f.to.w / f.from.w], rotate: [0, -30, -360] }}
              transition={{ duration: 0.8, ease: [0.5, 0, 0.25, 1], times: [0, 0.45, 1] }}
              onAnimationComplete={() => {
                land(f.id);
                setFlights((all) => all.filter((x) => x.key !== f.key));
              }}
            >
              {it.image && photos[it.image] && <Image src={photos[it.image]} alt="" fill sizes="160px" />}
            </m.div>
          );
        })}
      </div>

      <AnimatePresence>
        {toast && (
          <m.div className="pb-toast" role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            {toast}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

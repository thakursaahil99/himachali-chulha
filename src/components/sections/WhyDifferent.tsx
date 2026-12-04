import { SplitText } from "@/components/SplitText";
import { Asterisk } from "@/components/Icons";

const points = [
  {
    icon: "🔥",
    title: "Cooked on chulha, not rushed",
    text: "Madra simmered for hours on a low flame, the way botis have always made it.",
  },
  {
    icon: "🌾",
    title: "Pahadi ingredients",
    text: "Kangra rice, local rajma and hill spices sourced from Himachal, so it tastes like it does back home.",
  },
  {
    icon: "🍃",
    title: "Served on pattal",
    text: "Dham on leaf plates, served in courses, the traditional way. Sit down, slow down, have seconds.",
  },
];

export function WhyDifferent() {
  return (
    <section className="why" aria-labelledby="why-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">
            <Asterisk /> Why we're different
          </p>
          <SplitText id="why-title" className="section-title" lines={[{ text: "Not just Himachali." }, { text: "Himachali the right way.", em: true }]} />
        </div>
        <p data-reveal>
          Plenty of places put “pahadi” on the menu. We cook it the way it's made for a village Dham: slowly, over fire,
          with ingredients from the hills.
        </p>
      </div>
      <div className="why-grid">
        {points.map((p, i) => (
          <article className="why-card" key={p.title} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
            <span className="why-num" aria-hidden="true">
              0{i + 1}
            </span>
            <div className="why-icon" aria-hidden="true">
              {p.icon}
            </div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

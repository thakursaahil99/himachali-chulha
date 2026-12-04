import { Asterisk } from "@/components/Icons";

const words = ["PAHADI FLAVORS", "MADRA · SIDDU · SEPU BADI", "MADE WITH PYAAR", "SERVED ON PATTAL", "COOKED ON CHULHA"];

export function Ticker() {
  const run = [...words, ...words];
  return (
    <div className="ticker" role="marquee" aria-label={words.join(", ")}>
      <div aria-hidden="true">
        {run.map((w, i) => (
          <span key={i} style={{ display: "contents" }}>
            {w} <Asterisk size={16} />
          </span>
        ))}
      </div>
    </div>
  );
}

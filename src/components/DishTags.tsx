import { tagMeta, type MenuItem, type Tag } from "@/data/menu";

const TAG_ORDER: Tag[] = ["bestseller", "spicy", "gf", "seasonal"];

/** Veg mark + small tag pills (bestseller / spicy / GF / seasonal). */
export function DishTags({ item }: { item: MenuItem }) {
  const shown = TAG_ORDER.filter((t) => item.tags.includes(t));
  return (
    <span className="menu-tags">
      {item.tags.includes("veg") && <span className="veg-mark" role="img" aria-label="Vegetarian" title="Vegetarian" />}
      {shown.map((t) => (
        <span key={t} className={`tag tag-${t}`} title={tagMeta[t].label}>
          {t === "bestseller" && <span aria-hidden="true">★</span>}
          {t === "spicy" && <span aria-hidden="true">🌶️</span>}
          {t === "seasonal" && <span aria-hidden="true">🍃</span>}
          {tagMeta[t].short}
        </span>
      ))}
    </span>
  );
}

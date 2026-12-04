import { site, fmtTime } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { SplitText } from "@/components/SplitText";
import { Asterisk, Download } from "@/components/Icons";
import { MenuExplorer } from "@/components/client/MenuExplorer";

export function Menu() {
  return (
    <section className="menu-section" id="menu" aria-labelledby="menu-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">
            <Asterisk /> The full menu
          </p>
          <SplitText id="menu-title" className="section-title" lines={[{ text: "Good food." }, { text: "Even better company.", em: true }]} />
        </div>
        <p data-reveal>
          Made from scratch, served with heart and always best shared. Dham is served daily{" "}
          {fmtTime(site.dhamHours.open)}–{fmtTime(site.dhamHours.close)}.
        </p>
      </div>

      <MenuExplorer />

      <div className="menu-foot">
        <div className="menu-legend" aria-label="Menu legend">
          <span>
            <span className="veg-mark" aria-hidden="true" /> Vegetarian
          </span>
          <span>
            <span className="tag tag-bestseller">★ Bestseller</span>
          </span>
          <span>
            <span className="tag tag-spicy">🌶️ Spicy</span>
          </span>
          <span>
            <span className="tag tag-gf">GF</span> Gluten-free
          </span>
          <span>
            <span className="tag tag-seasonal">🍃 Seasonal</span>
          </span>
        </div>
        <a className="button button-dark" href="/menu.pdf" download {...trackAttrs("menu_download", "menu_pdf", "menu")}>
          Download menu (PDF) <Download />
        </a>
      </div>
    </section>
  );
}

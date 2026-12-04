import Link from "next/link";
import { site, addressText, telLink, instagramLink, hoursSummary, fmtTime, directionsLink, navLinks, waLink, waMessages } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { Instagram, WhatsApp } from "@/components/Icons";
import { Logo } from "@/components/Logo";

export function Footer() {
  const ig = instagramLink();
  return (
    <footer className="site-footer on-dark">
      <div className="footer-cta">
        <p className="footer-big">
          Hungry yet? <em>Your table is waiting.</em>
        </p>
        <a
          className="button button-accent"
          href={waLink(waMessages.book)}
          target="_blank"
          rel="noopener"
          {...trackAttrs("whatsapp_click", "book_table", "footer")}
        >
          Book on WhatsApp <WhatsApp />
        </a>
      </div>
      <div className="footer-top">
        <div>
          <Link className="wordmark footer-logo" href="/" aria-label="Himachali Chulha home">
            <Logo markSize={60} sub={false} />
          </Link>
          <p className="footer-tagline">{site.tagline}</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Visit</h3>
          <address>
            <a href={directionsLink()} target="_blank" rel="noopener" {...trackAttrs("directions_click", "address", "footer")}>
              {addressText()}
            </a>
          </address>
          <h3 style={{ marginTop: 22 }}>Hours</h3>
          <p className="small">{hoursSummary()}</p>
          <p className="small">
            Dham {fmtTime(site.dhamHours.open)} – {fmtTime(site.dhamHours.close)}
          </p>
        </div>
        <div>
          <h3>Say hello</h3>
          <ul>
            <li>
              <a href={telLink()} {...trackAttrs("call_click", "call", "footer")}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={waLink(waMessages.general)} target="_blank" rel="noopener" {...trackAttrs("whatsapp_click", "general", "footer")}>
                WhatsApp us
              </a>
            </li>
            {ig && (
              <li>
                <a href={ig} target="_blank" rel="noopener" {...trackAttrs("instagram_click", "instagram", "footer")}>
                  <Instagram size={15} /> @{site.instagram.replace(/^@/, "")}
                </a>
              </li>
            )}
            <li>
              <a href="/menu.pdf" download {...trackAttrs("menu_download", "menu_pdf", "footer")}>
                Download menu (PDF)
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name} · <Link href="/credits">Photo credits</Link>
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useScroll, useSpring } from "motion/react";
import { navLinks, waLink, waMessages, telLink, site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { WhatsApp, Phone } from "@/components/Icons";
import { Logo } from "@/components/Logo";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on navigation; lock scroll + Escape while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const desktopLinks = navLinks.filter((l) => l.href !== "/");

  return (
    <>
      <m.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <header id="top" className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <Link className="wordmark" href="/" aria-label="Himachali Chulha home">
          <Logo priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {desktopLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={l.href === "/order" ? "nav-highlight" : undefined}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          className="button button-dark header-cta"
          href={waLink(waMessages.book)}
          target="_blank"
          rel="noopener"
          {...trackAttrs("whatsapp_click", "book_table", "header")}
        >
          Book a Table <WhatsApp size={16} />
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-drawer"
            className="drawer on-dark"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.2, 1] }}
          >
            <nav aria-label="Mobile navigation">
              {navLinks.map((l, i) => (
                <m.div
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined} onClick={() => setOpen(false)}>
                    <small>0{i + 1}</small>
                    {l.label}
                  </Link>
                </m.div>
              ))}
            </nav>
            <m.div className="drawer-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <a
                className="button button-wa button-block"
                href={waLink(waMessages.book)}
                target="_blank"
                rel="noopener"
                {...trackAttrs("whatsapp_click", "book_table", "drawer")}
              >
                Book a table on WhatsApp <WhatsApp />
              </a>
              <a className="button button-ghost button-block" href={telLink()} {...trackAttrs("call_click", "call", "drawer")}>
                Call {site.phoneDisplay} <Phone />
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}

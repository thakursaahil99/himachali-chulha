/**
 * Generates public/menu.pdf from src/data/menu.ts + src/config/site.ts, so the
 * downloadable menu always matches the website.
 *
 *   npm run menu:pdf      (also runs automatically before `npm run build`)
 *
 * Node 22.6+ loads the .ts data files directly (type stripping).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, rgb } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import { menu, tagMeta } from "../src/data/menu.ts";
import { site, fmtTime, hoursSummary, fullAddress } from "../src/config/site.ts";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const font = (f) => fs.readFileSync(path.join(root, "scripts/fonts", f));

const hex = (h) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const C = { bg: hex("#fbf5e8"), fg: hex("#2a1a0f"), red: hex("#1f5a3d"), muted: hex("#6a5240"), accent: hex("#f5c04a"), line: hex("#dfcba4") };

const doc = await PDFDocument.create();
doc.registerFontkit(fontkit);
const F = {
  body: await doc.embedFont(font("dm-sans-latin-400-normal.ttf"), { subset: true }),
  bold: await doc.embedFont(font("dm-sans-latin-700-normal.ttf"), { subset: true }),
  rupee: await doc.embedFont(font("dm-sans-latin-ext-700-normal.ttf"), { subset: true }),
  display: await doc.embedFont(font("playfair-display-latin-700-normal.ttf"), { subset: true }),
  italic: await doc.embedFont(font("playfair-display-latin-400-italic.ttf"), { subset: true }),
};
const logo = await doc.embedPng(fs.readFileSync(path.join(root, "public", "logo.png")));
doc.setTitle(`${site.name} – Menu`);
doc.setAuthor(site.name);
doc.setSubject("Authentic Himachali Dham & Pahadi food");

const W = 595.28, H = 841.89, M = 48; // A4
let page, y;

const phoneOk = !/x/i.test(site.phoneE164);
const footerBits = [fullAddress(), phoneOk ? site.phoneDisplay : "", hoursSummary()].filter(Boolean).join("  ·  ");

function newPage(first = false) {
  page = doc.addPage([W, H]);
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.bg });
  if (first) {
    page.drawRectangle({ x: 0, y: H - 170, width: W, height: 170, color: hex("#2a1a0f") });
    const lh = 134;
    const lw = (logo.width / logo.height) * lh;
    page.drawImage(logo, { x: M - 6, y: H - 152, width: lw, height: lh });
    const tx = M + lw + 18;
    page.drawText("MENU", { x: tx, y: H - 70, size: 26, font: F.display, color: C.bg, characterSpacing: 3 });
    page.drawText("AUTHENTIC HIMACHALI DHAM & PAHADI FOOD", { x: tx, y: H - 92, size: 8, font: F.bold, color: C.accent, characterSpacing: 1.4 });
    page.drawText("All dishes vegetarian", { x: tx, y: H - 112, size: 9.5, font: F.body, color: C.bg });
    page.drawText(`Dham served daily ${fmtTime(site.dhamHours.open)}–${fmtTime(site.dhamHours.close)}`, { x: tx, y: H - 126, size: 9.5, font: F.body, color: C.bg });
    y = H - 210;
  } else {
    page.drawText("Himachali Chulha — Menu (continued)", { x: M, y: H - 50, size: 10, font: F.bold, color: C.muted });
    y = H - 80;
  }
  page.drawLine({ start: { x: M, y: 46 }, end: { x: W - M, y: 46 }, thickness: 0.6, color: C.line });
  page.drawText(footerBits, { x: M, y: 30, size: 8, font: F.body, color: C.muted, maxWidth: W - 2 * M });
}

function wrap(text, f, size, max) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (f.widthOfTextAtSize(t, size) > max && line) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

function ensure(h) {
  if (y - h < 64) newPage();
}

newPage(true);

for (const cat of menu) {
  ensure(70);
  page.drawText(cat.label, { x: M, y, size: 24, font: F.display, color: C.red });
  y -= 18;
  page.drawText(cat.blurb, { x: M, y, size: 11, font: F.italic, color: C.muted });
  y -= 14;
  page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 1, color: C.red });
  y -= 22;

  for (const item of cat.items) {
    const descLines = wrap(item.description, F.body, 9.5, W - 2 * M - 70);
    const extra = [item.options ? `Choose: ${item.options.join(" / ")}` : "", item.note ?? ""].filter(Boolean);
    ensure(20 + descLines.length * 13 + extra.length * 12 + 10);

    page.drawText(item.name, { x: M, y, size: 12.5, font: F.bold, color: C.fg });
    const tags = item.tags.filter((t) => t !== "veg").map((t) => tagMeta[t].short.toUpperCase());
    if (tags.length) {
      const nx = M + F.bold.widthOfTextAtSize(item.name, 12.5) + 8;
      page.drawText(tags.join("  ·  "), { x: nx, y: y + 1, size: 7, font: F.bold, color: C.red, characterSpacing: 0.6 });
    }
    // price, right-aligned: "₹" from the latin-ext subset + digits
    const num = String(item.price);
    const nw = F.bold.widthOfTextAtSize(num, 12.5);
    const rw = F.rupee.widthOfTextAtSize("₹", 12.5);
    page.drawText(num, { x: W - M - nw, y, size: 12.5, font: F.bold, color: C.fg });
    page.drawText("₹", { x: W - M - nw - rw - 1, y, size: 12.5, font: F.rupee, color: C.fg });
    y -= 15;

    for (const l of descLines) {
      page.drawText(l, { x: M, y, size: 9.5, font: F.body, color: C.muted });
      y -= 13;
    }
    for (const e of extra) {
      page.drawText(e, { x: M, y, size: 8.5, font: F.bold, color: C.fg });
      y -= 12;
    }
    y -= 10;
  }
  y -= 12;
}

ensure(60);
page.drawText("First visit? Say “First Dham” and your Mittha is on us (dine-in only).".replace(/[“”]/g, '"'), {
  x: M, y, size: 10.5, font: F.italic, color: C.red,
});
y -= 16;
page.drawText("Book a table on WhatsApp — see the website for the link and today's hours.", { x: M, y, size: 9, font: F.body, color: C.muted });

const out = path.join(root, "public", "menu.pdf");
fs.writeFileSync(out, await doc.save());
console.log(`menu.pdf written (${doc.getPageCount()} pages) → ${path.relative(root, out)}`);

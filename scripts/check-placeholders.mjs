/**
 * Lists everything still left as a placeholder before going live.
 *   npm run check
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const files = ["src/config/site.ts", "src/data/menu.ts", "src/data/reviews.ts", "src/data/faq.ts", "src/data/gallery.ts", "src/data/photos.ts", "src/components/sections/Story.tsx", "src/app/(site)/catering/page.tsx"];

let count = 0;
for (const f of files) {
  const lines = fs.readFileSync(path.join(root, f), "utf8").split("\n");
  lines.forEach((l, i) => {
    if (/TODO|"\[[^"\]]*\]"|XXXXX/.test(l)) {
      count++;
      console.log(`${f}:${i + 1}  ${l.trim().slice(0, 110)}`);
    }
  });
}
console.log(count ? `\n${count} line(s) still need real info.` : "\nAll placeholders filled. Ready to ship!");

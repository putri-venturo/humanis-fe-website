import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "content", "panduan");

/** Raw HTML fragment for a guide page, mirrored from panduan-humanis.netlify.app. */
export function getPanduanContent(slug: string): string {
  return fs.readFileSync(path.join(DIR, `${slug}.html`), "utf8");
}

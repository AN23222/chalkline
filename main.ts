import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const coverTitle = "CHALKLINE";
const page = readFileSync(join(root, "index.html"), "utf8");
const marks = ["src/palette.js", "src/cover.js", coverTitle];

for (const mark of marks) {
  if (!page.includes(mark)) {
    throw new Error("cover page is missing " + mark);
  }
}

console.log("CHALKLINE cover entrypoint ok");

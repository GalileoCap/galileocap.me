// Fails when a published page has an external link that opens in the same tab.
// Usage: node scripts/check-links.mjs <file or directory>...
import { readFileSync } from "node:fs";
import { files } from "./files.mjs";
import { sameTabLinks } from "./new-tab.mjs";

/** @effects reads the file system, writes to stderr, sets the exit code */
function main(paths) {
  const found = paths
    .flatMap(files)
    .filter((file) => file.endsWith(".html"))
    .flatMap((file) => sameTabLinks(readFileSync(file, "utf8")).map((tag) => `${file}: ${tag}`));
  for (const line of found) console.error(line);
  if (found.length > 0) {
    console.error('External links must open in a new tab (target="_blank").');
    process.exitCode = 1;
  }
}

main(process.argv.slice(2));

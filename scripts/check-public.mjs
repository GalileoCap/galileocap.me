// Fails when a published file or a tracked file shows an email address other than the public one.
// Usage: node scripts/check-public.mjs <file or directory>...
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { foreignEmails, PUBLIC_EMAIL } from "./public-email.mjs";

/** @effects reads the file system */
function files(path) {
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path).flatMap((name) => files(join(path, name)));
}

/** @effects reads the file system, writes to stderr, sets the exit code */
function main(paths) {
  const found = paths.flatMap(files).flatMap((file) =>
    foreignEmails(readFileSync(file, "utf8")).map((address) => `${file}: ${address}`),
  );
  for (const line of found) console.error(line);
  if (found.length > 0) {
    console.error(`Only ${PUBLIC_EMAIL} may be published.`);
    process.exitCode = 1;
  }
}

main(process.argv.slice(2));

import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/** Every file under `path`, or `path` itself when it is a file.
 * @effects reads the file system */
export function files(path) {
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path).flatMap((name) => files(join(path, name)));
}

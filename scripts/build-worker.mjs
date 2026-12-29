import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const catalogPath = resolve(root, "src/domain/profile-catalog.js");
const workerPath = resolve(root, "src/worker/index.js");
const outputPath = resolve(root, "dist/index.js");

const [catalogSource, workerSource] = await Promise.all([
  readFile(catalogPath, "utf8"),
  readFile(workerPath, "utf8")
]);

const importLine = 'import { PROFILE_CATEGORIES, PROFILE_FIELD_COUNT } from "../domain/profile-catalog.js";';
if (!workerSource.includes(importLine)) {
  throw new Error("Worker catalog import was not found; update the bundler deliberately.");
}

const catalogModule = catalogSource
  .replace(/^export\\s+/gm, "")
  .trim();

const bundled = workerSource
  .replace(importLine, catalogModule)
  .trimStart();

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, bundled + "\\n", "utf8");
process.stdout.write("Built dist/index.js\\n");

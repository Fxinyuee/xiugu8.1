import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, "dist");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

await Promise.all([
  cp(join(root, "index.html"), join(output, "index.html")),
  cp(join(root, "assets"), join(output, "assets"), { recursive: true }),
]);

try {
  await cp(join(root, "_headers"), join(output, "_headers"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

console.log("Static site built successfully in dist/");

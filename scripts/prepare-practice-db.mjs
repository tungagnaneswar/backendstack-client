import { cp, copyFile, mkdir, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Both engines load on demand, with their binaries served by the same origin.
const java = dirname(fileURLToPath(import.meta.resolve("@live-codes/java-wasm")));
await cp(java, "public/practice-java", { recursive: true });
for (const name of ["LICENSE", "THIRD-PARTY-NOTICES.md"]) {
  await copyFile(join(java, "..", name), join("public/practice-java", name));
}

// Keep PGlite's ES modules and their relative WebAssembly URLs together.
// Only SQL users fetch these files, on the first run of a query.
const source = dirname(fileURLToPath(import.meta.resolve("@electric-sql/pglite")));
const destination = "public/practice-db";
await mkdir(destination, { recursive: true });
await copyFile(join(source, "..", "LICENSE"), join(destination, "LICENSE.txt"));
for (const name of await readdir(source)) {
  if (/\.(js|data|wasm)$/.test(name)) {
    await copyFile(join(source, name), join(destination, name));
  }
}

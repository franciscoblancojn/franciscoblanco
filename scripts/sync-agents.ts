// Genera CLAUDE.md y AGENTS.md desde .ai/CONTEXT.md. Uso: node --experimental-strip-types scripts/sync-agents.ts [--check]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(resolve(root, ".ai/CONTEXT.md"), "utf8");
const header =
  "<!-- GENERADO desde .ai/CONTEXT.md con `npm run sync:agents`. No editar a mano. -->\n\n";
const output = header + source;
const targets = ["CLAUDE.md", "AGENTS.md"];
const check = process.argv.includes("--check");

let failed = false;
for (const name of targets) {
  const path = resolve(root, name);
  if (check) {
    const current = existsSync(path) ? readFileSync(path, "utf8") : null;
    if (current !== output) {
      console.error(`✗ ${name} no coincide con .ai/CONTEXT.md`);
      failed = true;
    } else {
      console.log(`✓ ${name} en paridad`);
    }
  } else {
    writeFileSync(path, output);
    console.log(`escrito ${name}`);
  }
}
process.exit(failed ? 1 : 0);

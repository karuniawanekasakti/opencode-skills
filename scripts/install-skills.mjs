import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const targetFlagIndex = args.indexOf("--target");

if (targetFlagIndex === -1 || !args[targetFlagIndex + 1]) {
  console.error("Usage: npm run install:skills -- --target <project-path>");
  process.exit(1);
}

const targetRoot = resolve(process.cwd(), args[targetFlagIndex + 1]);
const source = resolve(process.cwd(), ".opencode");
const destination = resolve(targetRoot, ".opencode");

if (!existsSync(source)) {
  console.error("Source .opencode folder not found.");
  process.exit(1);
}

cpSync(source, destination, { recursive: true, force: true });
console.log(`Installed skills to: ${destination}`);

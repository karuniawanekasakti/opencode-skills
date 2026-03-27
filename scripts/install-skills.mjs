import { cpSync, existsSync } from "node:fs";
import { normalize, resolve } from "node:path";

const args = process.argv.slice(2);
const targetFlagIndex = args.indexOf("--target");

if (targetFlagIndex === -1 || !args[targetFlagIndex + 1]) {
  console.error("Usage: npm run install:skills -- --target <project-path>");
  process.exit(1);
}

const targetRoot = resolve(process.cwd(), args[targetFlagIndex + 1]);
const source = resolve(process.cwd(), ".opencode");
const destination = resolve(targetRoot, ".opencode");

const canonical = (value) => {
  const normalized = normalize(resolve(value)).replace(/[\\/]+$/, "");
  return process.platform === "win32" ? normalized.toLowerCase() : normalized;
};

if (!existsSync(source)) {
  console.error("Source .opencode folder not found.");
  process.exit(1);
}

if (canonical(source) === canonical(destination)) {
  console.log(`Skipped: source and destination are the same path (${destination}).`);
  process.exit(0);
}

cpSync(source, destination, { recursive: true, force: true });
console.log(`Installed skills to: ${destination}`);

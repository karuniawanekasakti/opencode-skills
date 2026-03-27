import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const skillsRoot = resolve(process.cwd(), ".opencode", "skills");
const nameRegex = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const errors = [];

const parseFrontmatter = (content) => {
  if (!content.startsWith("---\n")) return null;
  const end = content.indexOf("\n---", 4);
  if (end === -1) return null;
  const raw = content.slice(4, end).trim();
  const fields = {};

  for (const line of raw.split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    fields[key] = value;
  }

  return fields;
};

for (const entry of readdirSync(skillsRoot)) {
  const dir = resolve(skillsRoot, entry);
  if (!statSync(dir).isDirectory()) continue;

  const skillFile = resolve(dir, "SKILL.md");
  let content = "";

  try {
    content = readFileSync(skillFile, "utf8");
  } catch {
    errors.push(`${entry}: missing SKILL.md`);
    continue;
  }

  const frontmatter = parseFrontmatter(content);
  if (!frontmatter) {
    errors.push(`${entry}: invalid or missing YAML frontmatter`);
    continue;
  }

  if (!frontmatter.name) errors.push(`${entry}: missing required field 'name'`);
  if (!frontmatter.description) {
    errors.push(`${entry}: missing required field 'description'`);
  }

  if (frontmatter.name && frontmatter.name !== entry) {
    errors.push(`${entry}: frontmatter name must match directory name`);
  }

  if (frontmatter.name && !nameRegex.test(frontmatter.name)) {
    errors.push(`${entry}: invalid skill name format`);
  }

  if (frontmatter.description && frontmatter.description.length > 1024) {
    errors.push(`${entry}: description must be <= 1024 chars`);
  }
}

if (errors.length > 0) {
  console.error("Skill validation failed:\n- " + errors.join("\n- "));
  process.exit(1);
}

console.log("All skills are valid.");

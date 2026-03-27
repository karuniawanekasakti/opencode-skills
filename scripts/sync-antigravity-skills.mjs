import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const OWNER = "vudovn";
const REPO = "antigravity-kit";
const BRANCH = "main";
const SOURCE_ROOT = ".agent/skills";
const DEST_ROOT = resolve(process.cwd(), ".opencode", "skills");

const allowedFrontmatterKeys = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata"
]);

const githubJson = async (path) => {
  const url = `https://api.github.com/repos/${OWNER}/${REPO}/contents/${encodeURIComponent(path).replace(/%2F/g, "/")}?ref=${BRANCH}`;
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "opencode-skills-kit"
    }
  });

  if (!response.ok) {
    throw new Error(`GitHub API failed (${response.status}) for ${path}`);
  }

  return response.json();
};

const downloadText = async (url) => {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "opencode-skills-kit"
    }
  });

  if (!response.ok) {
    throw new Error(`Download failed (${response.status}) for ${url}`);
  }

  return response.text();
};

const splitFrontmatter = (content) => {
  if (!content.startsWith("---\n")) {
    return { frontmatter: {}, body: content };
  }

  const end = content.indexOf("\n---", 4);
  if (end === -1) {
    return { frontmatter: {}, body: content };
  }

  const frontmatterRaw = content.slice(4, end).trim();
  const body = content.slice(end + 4).replace(/^\n/, "");
  const frontmatter = {};
  let currentMapKey = "";

  for (const line of frontmatterRaw.split("\n")) {
    if (line.startsWith("  ") && currentMapKey === "metadata") {
      const mapLine = line.trim();
      const idx = mapLine.indexOf(":");
      if (idx !== -1) {
        const key = mapLine.slice(0, idx).trim();
        const value = mapLine.slice(idx + 1).trim();
        if (!frontmatter.metadata) frontmatter.metadata = {};
        frontmatter.metadata[key] = value;
      }
      continue;
    }

    const idx = line.indexOf(":");
    if (idx === -1) continue;

    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();

    currentMapKey = key;
    if (key === "metadata") {
      frontmatter.metadata = frontmatter.metadata ?? {};
      continue;
    }

    frontmatter[key] = value;
  }

  return { frontmatter, body };
};

const normalizeFrontmatter = (skillName, sourceFrontmatter) => {
  const cleaned = {
    name: skillName,
    description:
      sourceFrontmatter.description ||
      `Imported skill from antigravity-kit: ${skillName}`,
    license: sourceFrontmatter.license || "MIT",
    compatibility: "opencode",
    metadata: {
      source: `${OWNER}/${REPO}`,
      source_path: `${SOURCE_ROOT}/${skillName}/SKILL.md`
    }
  };

  for (const [key, value] of Object.entries(sourceFrontmatter)) {
    if (!allowedFrontmatterKeys.has(key)) continue;
    if (key === "name") continue;
    if (key === "metadata") continue;
    cleaned[key] = value;
  }

  if (sourceFrontmatter.metadata && typeof sourceFrontmatter.metadata === "object") {
    cleaned.metadata = {
      ...cleaned.metadata,
      ...sourceFrontmatter.metadata
    };
  }

  return cleaned;
};

const renderFrontmatter = (fm) => {
  const lines = ["---"];
  lines.push(`name: ${fm.name}`);
  lines.push(`description: ${fm.description}`);

  if (fm.license) lines.push(`license: ${fm.license}`);
  if (fm.compatibility) lines.push(`compatibility: ${fm.compatibility}`);

  if (fm.metadata && Object.keys(fm.metadata).length > 0) {
    lines.push("metadata:");
    for (const [key, value] of Object.entries(fm.metadata)) {
      lines.push(`  ${key}: ${String(value)}`);
    }
  }

  lines.push("---");
  return lines.join("\n");
};

const main = async () => {
  const entries = await githubJson(SOURCE_ROOT);
  const skillDirs = entries
    .filter((entry) => entry.type === "dir")
    .map((entry) => entry.name)
    .sort();

  let imported = 0;

  for (const skillName of skillDirs) {
    const skillEntries = await githubJson(`${SOURCE_ROOT}/${skillName}`);
    const skillFile = skillEntries.find(
      (entry) => entry.type === "file" && entry.name === "SKILL.md"
    );

    if (!skillFile?.download_url) continue;

    const raw = await downloadText(skillFile.download_url);
    const { frontmatter, body } = splitFrontmatter(raw);
    const normalized = normalizeFrontmatter(skillName, frontmatter);
    const output = `${renderFrontmatter(normalized)}\n\n${body.trim()}\n`;

    const destinationDir = resolve(DEST_ROOT, skillName);
    const destinationFile = resolve(destinationDir, "SKILL.md");

    mkdirSync(destinationDir, { recursive: true });
    writeFileSync(destinationFile, output, "utf8");
    imported += 1;
  }

  console.log(`Imported ${imported} skills from ${OWNER}/${REPO}.`);
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

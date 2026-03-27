# opencode-skills-kit

Library starter untuk **OpenCode Agent Skills** (format resmi `SKILL.md`) — terinspirasi dari pola distribusi seperti antigravity-kit, tapi mengikuti aturan validasi OpenCode.

## Struktur

```text
.opencode/
  skills/
    git-release/
      SKILL.md
    api-debug/
      SKILL.md
    test-design/
      SKILL.md
```

## Aturan penting (OpenCode)

- Setiap skill harus ada di: `.opencode/skills/<name>/SKILL.md`
- `SKILL.md` wajib diawali YAML frontmatter dengan field:
  - `name` (required)
  - `description` (required)
  - `license` (optional)
  - `compatibility` (optional)
  - `metadata` (optional map string→string)
- `name` harus sama dengan nama folder.
- Format `name` harus cocok regex: `^[a-z0-9]+(-[a-z0-9]+)*$`

## Pakai langsung di project

Copy folder `.opencode` ini ke root project kamu.

```bash
npm run install:skills -- --target "../my-project"
```

Atau manual:

```bash
# dari root repo ini
cp -r .opencode ../my-project/
```

## Sinkronisasi dari antigravity-kit

Untuk menarik semua skill dari `vudovn/antigravity-kit/.agent/skills` lalu mengubahnya ke format OpenCode:

```bash
npm run sync:antigravity
```

Setelah itu validasi:

```bash
npm run validate:skills
```

## Load skill di OpenCode

Di agent/toolchain, skill akan muncul di tool `skill`, lalu dipanggil dengan:

```ts
skill({ name: "git-release" })
```

## Roadmap library

- Tambah lebih banyak skill domain-specific
- Versioning & changelog
- Publish sebagai npm package untuk `npx`

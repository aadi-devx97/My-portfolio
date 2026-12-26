# Updating site content

This site is built from markdown project folders and typed data files. You do not need to edit components to add, reorder, or hide content.

## Projects (`src/content/projects/`)

Each project lives in its own folder under `src/content/projects/<slug>/index.md` alongside its screenshot images (`.webp` recommended).

### Required and optional fields

The schema is enforced at build time in `src/content.config.ts`:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | Project name |
| `summary` | Yes | One-sentence description shown on the home page and in meta descriptions |
| `tier` | Yes | `station` (featured + `/work/<slug>` case study), `stop` (smaller card), or `list` (Other work) |
| `order` | Yes | Number controlling display order (lowest first) |
| `line` | Yes | `green`, `orange`, `magenta`, `blue`, `amber`, or `none` |
| `stack` | No | List of technologies (`[]` by default) |
| `liveUrl` | No | Full URL to the live demo |
| `codeUrl` | No | Full URL to the source repository |
| `demoNote` | No | Note shown below the stack (e.g. Render free-tier cold start warning) |
| `cover` | No | `{ src: ./cover.webp, alt: "..." }` |
| `screenshots` | No | Array of `{ src: ./screen.webp, alt: "...", caption: "..." }` for the case study page |
| `draft` | No | Set `true` to hide the project from the build (`false` by default) |

### Common project tasks

- **Add a project:** Create `src/content/projects/my-project/index.md` with frontmatter above, plus any WebP screenshots in the same folder. If `tier: station`, a `/work/my-project` case study page is generated automatically from the Markdown body.
- **Edit a project:** Update frontmatter or the Markdown body in `src/content/projects/<slug>/index.md`.
- **Reorder or change prominence:** Change `order` (sorting) or `tier` (`station`, `stop`, `list`).
- **Hide a project:** Set `draft: true` in its `index.md`.

## Site data (`src/data/`)

- **Profile, headline, Japanese line, AI note, Python tools link:** `src/data/profile.ts`
- **Skills (4 lines):** `src/data/skills.ts`
- **Education:** `src/data/education.ts`
- **Services:** `src/data/services.ts`
- **Contact (email, WhatsApp, LinkedIn, GitHub):** `src/data/contact.ts`

## Resume, colours, and domain

- **Resume:** Replace `public/resume.pdf` with a file of the same name. (Check before launch whether your phone number should stay in the public PDF.)
- **Colours and typography:** Edit `src/styles/tokens.css`. Do not hard-code colours in components.
- **Live site URL:** Update `site` in `astro.config.mjs` before deploying so canonical links, Open Graph URLs, and `sitemap-index.xml` point to your live domain.

## Current TODOs before launch

- Add `whatsappNumber` in `src/data/contact.ts`.
- Add `liveUrl` and `codeUrl` for SplitEasy (`src/content/projects/spliteasy/index.md`).
- Add summary, stack, links, and cover screenshot for StudioFlow (`src/content/projects/studioflow/index.md`).
- Add summary and links for Joineazy (`src/content/projects/joineazy/index.md`).
- Add retaken WebP screenshots (`cover` and `screenshots`) to the station project folders.
- Update `site` in `astro.config.mjs` to your production URL.

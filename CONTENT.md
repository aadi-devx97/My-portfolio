# Updating site content

This site is built from markdown project folders and typed data files. Every published project receives a glass card on the home page and its own `/work/<slug>/` case study page.

## Projects (`src/content/projects/`)

Each project lives in its own folder under `src/content/projects/<slug>/index.md` alongside its screenshot images (`.webp` recommended).

### Required and optional fields

The schema is enforced at build time in `src/content.config.ts`:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | Project name |
| `summary` | Yes | One-sentence description shown on the home page and in meta descriptions |
| `order` | Yes | Number controlling display order (lowest first) |
| `tint` | Yes | `split`, `hackathon`, or `dashboard`; controls the project glow |
| `stack` | No | List of technologies (`[]` by default) |
| `liveUrl` | No | Full URL to the live demo |
| `codeUrl` | No | Full URL to the source repository |
| `demoNote` | No | Note shown below the stack (e.g. Render free-tier cold start warning) |
| `cover` | No | `{ src: ./cover.webp, alt: "..." }` |
| `screenshots` | No | Array of `{ src: ./screen.webp, alt: "...", caption: "..." }` for the case study page |
| `draft` | No | Set `true` to hide the project from the build (`false` by default) |

### Common project tasks

- **Add a project:** Create `src/content/projects/my-project/index.md` with the frontmatter above, plus any WebP screenshots in the same folder. A `/work/my-project/` case study page is generated automatically from the Markdown body.
- **Edit a project:** Update frontmatter or the Markdown body in `src/content/projects/<slug>/index.md`.
- **Reorder projects:** Change `order` in each project's `index.md`.
- **Hide a project:** Set `draft: true` in its `index.md`.

## Site data (`src/data/`)

- **Profile, headline, Japanese line, AI note, resume path:** `src/data/profile.ts`
- **Skills (4 lines):** `src/data/skills.ts`
- **Education:** `src/data/education.ts`
- **Services:** `src/data/services.ts`
- **Contact (email, WhatsApp, LinkedIn, GitHub):** `src/data/contact.ts`

## Resume and styling

- **Resume:** Replace `public/resume.pdf` with a file of the same name.
- **Colours and typography:** Edit `src/styles/tokens.css`. Do not hard-code colours in components.

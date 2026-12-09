# Personal Project — Process log

Process blog for the Devine *Visual Design Personal Project* module, built with [Astro](https://astro.build).
Swiss / International style: 12-column grid, Inter Tight + JetBrains Mono, black and white with one pink accent.

Live: https://pixie-paw.github.io/personal-project-blog/

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321/personal-project-blog/
npm run build    # static site in dist/
```

## Structure

| Page | What it is for |
| --- | --- |
| `/` Index | Project in one line, current phase, latest entries, outcome × phase matrix |
| `/log/` | All entries, searchable and filterable by phase, kind and learning outcome (filters live in the URL) |
| `/log/<entry>/` | One entry, with its week, phase, kind and outcomes in the sidebar |
| `/outcomes/` | The 12 learning outcomes with the number of entries per outcome |
| `/outcomes/<code>/` | The evidence for one outcome |
| `/about/` | Brief, problem, concept, method, development plan, result, reflection |

## Writing an entry

1. Copy `src/content/log/_template.md` to a new file, for example `src/content/log/12-moodboard.md`.
2. Fill in the frontmatter: `week`, `phase`, `kind` and one or more `outcomes` codes.
3. Set `placeholder: false` (or remove the line) once it has real content.
4. Put images next to the entry or in `public/`, and reference them in Markdown.

The build fails if a phase, kind or outcome code is misspelled, so tags stay consistent.

## Settings you will want to change

- `src/data/site.ts`: your name and the project title.
- `src/data/phases.ts`: `currentPhase` (highlighted on the home page).
- `src/pages/about.astro`: replace the placeholder text.
- `src/styles/global.css`: colours and type (`--signal` is the pink).

## Deploy

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.

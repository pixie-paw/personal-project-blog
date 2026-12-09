# Irina Moldovan's process blog

Process blog for the Visual Design Personal Project (D&AD New Blood Awards 2027, Bupa × Mindplace brief). Astro 7, deployed to GitHub Pages from `main`. Live at https://pixie-paw.github.io/personal-project-blog/

These are the project rules. Follow them on every task in this repo. When Irina gives a new rule or changes one, update this file in the same PR.

## How we work

- **Plan first.** Before building or changing anything, propose the plan and wait for Irina's yes.
- **Copy:** use Irina's own words (Core Project Statement, pitch, her messages). Don't invent project content. Anything she hasn't written yet says "Not filled in yet." or stays a placeholder.
- **Privacy:** show only her name and the module. No class, student number, contact details, coach or dates.
- **Brief documents** from Bupa are marked "Proprietary and confidential". Never publish them or quote from them beyond what Irina wrote herself.

## Git and GitHub

- **Branches:** always work on a `feature/...` branch made from the latest `main`, named after the work (`feature/project-basics`). Never commit to `main`. Cloud sessions start on an auto-named `claude/...` branch: don't use it, create the feature branch.
- **One topic per PR.** Irina reviews and merges every PR herself. Never merge a PR.
- **Before pushing:** `npm run build` must pass. There's no CI on PRs. The only workflow is the deploy on `main`.
- **Commit messages:** one plain sentence that says what changed. Add a short body when the reason isn't obvious.
- **PR descriptions** have these parts: **Why**, **What changed** (each change, its file and the reason), **What I checked**, **How to check**, **Decisions for you** and **Still open**. Leave out anything that doesn't help Irina review it.
- **After opening a PR:** give Irina three command blocks in chat:
  1. **Try it:** `git fetch`, `git checkout <branch>`, `npm install` (only if the dependencies changed), `npm run dev`.
  2. **Merge:** the link to the PR. Irina merges it on GitHub.
  3. **Pull:** `git checkout main`, `git pull`.

## Writing style

For PR descriptions, commit messages, docs and code comments:

- Plain words and short sentences.
- British spelling: licence, colour, centre.
- List items start with a bold label and a colon. Use tables for reference info.
- No emoji, no hype and no em dashes.

## Where things live

| What | File |
| --- | --- |
| Name, module, project title | `src/data/site.ts` |
| Learning outcomes (OLR codes) | `src/data/outcomes.ts` |
| Phases, kinds, current phase | `src/data/phases.ts` |
| Log entries | `src/content/log/*.md` (copy `_template.md`) |
| About page | `src/pages/about.astro` |
| Colours and type | `src/styles/global.css` (`--signal` is the pink) |

## Commands

```sh
npm install
npm run dev      # http://localhost:4321/personal-project-blog/
npm run build    # always run before pushing
```

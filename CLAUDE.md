# galileocap.me

Personal site of Galileo Cappella. Astro, deployed to GitHub Pages with GitHub Actions (`.github/workflows/deploy.yml`).

## Content
- The source of truth for page copy is the private planning repo `GalileoCap/cv`, file `06_presencia/sitio.md`. Change copy there first, with the owner's OK, then here. If that repo is not in the session, do not change copy. A session clones it into `local-scratch/cv`.
- Only copy that file and posts the owner approved for publishing. Nothing else from the planning repo goes into this public repo.
- Contact: hi@galileocap.me. Never publish any other email address. `scripts/check-public.mjs` fails on one, in `dist/` and in every tracked file.

## Code
- One page, `src/pages/index.astro`. A piece shown twice is a component in `src/components/`, and styles live in `src/styles/site.css`.
- Design proposals live in `src/pages/proposals/`, listed at `/proposals`, until the owner picks one. The winner becomes `index.astro` and the rest are deleted.
- `npm run check` is the gate: `astro check` with zero hints, the build, the email check, the check that every external link opens in a new tab, and the script tests. CI runs the same command before deploying.
- `npm run dev` serves the site locally.

## Workflow
- Log what you did in the planning repo (`decisiones.md`, entry starting with "Sitio:") and update `pendientes.md` there. Commits there start with `sitio:`. `git pull --rebase` before pushing either repo.
- Steps owed outside the code (DNS, Pages settings, the mail alias) are in `OWED.md`.
- `docs/suppressions.md` lists every suppression and its reason, written by `session-suppressions index`.

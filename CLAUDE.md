# NowForNext website

Single-page marketing site for Now For Next (client project). Content and copy are
mostly Dutch/English marketing text baked into images; treat client assets as final
unless told otherwise.

## Stack
- Next.js 16 (App Router), React 19 with React Compiler (`babel-plugin-react-compiler`), TypeScript strict, Tailwind v4.
- `next.config.ts` uses `output: "export"` → **fully static site**. No API routes, no server actions,
  no middleware, no `next/image` optimization (use plain `<img>` or `unoptimized`), no runtime env secrets.
- Path alias: `@/*` → repo root.
- Package manager: npm (`package-lock.json`). Use `npm ci`/`npm install`, never yarn/pnpm.

## Commands
- `npm run dev` – dev server (default :3000; see parallel workflow for ports)
- `npm run lint` – ESLint (next core-web-vitals + typescript)
- `npm run build` – static export to `out/`. Must pass before work is "done".
- No test suite exists. Verification = lint + build + looking at the page.
- Type check: `npx tsc --noEmit`

## Architecture
- `app/page.tsx` – the whole site: `<Header>` + `<Panels>`, wired by `useScrollSpy`.
- `app/layout.tsx` – metadata and shell. `app/globals.css` – Tailwind import + CSS vars.
- `config/sections.ts` – `SECTION_IDS`, the single source of truth for section order/ids.
  Used by the header nav, scroll spy, and panel data. Add/rename/reorder sections here first.
- `components/ui/panels.tsx` (~690 lines) – `PANELS_DATA` array + panel types
  (image, video, sequence, contact, who-we-are, clients) and `PanelGrid`.
  `SEQUENCES` at the top configures scroll-driven frame animations (`totalFrames` must
  match the number of files in `public/sequences/<name>/`).
- `components/ui/header.tsx` – nav, driven by `activeId`.
- `hooks/useScrollSpy.ts` – IntersectionObserver that returns the active section id.
- `public/` – all assets: `desktop/` + `mobile/` section images (paired, `-mobile` suffix),
  `logos/` (client logos, webp), `sequences/{intro,outro}/` (numbered frames), mp4 videos.

## Conventions
- Components are client components where they use hooks/state (`"use client"`).
- Asset paths are root-absolute (`/desktop/a-block.webp`). The GitHub Pages workflow injects
  `basePath` via `configure-pages`, so check asset paths still resolve in a production build
  (`npm run build`, then serve `out/`) when touching how assets are referenced.
- Images are `.webp`. Every desktop section image needs a mobile counterpart.
- Follow existing style (double quotes in newer files, Tailwind utility classes, no CSS modules).
  Don't reformat unrelated code.
- Keep `panels.tsx` changes focused; if adding a new panel type, extend the `PanelData` union.
- Don't add dependencies without asking.
- Responsive is mandatory: every visual change must be checked at mobile (~390px) and desktop (~1440px).
- Accessibility basics: alt text on images, semantic landmarks, don't break keyboard nav in the header.

## Deployment
- Pushing to `main` triggers `.github/workflows/nextjs.yml` → build → GitHub Pages.
  **Pushing/merging to main is a deploy.** Never push to `main` without being asked.
- CI uses Node 20 and `npm ci`; the lockfile must stay in sync with `package.json`.
- `.env*` is gitignored. No secrets belong in this repo.

## Large assets
- `public/` holds ~285 files (frame sequences, mp4s). Don't add large files casually, and never
  commit raw/unoptimized source video or PNGs. Ask first before adding or replacing sequences/videos.
- If a sequence is regenerated, update `totalFrames` in `SEQUENCES` to match.

## Git
- Small commits, short lowercase messages matching history (e.g. "header update").
- Never commit to `main` directly while doing agent work; use a branch.
- Don't commit, push, or open PRs unless asked.
- **"cpp" = commit, push, PR.** When the user says "cpp" (or "commit push and PR"), do all three:
  commit any pending changes on the current branch, `git push -u origin <branch>`, then open a
  PR against `main` with `gh pr create` (if one already exists, just push). Report the PR URL.
  Never push or PR from `main`, and never merge. If it can't be completed, say so explicitly
  instead of stopping after the commit.
- Never force-push, `reset --hard`, or delete branches/worktrees you didn't create.

## Parallel agent workflow
Several agents may run at once. To avoid collisions:

1. **Own worktree per agent**, never the main checkout:
   `git worktree add ../nfn-<task> -b <task> main` (or the EnterWorktree tool),
   then `npm install` inside it (node_modules is not shared).
2. **Own port per agent** for the dev server: `npm run dev -- -p <port>`.
   Never use 3000 (reserved for the user's main checkout). Pick a free port from 3001–3009
   (check with `ss -ltn`) and mention it in your summary.
3. **Stay in scope.** Only touch files needed for your task. If you must change shared files
   (`config/sections.ts`, `globals.css`, `package.json`, `panels.tsx` types), call it out
   explicitly, since other agents are likely editing them too and will conflict on merge.
4. **Don't merge, push, or open PRs on your own.** Leave your work committed on your branch,
   unless the user says "cpp" (see Git), which authorizes commit + push + PR (never merge).

## Visual review (required for any UI change)
- Start the dev server in the background, confirm it responds (`curl -sI http://localhost:<port>`).
- When finished, give the user: the URL, the exact section/route to look at, and what changed.
  Leave the server running until the user has reviewed it.
- Use the browser tools (if available) to screenshot at mobile and desktop widths before
  reporting done; describe anything that looks off rather than hiding it.
- The user is on WSL2; `localhost:<port>` should forward to Windows. If it doesn't, say so
  and offer the WSL IP instead of silently failing.
- Scroll animations (sequences, scroll spy) can't be judged from a static screenshot:
  state clearly what you could and couldn't verify.

## Definition of done
- `npm run lint` and `npm run build` pass (paste failures honestly if not).
- For UI work: dev server URL provided, checked at mobile and desktop widths.
- Summary lists: files changed, shared files touched, port in use, worktree path/branch,
  and anything unverified.

## Cleanup (after the user approves)
- Stop your dev server, then `git worktree remove ../nfn-<task>` (only for worktrees you created).

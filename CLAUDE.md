# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Status

Design approved. The site is built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

This Next.js version differs from older ones. Read the guide in `node_modules/next/dist/docs/` before using a Next.js API (see `AGENTS.md`).

## Commands

- `npm run dev`: development server
- `npm run build`: production build, also type-checks
- `npm run lint`: ESLint

## Code structure

- `src/app/globals.css`: every design token, in the Tailwind `@theme`. Desktop values override at 1024 px in one media query. Shared surfaces and the focus ring are `@utility` classes there.
- `src/content/site.ts`: all text on the site. Change copy here, not in components.
- `src/components/`: one file per page part. `Projects.tsx` owns the project panel: a native `<dialog>` kept in step with `?project=<slug>` through the History API.

## Where things go

| Location | Holds | Does not hold |
| --- | --- | --- |
| `docs/design/` | Written decisions: brief, tokens, component specs, guidelines | Design files, exports, code |
| `docs/reference/` | Source material from the user: CV, reference image, project screenshots | Decisions, production assets |
| `design/` | FigCraft files (`.figcraft`) and their exports | Written specs, code |
| `src/` | Production code | Design files. Never import from `design/` |
| `public/` | Images served by the site | Private source material |

`design/personal-website.figcraft` is the main file, with pages for the design system, components and screens. `design/explorations/` holds drafts. The other `design/` folders hold exports from the main file.

Approved visual direction: `design/explorations/banner-a-glass-stack.png`.

This repository is public. `docs/reference/` and `docs/design/design-brief.md` are private and ignored by git. Do not commit them, and do not copy their private notes into public files. Check `.gitignore` before adding source material.

## Design workflow

Work in this order. Get the user's approval before moving to the next step.

1. `docs/design/design-brief.md`
2. Explorations
3. `docs/design/design-system.md` and FigCraft variables and styles
4. `docs/design/component-specs.md` and FigCraft components
5. Screens
6. `docs/design/ui-guidelines.md`
7. Implementation in `src/`

- Mobile first: design and build the 390 px layout first. Base styles are the mobile values; desktop values override them from 1024 px.
- No magic numbers, in the design or the code. Every color, size, spacing, radius, shadow and duration comes from a token in `docs/design/design-system.md`. If no token fits, propose a new one first.
- Style with Tailwind CSS. Define tokens once in the Tailwind theme, using the mapping in `docs/design/design-system.md`. Do not use arbitrary values such as `p-[13px]` or inline styles with raw values.
- `TBD` marks a value the user has not decided. Ask; do not fill it with an assumption.
- If a spec in `docs/design/` and a FigCraft file disagree, report it and ask which one is right.

# AGENTS.md

## Project Conventions

- Keep this site fully static. Do not add server rendering, API routes, or client-side state unless a future task explicitly requires it.
- Prefer Astro components for layout and composition.
- Prefer typed data files in `src/data/` for small structured content.
- Use existing shadcn/ui-style primitives in `src/components/ui/` before creating one-off UI.
- Do not add dependencies unless the task cannot be done cleanly with the existing Astro, Tailwind, React, lucide, and shadcn setup.
- Keep placeholder content clearly editable and avoid hard-coding repeated band content inside pages when it belongs in data files.
- Preserve semantic HTML, visible focus states, responsive mobile-first layouts, and accessible iframe/form labeling.
- Use local assets under `public/images/` for site imagery unless a task explicitly asks for remote media.

## Visual Direction

- Modern, minimal, atmospheric country rock / blues rock.
- Use restrained dark neutrals, warm amber accents, strong contrast, and image-led sections.
- Avoid decorative clutter and keep cards compact with readable spacing.

## Verification

Before handing off code changes, run:

```sh
pnpm build
```

Run `pnpm astro check` when the local project has the required check tooling available.

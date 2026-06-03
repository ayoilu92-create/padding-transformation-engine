## Goal
Let visitors switch between the current dark editorial palette and a new light palette, with their choice persisted.

## Changes

1. **`src/styles.css`** — keep the existing dark palette as the default on `:root`, and add a `.light` class override that swaps the semantic tokens (`--background`, `--foreground`, `--card`, `--border`, `--muted`, `--primary-foreground`, etc.) to a warm paper/ink light variant. Terracotta and gold accents stay consistent across both modes for brand continuity.

2. **`src/components/site/ThemeProvider.tsx`** (new) — small client provider:
   - Reads saved preference from `localStorage` (`padding-theme`), falling back to `prefers-color-scheme`.
   - Toggles a `light` class on `<html>`.
   - Exposes `useTheme()` returning `{ theme, toggle }`.
   - Guards against SSR (no `window` access at module scope).

3. **`src/routes/__root.tsx`** — wrap the app in `<ThemeProvider>` so the class is applied before children render.

4. **`src/components/site/Nav.tsx`** — add a compact sun/moon icon button (lucide-react `Sun` / `Moon`) next to "Start a Conversation". Accessible label, no layout shift, works on mobile.

5. **Hero / image treatments** — verify the Lagos hero and texture images still read well in light mode; if contrast on overlaid text drops, strengthen the existing gradient scrim rather than swapping images.

## Out of scope
No new routes, no content changes, no animation rework — purely palette + toggle.

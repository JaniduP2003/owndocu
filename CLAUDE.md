# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

OwnDocu is the owner's personal docs site for Python, Next.js and Go. `PRODUCT.md` holds the product facts and `DESIGN.md` the look.

## Commands

```bash
npm run dev               # http://localhost:3000
npm run build
npm run lint
node lib/docs.test.mjs    # the only test file (node:test)
```

After a rebuild, restart any running `next start`: the old process serves pages whose CSS no longer exists.

## Project rules

- **The owner writes the content.** Never invent theory or documentation text. When asked to add their notes, keep the wording and report every edit.
- **Keep the code minimal.** Prefer native elements (`<dialog>`, `<details>`), CSS and short files over new components or dependencies.
- **Paper, ink and one accent per language,** used through `--desk`, `--on-desk`, `--accent` and `--on-accent`, never literals. `<Shell tech>` (`components/shell.tsx`) picks the set (`app/globals.css`), so a new technology needs a rule there or it gets violet. Check light and dark. Syntax colours in code blocks (VS Code Light+ / Dark+) are the one exception.
- **Motion** must be switched off under `prefers-reduced-motion`.

## Architecture

**Content drives everything.** `getDocs()` in `lib/docs.ts` scans `content/<tech>/[section]/*.mdx` and returns the one ordered list behind the header links, sidebar, search, previous/next and `generateStaticParams`.

- Order is the file path sort. `01-` prefixes on files and folders are stripped from URLs.
- The sidebar (`app/[...slug]/page.tsx`) shows a `[section]` folder in one of two ways:
  - **Package:** listed in `packages` (`lib/docs.ts`, folder name to import path). It is a collapsible `<details className="pkg">` folder with a box icon, the import path in mono and a "package" tag, its pages nested on a vertical line. Add every new code package there.
  - **Any other section:** a plain heading with a rule beside it. Method pages (such as `getToken()`) go in a `methods` section.
- Hide only the phone menu's own summary (`.menu > summary`); package folders need theirs on wide screens.
- The title is the first `# ` line, taken as raw text, so keep backticks out of it.
- A new technology needs a folder and an entry in `techs`. It appears only once it has a page.
- `cacheComponents` is on, so `generateStaticParams` must return at least one page. Unknown URLs show the not-found page with status 200.

**Rendering an MDX page** spans several files:

1. `next.config.ts` runs `remark-gfm` and `rehype-pretty-code`. Turbopack needs plugins named as strings with serialisable options.
2. `mdx-components.tsx` drops the highlighter's `<figure>` and wraps each `<pre>` in `.code` with a language bar and Copy button.
3. `app/[...slug]/page.tsx` imports the MDX file into `<article>`.
4. `app/globals.css` lays out the open book: from 1100px, `.code` blocks float into the right half and stack there. Text on the left flows without gaps, so a block may sit lower than its section; `<Show>` links the two. Never add `clear` to headings or text. `.code` must stay a direct child of `article`.

**`<Show n={1} />`** in MDX adds a "Highlight code" button that lights the n-th code block of that page for 1 second. Check the numbers after adding or removing a code block.

**Mascots** are CSS only: a technology with `--mascot` set, and listed in the mascot selectors in `app/globals.css`, gets one hanging over the right page and one peeking over a highlighted block. Add it to the credit line in `app/[...slug]/page.tsx` too.

**Client code** is all in `components/controls.tsx`. Some of it reads the DOM by class (`.code`, `.show`, `.lit`), so renaming classes affects behaviour.

**Page turn** is a React `<ViewTransition name="sheet">` around the sheet, animated by the `::view-transition-*(.turn)` rules.

**Never style globally from page content** (`:has`, `body` rules). With `cacheComponents`, pages you leave stay in the document, hidden, and would leak their styles. Each page renders its own header through `<Shell>`.

**Theme** is `data-theme` on `<html>`, set before first paint by the inline script in `app/layout.tsx`.

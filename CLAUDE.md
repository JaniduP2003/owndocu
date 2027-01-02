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

- **Only run read commands.** Run shell commands that only read (`ls`, `cat`, `grep`, `git status`, `git diff`, `git log`). Never run a command that changes files, git, Docker or the system, including the ones above; give it to the owner to run instead.
- **The owner writes the content.** Never invent theory or documentation text. When asked to add their notes, keep the wording and report every edit.
- **Keep the code minimal.** Prefer native elements (`<dialog>`, `<details>`), CSS and short files over new components or dependencies.
- **Paper, ink and one accent per language,** used through `--desk`, `--on-desk`, `--accent` and `--on-accent`, never literals. `<Shell tech>` (`components/shell.tsx`) picks the set (`app/globals.css`), so a new technology needs a rule there or it gets violet. Check light and dark. Syntax colours in code blocks (VS Code Light+ / Dark+) are the one exception.
- **Motion** must be switched off under `prefers-reduced-motion`.

## Lessons from past sessions

- **Highlight before and after code.** When a page compares two versions ("Without" and "With"), give both a highlight button, not only the main one.
- **One button per example.** Code blocks that belong together (a YAML file and its command) share one button, `<Show n={[3, 4]} />`. Never put two "Highlight code" buttons side by side.
- **Adapt pasted notes to the page.** The note's top heading becomes the `# ` title and `###` becomes `##`. Relative file links (`[.dockerignore](.dockerignore)`) break on the site, so keep the name as code text. Report these edits.
- **Check claims that risk data.** If a note says a command is safe (such as "without removing the databases") and it is not always true, keep the wording and tell the owner. `docker volume prune -f` deletes unused unnamed volumes, including any database data in them.
- **A logo goes inside the page.** The owner rejected the Docker logo in the sidebar. It sits above the title on each Docker page (`article::before` in `app/globals.css`, from `public/docker.png`). A wide wordmark is not a mascot, so do not hang or peek it.
- **A direct request beats the read-only rule, once.** When the owner asks for something that needs a write command (such as "save this image in public"), run only that command and say so. The rule still holds afterwards.

## Architecture

**Content drives everything.** `getDocs()` in `lib/docs.ts` scans `content/<tech>/[section]/*.mdx` and returns the one ordered list behind the header links, sidebar, search, previous/next and `generateStaticParams`.

- Order is the file path sort. `01-` prefixes on files and folders are stripped from URLs.
- The sidebar (`app/[...slug]/page.tsx`) has three styles. Pick by what the pages are, and ask the owner if it is unclear:

  | Style | Use when | How to turn it on | Example |
  |---|---|---|---|
  | **Section** (the default): plain heading with a rule beside it | Pages share a topic or a library | Put them in a `content/<tech>/NN-name/` folder | Clerk `methods`, `data organizing`, `ultralytics` |
  | **Package**: collapsible `<details className="pkg">` with box icon, import path in mono and a "package" tag | The owner presents the folder as a code package you import | Add folder name and import path to `packages` in `lib/docs.ts` | Go `net/http` |
  | **Steps**: a ring per page, joined inside each section, filled on the current page, names in mono | The pages are used in order, like an ML pipeline (load data, configure, train) | Add the technology to `stepped` in `lib/docs.ts` | Deep Learning |

  - A library is not automatically a package: `ultralytics` is a plain section because the owner asked for that.
  - Steps is set per technology and combines with sections. File prefixes (`01-`) must follow the order of use. Names must fit on one line, or the joining line breaks.
  - A sub-page sits under its parent page: put it in a folder with the parent file's name (`01-principles.mdx` and `01-principles/01-usage.mdx`).
  - A section heading is the folder name with `-` shown as a space.
  - Method pages (such as `getToken()`) go in a `methods` section.
  - For a section of functions or classes, write one page each, with its name as the `# ` title (`Dataset`, `model.train`) and `##` for its parts.
- Hide only the phone menu's own summary (`.menu > summary`); package folders need theirs on wide screens.
- The title is the first `# ` line, taken as raw text, so keep backticks out of it.
- A new technology needs a folder and an entry in `techs`. It appears only once it has a page.
- `cacheComponents` is on, so `generateStaticParams` must return at least one page. Unknown URLs show the not-found page with status 200.

**Rendering an MDX page** spans several files:

1. `next.config.ts` runs `remark-gfm` and `rehype-pretty-code`. Turbopack needs plugins named as strings with serialisable options.
2. `mdx-components.tsx` drops the highlighter's `<figure>` and wraps each `<pre>` in `.code` with a language bar and Copy button.
3. `app/[...slug]/page.tsx` imports the MDX file into `<article>`.
4. `app/globals.css` lays out the open book: from 1100px, `.code` blocks float into the right half and stack there. Text on the left flows without gaps, so a block may sit lower than its section; `<Show>` links the two. Never add `clear` to headings or text. `.code` must stay a direct child of `article`.

Fence ASCII drawings as ```` ```txt ````: those blocks shrink and scroll instead of wrapping.

A figure goes in `public/` and into MDX as `<img className="fig" ...>` with `width`, `height` and `alt`; it sits on the code side.

In Deep Learning, mark an important note with `>`: it shows as a ruled quote in italic mono.

**`<Show n={1} />`** in MDX adds a "Highlight code" button that lights the n-th code block of that page for 1 second (`n={[3, 4]}` lights several with one button). Check the numbers after adding or removing a code block.

**Mascots** are CSS only: a technology with `--mascot` set, and listed in the mascot selectors in `app/globals.css`, gets one hanging over the right page and one peeking over a highlighted block. Add it to the credit line in `app/[...slug]/page.tsx` too.

**Client code** is all in `components/controls.tsx`. Some of it reads the DOM by class (`.code`, `.show`, `.lit`), so renaming classes affects behaviour.

**Page turn** is a React `<ViewTransition name="sheet">` around the sheet, animated by the `::view-transition-*(.turn)` rules.

**Colour spread** between sections is the same view transition: everything outside the sheet is `root`, and the new page is revealed in a circle from the click (`--x`, `--y`, set by the script in `app/layout.tsx`). Never animate the live page beside it: its colours change at once and flash. Keep `view-transition-name: root` inline on `<html>`, or React often skips `root`. Back and Forward do not animate.

**Never style globally from page content** (`:has`, `body` rules). With `cacheComponents`, pages you leave stay in the document, hidden, and would leak their styles. Each page renders its own header through `<Shell>`.

**Theme** is `data-theme` on `<html>`, set before first paint by the inline script in `app/layout.tsx`.

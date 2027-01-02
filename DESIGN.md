# Design: open book

- **Colour:** paper `#ffffff`, ink `#16181a` and one accent per language: violet (home, Python), Go blue, pearl white (Clerk), black (Next.js), teal (Traefik), orange-red (Deep Learning), periwinkle (Docker). The desk around the page takes the language colour. Dark mode swaps paper and ink.
- **Type:** Bricolage Grotesque headings, Atkinson Hyperlegible text, Geist Mono code. Code blocks are the exception: VS Code Light+ / Dark+ syntax colours.
- **Layout:** coloured desk, page list on the left, one white sheet. From 1100px the sheet is a spread: text left, code right.
- **Sidebar:** plain section (default), package folder, or connected steps with mono names (Deep Learning). When to use which: `CLAUDE.md`.
- **Motion:** page turn between pages, sliding page list and links, and a new section spreading in a circle from where you clicked (the top centre for the keyboard; Back and Forward do not animate). All off with reduced motion.
- **Mascots:** the Go gopher (`public/gopher.png`) on Go pages and a traffic-marshal gopher (`public/traefik-gopher.png`) on Traefik pages. Gopher design by Renee French, CC BY 4.0, credited on those pages.
- **Logo:** Docker pages show its wordmark (`public/docker.png`) above the title, as a mask in ink. It stays out of the sidebar, and a wordmark is not a mascot, so it never hangs or peeks.
- **Tokens and rules:** `app/globals.css`.

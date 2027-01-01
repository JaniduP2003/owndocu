# OwnDocu

```bash
npm run dev    # http://localhost:3000
npm run build
node lib/docs.test.mjs
```

## Add a page

Create `content/<go|python|clerk|nextjs|traefik>/<section>/01-name.mdx`, starting with `# Title`.
The section folder is optional. The number sets the order and is left out of the URL.
Put `<Show n={1} />` under a paragraph to add a button that highlights the first code block (`2` for the second).
A new technology needs a folder and one line in `techs` (`lib/docs.ts`).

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

## Docker

```bash
docker build -t owndocu .
docker run -d --name owndocu -p 3000:3000 owndocu
```

Rebuild the image after you change a page.

## Free Docker space

`npm run docker:clean` runs the three commands below. They act on the whole machine, not only this project.

```bash
docker builder prune -af   # old build cache
docker volume prune -f     # leftover unnamed volumes (their data is deleted)
docker image prune -af     # images no container uses
```

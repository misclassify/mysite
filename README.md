# my website!! :3

- `site/`: the React + Vite homepage (served at `/`)
- `blog/`: the Zola blog (served at `/blog/`)

## Build

```sh
./build.sh      # needs Node and Zola 0.21.x on your PATH
```

Output is `site/dist`, with the blog already inside `site/dist/blog`. Deploy that one folder.

## Local dev

- Site: `cd site && npm run dev`. The "Latest posts" section stays hidden here because the feed only exists in a full build.
- Blog: `cd blog && zola serve`

## Blog notes

- `base_url` is `https://misclassify.org/blog/`, so content sits at the root of `blog/content/` (posts are `blog/content/<slug>/index.md`).
- `content/intro` is marked `draft = true`; rewrite it and remove that line to publish it.
- Zola needs at least one published post in the root section, or the build fails.
- The homepage's "Latest posts" cards are read from `/blog/rss.xml` in the browser.

## Deploying on Vercel

Put `site/` and `blog/` in one GitHub repo (this layout) and import it into Vercel with the repo root as the Root Directory. `vercel.json` downloads Zola 0.21.0, runs `build.sh`, and serves `site/dist`.

## Duckquill version

The blog's theme (`blog/themes/duckquill`) is unchanged. Duckquill's current `main` is an unreleased, breaking update: it needs Zola 0.23+, new shortcode syntax, and doesn't build on Zola 0.23.1 yet. Stay on Zola 0.21.x until Duckquill tags a release that supports a released Zola.

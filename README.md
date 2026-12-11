# AI Builder Notes

My notes on AI and agent engineering, built with [Astro](https://astro.build) and published
for free on GitHub Pages at **https://lngsa1234.github.io/ai-builder-notes/**.

## Write a new note

1. Add a Markdown file to `src/content/notes/`, e.g. `src/content/notes/tool-design.md`.
   The file name becomes the URL: `/notes/tool-design/`.
2. Start it with front matter:

   ```md
   ---
   title: "Designing tools agents actually use"
   description: "One sentence shown in lists and link previews."
   date: 2026-12-12
   tags: [agents, tools]
   draft: false        # true = hidden on the live site, visible locally
   ---

   Your note in Markdown...
   ```
3. Commit and push to `main`. The site rebuilds and deploys in about a minute.

You can also do this straight from github.com: open `src/content/notes/`, click
**Add file → Create new file**, paste the template, and commit.

Images: put them in `public/images/` and reference them as `/ai-builder-notes/images/name.png`,
or keep them next to the note and use a relative path (`./diagram.png`).

## Run locally

Requires Node.js 22+.

```sh
npm install
npm run dev       # http://localhost:4321/ai-builder-notes/
npm run build     # outputs static site to dist/
```

## Deploy (one-time setup)

1. In the repo on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the *Deploy to GitHub Pages* workflow from the Actions tab).

Free GitHub Pages requires the repository to be **public**.

### Custom domain (optional)

Add the domain under Settings → Pages, then in `astro.config.mjs` set
`site: 'https://yourdomain.com'` and delete the `base` line.

## Project layout

```
src/
  content/notes/     ← your notes (Markdown)
  pages/             ← home, notes list, tags, about, RSS
  layouts/, components/, styles/
  consts.ts          ← site title, description, author
astro.config.mjs     ← site URL and base path
.github/workflows/   ← GitHub Pages deploy
```

Also included: RSS feed at `/rss.xml`, sitemap, tag pages, and automatic dark mode.

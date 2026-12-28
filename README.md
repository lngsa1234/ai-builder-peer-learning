# AI Builder Peer Learning

My notes on AI and agent engineering, built with [Astro](https://astro.build) and live on Vercel at
**https://ai-builder-peer-learning.vercel.app/**.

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

To change an existing note, open it on the live site and click **Edit this note**. GitHub opens the
file in its editor; choose **Commit changes** and the site updates in about a minute. Only people
with write access to this repo can save directly.

To split a long note into subpages, make a folder: `mini-muse/index.md` is the main note and
`mini-muse/<page>.md` are its subpages, sorted by `order`. The main note lists them for you, and each
subpage gets previous and next links. Any note can also have `steps` (title, description, prompt),
shown at the end with a copy button.

Images: put them in `public/images/` and reference them as `/ai-builder-peer-learning/images/name.png`,
or keep them next to the note and use a relative path (`./diagram.png`).

## Add a course

Create `src/content/courses/<course-id>.md`. Copy `agentic-harness.md` as a starting point:
the course has a title, description, main `url`, and a list of `weeks`. Each week can have:

- `title`, `goal`
- `video`: `title`, `url`, `source` (YouTube links are embedded on the page)
- `learn`: "What you'll learn" bullets
- `lessons`: list of `title`, `url`, `length`
- `useCases`: cards with `title`, `description`, `source`, `url`

It appears at `/courses/<course-id>/`. To attach a note to it, add `course: <course-id>`
to the note's front matter.

## Run locally

Requires Node.js 22+.

```sh
npm install
npm run dev       # http://localhost:4321/ai-builder-peer-learning/ (root on Vercel)
npm run build     # outputs static site to dist/
```

## Deploy

**Vercel (current):** the project is connected to this repo, so every push to `main`
redeploys automatically. Vercel serves from the domain root; `astro.config.mjs` detects
Vercel (the `VERCEL` env var) and drops the base path.

**GitHub Pages (alternative), one-time setup:**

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
  content/courses/   ← courses you're taking
  pages/             ← home, notes list, tags, about, RSS
  layouts/, components/, styles/
  consts.ts          ← site title, description, author
astro.config.mjs     ← site URL and base path
.github/workflows/   ← GitHub Pages deploy
```

Also included: RSS feed at `/rss.xml`, sitemap, tag pages, and automatic dark mode.

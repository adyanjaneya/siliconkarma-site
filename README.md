# Silicon Karma website

The Silicon Karma site, styled as calm incident reports (theme: `themes/incident.mjs`, `public/styles.css`). Every video gets a written story here.

- **No dependencies.** `node build.mjs` turns `content/` into a static site in `dist/`.
- **Stories** are Markdown files in `content/stories/`. The file name is the web address.
- **Scheduling:** a story whose `date` is in the future stays hidden. GitHub rebuilds the site every day at 15:05 UTC (10:05 AM EST, 11:05 AM EDT), so it goes live on its day.
- **Preview everything locally:** `node build.mjs --future`, then open `dist/` with any static server.

How to write a story: see `ARTICLE_GUIDE.md`.

## One-time setup (GitHub Pages, free)

1. Create a GitHub account, if you don't have one.
2. Create a new **public** repository, for example `siliconkarma-site`.
3. Push this folder to it (Claude can do this once you're signed in to GitHub on this PC).
4. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. The site is then at `https://<your-username>.github.io/siliconkarma-site/`.

Optional: buy a domain (about $12/year) and add it under **Settings → Pages → Custom domain**.

Note: GitHub pauses daily scheduled runs in a repository with no activity for 60 days. Pushing a new story counts as activity, so this only matters if no stories are added for two months.

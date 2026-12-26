<img src="assets/icon.svg" width="64" height="64" alt="">

# arjunadas.com

Personal site and portfolio for [arjunadas.com](https://arjunadas.com), built with [Astro](https://astro.build).

## Develop

Requires Node 22.23+ (Node 24 recommended, see `.nvmrc`). A project-local Node 24 is installed as a dev dependency, so `npm run` scripts work even if your system Node is older.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build static site to dist/
npm run preview  # serve the built site
```

## Editing content

- **Your details** (tagline, email, links, the `now.txt` box, experience, education, certifications, skills): `src/site.ts`
- **Writing** (longer posts): one Markdown file per post in `src/content/writing/`. The file name becomes the URL, e.g. `my-post.md` → `/writing/my-post/`.
- **Notes** (short takes, optionally reacting to a `link`): one Markdown file per note in `src/content/notes/`.
- Frontmatter fields for both are defined in `src/content.config.ts`. Set `draft: true` to hide something.
- **About page text:** `src/pages/about.astro`

## Deploy

Hosted on Cloudflare Workers as static assets (config in `wrangler.jsonc`). No Worker code runs, so it stays on the free plan.

Pushing to `main` on GitHub deploys automatically through Cloudflare Workers Builds:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

To deploy by hand from your machine instead, run `npm run deploy` (it asks you to log in to Cloudflare the first time).

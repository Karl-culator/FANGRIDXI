# Eleventy Markdown Blog (starter)

This repository is a minimal Eleventy (11ty) blog starter that uses Markdown for posts and includes a Netlify CMS admin UI so you can write posts without writing HTML.

Quick start

1. Install dependencies:

```powershell
cd "C:\Users\hp\FANGRIDXI"
npm install
```

2. Run locally with live reload:

```powershell
npm run dev
```

3. Build for production:

```powershell
npm run build
```

Netlify CMS admin

Open `http://localhost:8080/admin/` after you deploy to Netlify (or host the `admin` folder). To use the full Git-backed CMS you'll need to configure Netlify Identity + Git Gateway or use Netlify's GitHub app. See `admin/config.yml` for the CMS collections (posts).

Deploy

- Netlify (recommended for Netlify CMS): connect this repo to Netlify, enable Netlify Identity and Git Gateway (or use the Netlify GitHub app) to use the admin UI at `/admin/`.
- GitHub Pages: there's a GitHub Actions workflow included at `.github/workflows/deploy.yml` that builds and deploys `./_site` to the `gh-pages` branch on pushes to `main`.
- Vercel: you can also deploy the site to Vercel, but Netlify offers the smoothest integration with the provided Netlify CMS setup.

Extras included

- RSS feed: available at `/rss.xml` (auto-generated from posts)
- Sitemap: available at `/sitemap.xml` (generated from site pages and posts)

Netlify quick notes (admin UI)

1. Create a Netlify site and connect your Git repository.
2. Under "Identity", enable Netlify Identity and invite yourself.
3. Under "Identity > Services" enable Git Gateway, or configure the Netlify GitHub app for direct repo commits.
4. After setup, the CMS at `/admin/` can create and edit Markdown posts in `src/posts/`.


Files of interest

- `src/posts/` — Markdown posts
- `src/layouts/` — Nunjucks layouts
- `admin/` — Netlify CMS admin entry and config
- `.eleventy.js` — Eleventy configuration

# shuhaiblatheef.com

Website of **Shuhaib Latheef – Digital Marketing Freelancer in Dubai**.

Built with **Node.js** (no dependencies) and hosted on **GitHub Pages**.

## Project structure

| Path | What it is |
|---|---|
| `src/` | Hand-written files: home page (`index.html`), CSS, JavaScript (3D hero, robots, games), images |
| `content.js` | All service, sub-service and blog content |
| `build.js` | Node.js build: generates service, blog, about, redirect and 404 pages, sitemap.xml, robots.txt |
| `serve.js` | Local preview server |
| `dist/` | Build output (created by `npm run build`, not committed) |
| `chatbot-worker/` | Optional Cloudflare Worker for an AI chatbot (not deployed with the site) |

## Commands

```bash
npm run build   # build the site into dist/
npm run dev     # build and preview at http://localhost:3000
```

## Deployment

Every push to `main` runs `.github/workflows/unpack.yml`, which runs `npm run build` and publishes `dist/` to GitHub Pages.

# Portfolio

Live at https://chandlercasey.pages.dev (Cloudflare Pages, project `chandlercasey`).

- Everything the site says is in `src/data/resume.tsx`; the bootcamp and degree entries of the timeline are in `src/app/experience/page.tsx`.
- `npm run dev` to work on it, `npm run build` to write the static site to `out/`.
- To publish: `npx wrangler pages deploy out --project-name chandlercasey --branch main`.

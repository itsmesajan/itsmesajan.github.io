# maharjan-sajan.com.np

Portfolio of Sajan Maharjan. Next.js (App Router) + TypeScript + Tailwind CSS v4, exported as static files for GitHub Pages.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # playground and form validation logic
npm run build    # static site in out/
npm run deploy   # publish out/ to the gh-pages branch
```

## Where to edit

| What | File |
| --- | --- |
| Name, role, status badge, links, experience, skills | `src/data/site.ts` |
| Projects (summary, stack, why) | `src/data/projects.ts` |
| Project screenshots | `public/work/` (card), `public/work-full/` (full page), `public/wall/` (home hero, listed in `src/app/page.tsx`) |
| Graphic design gallery (images in `public/design/`) | `src/data/design.ts` |
| The three case studies | `src/data/case-studies.ts` |
| Logo | `public/logo-full.png` (cover and footer), `public/logo-mark.png` (header); painted in the theme colour |
| Colours and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

Contact form key: see `.env.example`.

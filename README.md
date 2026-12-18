# zacharyjones.me

Personal portfolio. React + TypeScript + Vite, with a few components from [React Bits](https://reactbits.dev).

## Run it

```
npm install
npm run dev        # local preview with hot reload
npm run build      # production build into dist/
```

## Where things live

| What | Where |
| --- | --- |
| Project text, numbers and screenshot captions | `src/data/projects.ts` |
| Skills, experience, hero numbers | `src/data/profile.ts` |
| Screenshots and papers | `public/projects/<project>/` |
| Résumé text (four role-targeted versions) | `resume/content.mjs`; run `node resume/build.mjs` to rebuild the PDFs into `resume/out/` |
| Styling | `src/styles/global.css` |
| The previous site | git history, before the rebuild commit |

To add a screenshot, drop a `name.webp` and a smaller `name.thumb.webp` into the project's folder and add
`{ file: 'name', caption: '...' }` to that project's `shots` list.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
In the repository settings, Pages → Source must be set to **GitHub Actions**. `public/CNAME` keeps the custom domain.

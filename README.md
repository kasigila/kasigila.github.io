# kasigila.github.io

Source code for my portfolio site at https://kasigila.github.io

The site covers my experience across data science, banking, health research, and climate finance, plus selected projects and my education. It is the page I link from my CV and LinkedIn, so it stays short and current.

## Built with

- Next.js 14 and React 18
- TypeScript
- Tailwind CSS

## How the content is organised

Almost everything on the page comes from one file, `src/data/site.ts`. It holds the profile, experience, education, skills, ventures, and project entries as typed data. Updating my experience means editing that file, not hunting through components.

- `src/app/` holds the layout and the page entry.
- `src/components/` holds the navigation, portfolio sections, experience timeline, and page effects.
- `public/` holds the resume PDF and portrait that the site serves.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

```bash
npm run build   # production build
npm start       # serve the production build
```

## Deployment

The site is published through GitHub Pages at the address above. Earlier drafts were also deployed to Vercel during development. The GitHub Pages address is the canonical one to share.

## License

MIT. See LICENSE in this repo. The resume PDF and portrait photo are personal documents, so please do not reuse those two files.

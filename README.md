# Portfolio

A one-page portfolio with a project grid and an about section, built with Next.js.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit it

All text, projects and links are in `content/site.ts`.

- **Project image:** put the file in `public/` and set `image: { src: "/projects/one.jpg", alt: "..." }`. Projects without an image get a drawn cover.
- **Project link:** set `href`. Cards without one are not clickable.
- **Colors and layout:** `app/globals.css`. Cover art is in `components/cover.tsx`.

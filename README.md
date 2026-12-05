# LOWKEY — Next.js conversion

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where the original code lives

- `app/layout.tsx` — Next.js root layout and metadata
- `app/page.tsx` — home route
- `app/globals.css` — original page CSS, retained as-is
- `components/LowkeyApp.tsx` — client-side mount point
- `public/lowkey-app.js` — original compiled React application bundle, retained as-is

The original HTML was already a compiled React artifact rather than a source project with separately named components. To avoid changing its behavior or design, its compiled React bundle is preserved intact and mounted directly into the Next.js page. It is not rendered through an iframe.

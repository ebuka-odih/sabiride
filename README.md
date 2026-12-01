# Sabi Ride website

React (Vite + React Router) rebuild of the Sabi Ride marketing site.

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Pages
`/` home · `/services` · `/about` · `/drive` · `/blog` · `/signup` · `/terms` · `/privacy`

## Before launch
- `src/lib/api.js` — sign-up form is not wired to a backend yet.
- `src/pages/Legal.jsx` — terms and privacy are a draft; replace with reviewed text.
- `src/lib/posts.js` — blog posts are placeholder guides.

The original single-file page is kept in `legacy/index.html`.

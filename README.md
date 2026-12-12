# Jewel Sarvida — Portfolio (Windows XP desktop)


## Deploy
`dist/` is plain static files (relative paths), so it works on Vercel, Netlify,
GitHub Pages or any static host. On Vercel/Netlify: build command `npm run build`, output `dist`.

## Where to edit
- `src/data/profile.js` — name, emails, links
- `src/data/tree.jsx` — folders, pages, images shown in File Explorer windows
- `src/data/desktopIcons.js`, `src/data/startMenu.js` — desktop icons and Start menu
- `src/pages/` — the content of each text page (About, Resume, Projects...)
- `public/img/` — photos and certificates (add a file, then add an `image` node in tree.jsx)
- `src/styles/` — CSS split by area (window, taskbar, login, responsive...)
- `src/components/` — window, views, taskbar, login, desktop pieces

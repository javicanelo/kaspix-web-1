# Kaspix React migration

This version migrates the original HTML pages into React components and keeps the original page URLs as Vite HTML entry files.

## Run locally

```bash
npm install
npm run dev
```

Then open:

- `/`
- `/about.html`
- `/applications.html`
- `/technology.html`
- `/agent.html`
- `/index-print.html`
- `/About%20Kaspix.html`

## Notes

- Static HTML pages were converted into JSX page components under `src/pages/`.
- The original `DiagramTransition.jsx` was converted into an importable React component under `src/components/`.
- Assets, fonts, and team images were moved to `public/` so original relative paths such as `assets/...` and `team/...` continue to work.
- The original `About Kaspix.html` referenced `team/eduardo-gomez.png`; this was corrected to `team/eduardo-izquierdo.png`, which is the file present in the ZIP.

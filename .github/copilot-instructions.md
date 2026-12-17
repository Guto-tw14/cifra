# Project Instructions

## GitHub Pages publishing

- Before committing and pushing a Pages deployment, uncomment `basePath: '/cifra'` in `next.config.ts`.
- After the deployment is published, comment that line locally again so `npm run dev` works at the root path. Do not push this local-only reversal.
- Before a later deployment, repeat the same toggle.
- Do not run the build for routine changes unless the user asks for it.

# Deployment strategy

Create four Vercel projects connected to this repository. Each project uses the same
install command (`npm ci`) and a distinct Nx build command:

- `npx nx build morrow`
- `npx nx build fieldwork`
- `npx nx build afterlight`
- `npx nx build portfolio-hub`

Each output directory is `dist/apps/<app>/browser`. Vercel project settings can
provide independent domains, environment variables, preview deployments, and release
history. No Vercel configuration is committed yet; deployment decisions are deferred
until the applications need runtime or platform features.

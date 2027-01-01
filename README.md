# N.S. Enterprises Website

Responsive real-estate website for N.S. Enterprises, built with React, Vite, Tailwind CSS, and Framer Motion.

## Requirements

- Node.js 22.12 or newer
- npm

## Getting started

```sh
npm ci
npm run dev
```

Vite prints the local development URL after the server starts.

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

The production output is written to `dist/`. Do not commit `dist/` or `node_modules/`; both are ignored by Git. Commit `package-lock.json` so installs remain reproducible.

## Deploying to Vercel

The repository includes `vercel.json` with the Vite build/output settings and an SPA fallback rewrite for React Router routes.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Vercel, select **Add New → Project** and import the repository.
3. Keep the Root Directory as `.` (the repository root).
4. Use Node.js 22.x in the Vercel project settings.
5. Deploy. Vercel runs `npm ci` and `npm run build`, then serves `dist/`.

The rewrite in `vercel.json` keeps direct visits and refreshes on routes such as `/about` and `/properties/<slug>` working. No environment variables are required by the current app. Configure any future secrets in Vercel's Environment Variables settings; never commit them.

After connecting the Git repository, Vercel can automatically create preview deployments for branches and deploy production when the configured production branch is updated.

## Deploying to Netlify

The repository includes `netlify.toml` with the Node.js version, Vite build command, `dist/` publish directory, and an SPA fallback for React Router.

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, select **Add new site → Import an existing project** and connect the repository.
3. Keep the Base directory empty (the repository root). Netlify reads the build settings from `netlify.toml`.
4. Deploy. Netlify runs `npm run build` and publishes `dist/`.

The redirect in `netlify.toml` keeps direct visits and refreshes on routes such as `/about` and `/properties/<slug>` working. No environment variables are required by the current app. Configure any future secrets in Netlify's Environment Variables settings; never commit them.

After connecting the Git repository, Netlify can automatically deploy the production branch and create deploy previews for pull requests.

## Project structure

- `src/components/` — page sections and shared UI
- `src/data/` — property listings and site configuration
- `src/assets/` — optimized property, office, and founder imagery
- `src/pages/` — home, about, property detail, and not-found routes
- `public/` — logos, icons, and web manifest

## Content updates

Update property listings in `src/data/properties.js` and shared company details in `src/data/siteConfig.js`. Property image galleries are mapped in `src/data/images.js`.

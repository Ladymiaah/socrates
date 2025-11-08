# Socrates

Socrates is a Next.js app that helps you ask questions and get answers from documents (PDFs, DOCX, EPUB, text files, etc.). This repository contains the web front-end built with Next.js (App Router), Tailwind CSS, and optimized Google fonts.

This README explains how to set up, build, and deploy the project (including tips for Vercel).

## Features

- Upload and analyze documents
- Ask questions and receive AI-powered answers with source citations
- Clean, responsive UI built with Next.js + Tailwind

## Prerequisites

- Node.js 18 or later is recommended. Vercel uses recent Node versions by default.
- npm (or yarn / pnpm) to install dependencies.

## Quick start (development)

1. Install dependencies:

```powershell
npm install
```

2. Run the development server:

```powershell
npm run dev
```

3. Open http://localhost:3000 in your browser.

You can edit files under the `app/` directory. The development server will hot-reload changes.

## Build & production

To create a production build and start the server locally:

```powershell
npm run build
npm run start
```

`npm run build` will run the Next.js build. If this completes without error, Vercel should be able to build and deploy the project as well.

## Linting

Run the linter with:

```powershell
npm run lint
```

Note: The current `lint` script in `package.json` invokes `eslint` without arguments — you may want to update it to target files (for example: `eslint . --ext .ts,.tsx`).

## Tailwind / PostCSS notes

- This project uses Tailwind CSS. Ensure `tailwind.config.*` exists and `postcss.config.mjs` uses the correct plugin names (`tailwindcss` and `autoprefixer`). If you change PostCSS or Tailwind config, re-run `npm install` for any new dev dependencies (for example, `autoprefixer`).

## Fonts

The project uses `next/font/google` to load Geist fonts. If you change Next versions, double-check the font API in the Next.js docs.

## Public assets

- All static images live in the `public/` folder and are referenced with absolute paths (for example: `/logo.png`).
- Filenames with spaces (e.g. `Hero img.png`) are allowed but can cause issues in some tooling and URLs; consider renaming them to `hero-img.png` for robustness.

## Vercel deployment

This project is compatible with Vercel's platform. Recommended steps:

1. Push the repository to GitHub, GitLab or Bitbucket.
2. Create a new project on Vercel and import the repo.
3. Vercel will auto-detect Next.js and set the build command to `npm run build` and the output directory to `.next`.

Tips and checks before deploying:

- Ensure `npm run build` succeeds locally. If it fails, copy the error output and fix the issue.
- Make sure `postcss.config.mjs` contains `tailwindcss` and `autoprefixer` and that `tailwind.config.*` exists and includes your `app/` paths in `content`.
- If you rely on environment variables, configure them in the Vercel dashboard (do not commit secrets to the repo).
- Optionally set Node version in `package.json` `engines` field or configure the Node version in Vercel settings if you need a specific version.

## Troubleshooting

- Build errors: run `npm run build` locally and inspect the stack trace. Common issues:
  - PostCSS/Tailwind misconfiguration (fix `postcss.config.mjs` and ensure `autoprefixer` is installed)
  - Missing `tailwind.config` or incorrect `content` paths
  - Incorrect font API after upgrading Next.js
- Runtime errors: check browser console and server logs in Vercel.

## Development notes & TODOs

- Consider adding a `tailwind.config.cjs` file if missing and verifying `postcss.config.mjs` is correct.
- Optionally add an `engines.node` field to `package.json` to pin the Node version.

## Contributing

If you want to contribute, please open an issue or a pull request. Keep changes small and provide reproducible steps for bugs.

## License

This repository does not include a license file. Add one if you plan to make the project public.

---

If you'd like, I can also:
- fix `postcss.config.mjs` (switch plugin names to `tailwindcss` + `autoprefixer`) and add a minimal `tailwind.config.cjs` file,
- rename public image files that contain spaces and update imports,
- run `npm run build` here and paste any build errors for immediate fixes.

Tell me which of those you'd like me to do next.

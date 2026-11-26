# Repository Guidelines

## Project Structure

- `src/app/[locale]/` contains the localized Next.js App Router page and layout. Edit shared Tailwind styles in `src/app/globals.css`.
- `src/Components/` contains landing page sections such as `Reviews.tsx` and `Prices.tsx`. Shared header, footer, and language switcher components live in `src/Layout/`.
- `src/i18n/` contains the next-intl configuration and English and Russian message catalogs. Update both `en.json` and `ru.json` when adding or renaming translation keys. Locale routing is handled in `src/middleware.ts`.
- `public/` holds static images, including product screenshots.

## Build and Development

- `npm ci` installs dependencies from the committed lockfile.
- `npm run dev` starts the development server at `http://localhost:3000`.
- `npm run lint` runs ESLint with Next.js Core Web Vitals and TypeScript rules.
- `npm run build` creates the production build and checks TypeScript. Run `npm run start` afterward to serve that build locally.

## Coding Style

Use strict TypeScript and follow the surrounding style. Existing TSX typically uses two-space indentation, double quotes, and semicolons. Use PascalCase for React components and their filenames, and preserve the casing of `Components` and `Layout` in import paths. Use Tailwind utilities for component styling and follow existing next-intl patterns for user-facing copy.

## Testing

The repository has no configured automated test runner or coverage threshold. Run lint and build checks, then manually verify affected behavior. For UI changes, check both `/en` and `/ru` at mobile and desktop sizes. Exercise the language switcher when changing locale routing.

## Commits and Pull Requests

Use short, descriptive commit subjects. Recent history includes plain subjects such as `consistent emoji` and occasional prefixes such as `fix: centered flags`. In pull requests, summarize the change and verification performed, link the related issue when applicable, and include screenshots for visible changes.

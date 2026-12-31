# Mendyr web frontend

The Next.js web app serves patients, nurses and administrators. Mobile development lives in [mendyr-mobilev1](https://github.com/Mendyr-health/mendyr-mobilev1).

## Project structure

- `src/app` contains Next.js routes and layouts.
- `src/features` groups components and hooks by role.
- `src/components` contains shared web layouts and navigation.
- `src/lib` contains the API client and app utilities.
- `src/components/ui`, `src/hooks` and `src/lib/utils.ts` provide reusable UI and helpers.

## Getting started

Use Node.js 24 and run these commands from the repository root.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The FastAPI backend defaults to http://localhost:8000. Set `NEXT_PUBLIC_API_URL` in `.env.local` to use another backend origin.

Run `npm run lint`, `npm run type-check` and `npm run build` before opening a pull request. Deploy the static files from `out/`.

## Public website

The homepage and `/services` share `src/components/layout/care-directory.tsx`. Search filters the local `HEALTHCARE_SERVICES` list. Add a matching `public/<slug>.webp` for every service and rebuild the static export. Check the detail URL directly and try a search with no results.

The public layout loads `app.website` through `src/lib/website.tsx`. An unavailable configuration leaves bundled defaults in place. A failed hero image falls back to the configured color or local photo. If form delivery fails, visitors can use the configured contact email.

An explicit `NEXT_PUBLIC_API_URL` takes precedence. When unset, only mendyr.app and www.mendyr.app default to the deployed API. Preview builds need their own API override. Run `node --test tests/api-client.test.mjs` with Node 24 to check origin selection.

## 🌳 Git Workflow & Branch Naming Conventions

To keep our repository organized and our CI/CD pipelines running smoothly, please follow these branch naming conventions when creating new branches:

- **`feature/*`**: For new features, major additions, or user-facing changes.
  *Example:* `feature/patient-dashboard`, `feature/service-search`
- **`bugfix/*`** or **`fix/*`**: For bug fixes and resolving issues in existing code.
  *Example:* `bugfix/login-crash`, `fix/calendar-timezone`
- **`architecture/*`**: For core structural changes, major refactors, or infrastructure updates.
  *Example:* `architecture/monorepo-migration`, `architecture/api-client`
- **`tech-debt/*`** or **`chore/*`**: For maintenance, dependency updates, removing deprecated code, or general cleanups.
  *Example:* `tech-debt/remove-old-ui`, `chore/update-react`
- **`docs/*`**: For changes exclusively related to documentation.
  *Example:* `docs/api-readme`

When opening a Pull Request, please ensure you use the provided Pull Request template and link any relevant issue numbers.
Made with ❤️ by Mendyr

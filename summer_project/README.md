# Email Broadcast – frontend

Web app for managing customers and email templates and sending email broadcasts.
Built with React 18, Vite, Redux Toolkit and React Router. It talks to a separate backend API.

## Requirements

- Node.js 22
- pnpm 10 (`corepack enable` picks the version from `package.json`)
- A running backend API

## Getting started

```bash
cd summer_project
pnpm install
cp .env.example .env    # then set VITE_API_BASE_URL, e.g. http://localhost:8888
pnpm dev
```

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server with hot reload |
| `pnpm build` | Build to `dist/` (needs an `https://` API address) |
| `pnpm preview` | Serve the built `dist/` locally |
| `pnpm lint` | Run ESLint (fails on any warning) |
| `pnpm test` | Run the Vitest tests once |

CI runs lint, test, build and `pnpm audit` on every pull request.

## Environment variables

| Name | Required | Notes |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Yes | Backend address, no trailing slash. Must start with `https://` for a build. |

## Project layout

```
src/
  Components/   shared layout, inputs and buttons
  Pages/        one folder per screen (Broadcasts, Customers, Templates, Admin, …)
  store/        Redux store and slices
  utils/api.js  axios client: adds the login token, logs out on 401
```

## Deploying

See [docs/DEPLOY.md](docs/DEPLOY.md).

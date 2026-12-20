# Deploying the frontend

The app is a static site: `pnpm build` writes plain files to `dist/`, and any static host can serve them.
Two things need care: the API address, which is baked in at build time, and deep links such as `/customers`, which every host must send to `index.html`.

## 1. Build

```bash
cd summer_project
pnpm install --frozen-lockfile
VITE_API_BASE_URL=https://api.your-domain.com pnpm build
```

- `VITE_API_BASE_URL` is read when the app is **built**, not when it runs. Changing it means building again.
- The build stops if the value is missing or does not start with `https://`. This keeps login tokens off plain http.
- On a hosting service, set `VITE_API_BASE_URL` in its environment variables instead of committing a `.env` file.

## 2. Pick a host

Every host below needs the same three settings:

| Setting | Value |
| --- | --- |
| Root / base directory | `summer_project` |
| Build command | `pnpm build` |
| Output directory | `dist` |

### Vercel

`vercel.json` in `summer_project/` already sends every path to `index.html`.
Set the root directory to `summer_project` and add `VITE_API_BASE_URL` under Settings → Environment Variables.

### Netlify

`public/_redirects` is copied into `dist/` by the build and does the same job.
Set the base directory to `summer_project`, the publish directory to `dist`, and add `VITE_API_BASE_URL` under Site configuration → Environment variables.

### nginx (own server)

Build on your machine or in CI, copy `dist/` to the server, and use [`nginx.conf`](./nginx.conf) as a starting point.
The line that matters for deep links is `try_files $uri $uri/ /index.html;`.

### Other hosts

Any host works if it can (1) serve HTTPS and (2) answer unknown paths with `index.html` and status 200.
GitHub Pages cannot do (2) without workarounds, so it is not recommended.

## 3. Backend settings the frontend depends on

These live in the backend, not in this repo, but the deployed site will not work without them:

- **HTTPS:** the API must be reachable on `https://`. A browser blocks an https page from calling an http API.
- **CORS:** the backend currently allows only `http://localhost:…` as an origin. Add the deployed site's address (for example `https://app.your-domain.com`), or every API call from the deployed site will be blocked.

## 4. Check after deploying

1. Open the site and log in.
2. Open a deep link directly, for example `https://app.your-domain.com/customers`, and refresh. It should show the page, not a 404.
3. Open the browser's developer tools → Network. API calls should go to your `https://` API and return 200, with no CORS errors.

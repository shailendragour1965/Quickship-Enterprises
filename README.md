# QuickShip Enterprises

QuickShip is a static React website built with Vite. It can be hosted on a Hostinger shared hosting plan; no Node.js server or environment secrets are needed for the current site.

## Build locally

Prerequisite: Node.js 20.19+ or 22.12+.

```sh
npm install
npm run build
```

Vite writes the production website to `dist/`. The build also copies the image assets referenced from `/src/assets/` and the Hostinger `.htaccess` file into that output.

## Deploy to Hostinger shared hosting

1. Run `npm run build` on your computer.
2. In Hostinger hPanel, open **Websites → Manage → File Manager** for the domain and open its `public_html` directory.
3. Upload the **contents** of the local `dist/` directory into `public_html`, including the `.htaccess` file. Do not upload the project source or put the files one directory deeper.
4. Visit the domain and refresh a nested page such as `/services` to confirm that the rewrite rule is active.

For a fresh install, enable SSL for the domain in hPanel. When replacing a previous deployment, remove its old files from `public_html` first so obsolete assets do not linger. Keep the generated `dist/` directory out of Git; it is already ignored.

## Deploy with Hostinger Git (optional)

If your plan offers Git deployment, configure the repository and branch in hPanel, set the deployment directory to `public_html`, and set the build command to `npm install && npm run build`. Configure the deployment to publish the contents of `dist/` into `public_html` (not the repository root). Confirm the generated `.htaccess` is included in the published files.

## Development

```sh
npm run dev
```

`npm run lint` runs the TypeScript compiler in no-emit mode.

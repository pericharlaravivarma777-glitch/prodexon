# Prodexon static website

## Run locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. Stop the server with `Ctrl+C`.

> Do not open `index.html` by double-clicking it: serving it locally lets the service worker and all site features behave like the published site.

## Publish with GitHub Pages

This repository includes an automatic GitHub Pages workflow at `.github/workflows/deploy-pages.yml`.

1. Create a new GitHub repository and push this folder to its `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. Push to `main`. The **Actions** tab will show the deployment, and GitHub will display the published URL when it completes.

For a project repository named `prodexon`, the default address is usually `https://YOUR-GITHUB-USERNAME.github.io/prodexon/`. Relative paths and the web-app manifest are configured to work correctly at that address.

## Contact and quote form

The site is set up with the supplied email address and WhatsApp numbers. The quote form intentionally opens a pre-filled email for project details; customers should attach PDF drawings, STEP/STP, DXF or DWG files in their email app, or send them directly by WhatsApp. Receiving uploads directly would need a backend service.

`site.webmanifest`, `sw.js`, icons, favicon, Open Graph tags, and Twitter tags are included. PWA installation and offline caching work on GitHub Pages because it uses HTTPS.

# MediaRecorder Lite — Official Product Website

This repository hosts the official public product website for **MediaRecorder Lite**, published via GitHub Pages at:

**https://ertugrulmutlu.github.io/MediaRecorderLite/**

> **Proprietary Software Notice:** MediaRecorder Lite itself is proprietary, closed-source desktop software developed independently by Ertugrul Mutlu. This repository contains only the public static marketing website—it does **not** include any application source code, binaries, or private development artifacts.

## Downloads & Platform Availability

- **Windows 2.0:** Available on the [Microsoft Store](https://apps.microsoft.com/detail/9nlb7l766q5m)
- **Linux (Snap Store):** Coming Soon (planned)
- **Linux (Flathub):** Coming Soon (planned)

## Repository Structure

```text
/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── icons/
│   │   ├── app.ico
│   │   └── app-icon.png
│   └── images/
│       ├── og-image.png
│       └── derived/
│           ├── app-dark.png
│           ├── app-light.png
│           └── preview-vertical.png
├── robots.txt
├── sitemap.xml
└── README.md
```

## Technology Stack

The website is built exclusively with static **HTML5**, **CSS3**, and **vanilla JavaScript** — no frameworks, no build process, no npm dependencies, and no external runtime requests.

All internal asset paths are relative so the site works cleanly under the GitHub Pages repository subpath (`/MediaRecorderLite/`).

## Local Preview

Open `index.html` directly in a browser, or serve the directory locally with any static HTTP server:

```bash
python -m http.server 8000
```

## GitHub Pages Deployment

1. Push this repository to GitHub (`https://github.com/Ertugrulmutlu/MediaRecorderLite`).
2. In **Settings → Pages**, set **Source** to **Deploy from a branch**.
3. Choose the default branch (e.g., `main`) and `/ (root)` directory, then save.
4. Once deployed, verify:
   - `https://ertugrulmutlu.github.io/MediaRecorderLite/`
   - `https://ertugrulmutlu.github.io/MediaRecorderLite/assets/images/og-image.png`
   - `https://ertugrulmutlu.github.io/MediaRecorderLite/sitemap.xml`
   - `https://ertugrulmutlu.github.io/MediaRecorderLite/robots.txt`

## Copyright

&copy; 2026 [Ertugrul Mutlu](https://ertugrulmutlu.github.io/). All rights reserved.

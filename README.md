# Mugilan GC — Personal Portfolio (V7 Edition)

Static editorial engineering portfolio built with semantic HTML5, Tailwind CSS (CDN), ES6+ native JavaScript modules, Iconify (Lucide icons), UnicornStudio (`v1.4.34`), and `IntersectionObserver`.

## Project Architecture

```text
mugilan-portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   ├── portfolio-data.js
│   ├── navigation.js
│   ├── projects.js
│   ├── github.js
│   ├── slider.js
│   └── animations.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── resume/
│       └── Mugilan_GC.pdf
├── favicon.svg
├── robots.txt
├── sitemap.xml
└── README.md
```

## Updating Portfolio Content

All personal identity details, engineering domains, expertise cards, featured and open-source projects, professional experience, research/credentials, milestones, and GitHub static fallback snapshots live in [`js/portfolio-data.js`](js/portfolio-data.js). Update or append entries there without modifying rendering or interaction logic.

## Static Deployment

This site requires no build step and deploys directly as static files:

- **GitHub Pages**: Push the repository and enable Pages from the root branch (`/`).
- **Vercel / Netlify**: Connect the repository with no build command and output directory set to `.` (root).

## Migrating From Tailwind CDN to Compiled Tailwind CSS (Production Hardening)

The current setup uses `https://cdn.tailwindcss.com` per specification. For a stricter Content Security Policy (CSP) and smaller runtime payload in production:

1. Initialize npm and install Tailwind CSS (`npm install -D tailwindcss @tailwindcss/cli`).
2. Create `css/input.css` with `@import "tailwindcss";` and `@theme` tokens (`--color-brand-dark: #0B0D11`, `--color-brand-accent: #7DD3FC`, `--font-sans: "Inter", ...`, `--font-mono: "Geist Mono", ...`).
3. Run `npx @tailwindcss/cli -i ./css/input.css -o ./css/tailwind.min.css --minify`.
4. Replace the `<script src="https://cdn.tailwindcss.com"></script>` and inline `tailwind.config` block in `index.html` with `<link rel="stylesheet" href="css/tailwind.min.css" />`.

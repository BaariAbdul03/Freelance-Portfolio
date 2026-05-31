# Abdul Baari Portfolio

Freelance portfolio built with React, Vite, Tailwind CSS v4, and Lucide icons.

The site is designed to present services, proof projects, starter packages, trust signals, and direct contact options for freelance work.

## Quick Start

```bash
npm install
npm run dev
```

Local URL:

```text
http://localhost:5173
```

## Common Commands

```bash
npm run dev      # Start local development server
npm run build    # Create production build in dist/
npm run lint     # Run ESLint
npm run preview  # Preview the production build locally
```

## Project Structure

```text
src/
  components/       React sections and UI components
  data/siteData.js  Editable services, projects, pricing, proof, and contact data
  hooks/            Shared React hooks
  App.jsx           Page section order
  index.css         Tailwind import, theme tokens, motion, and custom utilities

public/
  favicon.svg       Site icon
  _headers          Netlify security headers

vercel.json         Vercel security headers
```

## Editing Content

Most portfolio content is centralized in:

```text
src/data/siteData.js
```

Edit this file to update:

- Hero copy
- Navigation labels
- Services
- Project descriptions and live links
- Packages and pricing
- Trust points
- Contact details

## Security Measures

This is a static portfolio, so the main security work is deploy-time hardening:

- Content Security Policy restricts scripts, fonts, images, forms, and framing.
- `X-Content-Type-Options: nosniff` reduces MIME sniffing risk.
- `X-Frame-Options: DENY` and `frame-ancestors 'none'` prevent clickjacking.
- `Referrer-Policy: strict-origin-when-cross-origin` limits referrer leakage.
- `Permissions-Policy` disables unused browser features like camera, microphone, geolocation, payment, and USB.
- External links use `target="_blank"` with `rel="noopener noreferrer"`.

Headers are configured in:

```text
vercel.json
public/_headers
```

## Pre-Deployment Checklist

Run these before every deployment:

```bash
npm run lint
npm run build
npm run preview
```

Then manually check:

- Desktop layout
- Mobile layout
- Project live links
- Email and professional profile links
- Footer links
- Browser console for errors

## Deploy to Vercel

1. Push the project to GitHub.
2. Open https://vercel.com and choose **New Project**.
3. Import the GitHub repository.
4. Use these settings:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Deploy.
6. After deployment, open the live site and verify project links and contact links.

The `vercel.json` file applies the production security headers automatically.

## Deploy to Netlify

1. Push the project to GitHub.
2. Open https://app.netlify.com and choose **Add new site** > **Import from Git**.
3. Select the repository.
4. Use these settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy.
6. After deployment, open the live site and verify project links and contact links.

The `public/_headers` file is copied into `dist/` and applies Netlify security headers automatically.

## Manual Static Hosting

For any static host:

```bash
npm install
npm run build
```

Upload the contents of:

```text
dist/
```

If the host supports custom headers, add the same headers from `vercel.json` or `public/_headers`.

## Tech Stack

| Tool | Purpose |
| --- | --- |
| React 19 | UI components |
| Vite | Development server and production build |
| Tailwind CSS v4 | Styling |
| Lucide React | Icons |
| ESLint | Code quality checks |

## License

MIT. You can use and modify this project.

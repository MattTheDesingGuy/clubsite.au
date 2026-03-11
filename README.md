# Clubsite.au — Coming Soon Landing Page

Temporary landing page for [clubsite.au](https://clubsite.au) while the full platform is under development. Hosted on GitHub Pages with automated deploys.

## What is Clubsite?

Clubsite is an Australian-built website and club management platform designed for sports clubs. Built by volunteers, for volunteers.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Formspree** (form submissions)

## Quick Start

```bash
pnpm install
pnpm dev
```

## Setup for GitHub Pages

### 1. Create a GitHub Repo

Create a new **public** repo (e.g. `clubsite-landing`) and push this code to `main`.

### 2. Enable GitHub Pages

Go to **Settings → Pages → Build and deployment**. Change source to **GitHub Actions**. The included workflow (`.github/workflows/deploy.yml`) handles the rest — every push to `main` auto-builds and deploys.

### 3. Configure Custom Domain

In **Settings → Pages**, enter `clubsite.au` as the custom domain and tick **Enforce HTTPS**.

### 4. DNS Configuration

Add these records at your domain registrar:

**A Records** (point `clubsite.au` to GitHub Pages):

| Type | Host | Value |
|------|------|-------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

**CNAME Record** (optional, for www subdomain):

| Type | Host | Value |
|------|------|-------|
| CNAME | www | yourusername.github.io |

Replace `yourusername` with your GitHub username.

### 5. Set Up Formspree

1. Sign up at [formspree.io](https://formspree.io) (free tier = 50 submissions/month)
2. Create a new form — you'll get an ID like `xyzabcde`
3. Open `src/app/App.tsx` and replace `YOUR_FORM_ID` with your actual ID:

```tsx
const res = await fetch("https://formspree.io/f/xyzabcde", {
```

4. Push the change — the site auto-redeploys.

## Project Structure

```
/
├── .github/workflows/deploy.yml   ← Auto-deploy on push to main
├── public/
│   ├── CNAME                      ← Custom domain config
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── App.tsx                ← Main landing page + form
│   │   └── components/            ← Logo, UI components
│   ├── assets/                    ← Background image
│   ├── styles/                    ← Tailwind, fonts, theme
│   └── main.tsx                   ← Entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Making Changes

Edit files and push to `main`. GitHub Actions will build and deploy automatically within a couple of minutes.

## License

© 2026 Clubsite. All rights reserved.

# Clubsite.au — Coming Soon Landing Page

Temporary landing page for [clubsite.au](https://clubsite.au) while the full platform is under development. Hosted for free on GitHub Pages.

## What is Clubsite?

Clubsite is an Australian-built website and club management platform designed for sports clubs. Built by volunteers, for volunteers.

## Setup

### 1. Enable GitHub Pages

- Go to **Settings → Pages**
- Set source to **Deploy from a branch**
- Select **main** branch, **/ (root)** folder
- Click **Save**

### 2. Configure Custom Domain

In **Settings → Pages**, enter `clubsite.au` as the custom domain and tick **Enforce HTTPS**.

### 3. DNS Configuration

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

### 4. Verify

- DNS propagation can take up to 48 hours (usually much faster)
- Check progress at [dnschecker.org](https://dnschecker.org)
- HTTPS certificate is provisioned automatically by GitHub via Let's Encrypt

## Project Structure

```
/
├── index.html    ← Landing page
├── CNAME         ← Custom domain config (auto-created by GitHub)
└── README.md
```

## Making Changes

Edit `index.html` and push to `main`. GitHub Pages will redeploy automatically within a couple of minutes.

## License

© 2026 Clubsite. All rights reserved.

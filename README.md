# oVRcome — doxy.me Extension App

> VR Exposure Therapy integrated into your doxy.me provider session.

[![doxy.me SDK](https://img.shields.io/badge/doxy.me%20SDK-v1.2.1-6CC?style=flat-square)](https://www.npmjs.com/package/doxy.me)
[![Status](https://img.shields.io/badge/status-beta-7B3FE4?style=flat-square)](https://app.doxy.me/apps)

## What It Does

This app embeds the [oVRcome Clinician Portal](https://www.ovrcome.io/for-clinicians?utm_source=Doxyme)
into the doxy.me provider session. Clinicians can manage VR exposure therapy clients,
build exposure hierarchies, and monitor session progress — without leaving doxy.me.

**oVRcome key stats:**
- 1,600+ clinicians onboarded
- 30+ phobia/anxiety types
- Smartphone-first (no headset required)
- AI-driven personalisation
- Free (1 client) / $69/month unlimited

## Tech Stack

- **Framework:** Vanilla JS + Vite
- **SDK:** `doxy.me` npm package v1.2.1
- **Deployment:** GitHub Pages
- **App Store Registration:** `doxyme-api-extensions` admin API

## Development

```bash
npm install
npm run dev          # → http://localhost:5173
```

## Build & Deploy

```bash
npm run build        # → dist/
npm run deploy       # Build + push to gh-pages branch (GitHub Pages)
```

Live URL: `https://dylntrnr.github.io/ovrcome-doxyme-app/`

## QA App Store Registration

The extension registers via the `doxyme-api-extensions` admin API.

### Prerequisites
```bash
export DOXY_ADMIN_USER="your-admin-username"
export DOXY_ADMIN_PASS="your-admin-password"
```

### Register on QA

```bash
# 1. Create the extension
./scripts/register-app.sh qa create

# 2. Note the returned ID, then publish it
./scripts/register-app.sh qa publish <id>

# 3. Verify it appears in the store
./scripts/register-app.sh qa list
```

### API Reference
```
POST   /api/extensions/admin/extensions          # Create
PUT    /api/extensions/admin/extensions          # Update
PATCH  /api/extensions/admin/extensions/publish/{id}    # Publish
PATCH  /api/extensions/admin/extensions/unpublish/{id}  # Unpublish
GET    /api/extensions/admin/extensions          # List all
GET    /api/extensions/admin/extensions/{id}     # Get one
```

Base URLs:
- QA: `https://extensions-api.qa.doxy.me`
- Prod: `https://extensions-api.doxy.me`

Auth: HTTP Basic Auth with admin credentials.

## Extension Manifest

See `app-store-manifest.json` for the full listing metadata:
- `source` — the iframe URL (GitHub Pages URL above)
- `icon` — SVG icon hosted on GitHub Pages
- `status` — `"beta"` for QA, `"published"` when ready for prod

## Project Structure

```
ovrcome-doxyme-app/
├── index.html              # Main app UI (oVRcome extension)
├── src/
│   └── main.js             # doxy.me SDK integration
├── public/
│   └── icon.svg            # App icon (VR headset)
├── app-store-manifest.json # App store listing metadata
├── scripts/
│   └── register-app.sh     # CLI to register/publish on QA/prod
├── vite.config.js
└── package.json
```

## Contact

- **Developer:** Adam Hutchinson, oVRcome Ltd
- **Email:** adam@ovrcome.io
- **Website:** https://ovrcome.io
- **Country:** New Zealand

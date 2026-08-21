# Tez Rakshak (TEZsos)

India's intelligent emergency response network — a crash-detection device and rider safety platform. This repository contains the production marketing/registration website.

## Overview

Tez Rakshak (marketed as "TEZsos Saves Lives!") is a smart safety device for riders that detects impact, sends instant alerts, and connects riders to emergency response. This repo is the static marketing site: it presents the product, ambulance services, and safety information, and captures user registrations and newsletter signups.

## Features

- Product marketing pages: hero, "Built for India", "How Tez Rakshak Keeps You Safe", Smart Safety, rider stories, FAQ
- Ambulance service directory (Ground / Air / Train) with an interactive dropdown panel and booking forms (UI-only — booking forms show a confirmation toast, no backend submission)
- Registration modal (auto-triggers on scroll depth, or via "Register Now" links) that submits name/email/phone to the production API
- Newsletter signup form that submits an email to the production API
- Responsive navigation with scrollspy, mobile drawer nav, image/story sliders, and FAQ accordion

## Tech Stack

- **Frontend:** Static HTML5, CSS3, vanilla JavaScript (no framework, no build step)
- **Fonts:** Google Fonts (Exo 2, Lexend)
- **Backend:** AWS API Gateway + AWS Lambda + Amazon SES (external to this repo — no backend source code is included here)

## Folder Structure

```
.
├── index.html            # Main site (all sections, registration + newsletter forms)
├── privacy-policy.html   # Privacy policy page
├── terms.html            # Terms & conditions page
├── styles.css            # All site styling
├── script.js             # All site behavior (nav, sliders, modals, form submissions)
├── resources/            # Images, videos, icons, logos
│   ├── icons/             # Social + UI icon SVGs
│   └── logo/               # Logo variants (PNG + SVG)
├── .gitignore
└── README.md
```

There is no `package.json`, build tooling, or server code in this repository — the site is deployed as-is (pure static files) and the backend is entirely managed on AWS outside this repo.

## Registration Flow

```
Website (index.html "Register Now" modal)
   → POST https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/register
   → API Gateway
   → Lambda
   → Amazon SES (confirmation + internal notification emails)
```

Implemented in `script.js` (`REGISTER_API_URL`, `submitRegistration()`, and the `registerForm` submit handler). Payload:
```json
{ "name": "...", "email": "...", "phone": "..." }
```

## Newsletter Flow

```
Website (index.html "Stay Updated" section)
   → POST https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/subscribe
   → API Gateway
   → Lambda
   → Amazon SES (subscriber notification)
```

Implemented in `script.js` under the `newsletterForm` submit handler. Payload:
```json
{ "email": "..." }
```

## Production API Endpoints

| Purpose | Method | Endpoint |
|---|---|---|
| Registration | POST | `https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/register` |
| Newsletter subscription | POST | `https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/subscribe` |

Both endpoints are publicly invocable (CORS: `*`) and are backed by AWS Lambda functions that call Amazon SES. AWS credentials and IAM permissions are handled entirely by the Lambda execution role — no AWS credentials exist in this repository.

## Local Development / Setup

No build step or dependencies are required.

1. Clone/open this folder.
2. Serve the directory with any static file server, e.g.:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```
3. Open `index.html` in a browser (via the local server URL, not `file://`, so relative asset paths and fetch calls behave correctly).

Form submissions from local development hit the **live production** API endpoints (there is no staging/mock backend in this repo) — submitting the forms locally will send real registration/newsletter requests and trigger real SES emails.

## Deployment Instructions

This is a static site with no build step:

1. Upload the contents of this repository (`index.html`, `privacy-policy.html`, `terms.html`, `styles.css`, `script.js`, `resources/`) to any static hosting provider (e.g. S3 + CloudFront, Netlify, Vercel, Nginx/Apache).
2. No environment variables, server process, or build command are needed — the site is served as-is.
3. The registration and newsletter API endpoints are hardcoded in `script.js` and point directly to the production API Gateway; no additional backend deployment is required from this repo.
4. Backend changes (Lambda, API Gateway, SES) are managed separately in AWS and are outside the scope of this repository.

## Security Notes

- **No secrets are present in this repository.** There is no `.env` file and no AWS credentials, API keys, or tokens anywhere in the codebase.
- AWS authentication for the registration and newsletter APIs is handled entirely by the Lambda functions' IAM execution roles — the frontend never holds or transmits credentials.
- `.gitignore` excludes `.env`, `.env.local`, `node_modules/`, build binaries, and OS files (`.DS_Store`) as a precaution, should any local tooling reintroduce them.
- If any AWS credentials were ever exposed locally during development, rotate them via the IAM console as a precaution.
- Both production API endpoints accept `POST` with `Content-Type: application/json` and are open via CORS (`*`) by design, since they're public-facing form submission endpoints.

## Testing Instructions

There is no automated test suite in this repository. To manually verify the site:

1. **Visual/UI check:** Open `index.html` and click through nav links, the ambulance dropdown, story slider, FAQ accordion, and mobile menu.
2. **Registration flow:** Open the "Register Now" modal (or scroll to trigger it), submit valid name/email, and confirm the success toast appears and the API returns `{"success": true}`.
3. **Newsletter flow:** Submit an email in the "Stay Updated" section and confirm the success toast appears and the API returns `{"success": true}`.
4. **API smoke test (no browser needed):**
   ```bash
   curl -X POST https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/register \
     -H "Content-Type: application/json" \
     -d '{"name":"Test","email":"test@example.com","phone":""}'

   curl -X POST https://dcw1ekoc27.execute-api.ap-south-1.amazonaws.com/prod/subscribe \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com"}'
   ```
   Both should return HTTP 200 with `"success": true`.
5. **Asset/link check:** Verify no broken image/video paths and no `localhost` references remain in `index.html`, `styles.css`, or `script.js`.

## Production Readiness Notes

- Registration and newsletter flows are both live and verified against production (API Gateway → Lambda → SES).
- No dead backend code, build artifacts, unused assets, or exposed secrets remain in the repository as of the last audit.
- `script.js` retains a number of `console.log`/`console.error` calls used for diagnostics (registration/newsletter submission tracing, modal state). These are non-blocking and safe in production but could be trimmed for a fully clean console.
- There is no CI/CD pipeline or automated test suite; deployment is a manual static file upload.

# URD Infratech Operations Runbook

Version: 1.0  
Last updated: March 21, 2026

This runbook covers day-to-day operations, deployment checks, incident response, and troubleshooting for the URD Infratech web application.

---

## 1. Operational Scope

This document is for:
- Developers maintaining the codebase
- Operators deploying and configuring environments
- Incident responders handling production issues

Covered systems:
- Frontend SPA (React + Vite)
- Firebase Auth and Firestore
- EmailJS integration
- Gemini chatbot integration
- Dynamic translation service

---

## 2. Environment Checklist

Before running or deploying, confirm:

1. Node.js and npm installed
2. `.env` variables configured
3. Firebase project configured and reachable
4. Firestore rules deployed
5. Google auth authorized domains configured
6. EmailJS service/templates active
7. Gemini API key valid

### 2.1 Required Environment Variables

- `VITE_GEMINI_API_KEY`
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_ADMIN_TEMPLATE_ID` (or legacy `VITE_EMAILJS_TEMPLATE_ID`)
- `VITE_EMAILJS_PUBLIC_KEY`

Optional:
- `VITE_EMAILJS_USER_TEMPLATE_ID`
- `VITE_GOOGLE_MAPS_PLATFORM_KEY` (not needed for current iframe map approach)
- `APP_URL`

---

## 3. Local Operations

### 3.1 Start Development Server
```bash
npm install
npm run dev
```
Default URL: `http://localhost:3000`

### 3.2 Quality Gates
```bash
npm run lint
npm run build
```

Pass conditions:
- `lint` exits 0 (`tsc --noEmit`)
- `build` exits 0 and creates `dist/`

---

## 4. Deployment Runbook

### 4.1 Pre-deploy

1. Pull latest branch
2. Install dependencies
3. Set env vars for target environment
4. Run:
   - `npm run lint`
   - `npm run build`
5. Smoke test key routes locally

### 4.2 Deploy

Deploy static build output (`dist/`) to host.

Host requirements:
- SPA fallback to `index.html`
- Environment variables available at build/runtime as needed
- HTTPS enabled

### 4.3 Post-deploy Validation

1. Open public routes:
   - `/`, `/about`, `/services`, `/projects`, `/blog`, `/contact`
2. Verify detail routes:
   - `/projects/:id`, `/blog/:id`
3. Verify login page:
   - `/login`
4. Test Google login
5. Submit contact form
6. Verify admin dashboard access and content list refresh
7. Verify language switching
8. Verify chatbot response and fallback channels

---

## 5. Operations Dashboards and Data Sources

Primary source systems:
- Browser console (runtime errors)
- Firebase Console:
  - Authentication
  - Firestore Data
  - Firestore Rules
- EmailJS dashboard:
  - Email delivery logs
  - Template errors

---

## 6. Incident Response Playbooks

### 6.1 Incident: Google login fails (`auth/unauthorized-domain`)

Symptoms:
- Login popup fails and user sees unauthorized domain message

Checks:
1. Identify current host/domain
2. Open Firebase Console -> Authentication -> Settings -> Authorized domains
3. Ensure current domain is added
4. Retry login

Resolution:
- Add domain and redeploy if needed

Prevention:
- Maintain environment-domain checklist for every deployment target

---

### 6.2 Incident: Admin cannot write projects/blogs

Symptoms:
- Firestore write error in admin actions

Checks:
1. Confirm logged-in user exists (`auth.currentUser`)
2. Confirm Firestore rules deployed and current
3. Confirm `users/{uid}.role` is `admin` or email override condition is satisfied
4. Inspect error from `handleFirestoreError` payload

Resolution:
- Fix role or rule mismatch
- Re-authenticate user

Prevention:
- Standardize admin onboarding checklist in Firebase

---

### 6.3 Incident: Contact form email not delivered

Symptoms:
- UI shows `not_configured` or `failed`

Checks:
1. Validate env vars for EmailJS keys
2. Validate service/template IDs
3. Check EmailJS dashboard logs for template var mismatch
4. Confirm network access to EmailJS endpoint

Resolution:
- Correct configuration/template variables
- Re-test from contact form

Prevention:
- Keep template variable contract documented and versioned

---

### 6.4 Incident: Translation appears incomplete

Symptoms:
- Non-English language not fully reflected across pages

Checks:
1. Confirm language selected and persisted in localStorage
2. Confirm network calls to translation endpoint succeed
3. Refresh and test key namespace sections (`nav`, `hero`, `common`)

Resolution:
- Retry language switch and preload
- Verify translation service availability

Prevention:
- Pre-warm common language keys during deployment smoke tests

---

### 6.5 Incident: Chatbot not responding

Symptoms:
- No AI response or fallback error text

Checks:
1. Verify `VITE_GEMINI_API_KEY`
2. Inspect browser console for Gemini API errors
3. Confirm network reachability

Resolution:
- Fix missing/invalid key
- Retry with fallback channels (WhatsApp/Email) active

Prevention:
- Include chatbot ping check in post-deploy validation

---

### 6.6 Incident: Logo not visible

Symptoms:
- Broken image in navbar/footer/login

Checks:
1. Verify file exists at `public/assets/Logo_image/URD_Infratech_01.png`
2. Verify `COMPANY.logoPath` in `src/config/company.ts`
3. Verify static assets served correctly by host

Resolution:
- Correct path or static file deployment

---

## 7. Operational SOPs

### 7.1 Adding a New Admin User

1. User signs in with Google once
2. In Firestore, set `users/{uid}.role = "admin"`
3. Confirm user can create project/blog
4. Remove temporary role changes if this was a test

### 7.2 Updating Company Contact or Branding

1. Edit `src/config/company.ts`
2. Run `npm run lint` and `npm run build`
3. Verify:
   - Navbar/footer logo and contact data
   - WhatsApp link payload
   - Contact map link and query

### 7.3 Publishing a Project

1. Login via `/login`
2. Open `/admin`
3. Select Projects tab
4. Fill title/description/status/location
5. Add image URLs and/or upload files
6. Publish
7. Verify on `/projects` and `/projects/:id`

### 7.4 Publishing a Blog

1. Login via `/login`
2. Open `/admin`
3. Select Blogs tab
4. Add markdown content and optional cover image
5. Publish
6. Verify on `/blog` and `/blog/:id`

---

## 8. Backup and Recovery Considerations

Current app relies on Firestore as source of truth.

Recommended backup policy:
- Schedule Firestore export snapshots
- Keep environment configuration under secure secret manager
- Version control all code and rules updates

Recovery drill suggestions:
1. Restore Firestore export into staging
2. Verify content pages load
3. Verify admin writes and login

---

## 9. Change Management

Any production change should include:
- ticket/reference id
- affected module list
- pre-deploy checks
- rollback plan
- post-deploy validation results

Suggested release checklist:
1. `npm run lint`
2. `npm run build`
3. route smoke test
4. login smoke test
5. admin CRUD smoke test
6. contact email smoke test
7. chatbot smoke test

---

## 10. Rollback Strategy

If a release causes critical failure:
1. Revert to previous known-good build artifact
2. Redeploy static artifact
3. Validate critical paths (`/`, `/login`, `/projects`, `/contact`)
4. Freeze new releases until RCA complete

RCA should document:
- issue timeline
- impacted features/users
- root cause
- immediate fix
- long-term prevention

---

## 11. Known Constraints

- Automated tests are not yet implemented (manual smoke required)
- Admin test credentials are temporary and not production-grade
- Translation quality depends on dynamic service response
- Frontend-hosted API keys need careful environment management

---

## 12. Escalation Matrix (Suggested)

- **L1 (UI/Content issues):** Frontend maintainer
- **L2 (Auth/Firestore access):** Firebase owner
- **L3 (Email/AI integration outages):** Integration owner
- **L4 (Release rollback and incident lead):** Technical lead

---

## 13. Quick Reference Commands

```bash
# install
npm install

# local dev
npm run dev

# static checks
npm run lint

# production bundle
npm run build

# preview built app
npm run preview
```

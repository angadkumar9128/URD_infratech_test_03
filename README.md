<<<<<<< HEAD
﻿# URD Infratech Web Application

Industry-grade web application for **URD Infratech India Pvt Ltd** focused on:
- modern construction-services presentation,
- SEO-first public pages,
- multilingual support,
- admin-managed projects/blog content,
- direct lead capture (Email + WhatsApp),
- AI chatbot assistance.

This README documents the project in detail, including architecture, technologies, setup, feature behavior, implementation approach, issues faced, and solutions applied.

---

## 1) Project Summary

### 1.1 Business Context
This application is the modern digital platform for URD Infratech and replaces/extends the old web presence with:
- better mobile UX,
- scalable content management through admin flows,
- discoverability via SEO foundations,
- communication channels for leads and owner response.

### 1.2 Core Goals
- Build an enterprise-style modular React web app.
- Keep pages mobile-first and visually strong.
- Enable admin-controlled project/blog publishing.
- Support multiple Indian languages.
- Integrate lead channels: email and WhatsApp.
- Keep frontend maintainable and performant.

### 1.3 Non-goals (Current Scope)
- No custom backend server currently used for business logic.
- No SSR/Next.js migration yet.
- No full automated test suite yet (lint/build + manual verification currently).

---

## 2) Current Implementation Status

Implemented and live in the codebase:
- Modular architecture (Phase-2 refactor): `App.tsx` split into `components/`, `pages/`, `types/`, `constants/`.
- Route-level code splitting:
  - Home is eager-loaded.
  - Other pages are lazy-loaded with React `Suspense` fallback.
- Firebase Auth + Firestore integration.
- Admin dashboard for projects/blog CRUD.
- Contact form email workflow via EmailJS.
- WhatsApp deep-link integration to owner number.
- AI chatbot using Gemini model.
- Dynamic i18n translation preload and caching for supported Indian languages.
- Dynamic SEO meta tags + canonical + Open Graph + JSON-LD per route.
- Project detail pages moved from modal to dedicated route (`/projects/:id`) for cleaner UX.
- Contact map visible without Google Maps API key (embed + click-through to Google Maps).

---

## 3) Technology Stack (Feature-by-Feature)

| Area | Technology | Why Used |
|---|---|---|
| Frontend framework | React 19 + TypeScript | Type-safe component architecture and maintainability |
| Build tool | Vite 6 | Fast dev/build pipeline |
| Routing | `react-router-dom` | Client-side route management and detail pages |
| Styling | Tailwind CSS v4 | Utility-first styling, responsive UI |
| Motion/UI transitions | Framer Motion | Hero/card/page animations for premium UX |
| Icons | Lucide React | Consistent icon system |
| Auth | Firebase Auth | Google sign-in + session state handling |
| Database | Firestore | Projects/blog/users storage and real-time updates |
| Markdown rendering | `react-markdown` | Rich blog/admin markdown support |
| Email channel | EmailJS (`emailjs-com`) | Contact and login notifications from frontend |
| Chatbot AI | `@google/genai` | Gemini-based conversational assistant |
| i18n core | `i18next`, `react-i18next`, language detector | Translation framework and language persistence |
| Dynamic translation service | Google Translate endpoint (`translate.googleapis.com`) via custom service | Runtime translation without widget popup |
| SEO | Custom `useSeo` hook | Dynamic title/meta/canonical/OG/Twitter/JSON-LD |
| File handling | Browser FileReader (`readFileAsDataUrl`) | Admin image uploads from file explorer |

Note: `@vis.gl/react-google-maps` exists in dependencies but current contact map implementation is API-key-free iframe embed.

---

## 4) Architecture Overview

### 4.1 High-level Design
- **Single-page React app** with route-based pages.
- **Firebase-first data/auth** integration directly from frontend.
- **Config-driven company identity** in `src/config/company.ts`.
- **Shared contracts and helpers** in `src/types/app.ts` and `src/constants/app.ts`.

### 4.2 App Shell Responsibilities (`src/App.tsx`)
- Initializes user auth state via `onAuthStateChanged`.
- Restores admin test session via localStorage.
- Restores preferred language and preloads dynamic translations.
- Hosts global layout order:
  - `SeoManager`
  - `RoutePageSync`
  - `Navbar`
  - lazy route pages inside `Suspense`
  - `Footer`
  - `Chatbot`

### 4.3 Modular Boundaries
- `src/components/*`: reusable shell/UI blocks.
- `src/pages/*`: route-level page components.
- `src/services/*`: email/translation/chatbot service layers.
- `src/hooks/*`: SEO behavior.
- `src/config/*`: company constants and supported language list.
- `src/constants/*`: app-wide helper constants/functions.

---

## 5) Folder Structure

```text
src/
  App.tsx                      # app shell + route table + auth orchestration
  main.tsx                     # app bootstrap
  index.css                    # global styles and utilities
  firebase.ts                  # firebase initialization + firestore error utilities
  i18n.ts                      # i18next setup + dynamic translation preload
  vite-env.d.ts                # env typing

  components/
    Navbar.tsx
    Footer.tsx
    RoutePageSync.tsx
    PageHero.tsx
    LoginPage.tsx
    Chatbot.tsx

  pages/
    Home.tsx
    About.tsx
    Services.tsx
    Projects.tsx
    ProjectDetail.tsx
    Blog.tsx
    BlogDetail.tsx
    Contact.tsx
    Admin.tsx

  services/
    geminiService.ts
    translationService.ts
    emailService.ts

  hooks/
    useSeo.ts

  config/
    company.ts

  constants/
    app.ts

  types/
    app.ts

  utils/
    file.ts
```

---

## 6) Detailed Feature Documentation

### 6.1 Navigation and Global Layout
- Fully responsive navbar with desktop/mobile variants.
- Language switcher integrated into navbar.
- Admin shortcut visible when admin session active.
- Footer shows quick links, service summary, and company contact.

### 6.2 Home Page
- High-impact hero with CTA buttons.
- Stats section.
- Service preview cards linking to full services page.

### 6.3 Services Page
- Dedicated hero (`PageHero`) with metrics.
- Service cards covering planning, permits, interiors, surveying, tender work, material support.

### 6.4 Projects
- List page with filter chips (`all`, `ongoing`, `completed`).
- Real-time Firestore subscription for project listing.
- Demo data seeding when collection is empty.
- Detail page (`/projects/:id`) with:
  - image gallery + thumbnails,
  - full text below image for readability,
  - contact CTA.

### 6.5 Blog
- Blog listing from Firestore (`onSnapshot`).
- Blog detail page (`/blog/:id`) with markdown rendering.

### 6.6 Contact & Lead Capture
- Contact form submits email via EmailJS service.
- User gets visual status feedback (`sent`, `not_configured`, `failed`).
- WhatsApp CTA builds formal owner message template.
- API-key-free map preview embedded via iframe.
- Clicking map opens Google Maps in new tab.

### 6.7 Authentication and Roles
- **Google login** for normal users via Firebase Auth.
- User profile doc auto-created in `users` collection on first login.
- Login event email notification sent to admin recipients.
- **Admin test login** (temporary) via local credentials in `src/constants/app.ts`.
- Admin route still depends on frontend `isAdmin` session; Firestore write authorization depends on Firestore rules + Firebase auth context.

### 6.8 Admin Dashboard
- Project and blog management tabs.
- Add project/blog documents.
- Upload project/blog images from local file explorer.
- Markdown preview for blog content before publishing.
- Delete existing projects/blogs.
- Guardrails and warnings when local admin test mode lacks Firebase-authenticated UID.

### 6.9 Chatbot
- Gemini-powered chatbot with system prompt grounded in company details.
- Quick prompts for common intents.
- WhatsApp and email fallback quick actions.
- Mobile-friendly floating panel UI with improved visual hierarchy.

### 6.10 Internationalization (i18n)
- Supported languages:
  - English, Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Odia, Malayalam, Punjabi.
- English acts as base key store.
- Non-English keys are dynamically translated and injected into i18n resources.
- Caching + inflight-request dedupe implemented.
- Preferred language persisted in localStorage (`preferredLang`).
- No Google Translate browser widget popup.

### 6.11 SEO
- Per-route metadata via `useSeo`.
- Dynamic updates for:
  - `title`, `description`, `keywords`, robots,
  - Open Graph (`og:*`),
  - Twitter cards,
  - canonical URL.
- JSON-LD LocalBusiness schema injected with company identity and geo data.

### 6.12 Performance and Maintainability
- Monolithic `App.tsx` refactored into focused modules.
- Route-level lazy loading for non-home routes.
- Shared types/constants extracted to reduce coupling.

---

## 7) Data Model and Firestore Collections

### `users`
- `email: string`
- `role: "admin" | "user"`
- `displayName?: string`

### `projects`
- `title: string`
- `description: string`
- `status: "ongoing" | "completed"`
- `images: string[]`
- `location?: string`
- `createdAt: string (ISO)`
- `authorId: string`

### `blogs`
- `title: string`
- `content: string`
- `coverImage?: string`
- `authorId: string`
- `createdAt: string (ISO)`
- `tags?: string[]`

Refer: `firestore.rules` and `firebase-blueprint.json` for validation expectations.

---

## 8) Security and Access Control

### 8.1 Firestore Rules Highlights
- Public read for `projects` and `blogs`.
- Create/update/delete for projects/blogs restricted to `isAdmin()`.
- `isAdmin()` checks:
  - user document role is `admin`, or
  - verified email override (`kumarangad91289@gmail.com`).

### 8.2 Important Practical Note
The local admin test credentials only set frontend session state. They do **not** grant Firestore write permissions unless authenticated user and rules allow admin actions.

### 8.3 Sensitive Data
- Keep API keys and EmailJS identifiers in env vars where possible.
- Do not commit production secrets.

---

## 9) Environment Variables

Use `.env` (or `.env.local`) and copy from `.env.example`.

| Variable | Required | Purpose |
|---|---|---|
| `VITE_GEMINI_API_KEY` | Yes (for chatbot) | Gemini API calls |
| `VITE_EMAILJS_SERVICE_ID` | Yes (for email features) | EmailJS service id |
| `VITE_EMAILJS_ADMIN_TEMPLATE_ID` | Yes (recommended) | Admin notification template |
| `VITE_EMAILJS_USER_TEMPLATE_ID` | Optional | User confirmation template |
| `VITE_EMAILJS_TEMPLATE_ID` | Optional legacy fallback | Backward-compatible single template |
| `VITE_EMAILJS_PUBLIC_KEY` | Yes | EmailJS public key |
| `VITE_GOOGLE_MAPS_PLATFORM_KEY` | Not required currently | Legacy/optional map flow |
| `APP_URL` | Optional deployment metadata | App hosting URL |

Project currently includes default/test EmailJS fallbacks in `src/services/emailService.ts`:
- service: `service_teyxvvi`
- admin template: `template_zag9r0s`
- user template: `template_201sk62`
- public key: `iaAzUu971n2qnVVAN`

Prefer setting these explicitly in env for production hygiene.

---

## 10) Local Development Setup

### 10.1 Prerequisites
- Node.js 18+
- npm 9+
- Firebase project access
- EmailJS account/templates
- Gemini API key

### 10.2 Install and Run
```bash
npm install
npm run dev
```

Default dev server: `http://localhost:3000`

### 10.3 Quality Checks
```bash
npm run lint
npm run build
```

---

## 11) Firebase Setup Checklist

1. Ensure `firebase-applet-config.json` matches your Firebase app.
2. Authentication:
   - enable Google provider,
   - add all deployment/dev domains to **Authorized domains**.
3. Firestore:
   - deploy/verify `firestore.rules`.
4. Admin role strategy:
   - set user doc role to `admin` for intended admin user,
   - or use verified email override in rules if appropriate.

---

## 12) EmailJS Setup Checklist

1. Create EmailJS service.
2. Create templates:
   - Admin notification template.
   - Optional user confirmation template.
3. Map template variables used by app:
   - `name`, `email`, `phone`, `subject`, `message`, `time`, `to_email`.
4. Add keys in env vars.
5. Verify Contact form end-to-end from UI.

---

## 13) Deployment Notes

### Build
```bash
npm run build
```

Output: `dist/`

### Hosting
Can be deployed to any static host (Firebase Hosting, Netlify, Vercel, Cloud Run static front-end layer, etc.) provided:
- SPA routing fallback to `index.html` is enabled.
- Environment variables are configured in host runtime/build settings.

### Domain/Auth
After deployment, add the new domain in Firebase Authorized Domains, otherwise Google sign-in will fail with `auth/unauthorized-domain`.

---

## 14) Engineering Issue Log (Problems Faced + Solutions)

### Issue 1: Google login failing (`auth/unauthorized-domain`)
- Symptom: Google auth popup failed from non-authorized domain.
- Root cause: Firebase domain whitelist missing current host.
- Solution:
  - Added clearer error handling in login flow.
  - Documented fix path: Firebase Console > Authentication > Authorized domains.

### Issue 2: Firestore addDoc failed (`authorId` undefined)
- Symptom: project/blog create threw invalid data error.
- Root cause: unauthenticated write path could create undefined `authorId`.
- Solution:
  - Added fallback `authorId` in app flow.
  - Added warning prompts for local admin test mode.
  - Clarified operational dependency on Firebase auth + rules.

### Issue 3: Login UX poor due popup/modal behavior
- Symptom: sign-in UI was cramped and inconsistent on laptop.
- Solution:
  - Migrated to dedicated full-page `/login` experience.
  - Separated admin test login and Google user login clearly.

### Issue 4: Translation not updating complete pages
- Symptom: language switching looked partial/inconsistent.
- Root cause: resource readiness and re-render timing issues.
- Solution:
  - Added dynamic translation preload (`ensureLanguageTranslations`).
  - Added i18n store binding (`bindI18nStore: 'added'`) and improved load strategy.
  - Implemented translation cache + inflight dedupe.

### Issue 5: Google Translate widget popup looked bad
- Symptom: top-page popup degraded UX.
- Solution:
  - Removed widget dependency in favor of internal translation service flow.
  - Kept UX controlled entirely in-app.

### Issue 6: Logo not visible consistently
- Root cause: inconsistent path references.
- Solution:
  - Centralized logo path in `COMPANY.logoPath`.
  - Reused across navbar/footer/login.

### Issue 7: Projects felt messy with modal details
- Symptom: card-click modal cluttered UX.
- Solution:
  - Replaced modal with dedicated project detail page (`/projects/:id`).
  - Structured text below images for readability.

### Issue 8: Contact map required API key and was not always visible
- Solution:
  - Switched to no-key embedded map preview.
  - Added click-through to open Google Maps in new tab.

### Issue 9: Monolithic `App.tsx` became difficult to maintain
- Solution:
  - Phase-2 modularization.
  - Route-level lazy loading implemented with behavior parity.

### Issue 10: Chatbot visual polish and usability
- Solution:
  - Redesigned chatbot panel UI.
  - Added quick prompts and cleaner action buttons.
  - Improved mobile and desktop layout behavior.

---

## 15) Known Limitations

- No automated unit/integration/e2e suite yet.
- Some textual encoding artifacts exist in a few strings (legacy source text import issue), for example odd characters in a few rendered labels.
- Admin test credentials are for testing workflow only and should be replaced with role-based admin auth in production.
- Current chatbot is frontend-only and depends on browser-side API key usage.

---

## 16) Recommended Next Steps

1. Replace temporary admin test credentials with strict Firebase role-based admin flow only.
2. Add automated test layers:
   - unit tests for services/hooks,
   - integration tests for auth/contact/admin flows,
   - e2e smoke for route and language switching.
3. Add image storage pipeline (Firebase Storage or CDN) instead of Data URL heavy uploads.
4. Harden SEO with sitemap, robots, and per-detail dynamic meta for blog/project detail routes.
5. Fix text encoding artifacts and add content QA pass.
6. Add observability (client error logging + analytics events).

---

## 17) Scripts

```bash
npm run dev      # start dev server on port 3000
npm run lint     # TypeScript no-emit checks
npm run build    # production build
npm run preview  # preview production build
npm run clean    # remove dist folder
```

---

## 18) Contacts and Brand Configuration

Configured in `src/config/company.ts`:
- Company: URD Infratech
- Owner: Er. Abhishek Raj
- Primary phone/WhatsApp: +91 9128949854
- Email: biharassociatesofconstruction@gmail.com
- Address: Bakrour, Gaya, Bihar, India

All brand identity and primary contact links should be maintained from this file.

---

## 19) Reference Inputs Used During Build

The application content and direction were shaped by:
- legacy website and location references from the business,
- competitor/reference construction websites provided in project planning,
- user-provided master prompt and iterative refinement requests.

---

## 20) Final Note

This project has evolved through multiple production-style iterations: UI redesign, auth/error stabilization, translation overhaul, email integration, map fallback strategy, chatbot UX improvements, and modular architecture refactor. The current codebase is significantly more maintainable and deployment-ready than the initial monolithic version.
=======

>>>>>>> d05662e085725a8300c3326f14a1dd368ced1a54

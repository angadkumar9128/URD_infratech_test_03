# URD Infratech Web Application

Production-style web platform for **URD Infratech India Pvt Ltd** (A unit of Bihar Associates of Construction), built for mobile-first users and designed around a free-tier optimized hybrid architecture:

- **Frontend:** React + Vite + TypeScript + Tailwind CSS
- **Backend:** Node.js + Express + TypeScript
- **Authentication:** Firebase Authentication (Auth only)
- **Main Database:** MongoDB (Users, Projects, Blogs, Cost Estimates)
- **Image Storage/CDN:** Cloudinary
- **AI Chat:** Gemini API + local knowledge base fallback

This document is a complete technical and product record of what has been implemented, how each feature works, what issues were faced, and how those issues were solved.

---

## 1. Executive Summary

### 1.1 Business Goal
Build an enterprise-grade construction website for URD Infratech with:

- high visual quality and strong first impression,
- mobile-first usability (majority users on mobile),
- admin-controlled content (projects/blogs),
- multilingual support for Indian languages,
- lead conversion channels (email, WhatsApp, contact forms),
- practical AI assistant for guidance and cost estimation.

### 1.2 Current Architecture (Implemented)

This project currently runs as a **React SPA + Express API**:

- Firebase handles identity and login.
- MongoDB is the source of truth for app content and user roles.
- Cloudinary stores and optimizes all project/blog images.
- Chatbot uses local knowledge + Gemini (with graceful fallback behavior).

### 1.3 Important Clarification

Runtime app logic does **not** use Firestore for content CRUD anymore. Existing Firestore-related files are legacy references from earlier phases.

---

## 2. Major Features Implemented

### 2.1 Public Website

- Home, About, Services, Projects, Blog, Contact pages with unified visual system.
- Dedicated route pages for project and blog details.
- Cost Calculator page with detailed structured estimate output.
- Interactive chatbot with quick prompts and interrupt-capable calculator flow.

### 2.2 Authentication and Access

- Firebase Google Sign-In for users.
- Firebase Email/Password signup for users.
- Admin login path with backend Mongo role verification.
- Admin-only protected backend APIs for create/update/delete operations.

### 2.3 Admin Panel

- Dashboard counters: users, projects, blogs.
- Project CRUD with multi-image upload.
- Blog CRUD with markdown/rich text content.
- Users list view from MongoDB.

### 2.4 Storage and Data

- Users, projects, blogs, cost estimates in MongoDB.
- Image binary and URL ingestion to Cloudinary.
- Cloudinary URLs stored in MongoDB and rendered on frontend.

### 2.5 Communication and Conversion

- Contact form email delivery via EmailJS.
- WhatsApp redirection with formal owner message builder.
- Map preview in contact page (no Google Maps API key required).

### 2.6 Language and SEO

- i18next-based multilingual UI with runtime translation loading.
- SEO manager for per-route title, description, canonical, OG, Twitter, and JSON-LD.

---

## 3. Technology Stack (Feature-Wise)

| Layer | Technology | Usage in This Project |
| --- | --- | --- |
| Frontend App | React 19 + TypeScript | SPA architecture, typed components and services |
| Build Tool | Vite 6 | Fast local dev/build pipeline |
| Styling | Tailwind CSS 4 | Responsive design system and utility styling |
| Animation | Framer Motion | Hero motions, card reveal, interaction polish |
| Routing | react-router-dom | Public pages, detail pages, login/admin routes |
| Auth Client | Firebase Web SDK | Google login, email/password, ID token retrieval |
| Backend API | Express 4 + TSX runtime | REST APIs for users/projects/blogs/upload/cost/AI fallback |
| Database | MongoDB + Mongoose | Source of truth for users/content/estimates |
| Image Storage | Cloudinary | Upload, optimize, serve image URLs |
| AI (Client) | @google/genai (Gemini) | Chatbot primary conversational response |
| AI (Server Optional Fallback) | Grok / OpenAI SDK | `/api/ai/fallback` provider chain support |
| Email | EmailJS | Contact form + login notifications |
| i18n | i18next + react-i18next | Language switching and translation runtime |
| Markdown | react-markdown | Project/blog content rendering |

---

## 4. Repository Structure

```text
src/
  App.tsx
  main.tsx
  index.css
  firebase.ts
  i18n.ts
  types/
  constants/
  config/
  hooks/
  utils/
  data/
  components/
  pages/
  services/

server/
  index.ts
  config/
  middleware/
  models/
  controllers/
  routes/
  scripts/
  types/
```

Key files:

- App shell and route orchestration: `src/App.tsx`
- Frontend API client: `src/services/apiClient.ts`
- Chatbot UI: `src/components/Chatbot.tsx`
- Local knowledge retrieval: `src/data/chatKnowledgeBase.ts`
- Gemini service: `src/services/geminiService.ts`
- Express entry: `server/index.ts`
- Auth middleware: `server/middleware/auth.ts`
- Upload pipeline: `server/controllers/uploadController.ts`
- Cost logic: `server/services/costEstimator.ts`

---

## 5. Core Architecture and Data Flow

## 5.1 Authentication Flow (Firebase Auth + Mongo Role Sync)

1. User logs in via Firebase (Google or Email/Password).
2. Frontend receives Firebase user and ID token.
3. Frontend calls `POST /api/users` with Bearer token.
4. Backend verifies token using Firebase Admin SDK.
5. Backend upserts Mongo user with fields:
   - `name`
   - `email`
   - `firebase_uid`
   - `role`
6. Frontend fetches role and gates admin UI.

Admin authorization is always enforced server-side using Mongo role check (`requireAdmin`).

## 5.2 Content CRUD Flow (Projects/Blogs)

1. Admin logs in and receives valid Firebase token.
2. Frontend calls protected APIs (`/api/projects`, `/api/blogs`).
3. Backend verifies token and admin role.
4. Mongoose writes to Mongo collections.
5. Frontend refreshes list via GET APIs.

## 5.3 Image Upload Flow (Cloudinary)

Supports two inputs:

- File upload (multipart files)
- URL upload (remote image URL)

Process:

1. Admin submits files and/or URLs.
2. Frontend sends `FormData` to `POST /api/upload`.
3. Backend uploads each source to Cloudinary.
4. Backend returns normalized secure URLs with optimization transform (`f_auto,q_auto`).
5. URLs are stored in Mongo for projects/blogs.

## 5.4 Chatbot Flow

1. User sends message in chatbot.
2. Frontend checks local cache and local knowledge match.
3. If no strong local answer and Gemini allowed:
   - call Gemini model (`gemini-2.5-flash-lite`).
4. If quota/rate limit/failure:
   - enter cooldown and return local fallback or polite support message.
5. For cost intent, chatbot switches into deterministic calculator flow and calls backend `/api/calculate-cost`.

---

## 6. Storage Services (Detailed)

This section directly answers where all data is stored.

### 6.1 Firebase (Auth Only)

Stored in Firebase Authentication:

- User identity account
- Provider linkage (Google or email/password)
- UID for each authenticated user

Not stored in Firebase:

- Projects
- Blogs
- Admin-managed content
- Cost estimate records

Firebase in this project is used to issue/verify identity tokens, not as content DB.

### 6.2 MongoDB (Primary Application Database)

MongoDB is the main source of truth.

Collections and purpose:

- `users`
  - profile and role mapping (`admin` / `user`)
  - key for backend authorization
- `projects`
  - project card and detail content
  - statuses (`ongoing`, `completed`)
  - image URL array
- `blogs`
  - article content (markdown/html/plain)
  - cover image and image list
- `costestimates`
  - optional persistence of cost calculation requests/results

All admin read/write operations are Mongo-backed through Express APIs.

### 6.3 Cloudinary (Image Storage + Delivery)

Cloudinary stores all uploaded image binaries.

Behavior implemented:

- uploads from file buffers (Multer memory storage),
- uploads by remote URL ingestion,
- secure URL return,
- automatic format and quality optimization (`f_auto`, `q_auto`).

Mongo stores only Cloudinary URLs, not raw binary.

### 6.4 Browser Local Storage (Client Persistence)

Used for lightweight UX state:

- `preferredLang`: selected language code
- Gemini cache keys: `urd_chat_cache_*`
- Gemini cooldown key: `urd_chat_cooldown_until`

No sensitive backend authorization logic is stored here.

---

## 7. Database Schema Details

### 7.1 `users` (Mongo)

Model: `server/models/User.ts`

Fields:

- `name: string`
- `email: string` (unique, indexed)
- `firebase_uid: string` (unique, indexed)
- `role: "admin" | "user"`
- `createdAt: Date`

### 7.2 `projects` (Mongo)

Model: `server/models/Project.ts`

Fields:

- `title: string`
- `description: string`
- `status: "completed" | "ongoing"`
- `images: string[]`
- `location: string`
- `authorId: string` (firebase uid)
- `createdAt: Date`
- `updatedAt: Date`

### 7.3 `blogs` (Mongo)

Model: `server/models/Blog.ts`

Fields:

- `title: string`
- `content: string`
- `images: string[]`
- `coverImage: string`
- `authorId: string`
- `createdAt: Date`
- `updatedAt: Date`

### 7.4 `costestimates` (Mongo)

Model: `server/models/CostEstimate.ts`

Fields:

- `userId: string`
- `houseType: "basic" | "standard" | "premium"`
- `area: number`
- `pincode: string`
- `floors: number`
- `interior: boolean`
- `result: mixed`
- `createdAt: Date`

---

## 8. Backend API Reference

Base path: `/api`

### 8.1 Health

- `GET /health`

### 8.2 Users and Roles

- `POST /users` (auth required)
  - Upsert authenticated user in Mongo
- `GET /users` (admin only)
  - List all registered users
- `GET /me` (auth required)
  - Current user role/profile summary
- `GET /dashboard` (admin only)
  - Count summary for users/projects/blogs

### 8.3 Projects

- `GET /projects`
- `GET /projects/:id`
- `POST /projects` (admin)
- `PUT /projects/:id` (admin)
- `DELETE /projects/:id` (admin)

### 8.4 Blogs

- `GET /blogs`
- `GET /blogs/:id`
- `POST /blogs` (admin)
- `PUT /blogs/:id` (admin)
- `DELETE /blogs/:id` (admin)

### 8.5 Upload

- `POST /upload` (admin)
  - multipart `files`
  - `urls` payload for remote URL uploads
  - returns `{ urls: string[] }`

### 8.6 Cost Estimator

- `POST /calculate-cost`
  - deterministic calculation engine
  - saves estimate record (best effort)

### 8.7 AI Fallback (Server)

- `POST /ai/fallback`
  - provider chain based on env order (`grok`, `openai`)
  - local fallback response when providers fail

---

## 9. Frontend Modules and Behavior

### 9.1 App Shell

`src/App.tsx` handles:

- auth state listener (`onAuthStateChanged`),
- user sync to backend,
- role-based admin state,
- lazy route loading and global layout mounting.

### 9.2 Route-Level Code Splitting

- Home is eager-loaded.
- Other pages are lazy-loaded with React `Suspense` fallback spinner.

### 9.3 Public Pages

- Home: premium hero + trust/value sections + CTA + cost entry point.
- About: company story, values, team cards.
- Services: service portfolio and delivery process.
- Projects: filterable cards, rich hero, lifecycle knowledge block.
- Blog: card feed, reading metadata, visual preview depth slider.
- Contact: branch cards, form, map embed, WhatsApp CTA.

### 9.4 Detail Pages

- `/projects/:id`
  - carousel-style image hero
  - markdown/html/plain content rendering with mobile overflow safety
- `/blog/:id`
  - hero image + reading progress bar
  - markdown/html rendering pipeline

### 9.5 Admin Page

- dashboard tab,
- projects tab with add/edit/delete,
- blogs tab with add/edit/delete + content preview,
- users tab with role/user listing.

---

## 10. Chatbot Implementation (Detailed)

### 10.1 Core Capabilities

- conversational answers about company/services/projects,
- quick prompt chips,
- built-in cost calculator interaction,
- WhatsApp and email conversion shortcuts.

### 10.2 Response Strategy

Order used in frontend chatbot service:

1. Cache hit from localStorage
2. Strong local knowledge match (`chatKnowledgeBase.ts`)
3. Gemini call (`gemini-2.5-flash-lite`)
4. On quota errors: local fallback answer and cooldown mode
5. Final polite support response with contact details

### 10.3 Local Knowledge Base Design

Files:

- `src/data/chatKnowledgeBase.ts`
- `src/data/chatKnowledgeBase_raw_data.json`
- `server/scripts/validateChatKnowledgeBase.ts`

Mechanism:

- curated `KB` entries with keyword matching,
- secondary retrieval over larger raw JSON chunk store,
- query tokenization, alias normalization, scoring, fallback generation.

### 10.4 Knowledge Base Validation

- `npm run validate:kb` validates schema quality,
- prebuild hook blocks bad JSON before production build.

### 10.5 Calculator Interrupt Behavior

Chatbot calculator state can be interrupted:

- if user sends non-step query mid-flow, calculator pauses,
- bot answers general query,
- user can restart anytime with cost intent phrase.

### 10.6 Server-side AI Fallback Path

Backend `/api/ai/fallback` supports optional paid providers (Grok/OpenAI) and local fallback text. This is available for extension and controlled by env ordering.

---

## 11. Cost Calculator (Deterministic Backend)

Primary logic in `server/services/costEstimator.ts`.

### 11.1 Inputs

- house type (`basic`, `standard`, `premium`)
- area
- pincode
- floors
- interior inclusion

### 11.2 Base Rates

- Basic: 1400 INR/sqft
- Standard: 1800 INR/sqft
- Premium: 2600 INR/sqft

### 11.3 Adjustments

- Metro pincode prefixes: +12%
- Extra floor adjustment: +2% per additional floor
- Interior inclusion: +12%
- Contingency: +10%
- Approvals and architect fees: +2.5%
- Temporary infrastructure: +3%

### 11.4 Breakdown

Material/labor split and component percentages are deterministic and rendered in:

- summary cards,
- table format,
- progress bar visualization,
- INR localized formatting (`en-IN`).

---

## 12. Email Service (Detailed)

Service file: `src/services/emailService.ts`

Implemented flows:

1. Contact form mail to admin recipients.
2. Optional user confirmation mail.
3. User login alert mail for signup/login events.

Config sources:

- env variables preferred,
- fallback constants currently present for testing.

Important production recommendation:

- move all keys to secure env, do not keep test values in repo,
- rotate any exposed credentials before production release.

---

## 13. Translation Service (Detailed)

### 13.1 Framework

- i18next + react-i18next + language detector.
- English base translation dictionary in `src/i18n.ts`.

### 13.2 Runtime Translation Strategy

- `ensureLanguageTranslations()` preloads missing keys for target language,
- translation API used through `src/services/translationService.ts`,
- key-level cache and inflight dedupe prevent repeated requests.

### 13.3 UX Decisions

- No browser Google Translate widget injected,
- no popup banner at page top,
- language persistence via `preferredLang` localStorage.

---

## 14. SEO and Discoverability

`src/hooks/useSeo.ts` manages route-level SEO.

Per-route updates include:

- title
- description
- keywords
- canonical URL
- Open Graph tags
- Twitter card tags
- LocalBusiness JSON-LD schema with company geo/address

---

## 15. Security and Access Control

### 15.1 Backend Guards

- `requireAuth`: verifies Firebase ID token.
- `requireAdmin`: checks Mongo user role is admin.

### 15.2 Protected APIs

Only admin can mutate:

- projects
- blogs
- upload
- dashboard/users listing

### 15.3 CORS Hardening

Express CORS policy includes:

- configured client origin,
- localhost defaults,
- private LAN pattern for development (`192.168.x.x`, `10.x.x.x`, `172.16-31.x.x`).

This solved local network testing issues from mobile/LAN devices.

### 15.4 Secrets and Compliance Notes

Repository currently contains test/dev-like credentials in config examples and local files. Treat as compromised and rotate before production.

---

## 16. Visual System and UX Consistency Work

Implemented in latest UI pass:

- shared global UI tokens in `src/index.css` (`ui-container`, `ui-hero-*`, button classes),
- unified hero spacing/typography across core pages,
- mobile-first button touch targets and readable text scales,
- improved Navbar and Footer consistency,
- active nav state, improved language selector behavior, better mobile drawer UX.

---

## 17. Project and Blog Rendering Improvements

Problem solved:

- markdown/raw/html mixed content previously appeared unrendered or broke layout.

Solution stack:

- `normalizeRichTextInput()` to clean escaped text,
- markdown detection (`isLikelyMarkdown`),
- html detection (`hasHtmlMarkup`),
- plain text excerpt generation for list cards,
- detail page renderer with mobile-safe wrappers for pre/code/table blocks.

This ensures both normal text and markdown content display in a readable, styled way.

---

## 18. Environment Configuration

Copy `.env.example` to `.env`.

### 18.1 Frontend Variables

- `VITE_API_BASE_URL`
- Firebase web config keys (`VITE_FIREBASE_*`)
- `VITE_GEMINI_API_KEY`
- EmailJS vars (`VITE_EMAILJS_*`)

### 18.2 Backend Variables

- `PORT`, `CLIENT_ORIGIN`
- `MONGODB_URI`, `MONGODB_DB_NAME` (+ optional fallback URI)
- Cloudinary keys (`CLOUDINARY_*`)
- Firebase admin verification (`FIREBASE_SERVICE_ACCOUNT_JSON` or ADC)
- optional AI fallback providers (`GROK_*`, `OPENAI_*`, `AI_FALLBACK_ORDER`)
- `ADMIN_BOOTSTRAP_EMAIL`

### 18.3 Required Manual Setup

- Enable Google and Email/Password providers in Firebase Auth.
- Add authorized domains in Firebase (localhost + deployed domains + test LAN domains if needed).
- Ensure MongoDB network/IP and user permissions are correct.
- Ensure Cloudinary account is active and credentials valid.

---

## 19. Development and Build Commands

```bash
npm install
npm run dev            # frontend only
npm run dev:server     # backend only
npm run dev:full       # run frontend + backend together
npm run lint           # TypeScript checks
npm run validate:kb    # knowledge base JSON validation
npm run build          # production build (runs validate:kb first)
npm run seed:test-data # optional sample data/bootstrap
```

---

## 20. Test Data and Bootstrap Support

Script: `server/scripts/bootstrapTestData.ts`

What it does:

- ensures a Firebase admin test user,
- upserts Mongo admin and demo user records,
- uploads sample images to Cloudinary,
- seeds sample projects and blogs in Mongo.

This is useful for first-time setup and staging demos.

---

## 21. Detailed Issue Log and Resolutions

This section records major issues encountered during implementation and how they were solved.

### 21.1 Google Login Unauthorized Domain

- **Symptom:** `auth/unauthorized-domain`
- **Root Cause:** domain not added in Firebase authorized domains
- **Fix:** added explicit UI error guidance and domain setup checklist

### 21.2 Admin Publish Errors from Missing Author Context (Legacy Phase)

- **Symptom:** invalid write due to undefined author context in old flow
- **Root Cause:** unauthenticated/incorrect role path during content publish
- **Fix:** moved to backend-authenticated Mongo CRUD with strict `requireAuth` + `requireAdmin`; default safe `authorId` handling

### 21.3 CORS Failure on LAN Access

- **Symptom:** browser blocked `localhost:4000` calls from `192.168.x.x`
- **Root Cause:** origin mismatch and restricted server CORS policy
- **Fix:**
  - API base resolution now adapts localhost target to current LAN host in frontend,
  - backend allows private LAN origins in non-production mode.

### 21.4 Translation Incomplete Across Pages

- **Symptom:** only partial translation visible after language switch
- **Root Cause:** missing async preload and resource update timing
- **Fix:** `ensureLanguageTranslations()` preload + i18n store binding + caching/inflight dedupe

### 21.5 Google Translate Widget Popup UX Problem

- **Symptom:** popup/banner ruined visual layout
- **Root Cause:** widget-based approach
- **Fix:** switched to internal headless translation service workflow

### 21.6 Logo Not Visible in Multiple Sections

- **Symptom:** broken logo rendering in navbar/home/footer
- **Root Cause:** inconsistent asset paths
- **Fix:** centralized `COMPANY.logoPath` and path cleanup

### 21.7 Login UI Not Desktop/Mobile Friendly

- **Symptom:** cramped popup-like experience and hidden fields
- **Root Cause:** insufficient responsive layout
- **Fix:** dedicated `/login` page with card layout and separate Google/user/admin blocks

### 21.8 Projects and Blogs UX Messy in Combined View

- **Symptom:** details crowded and hard to scan
- **Fix:** dedicated detail routes for projects/blogs and cleaner card-to-detail experience

### 21.9 Markdown Rendering Broken in Project/Blog Details

- **Symptom:** raw markdown shown directly, mobile overflow issues
- **Fix:** robust content normalization + markdown/html detection + mobile-safe prose wrappers

### 21.10 Contact Map Visibility and API Key Dependency

- **Symptom:** map not always visible without key
- **Fix:** no-key iframe embed + click-through to Google Maps in new tab

### 21.11 Chatbot Quota Exhaustion (Gemini Free Tier)

- **Symptom:** `429 RESOURCE_EXHAUSTED`
- **Fix:**
  - local cache,
  - cooldown control,
  - extensive local knowledge base fallback,
  - polite contact-forward responses instead of technical error exposure.

### 21.12 Duplicate Key Warnings in Chat Quick Prompts

- **Symptom:** React duplicate key warning
- **Fix:** switched to stable prompt id keys

### 21.13 Readme Drift and Merge Conflict

- **Symptom:** old README contained conflict markers and outdated Firestore-centric notes
- **Fix:** this README rewrite aligns docs with current runtime architecture.

---

## 22. Known Limitations and Current Gaps

- No automated test suite yet (manual + lint/build verification used).
- Some docs (`RUNBOOK.md`, older architecture notes) may need refresh to match latest Mongo/Cloudinary architecture.
- AI free-tier quota remains externally constrained; local KB is the reliability layer.
- Credentials visible in local config history should be rotated before production.

---

## 23. Production Readiness Checklist

Before go-live:

1. Rotate all exposed API keys and service account materials.
2. Move all secrets to secure environment management.
3. Confirm Firebase authorized domains for all environments.
4. Validate MongoDB backup policy and monitoring.
5. Validate Cloudinary usage limits and alerting.
6. Execute end-to-end smoke test for:
   - auth,
   - admin CRUD,
   - upload,
   - contact email,
   - translation,
   - chatbot,
   - calculator.

---

## 24. Quick FAQ

### Q1) Where are project/blog images stored?
Cloudinary (as secure URLs). MongoDB stores URL references only.

### Q2) Where is project/blog text stored?
MongoDB (`projects.description`, `blogs.content`).

### Q3) Where are users stored?
Identity in Firebase Auth; profile/role in Mongo `users` collection.

### Q4) Is Firestore used for app content now?
No, not in current runtime architecture.

### Q5) What happens if Gemini quota is exceeded?
Chatbot falls back to local knowledge base and polite support/contact guidance.

---

## 25. Credits and Business References

This platform content and UX direction were shaped using:

- URD Infratech business input,
- legacy URD/Bihar Associates site references,
- construction domain references requested during iterative implementation.

---

## 26. Final Status

The project is now operating as a modular, mobile-first, free-tier aware web platform with:

- modern UI system,
- role-secured admin CMS behavior,
- MongoDB + Cloudinary data architecture,
- Firebase Auth identity security,
- practical AI assistant with resilient local fallback,
- multilingual and SEO-ready public pages.


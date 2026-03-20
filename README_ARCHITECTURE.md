# URD Infratech Architecture Guide

Version: 1.0  
Last updated: March 21, 2026

This document is a technical deep dive of the current URD Infratech web application architecture. It is intended for engineers, reviewers, maintainers, and future contributors.

---

## 1. Architecture Goals

Primary goals implemented in the current architecture:
- Maintainability through modular React feature boundaries.
- Stable UX while adding features quickly.
- SEO-friendly route structure and metadata handling.
- Real-time content management using Firebase Firestore.
- Multi-channel lead capture (EmailJS + WhatsApp).
- Multi-language UX with i18next and dynamic translation loading.
- Better runtime performance through route-level code splitting.

---

## 2. System Context

```text
+----------------------------- Browser SPA -----------------------------+
| React 19 + Vite + Tailwind + Framer Motion                           |
|                                                                       |
|  App Shell                                                            |
|   |- Navbar                                                           |
|   |- RoutePageSync                                                    |
|   |- Routed Pages (Home eager; others lazy)                          |
|   |- Footer                                                           |
|   |- Chatbot                                                          |
|                                                                       |
|  Services                                                             |
|   |- Firebase Auth + Firestore                                       |
|   |- EmailJS (Contact + Login notifications)                         |
|   |- Gemini API (chatbot responses)                                  |
|   |- Dynamic translation endpoint                                    |
+---------------------------+-------------------+-----------------------+
                            |                   |
                            v                   v
                   Firebase Auth/Firestore   External APIs
                   (Google login, content)   (EmailJS, Gemini, translation)
```

---

## 3. Codebase Topology

```text
src/
  App.tsx                     # app shell + auth/session orchestration + lazy routes
  main.tsx                    # React bootstrap
  i18n.ts                     # i18next init + translation preload strategy
  firebase.ts                 # Firebase init + structured Firestore error wrapper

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
    emailService.ts
    geminiService.ts
    translationService.ts

  constants/
    app.ts                    # shared constants + formal message builders

  config/
    company.ts                # canonical company, contact, map, supported language config

  types/
    app.ts                    # shared types for projects/blog/user/hero contracts

  hooks/
    useSeo.ts                 # route-aware SEO and JSON-LD updates

  utils/
    file.ts                   # image file -> DataURL converter
```

---

## 4. Runtime Composition

### 4.1 App Shell Responsibilities
`App.tsx` is intentionally thin and owns only global concerns:
- Firebase auth session subscription (`onAuthStateChanged`).
- Admin test session restoration (localStorage key: `urd_admin_test_session`).
- Preferred language restoration and translation preload.
- Route table and lazy-loading boundaries.
- Top-level layout composition order:
  1. `SeoManager`
  2. `RoutePageSync`
  3. `Navbar`
  4. `Suspense` + routed pages
  5. `Footer`
  6. `Chatbot`

### 4.2 Route Loading Strategy
- Eager route: `/` (`Home` page).
- Lazy routes: `/about`, `/services`, `/projects`, `/projects/:id`, `/blog`, `/blog/:id`, `/contact`, `/admin`, `/login`.
- Single visual fallback loader inside `Suspense`.

### 4.3 Route Map
```text
/                -> Home
/about           -> About
/services        -> Services
/projects        -> Projects
/projects/:id    -> ProjectDetail
/blog            -> Blog
/blog/:id        -> BlogDetail
/contact         -> Contact
/admin           -> Admin
/login           -> LoginPage
```

---

## 5. Feature Architecture

### 5.1 Content Domain: Projects and Blogs
- Firestore collections: `projects`, `blogs`.
- Real-time read model for list pages using `onSnapshot`.
- Detail pages use point fetch by id using `getDoc`.
- Admin write model:
  - Create project/blog via `addDoc`.
  - Delete via `deleteDoc`.
  - Optional image upload from local filesystem as DataURL.

### 5.2 Contact and Lead Channel Domain
- Primary lead submission: `sendContactEmails(formData)` using EmailJS.
- Owner escalation path: formatted WhatsApp deep-link message from `constants/app.ts`.
- Branch details and company identity pulled from `config/company.ts`.
- Map uses iframe embed (no Google Maps JS API runtime dependency).

### 5.3 Authentication and Role Behavior
- User login: Google popup auth through Firebase.
- New user profile insertion into `users/{uid}` on first login.
- Admin test flow:
  - Username/password constants in `constants/app.ts`.
  - Sets local UI admin session only.
  - Firestore write permission still controlled by Firestore rules and authenticated identity.

### 5.4 Internationalization Domain
- `i18next` with browser language detector.
- English base resource is canonical key source.
- Non-English language resources are loaded dynamically:
  - Flatten all base keys.
  - Translate each missing key via translation service.
  - Inject resource into i18n store.
  - Cache translations and dedupe inflight requests.
- Preferred language persisted in localStorage key `preferredLang`.

### 5.5 Chatbot Domain
- UI shell in `components/Chatbot.tsx`.
- Response engine in `services/geminiService.ts`.
- System instruction includes company context from `config/company.ts`.
- Fallback response gives direct phone/email if API fails.

### 5.6 SEO Domain
- `useSeo` hook updates title/meta based on route.
- Ensures canonical link.
- Sets Open Graph and Twitter tags.
- Injects LocalBusiness JSON-LD schema with company profile and geo coordinates.

---

## 6. Data Model and Contracts

Shared contracts in `src/types/app.ts`:
- `Project`
- `BlogPost`
- `UserProfile`
- Hero UI contracts (`HeroAction`, `HeroMetric`, `PageHeroProps`)

Firestore validation reference is in `firestore.rules`.

```text
users:    email, role, displayName
projects: title, description, status, images, location, createdAt, authorId
blogs:    title, content, coverImage, authorId, createdAt, tags
```

---

## 7. Security Model

### 7.1 Firestore Rule Controls
- Public read: `projects`, `blogs`.
- Write: admin-only via `isAdmin()`.
- Admin determination:
  - `users/{uid}.role == 'admin'`, or
  - verified override email condition in rules.

### 7.2 Operational Security Notes
- Frontend admin-test session is not equivalent to backend authorization.
- Always rely on Firestore rules for actual write control.
- Keep env keys private; avoid committing production secrets.

---

## 8. Key Technical Decisions

1. **Page modularization over monolithic app file**
- Decision: Split `App.tsx` into dedicated components/pages while keeping logic unchanged.
- Benefit: Reduced coupling and easier future refactoring.

2. **Route-level lazy loading**
- Decision: Home eager; other pages lazy.
- Benefit: Better initial load while preserving fast first paint for landing page.

3. **In-app translation service over Google widget popup**
- Decision: Remove UX-disruptive widget and handle translation in service layer.
- Benefit: Controlled UI, no intrusive top-page popup.

4. **Dedicated project detail routes over modal**
- Decision: `/projects/:id` for detail experience.
- Benefit: Better readability, shareable URLs, cleaner navigation.

5. **API-key-free contact map**
- Decision: iframe embed + click-through to Google Maps.
- Benefit: map always visible without JS API key constraints.

---

## 9. Sequence Flows

### 9.1 Google User Login
```text
User clicks Continue with Google
 -> Firebase popup auth
 -> if first login, create users/{uid}
 -> send admin email notification via EmailJS
 -> navigate to home
```

### 9.2 Contact Form Submission
```text
User submits contact form
 -> sendContactEmails()
 -> EmailJS admin template send
 -> optional user confirmation template send
 -> UI status: sent / not_configured / failed
```

### 9.3 Language Switch
```text
User selects language
 -> save preferredLang
 -> change language immediately
 -> preload missing translation keys
 -> inject resources and re-render UI
```

### 9.4 Admin Project Create
```text
Admin in dashboard submits project
 -> gather URL list + uploaded image DataURLs
 -> addDoc(projects)
 -> realtime list updates via onSnapshot
```

---

## 10. Performance Notes

Current gains:
- Route chunk splitting implemented.
- Non-home pages loaded on demand.

Current constraints:
- Large vendor chunk still present due to heavy client dependencies.
- No advanced manual chunk strategy yet.

Potential improvements:
- `manualChunks` strategy in Vite/Rollup.
- Deferred loading for chatbot providers.
- Image optimization pipeline and CDN strategy.

---

## 11. Observability and Error Handling

- Firestore operations are wrapped with `handleFirestoreError` to include operation type/path/auth context.
- Chatbot and email services return controlled fallback behavior in case of runtime API failures.
- Login flow surfaces unauthorized domain guidance directly to user.

---

## 12. Known Risks and Technical Debt

- Admin test credentials are temporary and should be removed for production hardening.
- Translation service currently depends on external endpoint behavior and network reliability.
- No automated test suite yet.
- Some legacy text encoding artifacts remain in content strings.

---

## 13. Extension Blueprint

Recommended next architecture milestones:
1. Replace admin test login with strict role-based Firebase-only admin auth.
2. Add API/backend boundary for sensitive integrations (Email, AI) to hide keys and enforce quotas.
3. Add test pyramid (unit + integration + e2e).
4. Add monitoring pipeline (frontend error telemetry + key flow analytics).
5. Introduce versioned API contracts for content model evolution.

---

## 14. Ownership Guide

- Product content and identity constants: `src/config/company.ts`.
- Shared application behavior constants: `src/constants/app.ts`.
- Any route addition requires:
  - page module in `src/pages`,
  - route entry in `App.tsx`,
  - SEO metadata update in `src/hooks/useSeo.ts`,
  - translation keys in `src/i18n.ts`.

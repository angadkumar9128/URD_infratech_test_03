# Changelog

All notable changes to this project will be documented in this file.

The format is based on Keep a Changelog.
Versioning follows Semantic Versioning intent.

---

## [Unreleased]

### Added
- Placeholder section for upcoming changes.

### Changed
- Placeholder section for upcoming behavior updates.

### Fixed
- Placeholder section for upcoming bug fixes.

---

## [1.0.0] - 2026-03-21

### Added
- Comprehensive project documentation in `README.md` with architecture, setup, features, operations, issue log, and roadmap.
- New technical deep-dive document `README_ARCHITECTURE.md`.
- New operations and troubleshooting document `RUNBOOK.md`.
- Initial `CHANGELOG.md` baseline established for ongoing release tracking.

### Changed
- `App.tsx` modularized into a thin app shell with global orchestration only.
- Route-level code splitting implemented:
  - Home route remains eager-loaded.
  - Other pages are lazy-loaded with shared `Suspense` fallback.
- Project detail UX changed from modal behavior to dedicated route `/projects/:id`.
- Project detail page layout updated to keep project text under images for readability.
- Contact map implementation changed to API-key-free embedded map with click-through to Google Maps in a new tab.
- Chatbot UI/UX upgraded with improved panel styling, quick prompts, and better responsive behavior.

### Fixed
- Google sign-in guidance improved for `auth/unauthorized-domain` failures.
- Firestore write path stabilized by avoiding undefined `authorId` in admin publish flows.
- Translation behavior improved across pages via dynamic resource preloading and i18n store update bindings.
- Logo visibility issues addressed by centralizing asset path usage from company config.
- Admin login UX improved by moving from popup style toward dedicated login page flow.

### Security
- Firestore access model documented and aligned around admin-only write rules for projects/blogs.
- Clarified distinction between local admin test session and Firestore rule-based authorization.

---

## [0.9.0] - 2026-03-20

### Added
- EmailJS-based contact mail service integration with admin and optional user confirmation templates.
- Google login notification email flow for admin awareness.
- Dynamic multi-language translation service and resource caching logic.
- No-key contact map preview with Google Maps external redirect behavior.
- Expanded chatbot capability with Gemini service integration and business-context system prompt.

### Changed
- Contact form behavior shifted from WhatsApp-only to email-first submission workflow.
- Authentication UX refined with explicit admin test login and normal user Google login paths.
- SEO metadata manager introduced for route-specific title, meta, canonical, OG, and schema tags.
- Application refactor initiated to improve maintainability and route-level UX consistency.

### Fixed
- Removed intrusive Google Translate widget popup behavior from UI.
- Corrected home/logo asset path issues.
- Addressed several UI responsiveness issues in login and key pages.

---

## Notes for Future Entries

For each release, update:
1. version and date
2. Added / Changed / Fixed / Security sections
3. migration notes (if any)
4. breaking changes (if any)

Suggested release commit format:
- `docs(changelog): update for vX.Y.Z`

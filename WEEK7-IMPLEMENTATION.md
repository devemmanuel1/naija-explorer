# Week 7 — Naija Explorer quality review

## Scope

This review builds on the Week 6 destination discovery features. It focuses on reliability, accessibility, responsive behavior, error handling, performance and final verification. It does not claim that browser-only or live-deployment tests have passed.

## Changes made

### Reliability and API errors
- Added a 12-second timeout to external API requests. A timed-out request now produces a readable service-specific error.
- Kept the local destination description and saved OpenStreetMap coordinates available when external enrichment fails.
- Preserved the Commons empty-result and service-unavailable messages.

### Image resilience
- Added a designed fallback for destination card images that fail to load.
- Added matching fallbacks for the destination cover image and Commons gallery images.
- Kept descriptive alternative text on the image elements.

### Favourites
- Filtered saved IDs to valid destination IDs when the home-page destination data is available, preventing stale IDs from inflating the count or appearing as saved results.
- Fixed the save-failure feedback order: the page now renders first and then displays the storage error, so rendering does not immediately erase the message.
- Kept the detail page's stored IDs normalized to unique strings.

### Keyboard and responsive support
- Added Escape-key behavior to close the mobile navigation and return keyboard focus to the menu button.
- Added a semantic group label to the category filters.
- Added a short, subtle entrance animation to destination cards and retained the existing hover transitions.
- Retained the existing tablet/mobile layouts, visible focus styles and `prefers-reduced-motion` handling, which disables animation and transitions for visitors who request reduced motion.

### Automated validation
- Added `tests/validate-project.mjs`, which uses Node.js built-in modules and requires no installed dependencies.
- Run it from the project root with:

```bash
node tests/validate-project.mjs
```

The script checks destination records and coordinates, unique IDs, page language and skip links, local file references, and the presence of key discovery, fallback, timeout, responsive and reduced-motion safeguards.

## Validation performed in this review

- `node --check js/main.js` — passed.
- `node --check js/api.js` — passed.
- `node --check js/details.js` — passed.
- `node tests/validate-project.mjs` — passed.
- Destination JSON validation — passed for 12 records with unique IDs and required fields.
- HTML static checks — passed for unique static IDs and existing local references.

## Manual checks still required

The following require a real browser and/or access to the deployed site. They are not marked as passed by the automated checks above.

1. Test the homepage, navigation and all links in desktop, tablet and mobile viewports.
2. Test search, category/state filters, combined filters, favourites, refresh persistence and Surprise me.
3. Test detail pages for several IDs, an invalid ID and a missing ID.
4. Simulate failed image requests and offline/failed API requests in browser developer tools.
5. Check keyboard-only navigation, screen-reader announcements, visible focus and color contrast.
6. Confirm the live GitHub Pages deployment loads the latest commit.
7. Review each destination image, description and coordinate for factual accuracy. The Unsplash cover images remain illustrative and are not all verified as photographs of the named destinations.

## Trello status guidance

The source-level improvements above support parts of the Week 7 cards for responsive design, API error handling, accessibility/code quality, performance and final review. Do not mark the browser-testing, deployment or final-submission cards complete until the manual checks above have actually been performed.

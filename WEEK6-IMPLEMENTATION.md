# Week 6 — Naija Explorer implementation notes

## Overview

Week 6 extends the destination guide with interactive discovery tools and individual destination pages. The project continues to use vanilla JavaScript, HTML, CSS, ES modules and the existing local JSON dataset.

## Implemented features

### 1. Search and filters
- Search matches destination name, state, category, description and tags.
- Category chips filter by the destination category or its tags.
- A state dropdown filters destinations by state.
- Search, category and state filters work together.
- A results message reports how many destinations are currently shown.

### 2. Favourites
- Visitors can add or remove a destination from favourites on the home page.
- The favourites list is stored in `localStorage` under `naijaExplorerFavourites`.
- The favourites control displays the saved count and can filter the grid to saved destinations.
- The destination details page uses the same storage key, so the saved state is shared between pages.
- Storage errors are handled with a user-facing message.

### 3. Surprise me
- The button selects a random destination from the current filtered results.
- If no destinations match the current filters, the page displays a message instead of navigating.

### 4. Destination details
- `details.html?id=...` reads the destination ID from the URL.
- The page loads the matching item from `data/destinations.json`.
- It displays the destination name, state, category, description, cover image, saved coordinates and map link.
- An invalid or missing ID displays a not-found message and a link back to the destination list.

### 5. External API enrichment
- `js/api.js` contains shared helpers for Wikipedia, Wikimedia Commons and OpenStreetMap Nominatim.
- The details page requests a Wikipedia summary and displays a source link when available.
- Wikimedia Commons results show the image title, available creator and licence information, and a source-page link.
- Nominatim can provide a map result; the dataset coordinates remain available if the service has no result or cannot be reached.
- API errors are handled so that local destination information remains visible.
- The Week 5 API test buttons remain on the home page.

## Main files

| File | Responsibility |
|---|---|
| `index.html` | Home page structure and Week 5 API test controls |
| `details.html` | Destination detail page shell |
| `css/styles.css` | Site styling, responsive layouts and Week 6 components |
| `data/destinations.json` | Local destination records |
| `js/main.js` | Home page rendering, search, filters, favourites and random discovery |
| `js/details.js` | Destination detail rendering, favourites and API enrichment |
| `js/api.js` | Shared external API request helpers |

## Manual verification

Run the project through a local HTTP server (for example, VS Code Live Server). Then test the following:

1. Confirm all destination cards load from the JSON file.
2. Search for a destination by name and by state.
3. Select a category, then apply a state filter and a search term.
4. Add a favourite, refresh the page, and confirm the saved state remains.
5. Turn on the favourites-only filter and remove a saved destination.
6. Use Surprise me with and without matching results.
7. Open several detail pages and confirm the URL ID selects the correct destination.
8. Open a detail page with an invalid ID and confirm the not-found message.
9. Test the Wikipedia, Wikimedia Commons and Nominatim sections with an internet connection.
10. Repeat key interactions at a narrow mobile viewport.

External API results can vary or be temporarily unavailable. A failed external request should not prevent the local destination information from displaying.

## Known review item

The destination and hero image URLs currently use Unsplash-hosted illustrative images. They have not all been independently verified as photographs of the exact locations named. Review or replace these images before presenting the project as a destination-accurate travel guide. Also verify the local descriptions and coordinates before relying on them for real-world travel.

## Deployment

The project has no build step. If GitHub Pages is configured to publish from the `main` branch root, changes pushed to that source are published by GitHub Pages. Check the repository's **Settings → Pages** page and deployment status after pushing changes. See [GitHub's publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

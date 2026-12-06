# Naija Explorer — Discover Nigeria

A responsive destination-discovery website celebrating Nigerian landscapes, culture, landmarks and heritage. This Week 5 foundation is built with HTML, CSS and vanilla JavaScript ES modules.

## Week 5 foundation
- Responsive homepage and mobile navigation
- Initial Nigerian destination dataset in `data/destinations.json`
- Category chips for the starter destination collection
- Location links using OpenStreetMap
- API test panel for Wikipedia, Wikimedia Commons and Nominatim
- Accessible focus states, skip link, semantic structure and reduced-motion support

## Run locally
Because this app loads JSON and JavaScript modules, run it with a local HTTP server instead of opening `index.html` directly.

### VS Code
Install the Live Server extension, right-click `index.html`, then choose **Open with Live Server**.

### Python
From this directory, run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## API foundations
- Wikipedia REST API: `https://en.wikipedia.org/api/rest_v1/page/summary/`
- Wikimedia Commons API: `https://commons.wikimedia.org/w/api.php` (requests use `origin=*`)
- OpenStreetMap Nominatim: `https://nominatim.openstreetmap.org/search`

The Commons/Nominatim public services have usage policies and rate limits. Avoid repeated or bulk requests; later versions should cache responses and carefully follow each service's terms. Images in the initial cards are illustrative remote image links. Wikimedia API testing is separate from these starter images.

## Data and architecture
- `index.html`: application shell and sections
- `css/styles.css`: responsive styling and design system
- `js/main.js`: page rendering, navigation and API test controls
- `js/api.js`: isolated API helper functions
- `data/destinations.json`: local starter data

## Next milestones
Week 6: complete explore/search/filtering, detail views, API-driven image gallery, favourites, storage and random discovery.
Week 7: quality, accessibility, performance, testing and deployment.

## GitHub Pages deployment
After pushing the project to GitHub, open **Settings → Pages**, choose deployment from branch, select `main` and `/ (root)`, then save. Wait for deployment and use the published URL in your course submission.

## Course submission
- **Task:** Naija Explorer — Discover Nigeria
- **Source:** GitHub repository URL
- **Site:** GitHub Pages URL (after deployment)
- **Planning:** [Trello board](https://trello.com/b/tSiHWseG/naija-explorer-project-development-board)


## Week 6 — Destination discovery

The Week 6 update extends the destination directory with:

- Text search across destination names, states, categories, tags and descriptions.
- Combined category and state filtering.
- Favourite destinations saved in browser `localStorage`, including a favourites-only view.
- A random destination action that opens the selected destination's detail page.
- A dedicated detail page for each destination, using its ID in the URL.
- Wikipedia summaries, Wikimedia Commons photo results with available attribution/licence/source details, and an OpenStreetMap location lookup.
- Fallback messages so the locally stored destination description and coordinates remain available when an external API cannot be reached.

The Week 5 API connection test buttons remain on the homepage.

### Running and checking the project

Run the site through a local web server so the JSON file and JavaScript modules can load. Check search, category/state filters, favourites persistence after refresh, the random destination action, destination detail pages, and API fallback messages. External API results require an internet connection and may be rate-limited or temporarily unavailable.

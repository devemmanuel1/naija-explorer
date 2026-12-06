# Naija Explorer — Week 6 implementation

## Features implemented
- Search destinations by name, state, category, tags, and description.
- Combine the existing category chips with a state dropdown.
- Save and remove favourites using browser localStorage.
- Show only saved favourites and display the saved-favourite count.
- Open a random destination from the current filtered results.
- Add a dedicated destination details page.
- Enrich destination details with Wikipedia summary content.
- Retrieve Wikimedia Commons photographs and show available creator, licence, and source information.
- Look up destination coordinates with OpenStreetMap Nominatim, retaining saved coordinates as a fallback.
- Keep the existing Week 5 API test buttons operational.

## Files changed or added
- Updated `js/main.js`
- Updated `js/api.js`
- Updated `css/styles.css`
- Added `details.html`
- Added `js/details.js`
- Updated `README.md`

## Local verification performed
- JavaScript syntax checked with Node for all three JavaScript modules.
- Destination JSON parsed successfully; all 12 destination records were retained.
- Confirmed the homepage and details page reference the expected JavaScript files.
- Full live API and browser interaction tests still require running the project in a browser with internet access.

## Manual browser test checklist
1. Open the homepage using a local web server.
2. Search for a destination by name, state, and a word in its description.
3. Combine a category chip with a state filter.
4. Save a destination, refresh, and confirm the favourite remains saved.
5. Turn on the favourites-only view and remove a saved destination.
6. Use Surprise me and confirm it opens a destination detail page.
7. Open a destination card and confirm the local description and map link appear.
8. Check Wikipedia, Commons, and map enrichment; also test with network access disabled to verify fallback messages.
9. Test the layout at desktop and mobile widths.

## Publish
From the repository folder in PowerShell:
```powershell
git add js/main.js js/api.js js/details.js details.html css/styles.css README.md
git commit -m "Complete Week 6 destination discovery features"
git push origin main
```
After GitHub Pages finishes deploying, verify the live homepage and a detail page, for example:
`https://devemmanuel1.github.io/naija-explorer/details.html?id=zuma-rock`

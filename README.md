# Naija Explorer — Discover Nigeria

Naija Explorer is a responsive destination-discovery website that introduces visitors to places, landscapes, culture and heritage across Nigeria. It is built with HTML, CSS and vanilla JavaScript using ES modules and a local JSON destination dataset.

## Live project

- **Website:** https://devemmanuel1.github.io/naija-explorer/
- **Project board:** https://trello.com/b/tSiHWseG/naija-explorer-project-development-board

## Features

### Destination discovery
- Browse destination cards loaded from `data/destinations.json`.
- Search by destination name, state, category, description or keyword.
- Filter by destination category and state.
- Save and remove favourites. Favourites are stored in the browser using `localStorage`.
- View the number of saved favourites and filter the list to show saved places.
- Use **Surprise me** to open a randomly selected destination from the current filtered results.
- Open a destination detail page and follow its OpenStreetMap link.

### Destination details and API integration
- Read the destination description from the local dataset.
- Request an additional article summary from the Wikipedia REST API.
- Search Wikimedia Commons for related photographs and display available creator, licence and source information.
- Look up a place using the OpenStreetMap Nominatim search API, with the dataset coordinates retained as a fallback.
- Display a helpful message when an external service is unavailable.

### Responsive and accessible interface
- Responsive layouts for desktop, tablet and mobile screens.
- Semantic page structure, labelled controls, visible focus styles and status messages.
- Reduced-motion preference support.

## Technologies and data sources

- HTML5, CSS3 and vanilla JavaScript (ES modules; no framework or build step)
- Local JSON data
- Wikipedia REST API
- Wikimedia Commons API
- OpenStreetMap Nominatim and OpenStreetMap map links
- Google Fonts (Manrope and DM Sans)
- Unsplash-hosted images currently used as visual placeholders

External APIs require an internet connection. Their responses, availability and rate limits are controlled by their respective providers. The site should not send frequent automated requests to public services.

## Run locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Start the site with the **Live Server** extension, or use another local HTTP server.
4. Open the local address provided by the server.

Do not open `index.html` directly as a `file://` URL. The JavaScript modules and JSON fetch require the project to be served over HTTP.

## Project structure

```text
naija-explorer/
├── index.html
├── details.html
├── css/
│   └── styles.css
├── data/
│   └── destinations.json
└── js/
    ├── api.js
    ├── main.js
    └── details.js
```

## Automated project checks

Run the built-in validation script from the project root with Node.js:

```bash
node tests/validate-project.mjs
```

The script checks destination data, unique IDs, required page structure, local file references and key implementation safeguards. It does not replace browser testing or verify live external services.

## Testing checklist

- [ ] The home page loads and displays the destination cards.
- [ ] Search works with a destination name, state or keyword.
- [ ] Category and state filters can be combined with search.
- [ ] A favourite can be added, removed and remains saved after refresh.
- [ ] The favourites-only control shows only saved destinations.
- [ ] Surprise me opens a destination from the current filtered results.
- [ ] Each destination card opens the correct details page.
- [ ] A destination without a valid ID shows the not-found message.
- [ ] Wikipedia, Wikimedia Commons and Nominatim either return results or show their fallback messages.
- [ ] The layout and controls work at desktop and mobile widths.

## Week 7 quality improvements

The Week 7 review added API request timeouts, graceful fallbacks for failed destination and gallery images, more reliable favourites feedback, stale-favourite filtering, Escape-key support for the mobile navigation, and a lightweight Node.js validation script. See `WEEK7-IMPLEMENTATION.md` for the changes and the remaining manual checks.

## Image review note

The current Unsplash image URLs are illustrative visual assets and have not all been verified as photographs of the exact Nigerian destinations named beside them. Before treating the site as a factual travel guide or final public portfolio, replace or verify each destination image and the hero background, and ensure the image description and any required attribution are accurate.

## GitHub Pages

The project is a static HTML/CSS/JavaScript site and does not require a build command. For a branch-based GitHub Pages setup, select **Settings → Pages → Deploy from a branch**, then choose the `main` branch and the root folder (`/(root)`). Confirm that the Pages deployment succeeds before sharing the live site. GitHub's publishing instructions are available in the [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Project notes

This is a learning project. Destination descriptions and coordinates are provided in the local JSON dataset; verify them against authoritative sources before relying on them for travel planning.

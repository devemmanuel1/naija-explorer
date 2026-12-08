import { fetchWikipediaSummary, searchCommonsImages, lookupPlace } from './api.js';

const grid = document.querySelector('#destination-grid');
const filters = [...document.querySelectorAll('.filter-chip')];
const apiResults = document.querySelector('#api-results');
let destinations = [];
let currentCategory = 'all';
let favouritesOnly = false;
const FAVOURITES_KEY = 'naijaExplorerFavourites';

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function getFavourites() {
  try {
    const stored = JSON.parse(localStorage.getItem(FAVOURITES_KEY) || '[]');
    if (!Array.isArray(stored)) return [];
    const validIds = new Set(destinations.map(destination => destination.id));
    return [...new Set(stored.filter(id => typeof id === 'string' && validIds.has(id)))];
  } catch {
    return [];
  }
}

function saveFavourites(ids) {
  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(ids));
    return true;
  } catch (error) {
    console.error('Unable to save favourites:', error);
    return false;
  }
}

function buildDiscoveryTools() {
  const section = document.querySelector('.explore-section .wrap');
  const filtersArea = section.querySelector('.filters');
  const tools = document.createElement('div');
  tools.className = 'discovery-tools';
  tools.innerHTML = `
    <div class="discovery-field discovery-search">
      <label for="destination-search">Search destinations</label>
      <input id="destination-search" type="search" placeholder="Name, state or keyword" autocomplete="off">
    </div>
    <div class="discovery-field">
      <label for="state-filter">Filter by state</label>
      <select id="state-filter"><option value="all">All states</option></select>
    </div>
    <button class="tool-button" id="show-favourites" type="button" aria-pressed="false">
      ♡ My favourites <span id="favourite-count">0</span>
    </button>
    <button class="tool-button tool-button-accent" id="random-destination" type="button">Surprise me ↗</button>`;
  section.insertBefore(tools, filtersArea);

  const states = [...new Set(destinations.map(destination => destination.state))].sort();
  const stateSelect = document.querySelector('#state-filter');
  states.forEach(state => {
    const option = document.createElement('option');
    option.value = state;
    option.textContent = state;
    stateSelect.append(option);
  });

  const resultsSummary = document.createElement('p');
  resultsSummary.id = 'results-summary';
  resultsSummary.className = 'results-summary';
  resultsSummary.setAttribute('aria-live', 'polite');
  filtersArea.after(resultsSummary);

  document.querySelector('#destination-search').addEventListener('input', render);
  stateSelect.addEventListener('change', render);
  document.querySelector('#show-favourites').addEventListener('click', event => {
    favouritesOnly = !favouritesOnly;
    event.currentTarget.setAttribute('aria-pressed', String(favouritesOnly));
    render();
  });
  document.querySelector('#random-destination').addEventListener('click', () => {
    const choices = getFilteredDestinations();
    if (!choices.length) {
      resultsSummary.textContent = 'No destinations match the current filters.';
      return;
    }
    const selected = choices[Math.floor(Math.random() * choices.length)];
    window.location.href = `details.html?id=${encodeURIComponent(selected.id)}`;
  });
}

function getFilteredDestinations() {
  const searchTerm = (document.querySelector('#destination-search')?.value || '').trim().toLowerCase();
  const selectedState = document.querySelector('#state-filter')?.value || 'all';
  const savedIds = getFavourites();

  return destinations.filter(destination => {
    const tags = Array.isArray(destination.tags) ? destination.tags : [];
    const categoryMatches = currentCategory === 'all'
      || tags.includes(currentCategory)
      || destination.category === currentCategory;
    const stateMatches = selectedState === 'all' || destination.state === selectedState;
    const favouriteMatches = !favouritesOnly || savedIds.includes(destination.id);
    const searchableText = [
      destination.name, destination.state, destination.category,
      destination.description, ...tags
    ].join(' ').toLowerCase();
    return categoryMatches && stateMatches && favouriteMatches && searchableText.includes(searchTerm);
  });
}

function createCard(destination) {
  const isSaved = getFavourites().includes(destination.id);
  const latitude = Number(destination.coordinates.lat);
  const longitude = Number(destination.coordinates.lon);
  const mapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=12/${latitude}/${longitude}`;

  return `
    <article class="destination-card">
      <div class="destination-image">
        <img src="${escapeHTML(destination.image)}" alt="${escapeHTML(destination.imageAlt || destination.name)}" loading="lazy">
        <span class="image-fallback" aria-hidden="true" hidden>Destination image unavailable</span>
        <span class="category-tag">${escapeHTML(destination.category)}</span>
        <button class="favourite-button ${isSaved ? 'is-saved' : ''}"
          data-favourite="${escapeHTML(destination.id)}" type="button"
          aria-label="${isSaved ? 'Remove' : 'Add'} ${escapeHTML(destination.name)} ${isSaved ? 'from' : 'to'} favourites"
          aria-pressed="${isSaved}">${isSaved ? '♥' : '♡'}</button>
      </div>
      <div class="card-content">
        <span class="location">${escapeHTML(destination.state)}, Nigeria</span>
        <h3>${escapeHTML(destination.name)}</h3>
        <p>${escapeHTML(destination.description)}</p>
        <div class="card-actions">
          <a class="card-link" href="details.html?id=${encodeURIComponent(destination.id)}">View details ↗</a>
          <a class="card-link" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Map ↗</a>
        </div>
      </div>
    </article>`;
}

function render() {
  if (!destinations.length) return;
  const shown = getFilteredDestinations();
  grid.innerHTML = shown.length
    ? shown.map(createCard).join('')
    : '<div class="empty-state">No destinations match your search. Try changing your filters.</div>';

  grid.querySelectorAll('.destination-image img').forEach(image => {
    image.addEventListener('error', () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, { once: true });
  });

  const summary = document.querySelector('#results-summary');
  if (summary) {
    summary.textContent = `Showing ${shown.length} of ${destinations.length} destinations${favouritesOnly ? ' in your favourites' : ''}.`;
  }
  const count = document.querySelector('#favourite-count');
  if (count) count.textContent = getFavourites().length;
}

filters.forEach(button => {
  button.setAttribute('aria-pressed', String(button.classList.contains('active')));
  button.addEventListener('click', () => {
    filters.forEach(filter => {
      filter.classList.remove('active');
      filter.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    currentCategory = button.dataset.filter;
    render();
  });
});

grid.addEventListener('click', event => {
  const button = event.target.closest('[data-favourite]');
  if (!button) return;
  const id = button.dataset.favourite;
  const saved = getFavourites();
  const updated = saved.includes(id)
    ? saved.filter(savedId => savedId !== id)
    : [...saved, id];
  const savedSuccessfully = saveFavourites(updated);
  render();
  if (!savedSuccessfully) {
    const summary = document.querySelector('#results-summary');
    if (summary) summary.textContent = 'Your browser could not save favourites. Check your browser storage settings and try again.';
  }
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  }
});

// Retain the Week 5 API connection tests while reusing the API helper module.
document.querySelectorAll('.api-test').forEach(button => {
  button.addEventListener('click', async () => {
    const type = button.dataset.api;
    apiResults.textContent = 'Testing connection…';
    try {
      if (type === 'wiki') {
        const data = await fetchWikipediaSummary('Zuma Rock');
        apiResults.textContent = `Wikipedia ✓ — ${data.title}: ${data.extract?.slice(0, 180) || 'Summary received'}`;
      } else if (type === 'commons') {
        const images = await searchCommonsImages('Olumo Rock');
        apiResults.textContent = `Wikimedia Commons ✓ — ${images.length} image result(s) received.`;
      } else {
        const places = await lookupPlace('Zuma Rock');
        apiResults.textContent = places.length
          ? `OpenStreetMap ✓ — ${places[0].display_name} (${places[0].lat}, ${places[0].lon})`
          : 'OpenStreetMap: no result for this query.';
      }
    } catch (error) {
      apiResults.textContent = `Connection test failed: ${error.message}. Check your connection and try again.`;
    }
  });
});

async function init() {
  try {
    const response = await fetch('./data/destinations.json');
    if (!response.ok) throw new Error(`Destination data returned HTTP ${response.status}`);
    destinations = await response.json();
    buildDiscoveryTools();
    render();
  } catch (error) {
    grid.innerHTML = '<div class="empty-state">Unable to load destination data. Please run this project using a local web server.</div>';
    console.error(error);
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();
init();

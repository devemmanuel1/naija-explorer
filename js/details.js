import { fetchWikipediaSummary, searchCommonsImages, lookupPlace } from './api.js';

const root = document.querySelector('#destination-detail');
const destinationId = new URLSearchParams(window.location.search).get('id');
const FAVOURITES_KEY = 'naijaExplorerFavourites';

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function cleanMetadata(value = '') {
  return String(value).replace(/<[^>]*>/g, '').trim();
}

function getFavourites() {
  try {
    const value = JSON.parse(localStorage.getItem(FAVOURITES_KEY) || '[]');
    return Array.isArray(value)
      ? [...new Set(value.filter(id => typeof id === 'string'))]
      : [];
  } catch {
    return [];
  }
}

function toggleFavourite(destination) {
  const saved = getFavourites();
  const updated = saved.includes(destination.id)
    ? saved.filter(id => id !== destination.id)
    : [...saved, destination.id];

  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(updated));
    const button = document.querySelector('#detail-favourite');
    const isSaved = updated.includes(destination.id);
    button.textContent = isSaved ? '♥ Saved to favourites' : '♡ Add to favourites';
    button.classList.toggle('is-saved', isSaved);
    button.setAttribute('aria-pressed', String(isSaved));
    document.querySelector('#detail-status').textContent = isSaved
      ? 'This destination has been saved to your favourites.'
      : 'This destination has been removed from your favourites.';
  } catch (error) {
    document.querySelector('#detail-status').textContent = 'Your browser could not save this favourite.';
    console.error(error);
  }
}

function renderGallery(images) {
  const gallery = document.querySelector('#destination-gallery');
  if (!images.length) {
    gallery.innerHTML = '<p class="api-fallback">No additional Commons photographs were available. The destination cover image remains available above.</p>';
    return;
  }

  gallery.innerHTML = images.map(image => {
    const description = cleanMetadata(image.description).slice(0, 180);
    const artist = cleanMetadata(image.artist).slice(0, 120);
    const title = cleanMetadata(image.title.replace(/^File:/, ''));
    const attribution = [
      artist ? `By ${artist}` : '',
      cleanMetadata(image.license)
    ].filter(Boolean).join(' · ');

    return `
      <figure class="gallery-item">
        <img src="${escapeHTML(image.url)}" alt="${escapeHTML(description || title)}" loading="lazy">
        <span class="image-fallback" aria-hidden="true" hidden>Photograph unavailable</span>
        <figcaption>
          <span>${escapeHTML(title || 'Wikimedia Commons photograph')}</span>
          <small>${escapeHTML(attribution || 'Wikimedia Commons')}</small>
          ${image.sourcePage ? `<a href="${escapeHTML(image.sourcePage)}" target="_blank" rel="noopener noreferrer">Image source ↗</a>` : ''}
        </figcaption>
      </figure>`;
  }).join('');

  gallery.querySelectorAll('img').forEach(image => {
    image.addEventListener('error', () => {
      image.hidden = true;
      image.nextElementSibling.hidden = false;
    }, { once: true });
  });
}

async function loadEnrichment(destination) {
  try {
    const summary = await fetchWikipediaSummary(destination.wiki || destination.name);
    document.querySelector('#wiki-summary').textContent =
      summary.extract || 'No additional summary was available.';
    if (summary.content_urls?.desktop?.page) {
      const sourceLink = document.querySelector('#wiki-source');
      sourceLink.href = summary.content_urls.desktop.page;
      sourceLink.hidden = false;
    }
    document.querySelector('#wiki-status').textContent = 'Wikipedia information loaded.';
  } catch (error) {
    document.querySelector('#wiki-summary').textContent =
      'Live background information is temporarily unavailable. The destination description above is still available.';
    document.querySelector('#wiki-status').textContent = 'Wikipedia could not be reached.';
  }

  try {
    const images = await searchCommonsImages(destination.name);
    renderGallery(images);
    document.querySelector('#gallery-status').textContent =
      `${images.length} Wikimedia Commons image(s) retrieved. Available creator, licence and source details are displayed with each image.`;
  } catch (error) {
    renderGallery([]);
    document.querySelector('#gallery-status').textContent = 'Wikimedia Commons is unavailable right now.';
  }

  try {
    const places = await lookupPlace(destination.name);
    if (places.length) {
      const place = places[0];
      const mapLink = document.querySelector('#detail-map');
      mapLink.href = `https://www.openstreetmap.org/?mlat=${encodeURIComponent(place.lat)}&mlon=${encodeURIComponent(place.lon)}#map=14/${encodeURIComponent(place.lat)}/${encodeURIComponent(place.lon)}`;
      document.querySelector('#location-status').textContent = `Location result: ${place.display_name}`;
    } else {
      document.querySelector('#location-status').textContent =
        'No live map result found. The saved coordinates are available in the map link.';
    }
  } catch (error) {
    document.querySelector('#location-status').textContent =
      'Live location lookup is unavailable. The saved coordinates are available in the map link.';
  }
}

async function init() {
  try {
    const response = await fetch('./data/destinations.json');
    if (!response.ok) throw new Error(`Could not load destinations (HTTP ${response.status}).`);
    const data = await response.json();
    const destination = data.find(item => item.id === destinationId);

    if (!destination) {
      root.innerHTML = `
        <div class="empty-state">
          <h1>Destination not found</h1>
          <p>Return to the destination list to choose a place.</p>
          <a class="btn btn-dark" href="index.html#explore">Explore destinations</a>
        </div>`;
      return;
    }

    document.title = `${destination.name} — Naija Explorer`;
    const latitude = Number(destination.coordinates.lat);
    const longitude = Number(destination.coordinates.lon);
    const initialMapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=12/${latitude}/${longitude}`;

    root.innerHTML = `
      <article class="detail-layout">
        <div class="detail-cover">
          <img src="${escapeHTML(destination.image)}" alt="${escapeHTML(destination.imageAlt || destination.name)}">
          <span class="image-fallback detail-image-fallback" aria-hidden="true" hidden>Destination image unavailable</span>
          <span class="category-tag">${escapeHTML(destination.category)}</span>
        </div>
        <div class="detail-content">
          <p class="eyebrow">${escapeHTML(destination.state)}, NIGERIA</p>
          <h1>${escapeHTML(destination.name)}</h1>
          <p class="detail-description">${escapeHTML(destination.description)}</p>
          <div class="detail-actions">
            <button class="tool-button" id="detail-favourite" type="button" aria-pressed="false">♡ Add to favourites</button>
            <a class="btn btn-dark" id="detail-map" href="${initialMapUrl}" target="_blank" rel="noopener noreferrer">Open map ↗</a>
          </div>
          <p class="coordinate-note">Saved map coordinates: ${latitude}, ${longitude}</p>
          <p id="location-status" class="api-note" aria-live="polite">Looking up location…</p>
        </div>
      </article>
      <section class="detail-section">
        <p class="eyebrow">THE STORY BEHIND THE PLACE</p>
        <h2>Discover more</h2>
        <p id="wiki-summary" class="wiki-summary">Loading background information…</p>
        <a id="wiki-source" class="source-link" href="#" target="_blank" rel="noopener noreferrer" hidden>Read the Wikipedia article ↗</a>
        <p id="wiki-status" class="api-note" aria-live="polite"></p>
      </section>
      <section class="detail-section">
        <p class="eyebrow">SEE THE DESTINATION</p>
        <h2>Photo gallery</h2>
        <div id="destination-gallery" class="destination-gallery">
          <p class="loading">Searching Wikimedia Commons…</p>
        </div>
        <p id="gallery-status" class="api-note" aria-live="polite"></p>
      </section>
      <p id="detail-status" class="api-note" role="status" aria-live="polite"></p>
      <p class="detail-back"><a class="back-link" href="index.html#explore">← Back to all destinations</a></p>`;

    const coverImage = document.querySelector('.detail-cover img');
    coverImage.addEventListener('error', () => {
      coverImage.hidden = true;
      coverImage.nextElementSibling.hidden = false;
    }, { once: true });

    const favouriteButton = document.querySelector('#detail-favourite');
    const isSaved = getFavourites().includes(destination.id);
    favouriteButton.textContent = isSaved ? '♥ Saved to favourites' : '♡ Add to favourites';
    favouriteButton.classList.toggle('is-saved', isSaved);
    favouriteButton.setAttribute('aria-pressed', String(isSaved));
    favouriteButton.addEventListener('click', () => toggleFavourite(destination));

    await loadEnrichment(destination);
  } catch (error) {
    root.innerHTML = `
      <div class="empty-state">
        <h1>Unable to load this destination</h1>
        <p>Please refresh the page and try again.</p>
        <a class="btn btn-dark" href="index.html#explore">Explore destinations</a>
      </div>`;
    console.error(error);
  }
}

document.querySelector('#year').textContent = new Date().getFullYear();
init();

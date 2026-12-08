import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFile(path.join(root, file), 'utf8');

const destinations = JSON.parse(await read('data/destinations.json'));
assert.ok(Array.isArray(destinations), 'Destination data must be an array.');
assert.ok(destinations.length > 0, 'At least one destination is required.');

const ids = new Set();
for (const destination of destinations) {
  for (const field of ['id', 'name', 'state', 'category', 'description', 'image', 'coordinates']) {
    assert.ok(destination[field], `${destination.id || 'A destination'} is missing ${field}.`);
  }
  assert.ok(!ids.has(destination.id), `Duplicate destination ID: ${destination.id}`);
  ids.add(destination.id);
  assert.ok(Number.isFinite(destination.coordinates.lat), `${destination.id} has an invalid latitude.`);
  assert.ok(Number.isFinite(destination.coordinates.lon), `${destination.id} has an invalid longitude.`);
}

for (const file of ['index.html', 'details.html']) {
  const html = await read(file);
  const foundIds = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
  assert.equal(foundIds.length, new Set(foundIds).size, `${file} contains duplicate HTML IDs.`);
  assert.match(html, /<html lang="en">/, `${file} should declare its page language.`);
  assert.match(html, /skip-link/, `${file} should provide a skip link.`);

  const localReferences = [...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)]
    .map(match => match[1].split('#')[0].split('?')[0])
    .filter(value => value && !/^(?:https?:|mailto:|tel:|#|javascript:)/i.test(value));
  for (const reference of localReferences) {
    assert.ok((await import('node:fs')).existsSync(path.join(root, reference)),
      `${file} references missing local file: ${reference}`);
  }
}

const main = await read('js/main.js');
const details = await read('js/details.js');
const api = await read('js/api.js');
const css = await read('css/styles.css');

assert.match(main, /function getFilteredDestinations/);
assert.match(main, /random-destination/);
assert.match(main, /localStorage/);
assert.match(main, /event\.key === 'Escape'/);
assert.match(main, /Your browser could not save favourites/);
assert.match(details, /Destination not found/);
assert.match(details, /image\.addEventListener\('error'/);
assert.match(api, /AbortController/);
assert.match(css, /@keyframes destination-enter/);
assert.match(css, /prefers-reduced-motion:\s*reduce/);
assert.match(css, /\.image-fallback\[hidden\]/);
assert.match(css, /max-width:\s*680px/);

console.log(`PASS: validated ${destinations.length} destination records and unique IDs.`);
console.log('PASS: checked both HTML pages, local references, key discovery features, API timeout handling, image fallbacks, responsive CSS and reduced-motion support.');
console.log('NOTE: browser interactions, external API availability and the live GitHub Pages deployment still require manual verification.');

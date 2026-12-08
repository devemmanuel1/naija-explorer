const WIKI_API = 'https://en.wikipedia.org/api/rest_v1/page/summary/';
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';
const NOMINATIM_API = 'https://nominatim.openstreetmap.org/search';

async function requestJson(url, service) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`${service} returned HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error(`${service} request timed out. Please try again later.`);
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchWikipediaSummary(title) {
  return requestJson(WIKI_API + encodeURIComponent(title), 'Wikipedia');
}

export async function searchCommonsImages(title) {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'search',
    gsrsearch: `${title} Nigeria`,
    gsrnamespace: '6',
    gsrlimit: '6',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '1000'
  });
  const data = await requestJson(`${COMMONS_API}?${params}`, 'Wikimedia Commons');
  return Object.values(data.query?.pages || {}).map(page => {
    const info = page.imageinfo?.[0];
    if (!info) return null;
    const metadata = info.extmetadata || {};
    return {
      title: page.title || '',
      url: info.thumburl || info.url || '',
      description: metadata.ImageDescription?.value || '',
      artist: metadata.Artist?.value || '',
      license: metadata.LicenseShortName?.value || metadata.License?.value || '',
      sourcePage: info.descriptionurl || ''
    };
  }).filter(image => image && image.url);
}

export async function lookupPlace(title) {
  const params = new URLSearchParams({
    q: `${title}, Nigeria`,
    format: 'jsonv2',
    limit: '1'
  });
  return requestJson(`${NOMINATIM_API}?${params}`, 'OpenStreetMap Nominatim');
}

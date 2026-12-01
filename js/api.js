const WIKI_API = 'https://en.wikipedia.org/api/rest_v1/page/summary/';
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php';
const NOMINATIM_API = 'https://nominatim.openstreetmap.org/search';

export async function fetchWikipediaSummary(title) {
  const response = await fetch(WIKI_API + encodeURIComponent(title), {headers:{Accept:'application/json'}});
  if (!response.ok) throw new Error(`Wikipedia returned HTTP ${response.status}`);
  return response.json();
}
export async function searchCommonsImages(title) {
  const params = new URLSearchParams({action:'query',format:'json',origin:'*',generator:'search',gsrsearch:`${title} Nigeria`,gsrnamespace:'6',gsrlimit:'3',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'700'});
  const response = await fetch(`${COMMONS_API}?${params}`);
  if (!response.ok) throw new Error(`Commons returned HTTP ${response.status}`);
  const data = await response.json();
  return Object.values(data.query?.pages || {}).map(page=>page.imageinfo?.[0]).filter(Boolean);
}
export async function lookupPlace(title) {
  const params = new URLSearchParams({q:title+', Nigeria',format:'json',limit:'1'});
  const response = await fetch(`${NOMINATIM_API}?${params}`, {headers:{Accept:'application/json'}});
  if (!response.ok) throw new Error(`Nominatim returned HTTP ${response.status}`);
  return response.json();
}

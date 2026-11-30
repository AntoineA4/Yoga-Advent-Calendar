const ID_PATTERN = /^[\w-]{11}$/;
const HOSTS = ['youtube.com', 'm.youtube.com', 'youtube-nocookie.com'];

// Extrait l'ID d'une URL YouTube ou d'un ID seul. Renvoie null si invalide ou vide.
export function getYoutubeId(value) {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (ID_PATTERN.test(text)) return text;

  let url;
  try {
    url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, '');
  let id = null;
  if (host === 'youtu.be') {
    id = url.pathname.split('/')[1];
  } else if (HOSTS.includes(host)) {
    const [, section, pathId] = url.pathname.split('/');
    if (section === 'watch') id = url.searchParams.get('v');
    else if (['shorts', 'embed', 'live'].includes(section)) id = pathId;
  }

  return id && ID_PATTERN.test(id) ? id : null;
}

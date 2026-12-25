// The static index and the browser must agree on every note URL.
export function normalizeNoteName(name) {
  return name.toLowerCase().split('/').map(part => {
    const words = part.includes('+') ? part.replace(/\+/g, ' plus ').trim() : part;
    return words.replace(/\s+/g, '-').replace(/[^a-z0-9-]+/g, '');
  }).join('/');
}

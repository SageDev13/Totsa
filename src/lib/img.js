// build an Unsplash image URL from a photo id.
// if a photo ever fails to load, the <Photo> component falls back to a gradient.
export function img(id, w = 800) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
}

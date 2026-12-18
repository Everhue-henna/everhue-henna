// Automatically collects every image inside src/assets/gallery/<folder>/
// Just drop images in the right folder — no code changes needed.
const files = import.meta.glob(
  './assets/gallery/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const byFolder = {};
for (const [path, url] of Object.entries(files)) {
  const parts = path.split('/');
  const folder = parts[parts.length - 2];
  (byFolder[folder] ||= []).push({ path, url });
}
for (const list of Object.values(byFolder)) {
  list.sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }));
}

export function imagesFor(folder) {
  return (byFolder[folder] || []).map((f) => f.url);
}

// Optional custom side pictures for a section page, e.g.
//   src/assets/side/tattoo-left.webp   src/assets/side/tattoo-right.webp
// If present they replace the cartoon character on that side.
const sideFiles = import.meta.glob('./assets/side/*.{png,webp,jpg,jpeg,svg,PNG,WEBP,JPG,JPEG}', {
  eager: true,
  import: 'default',
});
export function sideImage(slug, side) {
  for (const [path, url] of Object.entries(sideFiles)) {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase();
    if (name === `${slug}-${side}`) return url;
  }
  return null;
}

import sharp from 'sharp';

// Reuse the original site's palm-tree artwork; only size and background change.
// A solid light background keeps the dark artwork legible in dark browser tabs.
const source = 'public/wp-content/uploads/plam-tree-favicon.png';
for (const [name, size] of [['favicon', 32], ['apple-touch-icon', 180]]) {
  await sharp(source)
    .flatten({ background: '#f6fbfc' })
    .resize(size, size)
    .png()
    .toFile(`public/assets/${name}.png`);
}
console.log('Prepared browser and Apple touch icons from the retained palm artwork.');

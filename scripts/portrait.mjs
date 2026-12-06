// Prepares the transparent portrait for the site: softens the cut-out edge by a fraction of a
// pixel so it blends into any backdrop, and gives the photo a gentle contrast and colour lift.
// Source: src/assets/images/oderinde-stephen-professional-portrait.png (the owner's original).
// Output: src/assets/images/oderinde-stephen-portrait-studio.png. Run: node scripts/portrait.mjs
import sharp from 'sharp';

const source = 'src/assets/images/oderinde-stephen-professional-portrait.png';
const output = 'src/assets/images/oderinde-stephen-portrait-studio.png';

const { width, height } = await sharp(source).metadata();
const colour = await sharp(source)
  .removeAlpha()
  .modulate({ brightness: 1.03, saturation: 1.08 })
  .linear(1.06, -6)
  .toBuffer();
const alpha = await sharp(source).extractChannel(3).blur(0.8).toBuffer();
await sharp(colour, { raw: undefined })
  .joinChannel(alpha)
  .png({ compressionLevel: 9 })
  .toFile(output);
console.log(`Wrote ${output} (${width}×${height})`);

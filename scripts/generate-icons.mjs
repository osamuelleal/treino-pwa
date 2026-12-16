import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#090b0a"/>
  <circle cx="256" cy="256" r="196" fill="#c8f53c" opacity="0.08"/>
  <g fill="#c8f53c">
    <rect x="212" y="238" width="88" height="36" rx="18"/>
    <rect x="146" y="212" width="34" height="88" rx="15"/>
    <rect x="332" y="212" width="34" height="88" rx="15"/>
    <rect x="100" y="190" width="44" height="132" rx="20"/>
    <rect x="368" y="190" width="44" height="132" rx="20"/>
  </g>
</svg>`;

await mkdir('public', { recursive: true });
await sharp(Buffer.from(svg)).resize(192, 192).png().toFile('public/pwa-192x192.png');
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile('public/pwa-512x512.png');
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(svg)).resize(64, 64).png().toFile('public/favicon.png');
console.log('icons written');

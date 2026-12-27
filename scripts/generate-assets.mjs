#!/usr/bin/env node
/**
 * Generates brand assets into public/ with @resvg/resvg-js.
 * Run: npm run assets   (outputs are committed; re-run only when the brand changes)
 *
 * Outputs: favicon.svg, apple-touch-icon.png (180), icon-192.png, icon-512.png, logo.png (512),
 *          og-image.png (1200x630).
 * resvg cannot read woff2, so text uses system fonts: Inter (the site's font) if installed, else Helvetica Neue
 * or Arial. The copy matches HERO in constants.ts; keep DEFAULT_IMAGE_ALT (postbuild.mjs, index.html) in step.
 */
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => resolve(root, 'public', f);
mkdirSync(resolve(root, 'public'), { recursive: true });

const PATH = 'M 60 30 L 90 2 L 118 30 L 90 58 L 60 30 L 30 58 L 2 30 L 30 2 Z';
const RED = '#E24A37';
const BG = '#0A0A0A';

const mark = (strokeWidth = 6) =>
  `<path d="${PATH}" fill="none" stroke="${RED}" stroke-width="${strokeWidth}" stroke-linejoin="miter" stroke-miterlimit="10"/>`;

const render = (svg, file) => {
  const png = new Resvg(svg, {
    font: { loadSystemFonts: true, defaultFontFamily: 'Helvetica Neue' },
  })
    .render()
    .asPng();
  writeFileSync(pub(file), png);
  console.log(`wrote public/${file} (${png.length} bytes)`);
};

// 1. favicon.svg: transparent, square. Slightly heavier stroke so it survives 16px.
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -34 128 128">${mark(8)}</svg>\n`;
writeFileSync(pub('favicon.svg'), favicon);
console.log('wrote public/favicon.svg');

// 2. Square PNG icons: mark centred at ~60% width on near-black.
const icon = (size) => {
  const w = size * 0.6;
  const s = w / 120;
  const x = (size - w) / 2;
  const y = (size - 60 * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${BG}"/>
  <g transform="translate(${x} ${y}) scale(${s})">${mark(7)}</g>
</svg>`;
};
render(icon(180), 'apple-touch-icon.png');
render(icon(192), 'icon-192.png');
render(icon(512), 'icon-512.png');
render(icon(512), 'logo.png');

// 3. Open Graph image 1200x630. No numbers, no customers.
const W = 1200;
const H = 630;
const grid = [];
for (let x = 48; x < W; x += 48) grid.push(`<line x1="${x}" y1="0" x2="${x}" y2="${H}"/>`);
for (let y = 48; y < H; y += 48) grid.push(`<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`);
const font = `font-family="Inter, Helvetica Neue, Helvetica, Arial, sans-serif"`;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <g stroke="#1A1A1A" stroke-width="1">${grid.join('')}</g>
  <g transform="translate(80 76) scale(0.45)">${mark(7)}</g>
  <text x="148" y="99" ${font} font-size="30" font-weight="600" fill="#EDEDED" letter-spacing="-0.5">ExponentOS</text>
  <text ${font} font-size="74" font-weight="600" fill="#EDEDED" letter-spacing="-2.6">
    <tspan x="80" y="250">The person who runs</tspan>
    <tspan x="80" y="332">your system is leaving.</tspan>
    <tspan x="80" y="414">We take the seat.</tspan>
  </text>
  <text x="80" y="482" ${font} font-size="27" fill="#B4B4B4">Managed Quickbase, Airtable and Smartsheet administration</text>
  <text x="80" y="566" ${font} font-size="22" fill="#A1A1A1" letter-spacing="0.5">exponentos.com</text>
  <rect x="0" y="${H - 4}" width="${W}" height="4" fill="${RED}"/>
</svg>`;
render(og, 'og-image.png');

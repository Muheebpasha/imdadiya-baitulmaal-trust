// Generates clearly labelled SAMPLE placeholder artwork (original abstract SVGs).
// Replace the generated files with real trust photographs when available.
// Usage: node scripts/generate-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../public/images/", import.meta.url).pathname;
for (const d of ["gallery", "team", "hero", "logo", "about"]) mkdirSync(join(root, d), { recursive: true });

const palettes = [
  ["#0B3C7D", "#0F9D6B", "#7CC4F0"],
  ["#072A5A", "#1B7FC4", "#A7E3C8"],
  ["#0F9D6B", "#0B3C7D", "#D6EEFC"],
  ["#1B5FA8", "#0F9D6B", "#E8F6F0"],
];

function scene(w, h, i, label) {
  const [a, b, c] = palettes[i % palettes.length];
  const cx = (0.25 + ((i * 37) % 50) / 100) * w;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}">
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<radialGradient id="r" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${c}" stop-opacity="0.55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${w}" height="${h}" fill="url(#g)"/>
<circle cx="${cx}" cy="${h * 0.3}" r="${h * 0.45}" fill="url(#r)"/>
<g fill="none" stroke="#fff" stroke-opacity="0.18" stroke-width="2">
<circle cx="${w * 0.8}" cy="${h * 0.75}" r="${h * 0.35}"/><circle cx="${w * 0.8}" cy="${h * 0.75}" r="${h * 0.24}"/><circle cx="${w * 0.8}" cy="${h * 0.75}" r="${h * 0.13}"/>
</g>
<path d="M0 ${h * 0.82} Q ${w * 0.25} ${h * 0.7} ${w * 0.5} ${h * 0.82} T ${w} ${h * 0.78} V ${h} H0 Z" fill="#fff" fill-opacity="0.12"/>
<rect x="${w * 0.05}" y="${h * 0.06}" width="${w * 0.3}" height="${h * 0.075}" rx="${h * 0.037}" fill="#fff" fill-opacity="0.9"/>
<text x="${w * 0.065}" y="${h * 0.108}" font-family="Arial, sans-serif" font-size="${h * 0.04}" font-weight="700" fill="#0B3C7D" letter-spacing="1.5">SAMPLE IMAGE</text>
</svg>`;
}

const gallery = [
  ["community-gathering", "Sample image: community gathering"],
  ["welfare-drive", "Sample image: welfare drive"],
  ["education-support", "Sample image: education programme"],
  ["relief-distribution", "Sample image: relief distribution"],
  ["health-camp", "Sample image: health camp"],
  ["volunteers", "Sample image: volunteers at work"],
  ["workshop", "Sample image: workshop session"],
  ["festival-event", "Sample image: community event"],
  ["meeting", "Sample image: trust meeting"],
];
gallery.forEach(([name, label], i) => {
  const h = i % 3 === 1 ? 900 : 800;
  writeFileSync(join(root, "gallery", `${name}.svg`), scene(1200, h, i, label));
});

writeFileSync(join(root, "hero", "hero.svg"), scene(1600, 1100, 0, "Sample hero artwork"));
writeFileSync(join(root, "about", "about.svg"), scene(1200, 900, 2, "Sample about-us artwork"));

for (let i = 1; i <= 4; i++) {
  const [a, b] = palettes[i % palettes.length];
  writeFileSync(
    join(root, "team", `member-${i}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400" role="img" aria-label="Sample profile placeholder">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
<rect width="400" height="400" fill="url(#g)"/>
<circle cx="200" cy="155" r="68" fill="#fff" fill-opacity="0.85"/>
<path d="M60 400 C60 290 130 245 200 245 S340 290 340 400 Z" fill="#fff" fill-opacity="0.85"/>
<rect x="115" y="352" width="170" height="30" rx="15" fill="#0B3C7D" fill-opacity="0.9"/>
<text x="200" y="373" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#fff" letter-spacing="1.2">SAMPLE</text>
</svg>`,
  );
}

// Neutral stand-in so the layout renders. NOT the trust's logo.
writeFileSync(
  join(root, "logo", "logo.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="Logo placeholder">
<circle cx="80" cy="80" r="76" fill="#fff" stroke="#0B3C7D" stroke-width="5"/>
<circle cx="80" cy="80" r="62" fill="none" stroke="#0F9D6B" stroke-width="3" stroke-dasharray="4 6"/>
<text x="80" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="800" fill="#0B3C7D">IBM</text>
<text x="80" y="116" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#0F9D6B" letter-spacing="1.5">LOGO PLACEHOLDER</text>
</svg>`,
);

console.log("Placeholder artwork generated.");

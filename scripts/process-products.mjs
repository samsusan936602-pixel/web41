import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'products-raw.json'), 'utf8'));

// Drop bath-robes (only 1 product), keep 5 categories
const validCategories = ['sauna-textiles', 'sauna-accessories', 'cold-plunge', 'organizers', 'flooring'];
let filtered = raw.filter(p => validCategories.includes(p.category));

// Balance: cap each category at 16
const byCategory = {};
for (const cat of validCategories) {
  byCategory[cat] = filtered.filter(p => p.category === cat);
}

// Trim categories with too many
const maxPerCat = 16;
let balanced = [];
for (const cat of validCategories) {
  const items = byCategory[cat];
  if (items.length > maxPerCat) {
    balanced.push(...items.slice(0, maxPerCat));
  } else {
    balanced.push(...items);
  }
}

// Re-id everything
balanced = balanced.map((p, i) => ({ ...p, id: i + 1 }));

// Print summary
const counts = {};
for (const p of balanced) { counts[p.category] = (counts[p.category] || 0) + 1; }
console.log('Final counts:', counts);
console.log('Total:', balanced.length);

// Write TS file
function toTS(products) {
  const cats = [
    { slug: 'sauna-textiles', name: 'Sauna Textiles', shortName: 'Textiles', description: 'Premium towels, pillows, and headrests for your sauna sessions.', icon: 'Sparkles' },
    { slug: 'sauna-accessories', name: 'Sauna Accessories', shortName: 'Accessories', description: 'Buckets, thermometers, ladles, and essential sauna tools.', icon: 'LayoutGrid' },
    { slug: 'cold-plunge', name: 'Cold Plunge Essentials', shortName: 'Cold Plunge', description: 'Covers, chillers, and accessories for cold therapy recovery.', icon: 'Footprints' },
    { slug: 'organizers', name: 'Storage & Organizers', shortName: 'Storage', description: 'Racks, shelves, and organizers for your wellness space.', icon: 'Plane' },
    { slug: 'flooring', name: 'Mats & Flooring', shortName: 'Flooring', description: 'Floor mats, protectors, and duckboards for sauna and plunge areas.', icon: 'Grid3x3' },
  ];

  let ts = `// Auto-generated product data - DO NOT EDIT MANUALLY\n`;
  ts += `import type { Product, ProductCategory } from '@/lib/types';\n\n`;
  ts += `export const productCategories: ProductCategory[] = ${JSON.stringify(cats, null, 2)};\n\n`;
  ts += `export const products: Product[] = ${JSON.stringify(products, null, 2)};\n`;

  // Escape image URLs that might have special chars
  return ts;
}

const tsContent = toTS(balanced);
const outPath = path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, tsContent);
console.log('Written to', outPath);

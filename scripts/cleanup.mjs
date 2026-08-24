import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const content = fs.readFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), 'utf8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*\]);/);
const products = JSON.parse(match[1]);

// Products to remove:
// 1. "Like-New" duplicates
// 2. Bundle products (share images with individual items)
// 3. Indoor sauna main units (we don't sell sauna cabins)
// 4. Carbon Hose Filter (irrelevant)
const removePatterns = [
  /like-new/i,
  /essentials bundle/i,
  /indoor sauna/i,
  /carbon hose filter/i,
];

let filtered = products.filter(p => !removePatterns.some(pat => pat.test(p.title)));

// Now check for remaining duplicate images
const seenImages = new Set();
const toRemove = new Set();
for (const p of filtered) {
  for (const img of p.images) {
    if (seenImages.has(img)) {
      toRemove.add(p.id);
    }
  }
  p.images.forEach(img => seenImages.add(img));
}
if (toRemove.size > 0) {
  console.log('Removing additional products with duplicate images:', [...toRemove]);
  filtered = filtered.filter(p => !toRemove.has(p.id));
}

// Re-id
filtered = filtered.map((p, i) => ({ ...p, id: i + 1 }));

// Count per category
const cats = {};
filtered.forEach(p => { cats[p.category] = (cats[p.category]||0)+1; });
console.log('After cleanup:', cats);
console.log('Total:', filtered.length);

// Write back
const catMatch = content.match(/export const productCategories: ProductCategory\[\] = (\[[\s\S]*?\]);/);
const catsStr = catMatch[1];

let ts = `// Auto-generated product data - DO NOT EDIT MANUALLY\n`;
ts += `import type { Product, ProductCategory } from '@/lib/types';\n\n`;
ts += `export const productCategories: ProductCategory[] = ${catsStr};\n\n`;
ts += `export const products: Product[] = ${JSON.stringify(filtered, null, 2)};\n`;

fs.writeFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), ts);
console.log('Updated products.ts');

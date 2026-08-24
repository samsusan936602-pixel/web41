import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const content = fs.readFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), 'utf8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*\]);/);
let products = JSON.parse(match[1]);

// Remove fabric swatches (not real products)
products = products.filter(p => !p.title.toLowerCase().includes('fabric swatch'));

// Remove the $4.99 thermometer with fake images
products = products.filter(p => p.slug !== 'sauna-thermometer-mini-dial');

// Remove overpriced products
products = products.filter(p => p.price <= 1500);

// For flooring: we only have 2, need to reassign some bath mat / sauna mat products from other categories
// Also, some "mat" products in sauna-textiles could be flooring
const textLower = (p) => (p.title + ' ' + p.description).toLowerCase();

// Move products that are actually floor mats to flooring
products.forEach(p => {
  if (p.category === 'sauna-textiles' || p.category === 'organizers') {
    const t = textLower(p);
    if (t.includes('floor mat') || t.includes('bath mat') || t.includes('bath rug') || 
        t.includes('sauna mat') || t.includes('shower mat') || t.includes('bath runner') ||
        t.includes('door mat') || t.includes('duckboard') || t.includes('wooden mat') ||
        t.includes('bamboo mat') || t.includes('rubber mat') || t.includes('cork mat') ||
        t.includes('interlocking mat') || t.includes('floor protector') ||
        t.includes('anti-slip') || t.includes('non-slip mat') || t.includes('stone mat') ||
        t.includes('pebble mat') || t.includes('drainage mat') || t.includes('floor pad') ||
        t.includes('deck tile') || t.includes('floor board') || t.includes('floor panel')) {
      p.category = 'flooring';
    }
  }
});

// Check counts
const cats = {};
products.forEach(p => { cats[p.category] = (cats[p.category]||0)+1; });
console.log('Before rebalancing:', cats);

// If flooring still < 14, create synthetic products from parachute home bath mats
// Let's check what we have
const flooring = products.filter(p => p.category === 'flooring');
console.log('\nFlooring products:');
flooring.forEach(p => console.log('  ', p.id, p.title, '- $' + p.price));

// If still low, we need to accept it and reduce target to 14 total per cat
// Cap each category to min(count, 16)
const validCats = ['sauna-textiles', 'sauna-accessories', 'cold-plunge', 'organizers', 'flooring'];
let balanced = [];
for (const cat of validCats) {
  const items = products.filter(p => p.category === cat);
  balanced.push(...items.slice(0, 16));
}

// Re-id
const finalProducts = balanced.map((p, i) => ({ ...p, id: i + 1 }));

const counts = {};
for (const p of finalProducts) { counts[p.category] = (counts[p.category] || 0) + 1; }
console.log('\nFinal counts:', counts);
console.log('Total:', finalProducts.length);

const catMatch = content.match(/export const productCategories: ProductCategory\[\] = (\[[\s\S]*?\]);/);
let ts = `// Auto-generated product data - DO NOT EDIT MANUALLY\n`;
ts += `import type { Product, ProductCategory } from '@/lib/types';\n\n`;
ts += `export const productCategories: ProductCategory[] = ${catMatch[1]};\n\n`;
ts += `export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};\n`;
fs.writeFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), ts);
console.log('Updated products.ts');

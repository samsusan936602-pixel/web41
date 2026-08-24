import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const content = fs.readFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), 'utf8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*\]);/);
const products = JSON.parse(match[1]);

// 1. Duplicate images
const imageMap = {};
for (const p of products) {
  for (const img of p.images) {
    if (!imageMap[img]) imageMap[img] = [];
    imageMap[img].push(p.title);
  }
}
const dupes = Object.entries(imageMap).filter(([, titles]) => titles.length > 1);
console.log('=== DUPLICATE IMAGES ===');
console.log('Total unique images:', Object.keys(imageMap).length);
console.log('Duplicate images count:', dupes.length);
if (dupes.length > 0) {
  dupes.forEach(([url, titles]) => {
    console.log('  URL:', url.substring(0, 100));
    console.log('  Used by:', titles.join(', '));
  });
}

// 2. Image domains
const domains = {};
for (const img of Object.keys(imageMap)) {
  try {
    const d = new URL(img).hostname;
    domains[d] = (domains[d]||0) + 1;
  } catch {
    domains['INVALID'] = (domains['INVALID']||0) + 1;
  }
}
console.log('\n=== IMAGE DOMAINS ===');
console.log(domains);

// 3. Products with < 2 images
const lowImg = products.filter(p => p.images.length < 2);
console.log('\n=== PRODUCTS WITH < 2 IMAGES ===');
console.log('Count:', lowImg.length);
lowImg.forEach(p => console.log('  ', p.id, p.title, '- images:', p.images.length));

// 4. Check for 30-day in descriptions
const day30 = products.filter(p => p.description.toLowerCase().includes('30-day') || p.description.toLowerCase().includes('30 day'));
console.log('\n=== PRODUCTS WITH 30-DAY IN DESCRIPTION ===');
console.log('Count:', day30.length);
day30.forEach(p => console.log('  ', p.id, p.title));

// 5. Category distribution
const cats = {};
products.forEach(p => { cats[p.category] = (cats[p.category]||0)+1; });
console.log('\n=== CATEGORY DISTRIBUTION ===');
console.log(cats);

// 6. Price range
const prices = products.map(p => p.price).sort((a,b)=>a-b);
console.log('\n=== PRICE RANGE ===');
console.log('Min:', prices[0], 'Max:', prices[prices.length-1]);
const under10 = products.filter(p => p.price < 10);
console.log('Products under $10:', under10.map(p => p.title + ' ($' + p.price + ')'));

// 7. Check descriptions for truncation (very short or ending mid-sentence)
const shortDesc = products.filter(p => p.description.length < 100);
console.log('\n=== SHORT DESCRIPTIONS (<100 chars) ===');
console.log('Count:', shortDesc.length);
shortDesc.forEach(p => console.log('  ', p.id, p.title, '-', p.description.length, 'chars'));

// 8. Check for non-wellness product titles (irrelevant products)
const wellnessKeywords = ['sauna', 'towel', 'bath', 'mat', 'pillow', 'headrest', 'bucket', 'thermometer', 'cold', 'plunge', 'robe', 'mat', 'floor', 'organizer', 'rack', 'shelf', 'holder', 'cover', 'stool', 'case', 'wrap', 'cotton', 'bamboo', 'wood', 'wool', 'linen', 'spa', 'recovery', 'wellness', 'heat', 'storage', 'hook', 'hanger', 'caddy', 'stand', 'bracket', 'glass', 'gauge', 'aroma', 'oil', 'fragrance', 'ladle', 'hygrometer', 'ice', 'chill', 'dip', 'therapy', 'relax'];
const suspicious = products.filter(p => {
  const text = (p.title + ' ' + p.description).toLowerCase();
  return !wellnessKeywords.some(kw => text.includes(kw));
});
console.log('\n=== POTENTIALLY IRRELEVANT PRODUCTS ===');
console.log('Count:', suspicious.length);
suspicious.forEach(p => console.log('  ', p.id, p.title, '- cat:', p.category));

// 9. Check variant names for duplicates within a product
const dupVariants = products.filter(p => {
  const names = p.variants.map(v => v.title);
  return new Set(names).size !== names.length;
});
console.log('\n=== PRODUCTS WITH DUPLICATE VARIANT NAMES ===');
console.log('Count:', dupVariants.length);
dupVariants.forEach(p => console.log('  ', p.id, p.title, '-', p.variants.map(v=>v.title).join(', ')));

// 10. Image URL patterns - check if same image used across different products
const sameImageDiffProduct = products.filter(p => {
  return p.images.some(img => imageMap[img].length > 1);
});
console.log('\n=== PRODUCTS SHARING IMAGES WITH OTHERS ===');
console.log('Count:', sameImageDiffProduct.length);
sameImageDiffProduct.forEach(p => {
  const shared = p.images.filter(img => imageMap[img].length > 1);
  console.log('  ', p.id, p.title);
  shared.forEach(img => console.log('    shared:', img.substring(0, 100), '-> also in:', imageMap[img].filter(t=>t!==p.title).join(', ')));
});

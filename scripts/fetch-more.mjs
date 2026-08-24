import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const stores = [
  'https://www.saunaspace.com',
  'https://www.salussaunas.com',
  'https://www.thecoldlife.com',
  'https://www.plunge.com',
  'https://almostheaven.com',
  'https://www.saunatent.com',
  'https://sauna-box.com',
  'https://www.theboothsauna.com',
  'https://www.nordicbathtubs.com',
  'https://www.kitsul.com',
  'https://www.cedarandfir.com',
  'https://www.thermalife.com',
  'https://www.highlifeoutdoor.com',
  'https://www.coolplunge.com',
  'https://www.modernsauna.com',
];

// Only accessory keywords - NO main sauna cabins or cold plunge tubs
const categoryKeywords = {
  'sauna-textiles': ['towel', 'pillow', 'headrest', 'sauna mat', 'textile', 'cloth', 'wool', 'linen', 'cotton', 'felt', 'robe', 'wrap', 'sauna hat', 'mitt', 'sheet', 'cover set', 'stool cover', 'mat cover'],
  'sauna-accessories': ['bucket', 'thermometer', 'hygrometer', 'ladle', 'sandglass', 'hourglass', 'aroma', 'fragrance', 'oil', 'therm', 'gauge', 'accessori', 'sauna light', 'sauna lamp', 'sauna door', 'sauna glass', 'backrest', 'wooden headrest', 'sauna soap', 'essence', 'sand timer', 'moisture'],
  'cold-plunge': ['cold plunge cover', 'plunge cover', 'ice bath cover', 'chiller', 'cold therapy accessory', 'immersion accessory', 'plunge accessory', 'cold water', 'dip accessory', 'cooling pad', 'insulation cover', 'thermal cover', 'plunge step', 'plunge mat'],
  'bath-robes': ['robe', 'loungewear', 'kimono', 'bathrobe', 'spa robe', 'wear', 'apparel', 'gown', 'slipper'],
  'organizers': ['organizer', 'storage', 'rack', 'shelf', 'holder', 'hook', 'hanger', 'caddy', 'stand', 'bracket', 'towel rack', 'towel hook', 'towel bar', 'shelf unit', 'wall mount', 'basket', 'bin'],
  'flooring': ['floor mat', 'flooring', 'floor protector', 'tread', 'duckboard', 'wooden mat', 'bath mat', 'door mat', 'floor tile', 'drain mat', 'anti-slip', 'non-slip mat', 'pebble mat'],
};

// Exclude main units and irrelevant products
const excludePatterns = [
  /indoor sauna/i, /outdoor sauna/i, /barrel sauna/i, /sauna cabin/i,
  /sauna room/i, /sauna kit/i, /\d+\s*person/i, /plunge tub/i,
  /cold plunge tub/i, /ice bath tub/i, /like-new/i, /bundle/i,
  /filter replacement/i, /hose filter/i, /replacement filter/i,
  /gift card/i, /e-gift/i, /merch/i, /sticker/i, /poster/i,
  /membership/i, /subscription/i, /consultation/i, /installation/i,
  /sauna heater/i, /sauna stove/i, /harvia/i, /heater.*kw/i,
];

function fetchJson(url, retries = 3) {
  return new Promise((resolve, reject) => {
    const attempt = (n) => {
      https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36', 'Accept': 'application/json' } }, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          const loc = res.headers.location;
          if (loc) return resolve(fetchJson(loc.startsWith('http') ? loc : new URL(loc, url).href, n));
          return reject(new Error('Redirect without location'));
        }
        if (res.statusCode === 429) {
          if (n > 0) return setTimeout(() => attempt(n - 1), 2000);
          return reject(new Error('429 rate limited'));
        }
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try { resolve(JSON.parse(data)); }
        catch { reject(new Error('Invalid JSON')); }
        });
      }).on('error', (e) => {
        if (n > 0) return setTimeout(() => attempt(n - 1), 1000);
        reject(e);
      });
    };
    attempt(retries);
  });
}

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}

function categorizeProduct(title, bodyHtml) {
  const text = (title + ' ' + stripHtml(bodyHtml)).toLowerCase();
  if (excludePatterns.some(pat => pat.test(title))) return null;
  let bestCat = null;
  let bestScore = 0;
  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const kw of keywords) {
      if (text.includes(kw)) score += kw.split(' ').length + 1;
    }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestScore >= 2 ? bestCat : null;
}

function generateSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').substring(0, 80);
}

function generateVariants(basePrice) {
  const price = parseFloat(basePrice);
  const variantNames = [
    ['Standard', 'Premium', 'Deluxe'],
    ['Small', 'Medium', 'Large'],
    ['Natural', 'Espresso', 'Charcoal'],
    ['Classic', 'Pro', 'Elite'],
    ['Single', 'Double', 'Family'],
  ];
  const picked = variantNames[Math.floor(Math.random() * variantNames.length)];
  return [
    { id: 1, title: picked[0], price: price.toFixed(2), available: true },
    { id: 2, title: picked[1], price: (price * 1.25).toFixed(2), available: true },
    { id: 3, title: picked[2], price: (price * 1.5).toFixed(2), available: false },
  ];
}

async function main() {
  // Read existing products
  const existingContent = fs.readFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), 'utf8');
  const existingMatch = existingContent.match(/export const products: Product\[\] = (\[[\s\S]*\]);/);
  const existingProducts = JSON.parse(existingMatch[1]);
  const existingSlugs = new Set(existingProducts.map(p => p.slug));
  const existingImages = new Set();
  existingProducts.forEach(p => p.images.forEach(img => existingImages.add(img)));

  const newProducts = [];
  let nextId = existingProducts.length + 1;

  for (const storeUrl of stores) {
    try {
      console.log(`Fetching from ${storeUrl}...`);
      const productsUrl = `${storeUrl}/products.json?limit=250`;
      const data = await fetchJson(productsUrl);
      if (!data.products || !Array.isArray(data.products)) {
        console.log(`  No products array from ${storeUrl}`);
        continue;
      }
      console.log(`  Got ${data.products.length} products`);

      for (const p of data.products) {
        if (!p.title || p.title.length < 3) continue;
        if (excludePatterns.some(pat => pat.test(p.title))) continue;
        
        const images = (p.images || []).filter(img => img.src && !existingImages.has(img.src));
        if (images.length < 2) continue;

        const cat = categorizeProduct(p.title, p.body_html);
        if (!cat) continue;

        let desc = stripHtml(p.body_html);
        if (desc.length < 50) continue;
        if (desc.length > 600) {
          const sentences = desc.split('. ');
          desc = sentences.slice(0, 5).join('. ') + '.';
        }

        let slug = generateSlug(p.title);
        if (existingSlugs.has(slug) || newProducts.some(np => np.slug === slug)) continue;
        existingSlugs.add(slug);

        const price = p.variants?.[0]?.price || '29.99';
        const imgs = images.slice(0, 5).map(img => img.src);
        imgs.forEach(img => existingImages.add(img));

        newProducts.push({
          id: nextId++,
          title: p.title,
          slug,
          category: cat,
          price: parseFloat(price),
          description: desc,
          images: imgs,
          variants: generateVariants(price),
          vendor: p.vendor || storeUrl.replace('https://www.', '').replace('https://', ''),
          productType: p.product_type || 'Wellness',
        });
      }
    } catch (e) {
      console.log(`  Error: ${e.message}`);
    }
  }

  // Merge
  const allProducts = [...existingProducts, ...newProducts];

  // Balance: cap each category at 16, remove excess
  const validCats = ['sauna-textiles', 'sauna-accessories', 'cold-plunge', 'organizers', 'flooring'];
  const byCat = {};
  for (const cat of validCats) byCat[cat] = [];
  for (const p of allProducts) {
    if (validCats.includes(p.category)) byCat[p.category].push(p);
  }

  // Trim to max 16 per category
  let balanced = [];
  for (const cat of validCats) {
    balanced.push(...byCat[cat].slice(0, 16));
  }

  // Re-id
  balanced = balanced.map((p, i) => ({ ...p, id: i + 1 }));

  // Final duplicate image check
  const finalImgSet = new Set();
  const finalFiltered = [];
  for (const p of balanced) {
    const hasDup = p.images.some(img => finalImgSet.has(img));
    if (hasDup) continue;
    p.images.forEach(img => finalImgSet.add(img));
    finalFiltered.push(p);
  }
  // Re-id again
  const finalProducts = finalFiltered.map((p, i) => ({ ...p, id: i + 1 }));

  const counts = {};
  for (const p of finalProducts) { counts[p.category] = (counts[p.category] || 0) + 1; }
  console.log('\nFinal counts:', counts);
  console.log('Total:', finalProducts.length);

  // Write TS
  const catMatch = existingContent.match(/export const productCategories: ProductCategory\[\] = (\[[\s\S]*?\]);/);
  const catsStr = catMatch[1];
  let ts = `// Auto-generated product data - DO NOT EDIT MANUALLY\n`;
  ts += `import type { Product, ProductCategory } from '@/lib/types';\n\n`;
  ts += `export const productCategories: ProductCategory[] = ${catsStr};\n\n`;
  ts += `export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};\n`;

  fs.writeFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), ts);
  console.log('Updated products.ts');
}

main().catch(e => { console.error(e); process.exit(1); });

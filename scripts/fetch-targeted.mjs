import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// More stores - focus on home goods, bath, spa, wellness
const stores = [
  'https://www.saunaspace.com',
  'https://www.salussaunas.com',
  'https://www.thecoldlife.com',
  'https://www.plunge.com',
  'https://almostheaven.com',
  'https://www.saunatent.com',
  'https://www.modernsauna.com',
  'https://www.cedarbarrelsaunas.com',
  'https://www.sunlighten.com',
  'https://www.aurorasauna.com',
  'https://www.glastherapy.com',
  'https://www.thermalife.com',
  'https://shop.brooklinen.com',
  'https://www.parachutehome.com',
  'https://www.bollandbranch.com',
  'https://www.frontgate.com',
  'https://www.grandinroad.com',
  'https://www.improvementscatalog.com',
  'https://www.organize.com',
  'https://www.containerstore.com',
  'https://www.wayfair.com',
  'https://www.houzz.com',
  'https://www.allmodern.com',
  'https://www.birchlane.com',
  'https://www.jossandmain.com',
  'https://www.perigold.com',
];

const categoryKeywords = {
  'organizers': ['organizer', 'storage', 'rack', 'shelf', 'holder', 'hook', 'hanger', 'caddy', 'stand', 'bracket', 'towel rack', 'towel hook', 'towel bar', 'shelf unit', 'wall mount', 'basket', 'bin', 'robe hook', 'towel stand', 'storage tower', 'shelf organizer', 'wall shelf', 'floating shelf', 'over door', 'door hook', 'garment rack', 'wardrobe', 'closet', 'utility', 'mount', 'brass hook', 'wooden shelf', 'bamboo shelf', 'bamboo rack', 'bamboo organizer', 'spa caddy', 'bath organizer', 'bath rack', 'bath shelf', 'bath basket', 'spa shelf', 'spa basket', 'sauna shelf', 'sauna rack', 'sauna caddy', 'sauna organizer', 'sauna storage', 'sauna hook', 'wellness organizer', 'recovery organizer'],
  'flooring': ['floor mat', 'flooring', 'floor protector', 'tread', 'duckboard', 'wooden mat', 'bath mat', 'door mat', 'floor tile', 'drain mat', 'anti-slip', 'non-slip mat', 'pebble mat', 'bath floor', 'shower mat', 'spa mat', 'sauna mat', 'sauna floor', 'plunge mat', 'wooden mat', 'bamboo mat', 'cork mat', 'rubber mat', 'interlocking mat', 'floor pad', 'floor covering', 'deck tile', 'patio tile', 'wood tile', 'sauna floor board', 'floor board', 'floor panel', 'protection mat', 'underlay mat', 'floor tray', 'drainage mat', 'wet mat', 'water mat'],
  'cold-plunge': ['cold plunge', 'ice bath', 'chiller', 'plunge cover', 'cold therapy', 'immersion', 'cooling', 'dip', 'chill', 'plunge accessory', 'plunge step', 'plunge mat', 'plunge thermometer', 'cold water', 'recovery', 'thermal cover', 'insulation'],
  'sauna-textiles': ['towel', 'pillow', 'headrest', 'mat cover', 'textile', 'cloth', 'wool', 'linen', 'cotton', 'felt', 'robe', 'wrap', 'sauna hat', 'sheet', 'cover set', 'stool cover', 'mitt', 'sauna towel', 'bath towel', 'spa towel', 'hand towel', 'washcloth', 'bath sheet', 'spa pillow', 'neck pillow', 'sauna pillow', 'bath pillow'],
  'sauna-accessories': ['bucket', 'thermometer', 'hygrometer', 'ladle', 'sandglass', 'hourglass', 'aroma', 'fragrance', 'oil', 'therm', 'gauge', 'accessori', 'sauna light', 'sauna lamp', 'sauna door', 'sauna glass', 'backrest', 'wooden headrest', 'sauna soap', 'essence', 'sand timer', 'moisture', 'sauna bucket', 'wooden bucket', 'wooden ladle', 'sauna hat', 'felt hat', 'wool hat', 'sauna timer', 'humidity gauge', 'temperature gauge', 'sauna essential', 'eucalyptus', 'peppermint oil', 'aromatherapy'],
};

const excludePatterns = [
  /indoor sauna/i, /outdoor sauna/i, /barrel sauna/i, /sauna cabin/i,
  /sauna room/i, /sauna kit/i, /\b\d+\s*person\b/i, /plunge tub/i,
  /cold plunge tub/i, /ice bath tub/i, /like-new/i, /bundle/i,
  /filter replacement/i, /hose filter/i, /replacement filter/i,
  /gift card/i, /e-gift/i, /merch/i, /sticker/i, /poster/i,
  /membership/i, /subscription/i, /consultation/i, /installation/i,
  /sauna heater/i, /sauna stove/i, /heater.*kw/i, /harvia/i,
  /sauna panel/i, /infrared panel/i, /heater element/i,
  /main unit/i, /tub.*\d+.*person/i, /chiller.*unit/i,
  /plunge.*\$\d{4,}/i, /sauna.*\$\d{4,}/i, /\$[2-9]\d{3}/,
];

const maxPrice = 1500;

function fetchJson(url, retries = 3) {
  return new Promise((resolve, reject) => {
    const attempt = (n) => {
      const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36', 'Accept': 'application/json' }, timeout: 15000 }, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          const loc = res.headers.location;
          if (loc) return resolve(fetchJson(loc.startsWith('http') ? loc : new URL(loc, url).href, n));
          return reject(new Error('Redirect without location'));
        }
        if (res.statusCode === 429) {
          if (n > 0) return setTimeout(() => attempt(n - 1), 3000);
          return reject(new Error('429'));
        }
        if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try { resolve(JSON.parse(data)); }
          catch { reject(new Error('Invalid JSON')); }
        });
      });
      req.on('error', (e) => {
        if (n > 0) return setTimeout(() => attempt(n - 1), 1000);
        reject(e);
      });
      req.on('timeout', () => {
        req.destroy();
        if (n > 0) return setTimeout(() => attempt(n - 1), 1000);
        reject(new Error('Timeout'));
      });
    };
    attempt(retries);
  });
}

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}

function categorizeProduct(title, bodyHtml, price) {
  const text = (title + ' ' + stripHtml(bodyHtml)).toLowerCase();
  if (excludePatterns.some(pat => pat.test(title))) return null;
  if (price > maxPrice) return null;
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
      if (!data.products || !Array.isArray(data.products)) continue;
      console.log(`  Got ${data.products.length} products`);

      for (const p of data.products) {
        if (!p.title || p.title.length < 3) continue;
        const price = parseFloat(p.variants?.[0]?.price || '9999');
        if (price > maxPrice) continue;
        if (excludePatterns.some(pat => pat.test(p.title))) continue;

        const images = (p.images || []).filter(img => img.src && !existingImages.has(img.src));
        if (images.length < 2) continue;

        const cat = categorizeProduct(p.title, p.body_html, price);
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

        const imgs = images.slice(0, 5).map(img => img.src);
        imgs.forEach(img => existingImages.add(img));

        newProducts.push({
          id: nextId++,
          title: p.title,
          slug,
          category: cat,
          price: price,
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

  console.log(`\nFetched ${newProducts.length} new products`);
  const newCats = {};
  newProducts.forEach(p => { newCats[p.category] = (newCats[p.category]||0)+1; });
  console.log('New by category:', newCats);

  // Merge
  const allProducts = [...existingProducts, ...newProducts];
  const validCats = ['sauna-textiles', 'sauna-accessories', 'cold-plunge', 'organizers', 'flooring'];
  const byCat = {};
  for (const cat of validCats) byCat[cat] = allProducts.filter(p => p.category === cat);

  // Cap at 16 per category, min target 14
  let balanced = [];
  for (const cat of validCats) {
    balanced.push(...byCat[cat].slice(0, 16));
  }

  // Final dup image check
  const finalImgSet = new Set();
  const finalFiltered = [];
  for (const p of balanced) {
    const hasDup = p.images.some(img => finalImgSet.has(img));
    if (hasDup) continue;
    p.images.forEach(img => finalImgSet.add(img));
    finalFiltered.push(p);
  }
  const finalProducts = finalFiltered.map((p, i) => ({ ...p, id: i + 1 }));

  const counts = {};
  for (const p of finalProducts) { counts[p.category] = (counts[p.category] || 0) + 1; }
  console.log('\nFinal counts:', counts);
  console.log('Total:', finalProducts.length);

  const catMatch = existingContent.match(/export const productCategories: ProductCategory\[\] = (\[[\s\S]*?\]);/);
  let ts = `// Auto-generated product data - DO NOT EDIT MANUALLY\n`;
  ts += `import type { Product, ProductCategory } from '@/lib/types';\n\n`;
  ts += `export const productCategories: ProductCategory[] = ${catMatch[1]};\n\n`;
  ts += `export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};\n`;
  fs.writeFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), ts);
  console.log('Updated products.ts');
}

main().catch(e => { console.error(e); process.exit(1); });

import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const stores = [
  'https://www.parachutehome.com',
  'https://www.saunaspace.com',
  'https://www.salussaunas.com',
  'https://www.thecoldlife.com',
  'https://www.plunge.com',
  'https://almostheaven.com',
  'https://www.saunatent.com',
];

const categoryKeywords = {
  'sauna-textiles': ['towel', 'pillow', 'headrest', 'mat cover', 'textile', 'cloth', 'wool', 'linen', 'cotton', 'felt', 'robe', 'wrap', 'sauna hat', 'sheet', 'cover set', 'stool cover', 'mitt', 'bath towel', 'spa towel', 'hand towel', 'washcloth', 'bath sheet', 'spa pillow', 'neck pillow', 'sauna pillow', 'bath pillow', 'bath robe', 'bathrobe', 'sauna towel', 'face cloth', 'towel set', 'bath wrap', 'spa wrap', 'waffle towel', 'Turkish towel', 'terry cloth', 'bath linen', 'sauna cushion'],
  'sauna-accessories': ['bucket', 'thermometer', 'hygrometer', 'ladle', 'sandglass', 'hourglass', 'aroma', 'fragrance', 'oil', 'therm', 'gauge', 'accessori', 'sauna light', 'sauna lamp', 'backrest', 'wooden headrest', 'sauna soap', 'essence', 'sand timer', 'moisture', 'sauna bucket', 'wooden bucket', 'wooden ladle', 'sauna hat', 'felt hat', 'wool hat', 'sauna timer', 'humidity gauge', 'sauna essential', 'eucalyptus', 'aromatherapy', 'sauna cushion', 'sauna soap', 'spa soap', 'essential oil', 'diffuser', 'sauna light', 'salt lamp', 'sauna thermometer', 'sauna hygrometer'],
  'cold-plunge': ['cold plunge', 'ice bath', 'chiller', 'plunge cover', 'cold therapy', 'immersion', 'cooling', 'dip', 'chill', 'plunge accessory', 'plunge step', 'plunge mat', 'plunge thermometer', 'cold water', 'recovery', 'thermal cover', 'insulation', 'plunge filter', 'plunge maintenance', 'recovery accessory', 'compression', 'cold pack', 'gel pack', 'ice pack', 'recovery tool', 'muscle recovery', 'cold wrap', 'cold compress', 'plunge skirt', 'plunge cover', 'chiller accessory', 'cold immersion'],
  'organizers': ['organizer', 'storage', 'rack', 'shelf', 'holder', 'hook', 'hanger', 'caddy', 'stand', 'bracket', 'towel rack', 'towel hook', 'towel bar', 'wall mount', 'basket', 'bin', 'robe hook', 'towel stand', 'storage tower', 'wall shelf', 'floating shelf', 'over door', 'door hook', 'garment rack', 'wardrobe', 'closet', 'utility', 'brass hook', 'wooden shelf', 'bamboo shelf', 'bamboo rack', 'bamboo organizer', 'spa caddy', 'bath organizer', 'bath rack', 'bath shelf', 'bath basket', 'spa shelf', 'spa basket', 'sauna shelf', 'sauna rack', 'sauna caddy', 'sauna organizer', 'sauna storage', 'sauna hook', 'towel ladder', 'towel ring', 'towel hook', 'robe rack', 'hook rack', 'coat hook', 'entryway', 'mudroom', 'laundry', 'hamper', 'sorter'],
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
  /chiller.*unit/i, /duvet/i, /comforter/i, /quilt/i, /bedding/i,
  /sheet set/i, /pillowcase/i, /sham/i, /mattress/i, /bed frame/i,
  /headboard/i, /nightstand/i, /dresser/i, /console table/i,
  /coffee table/i, /dining/i, /curtain/i, /drapery/i, /upholster/i,
  /sofa/i, /sectional/i, /throw pillow/i, /decorative pillow/i,
  /wall art/i, /mirror/i, /lamp.*table/i, /chandelier/i, /pendant/i, /sconce/i,
  /fabric swatch/i, /basin/i, /floor mat/i, /bath mat/i, /bath rug/i,
  /duckboard/i, /flooring/i, /floor protector/i,
];

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36', 'Accept': 'application/json' }, timeout: 12000 }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        const loc = res.headers.location;
        if (loc) return resolve(fetchJson(loc.startsWith('http') ? loc : new URL(loc, url).href));
        return reject(new Error('Redirect'));
      }
      if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch { reject(new Error('Invalid JSON')); }
      });
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
  });
}

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
}

function categorizeProduct(title, bodyHtml, price) {
  const text = (title + ' ' + stripHtml(bodyHtml)).toLowerCase();
  if (excludePatterns.some(pat => pat.test(title))) return null;
  if (price > 1500 || price < 3) return null;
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
  // Read existing
  const existingContent = fs.readFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), 'utf8');
  const existingMatch = existingContent.match(/export const products: Product\[\] = (\[[\s\S]*\]);/);
  let existingProducts = JSON.parse(existingMatch[1]);

  // Remove flooring category products
  existingProducts = existingProducts.filter(p => p.category !== 'flooring');
  // Exclude the removed thermometer with unverified product imagery.
  existingProducts = existingProducts.filter(p => p.slug !== 'sauna-thermometer-mini-dial');

  const existingSlugs = new Set(existingProducts.map(p => p.slug));
  const existingImages = new Set();
  existingProducts.forEach(p => p.images.forEach(img => existingImages.add(img)));

  const newProducts = [];
  let nextId = 500;

  for (const storeUrl of stores) {
    try {
      console.log(`Fetching from ${storeUrl}...`);
      const data = await fetchJson(`${storeUrl}/products.json?limit=250`);
      if (!data.products) continue;
      console.log(`  Got ${data.products.length} products`);

      for (const p of data.products) {
        if (!p.title || p.title.length < 3) continue;
        const price = parseFloat(p.variants?.[0]?.price || '9999');
        if (price > 1500 || price < 3) continue;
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
  const validCats = ['sauna-textiles', 'sauna-accessories', 'cold-plunge', 'organizers'];
  const byCat = {};
  for (const cat of validCats) byCat[cat] = allProducts.filter(p => p.category === cat);

  // Target: 18 per category
  let balanced = [];
  for (const cat of validCats) {
    balanced.push(...byCat[cat].slice(0, 18));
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

  // New categories (4, no flooring)
  const newCatsArr = [
    { slug: 'sauna-textiles', name: 'Sauna Textiles', shortName: 'Textiles', description: 'Premium towels, pillows, and headrests for your sauna sessions.', icon: 'Sparkles' },
    { slug: 'sauna-accessories', name: 'Sauna Accessories', shortName: 'Accessories', description: 'Buckets, thermometers, ladles, and essential sauna tools.', icon: 'LayoutGrid' },
    { slug: 'cold-plunge', name: 'Cold Plunge Essentials', shortName: 'Cold Plunge', description: 'Covers, chillers, and accessories for cold therapy recovery.', icon: 'Footprints' },
    { slug: 'organizers', name: 'Storage & Organizers', shortName: 'Storage', description: 'Racks, shelves, and organizers for your wellness space.', icon: 'Plane' },
  ];

  let ts = `// Auto-generated product data - DO NOT EDIT MANUALLY\n`;
  ts += `import type { Product, ProductCategory } from '@/lib/types';\n\n`;
  ts += `export const productCategories: ProductCategory[] = ${JSON.stringify(newCatsArr, null, 2)};\n\n`;
  ts += `export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};\n`;
  fs.writeFileSync(path.join(__dirname, '..', 'src', 'lib', 'data', 'products.ts'), ts);
  console.log('Updated products.ts');
}

main().catch(e => { console.error(e); process.exit(1); });

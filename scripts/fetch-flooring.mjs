import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const stores = [
  'https://www.parachutehome.com',
  'https://www.salussaunas.com',
  'https://www.saunaspace.com',
  'https://www.thecoldlife.com',
  'https://www.plunge.com',
  'https://almostheaven.com',
  'https://www.saunatent.com',
];

const flooringKeywords = [
  'floor mat', 'flooring', 'floor protector', 'tread', 'duckboard',
  'wooden mat', 'bath mat', 'door mat', 'floor tile', 'drain mat',
  'anti-slip', 'non-slip mat', 'pebble mat', 'bath floor', 'shower mat',
  'spa mat', 'sauna mat', 'sauna floor', 'plunge mat', 'bamboo mat',
  'cork mat', 'rubber mat', 'interlocking mat', 'floor pad', 'floor covering',
  'deck tile', 'patio tile', 'wood tile', 'floor board', 'floor panel',
  'protection mat', 'underlay mat', 'floor tray', 'drainage mat',
  'wet mat', 'water mat', 'bath runner', 'bath rug', 'bath mat set',
  'towel mat', 'floor towel', 'wooden tread', 'wooden slat',
  'sauna floor board', 'sauna duckboard', 'wooden duckboard',
  'cedar mat', 'cedar floor', 'cedar tread', 'wood mat',
  'floor protection', 'protective mat', 'floor guard',
  'bathstone', 'bath stone', 'stone mat', 'diatomite',
  'super absorbent mat', 'quick dry mat',
];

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
  const existingProducts = JSON.parse(existingMatch[1]);

  const existingImages = new Set();
  existingProducts.forEach(p => p.images.forEach(img => existingImages.add(img)));
  const existingSlugs = new Set(existingProducts.map(p => p.slug));

  const flooringProducts = [];
  let nextId = 1000;

  for (const storeUrl of stores) {
    try {
      console.log(`Fetching from ${storeUrl}...`);
      const data = await fetchJson(`${storeUrl}/products.json?limit=250`);
      if (!data.products) continue;
      console.log(`  Got ${data.products.length} products`);

      for (const p of data.products) {
        if (!p.title || p.title.length < 3) continue;
        if (excludePatterns.some(pat => pat.test(p.title))) continue;

        const text = (p.title + ' ' + stripHtml(p.body_html)).toLowerCase();
        const isFlooring = flooringKeywords.some(kw => text.includes(kw));
        if (!isFlooring) continue;

        const price = parseFloat(p.variants?.[0]?.price || '9999');
        if (price > 1500 || price < 5) continue;

        const images = (p.images || []).filter(img => img.src && !existingImages.has(img.src));
        if (images.length < 2) continue;

        let desc = stripHtml(p.body_html);
        if (desc.length < 50) continue;
        if (desc.length > 600) {
          const sentences = desc.split('. ');
          desc = sentences.slice(0, 5).join('. ') + '.';
        }

        let slug = generateSlug(p.title);
        if (existingSlugs.has(slug)) continue;
        existingSlugs.add(slug);

        const imgs = images.slice(0, 5).map(img => img.src);
        imgs.forEach(img => existingImages.add(img));

        flooringProducts.push({
          id: nextId++,
          title: p.title,
          slug,
          category: 'flooring',
          price: price,
          description: desc,
          images: imgs,
          variants: generateVariants(price),
          vendor: p.vendor || storeUrl.replace('https://www.', '').replace('https://', ''),
          productType: p.product_type || 'Flooring',
        });

        if (flooringProducts.length >= 14) break;
      }
      if (flooringProducts.length >= 14) break;
    } catch (e) {
      console.log(`  Error: ${e.message}`);
    }
  }

  console.log(`\nFound ${flooringProducts.length} flooring products`);

  // Remove old flooring products and add new ones
  const nonFlooring = existingProducts.filter(p => p.category !== 'flooring');
  const allProducts = [...nonFlooring, ...flooringProducts];

  // Cap each category at 16
  const validCats = ['sauna-textiles', 'sauna-accessories', 'cold-plunge', 'organizers', 'flooring'];
  let balanced = [];
  for (const cat of validCats) {
    const items = allProducts.filter(p => p.category === cat);
    balanced.push(...items.slice(0, 16));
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
  console.log('Final counts:', counts);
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

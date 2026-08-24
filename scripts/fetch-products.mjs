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
  'https://saunafins.com',
  'https://www.brighteffex.com',
  'https://almostheaven.com',
  'https://www.heavenlysaffairs.com',
  'https://aurorasaunas.com',
  'https://www.gardenstower.com',
  'https://www.tubbo.co',
  'https://suplasauna.com',
  'https://www.nordicasaunas.com',
  'https://www.polarwellnesssauna.com',
  'https://www.glasstherapy.com',
  'https://rthausa.com',
  'https://myplunge.com',
  'https://www.recoverytherapy.com',
];

const categoryKeywords = {
  'sauna-textiles': ['towel', 'pillow', 'headrest', 'sauna mat', 'textile', 'cloth', 'wool', 'linen', 'cotton', 'felt'],
  'sauna-accessories': ['bucket', 'thermometer', 'hygrometer', 'ladle', 'sandglass', 'hourglass', 'aroma', 'fragrance', 'oil', 'sauna hat', 'felt hat', 'wool hat', 'therm', 'gauge', 'accessori'],
  'cold-plunge': ['cold plunge', 'ice bath', 'chiller', 'cover', 'plunge cover', 'cold therapy', 'recovery', 'immersion', 'cooling', 'dip', 'chill'],
  'bath-robes': ['robe', 'loungewear', 'kimono', 'bathrobe', 'spa robe', 'wear', 'apparel', 'wrap', 'gown'],
  'organizers': ['organizer', 'storage', 'rack', 'shelf', 'holder', 'hook', 'hanger', 'caddy', 'stand', 'bracket'],
  'flooring': ['floor mat', 'flooring', 'floor protector', 'tread', 'duckboard', 'wooden mat', 'bath mat', 'door mat'],
};

function fetchJson(url, retries = 3) {
  return new Promise((resolve, reject) => {
    const attempt = (n) => {
      https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36', 'Accept': 'application/json' } }, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          return resolve(fetchJson(res.headers.location, n));
        }
        if (res.statusCode === 429) {
          if (n > 0) return setTimeout(() => attempt(n - 1), 2000);
          return reject(new Error('429 rate limited'));
        }
        if (res.statusCode !== 200) {
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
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
  let bestCat = null;
  let bestScore = 0;
  for (const [cat, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const kw of keywords) {
      if (text.includes(kw)) score += kw.split(' ').length;
    }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestCat;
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
  const allProducts = [];
  const usedSlugs = new Set();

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
        const images = (p.images || []).filter(img => img.src);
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
        if (usedSlugs.has(slug)) {
          slug = slug + '-' + Math.random().toString(36).substring(2, 6);
        }
        usedSlugs.add(slug);

        const price = p.variants?.[0]?.price || '29.99';
        allProducts.push({
          id: allProducts.length + 1,
          title: p.title,
          slug,
          category: cat,
          price: parseFloat(price),
          description: desc,
          images: images.slice(0, 5).map(img => img.src),
          variants: generateVariants(price),
          vendor: p.vendor || storeUrl.replace('https://www.', '').replace('https://', ''),
          productType: p.product_type || 'Wellness',
        });
      }
    } catch (e) {
      console.log(`  Error: ${e.message}`);
    }
  }

  const counts = {};
  for (const p of allProducts) { counts[p.category] = (counts[p.category] || 0) + 1; }
  console.log('\nProducts per category:', counts);
  console.log(`Total: ${allProducts.length}`);

  const outPath = path.join(__dirname, 'products-raw.json');
  fs.writeFileSync(outPath, JSON.stringify(allProducts, null, 2));
  console.log(`Written to ${outPath}`);
}

main().catch(e => { console.error(e); process.exit(1); });

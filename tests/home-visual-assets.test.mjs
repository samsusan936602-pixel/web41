import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('home page uses the approved local editorial image set', async () => {
  const source = await readFile(new URL('../src/app/page.tsx', import.meta.url), 'utf8');

  for (const asset of [
    '/images/editorial/hero-lakeside-recovery.png',
    '/images/editorial/category-sauna-textiles.png',
    '/images/editorial/category-sauna-accessories.png',
    '/images/editorial/category-cold-plunge.png',
    '/images/editorial/category-organizers.png',
    '/images/editorial/guide-contrast-therapy.png',
  ]) {
    assert.match(source, new RegExp(asset.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});

test('home editorial images use Next.js image optimization', async () => {
  const source = await readFile(new URL('../src/app/page.tsx', import.meta.url), 'utf8');

  assert.match(source, /import Image from 'next\/image';/);
  assert.doesNotMatch(source, /<img\b/);
  assert.match(source, /priority/);
  assert.match(
    source,
    /hero-lakeside-recovery\.png"[\s\S]{0,500}sizes="\(max-width: 1023px\) 100vw, 50vw"/,
  );
});

test('payment badges use the shared SVG brand-icon library', async () => {
  const source = await readFile(new URL('../src/components/payment/PaymentIcons.tsx', import.meta.url), 'utf8');

  assert.match(source, /from '@fortawesome\/free-brands-svg-icons'/);
});

test('header separates category browsing from account access', async () => {
  const source = await readFile(new URL('../src/components/layout/Header.tsx', import.meta.url), 'utf8');

  assert.match(source, />Categories</);
  assert.match(source, /href="\/auth\/login"/);
  assert.match(source, /href="\/auth\/register"/);
});

test('checkout provides card-entry fields and completes the local payment simulation without notices', async () => {
  const source = await readFile(new URL('../src/app/checkout/page.tsx', import.meta.url), 'utf8');

  assert.match(source, /Payment Method/);
  assert.match(source, /Credit or Debit Card/);
  assert.match(source, /data-testid="secure-card-entry"/);
  assert.match(source, /placeholder="1234 1234 1234 1234"/);
  assert.match(source, /placeholder="MM \/ YY"/);
  assert.match(source, /placeholder="CVC"/);
  assert.match(source, /autoComplete="cc-number"/);
  assert.match(source, /autoComplete="cc-exp"/);
  assert.match(source, /autoComplete="cc-csc"/);
  assert.doesNotMatch(source, /Local demo only/);
  assert.doesNotMatch(source, /Payment processing has not been configured yet/);
  assert.match(source, /clearCart\(\);\s*router\.push\('\/checkout\/confirmation'\)/);
});

test('product routes await Next.js dynamic params before looking up a product', async () => {
  const source = await readFile(new URL('../src/app/product/[slug]/page.tsx', import.meta.url), 'utf8');

  assert.match(source, /params: Promise<\{ slug: string \}>/);
  assert.match(source, /const \{ slug \} = await params;/);
});

test('category routes await Next.js dynamic params before looking up a category', async () => {
  const source = await readFile(new URL('../src/app/shop/[category]/page.tsx', import.meta.url), 'utf8');

  assert.match(source, /params: Promise<\{ category: string \}>/);
  assert.match(source, /const \{ category \} = await params;/);
});

test('catalog excludes the unverified mini dial thermometer', async () => {
  const products = await readFile(new URL('../src/lib/data/products.ts', import.meta.url), 'utf8');

  assert.doesNotMatch(products, /sauna-thermometer-mini-dial/);
});

test('SaunaSpace Wash Cloth remains an image-backed $4.99 entry product', async () => {
  const source = await readFile(new URL('../src/lib/data/products.ts', import.meta.url), 'utf8');
  const products = JSON.parse(source.match(/export const products: Product\[\] = (\[[\s\S]*\]);/)[1]);
  const product = products.find(({ slug }) => slug === 'saunaspace-wash-cloth');

  assert.equal(product?.price, 4.99);
  assert.ok(product?.images.length >= 2);
});

test('home product-count claim reflects the remaining catalog', async () => {
  const source = await readFile(new URL('../src/app/page.tsx', import.meta.url), 'utf8');

  assert.match(source, /num: '72\+'/);
});

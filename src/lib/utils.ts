export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getProductsByCategory(categorySlug: string, products: import('./types').Product[]) {
  return products.filter((p) => p.category === categorySlug);
}

export function getProductBySlug(slug: string, products: import('./types').Product[]) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(products: import('./types').Product[], count = 8) {
  return products.slice(0, count);
}

export function getCategoryBySlug(slug: string, categories: import('./types').ProductCategory[]) {
  return categories.find((c) => c.slug === slug);
}

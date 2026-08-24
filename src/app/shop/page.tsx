import { Suspense } from 'react';
import Link from 'next/link';
import { products, productCategories } from '@/lib/data/products';
import ProductCard from '@/components/product/ProductCard';
import { FadeIn } from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shop All Products',
  description: 'Browse our full collection of sauna and cold plunge accessories.',
};

export default function ShopPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <FadeIn>
        <div className="mb-12 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-4">
            All Products
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            {products.length} premium products across {productCategories.length} categories.
          </p>
        </div>
      </FadeIn>

      <div className="flex flex-wrap gap-3 justify-center mb-12">
        <Link href="/shop" className="px-5 py-2.5 rounded-full bg-[var(--color-primary)] text-white text-sm font-medium">
          All
        </Link>
        {productCategories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop/${cat.slug}`}
            className="px-5 py-2.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] transition-colors"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Suspense fallback={<div className="col-span-full h-96" />}>
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </Suspense>
      </div>
    </div>
  );
}

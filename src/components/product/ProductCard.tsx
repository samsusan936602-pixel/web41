'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/lib/store';
import { useToast } from '@/components/ui/ToastProvider';

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addItem, openCart } = useCartStore();
  const { showToast } = useToast();

  const availableVariant = product.variants.find((v) => v.available) || product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      price: parseFloat(availableVariant.price),
      image: product.images[0],
      variantId: availableVariant.id,
      variantTitle: availableVariant.title,
      quantity: 1,
    });
    showToast(`${product.title} added to cart`);
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="group"
    >
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--color-background)] mb-4 shadow-warm">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={product.title}
              fill
              className="object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          )}
          {product.price <= 6 && (
            <span className="absolute top-3 left-3 bg-[var(--color-accent)] text-white text-xs font-bold px-3 py-1 rounded-full">
              Deal
            </span>
          )}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-3 right-3 bg-white text-[var(--color-primary)] text-xs font-semibold px-4 py-2 rounded-full shadow-warm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-[var(--color-primary)] hover:text-white"
          >
            Quick Add
          </button>
        </div>
        <div>
          <p className="text-xs text-[var(--color-text-secondary)] mb-1">{product.productType}</p>
          <h3 className="text-sm font-medium leading-snug mb-1 line-clamp-2 group-hover:text-[var(--color-accent)] transition-colors">
            {product.title}
          </h3>
          <p className="text-sm font-bold text-[var(--color-primary)]">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </motion.div>
  );
}

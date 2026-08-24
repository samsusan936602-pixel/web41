'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Minus, Plus, ShoppingBag, Truck, RefreshCw, ShieldCheck } from 'lucide-react';
import type { Product, ProductCategory } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/lib/store';
import { useToast } from '@/components/ui/ToastProvider';
import ProductCard from './ProductCard';

export default function ProductDetail({
  product,
  category,
  related,
}: {
  product: Product;
  category?: ProductCategory;
  related: Product[];
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants.find((v) => v.available) || product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const { addItem, openCart } = useCartStore();
  const { showToast } = useToast();

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      price: parseFloat(selectedVariant.price),
      image: product.images[0],
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      quantity,
    });
    showToast(`${product.title} added to cart`);
    openCart();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] mb-8">
        <Link href="/" className="hover:text-[var(--color-accent)]">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/shop" className="hover:text-[var(--color-accent)]">Shop</Link>
        {category && (
          <>
            <ChevronRight className="w-4 h-4" />
            <Link href={`/shop/${category.slug}`} className="hover:text-[var(--color-accent)]">{category.name}</Link>
          </>
        )}
        <ChevronRight className="w-4 h-4" />
        <span className="text-[var(--color-text)] truncate">{product.title}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative aspect-square rounded-2xl overflow-hidden bg-[var(--color-background)] shadow-warm mb-4"
          >
            <Image
              src={product.images[selectedImage]}
              alt={product.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    i === selectedImage ? 'border-[var(--color-primary)]' : 'border-transparent'
                  }`}
                >
                  <Image src={img} alt={`${product.title} ${i + 1}`} fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm text-[var(--color-text-secondary)] mb-2">{product.productType}</p>
          <h1 className="text-3xl lg:text-4xl font-bold text-[var(--color-text)] mb-4">{product.title}</h1>
          <p className="text-2xl font-bold text-[var(--color-primary)] mb-6">{formatPrice(parseFloat(selectedVariant.price))}</p>

          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">{product.description}</p>

          <div className="mb-6">
            <p className="text-sm font-semibold text-[var(--color-text)] mb-3">Variant</p>
            <div className="flex flex-wrap gap-3">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariant(v)}
                  disabled={!v.available}
                  className={`px-5 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                    !v.available
                      ? 'border-[var(--color-border)] text-[var(--color-text-secondary)] opacity-50 cursor-not-allowed'
                      : v.id === selectedVariant.id
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                      : 'border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  {v.title}
                  {!v.available && <span className="ml-2 text-xs">(Sold Out)</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm font-semibold text-[var(--color-text)] mb-3">Quantity</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center border-2 border-[var(--color-border)] rounded-xl">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-3 hover:bg-[var(--color-background)] rounded-l-xl" aria-label="Decrease">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="p-3 hover:bg-[var(--color-background)] rounded-r-xl" aria-label="Increase">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!selectedVariant.available}
            className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 mb-6"
          >
            <ShoppingBag className="w-5 h-5" />
            {selectedVariant.available ? 'Add to Cart' : 'Sold Out'}
          </button>

          <div className="grid grid-cols-3 gap-4 py-6 border-t border-[var(--color-border)]">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="w-5 h-5 text-[var(--color-primary)]" />
              <p className="text-xs text-[var(--color-text-secondary)]">Free shipping over $75</p>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RefreshCw className="w-5 h-5 text-[var(--color-primary)]" />
              <p className="text-xs text-[var(--color-text-secondary)]">7-day returns</p>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[var(--color-primary)]" />
              <p className="text-xs text-[var(--color-text-secondary)]">Quality guaranteed</p>
            </div>
          </div>

          <div className="bg-[var(--color-background)] rounded-2xl p-5 mt-6">
            <p className="text-xs text-[var(--color-text-secondary)]">
              <strong className="text-[var(--color-text)]">Vendor:</strong> {product.vendor}
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-[var(--color-text)] mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

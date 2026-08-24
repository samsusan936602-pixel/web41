'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore, useCartTotal } from '@/lib/store';
import { useToast } from '@/components/ui/ToastProvider';
import { formatPrice } from '@/lib/utils';
import { siteConfig } from '@/config/site';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();
  const total = useCartTotal();
  const { showToast } = useToast();

  const freeShippingThreshold = siteConfig.freeShippingThreshold;
  const remaining = Math.max(0, freeShippingThreshold - total);
  const progress = Math.min(100, (total / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 z-[70]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[var(--color-surface)] z-[80] flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-[var(--color-border)]">
              <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button onClick={closeCart} aria-label="Close cart" className="p-2 hover:text-[var(--color-accent)] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {remaining > 0 && items.length > 0 && (
              <div className="px-6 py-3 bg-[var(--color-background)]">
                <p className="text-xs text-[var(--color-text-secondary)] mb-2">
                  Add {formatPrice(remaining)} more for FREE shipping
                </p>
                <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full gradient-accent rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            )}

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 gap-4">
                <ShoppingBag className="w-16 h-16 text-[var(--color-border)]" />
                <p className="text-[var(--color-text-secondary)]">Your cart is empty</p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="flex gap-4">
                      <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden bg-[var(--color-background)]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" sizes="80px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${item.slug}`} onClick={closeCart} className="text-sm font-medium hover:text-[var(--color-accent)] line-clamp-2">
                          {item.title}
                        </Link>
                        <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{item.variantTitle}</p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                              className="w-7 h-7 rounded-lg border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-background)] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                              className="w-7 h-7 rounded-lg border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-background)] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</span>
                            <button
                              onClick={() => { removeItem(item.productId, item.variantId); showToast('Item removed', 'info'); }}
                              className="text-[var(--color-text-secondary)] hover:text-[var(--color-error)] transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 border-t border-[var(--color-border)] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--color-text-secondary)]">Subtotal</span>
                    <span className="text-lg font-bold">{formatPrice(total)}</span>
                  </div>
                  <p className="text-xs text-[var(--color-text-secondary)]">Shipping and taxes calculated at checkout.</p>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="block w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white text-center text-sm font-semibold py-3.5 rounded-xl transition-colors"
                  >
                    Checkout
                  </Link>
                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="block w-full text-center text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
                  >
                    View Full Cart
                  </Link>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

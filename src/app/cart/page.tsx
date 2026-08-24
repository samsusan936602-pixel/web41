'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore, useCartTotal } from '@/lib/store';
import { useToast } from '@/components/ui/ToastProvider';
import { formatPrice } from '@/lib/utils';
import { siteConfig } from '@/config/site';
import { FadeIn } from '@/components/animations/FadeIn';
import { PaymentIconsGroup } from '@/components/payment/PaymentIcons';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const total = useCartTotal();
  const { showToast } = useToast();

  const freeShippingThreshold = siteConfig.freeShippingThreshold;
  const remaining = Math.max(0, freeShippingThreshold - total);
  const progress = Math.min(100, (total / freeShippingThreshold) * 100);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <ShoppingBag className="w-20 h-20 text-[var(--color-border)] mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-[var(--color-text)] mb-4">Your Cart is Empty</h1>
        <p className="text-[var(--color-text-secondary)] mb-8">Discover premium wellness accessories for your home.</p>
        <Link href="/shop" className="inline-block bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold px-8 py-4 rounded-xl transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <FadeIn>
        <h1 className="text-4xl font-bold text-[var(--color-text)] mb-8">Shopping Cart</h1>
      </FadeIn>

      {remaining > 0 && (
        <div className="mb-8 bg-[var(--color-surface)] rounded-2xl p-5 shadow-warm">
          <p className="text-sm text-[var(--color-text-secondary)] mb-2">
            Add {formatPrice(remaining)} more for FREE shipping
          </p>
          <div className="h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
            <div className="h-full gradient-accent rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 bg-[var(--color-surface)] rounded-2xl p-5 shadow-warm">
              <Link href={`/product/${item.slug}`} className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-[var(--color-background)]">
                <Image src={item.image} alt={item.title} fill className="object-cover" sizes="96px" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/product/${item.slug}`} className="text-sm font-medium hover:text-[var(--color-accent)] line-clamp-2">
                  {item.title}
                </Link>
                <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">{item.variantTitle}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="w-8 h-8 rounded-lg border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-background)]" aria-label="Decrease">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="w-8 h-8 rounded-lg border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-background)]" aria-label="Increase">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold">{formatPrice(item.price * item.quantity)}</span>
                    <button onClick={() => { removeItem(item.productId, item.variantId); showToast('Item removed', 'info'); }} className="text-[var(--color-text-secondary)] hover:text-[var(--color-error)]" aria-label="Remove">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <button onClick={() => { clearCart(); showToast('Cart cleared', 'info'); }} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-error)] transition-colors">
            Clear Cart
          </button>
        </div>

        <div className="bg-[var(--color-surface)] rounded-2xl p-6 shadow-warm h-fit lg:sticky lg:top-24">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Subtotal</span>
              <span className="font-medium">{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Shipping</span>
              <span className="font-medium">{total >= freeShippingThreshold ? 'Free' : 'Calculated at checkout'}</span>
            </div>
          </div>
          <div className="border-t border-[var(--color-border)] pt-4 mb-6">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold text-lg">{formatPrice(total)}</span>
            </div>
          </div>
          <Link href="/checkout" className="block w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white text-center font-semibold py-4 rounded-xl transition-colors mb-4">
            Proceed to Checkout
          </Link>
          <Link href="/shop" className="block w-full text-center text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]">
            Continue Shopping
          </Link>
          <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
            <PaymentIconsGroup />
          </div>
        </div>
      </div>
    </div>
  );
}

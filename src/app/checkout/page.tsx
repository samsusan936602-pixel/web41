'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';
import { useCartStore, useCartTotal } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { siteConfig } from '@/config/site';
import { PaymentIconsGroup } from '@/components/payment/PaymentIcons';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const total = useCartTotal();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', address: '', apartment: '', city: '', state: '', zip: '', country: 'United States', phone: '',
  });

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <Link href="/shop" className="inline-block bg-[var(--color-primary)] text-white font-semibold px-8 py-4 rounded-xl">Start Shopping</Link>
      </div>
    );
  }

  const shipping = total >= siteConfig.freeShippingThreshold ? 0 : 7.99;
  const tax = total * 0.08;
  const grandTotal = total + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) { setStep(step + 1); return; }
    clearCart();
    router.push('/checkout/confirmation');
  };

  const updateForm = (key: string, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  const inputClass = "w-full px-4 py-3 rounded-xl border border-[var(--color-border)] bg-white focus:outline-none focus:border-[var(--color-primary)] transition-colors";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${s <= step ? 'bg-[var(--color-primary)] text-white' : 'bg-[var(--color-border)] text-[var(--color-text-secondary)]'}`}>
              {s < step ? <Check className="w-4 h-4" /> : s}
            </div>
            <span className={`text-sm ${s <= step ? 'text-[var(--color-text)] font-medium' : 'text-[var(--color-text-secondary)]'}`}>
              {s === 1 ? 'Contact' : s === 2 ? 'Address' : s === 3 ? 'Payment' : 'Review'}
            </span>
            {s < 4 && <ChevronRight className="w-4 h-4 text-[var(--color-text-secondary)]" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <h2 className="text-xl font-bold">Contact Information</h2>
                <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => updateForm('email', e.target.value)} className={inputClass} />
                <input required type="tel" placeholder="Phone number" value={form.phone} onChange={(e) => updateForm('phone', e.target.value)} className={inputClass} />
                <button type="submit" className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold py-3.5 rounded-xl transition-colors">Continue to Shipping</button>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <h2 className="text-xl font-bold">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="First name" value={form.firstName} onChange={(e) => updateForm('firstName', e.target.value)} className={inputClass} />
                  <input required placeholder="Last name" value={form.lastName} onChange={(e) => updateForm('lastName', e.target.value)} className={inputClass} />
                </div>
                <input required placeholder="Address" value={form.address} onChange={(e) => updateForm('address', e.target.value)} className={inputClass} />
                <input placeholder="Apartment, suite, etc. (optional)" value={form.apartment} onChange={(e) => updateForm('apartment', e.target.value)} className={inputClass} />
                <div className="grid grid-cols-3 gap-4">
                  <input required placeholder="City" value={form.city} onChange={(e) => updateForm('city', e.target.value)} className={inputClass} />
                  <input required placeholder="State" value={form.state} onChange={(e) => updateForm('state', e.target.value)} className={inputClass} />
                  <input required placeholder="ZIP" value={form.zip} onChange={(e) => updateForm('zip', e.target.value)} className={inputClass} />
                </div>
                <select value={form.country} onChange={(e) => updateForm('country', e.target.value)} className={inputClass}>
                  <option>United States</option>
                  <option>Canada</option>
                </select>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="px-6 py-3.5 rounded-xl border border-[var(--color-border)] font-semibold text-[var(--color-text)] hover:bg-[var(--color-background)]">Back</button>
                  <button type="submit" className="flex-1 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold py-3.5 rounded-xl transition-colors">Continue to Payment</button>
                </div>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <h2 className="text-xl font-bold">Payment Method</h2>
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-[var(--color-text)]">Credit or Debit Card</p>
                      <p className="mt-1 text-sm text-[var(--color-text-secondary)]">Visa, Mastercard, American Express, Discover</p>
                    </div>
                    <PaymentIconsGroup />
                  </div>
                  <div data-testid="secure-card-entry" className="mt-5 rounded-xl border border-dashed border-[var(--color-border)] bg-white p-4">
                    <div className="space-y-3">
                      <input required autoComplete="cc-name" placeholder="Name on card" className={inputClass} />
                      <input required inputMode="numeric" autoComplete="cc-number" maxLength={19} placeholder="1234 1234 1234 1234" className={inputClass} />
                      <div className="grid grid-cols-2 gap-3">
                        <input required inputMode="numeric" autoComplete="cc-exp" maxLength={5} placeholder="MM / YY" className={inputClass} />
                        <input required inputMode="numeric" autoComplete="cc-csc" maxLength={4} placeholder="CVC" className={inputClass} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(2)} className="px-6 py-3.5 rounded-xl border border-[var(--color-border)] font-semibold text-[var(--color-text)] hover:bg-[var(--color-background)]">Back</button>
                  <button type="submit" className="flex-1 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold py-3.5 rounded-xl transition-colors">Continue to Review</button>
                </div>
              </motion.div>
            )}
            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                <h2 className="text-xl font-bold">Review Your Order</h2>
                <div className="bg-[var(--color-background)] rounded-2xl p-5 space-y-2">
                  <p className="text-sm"><strong>Email:</strong> {form.email || '—'}</p>
                  <p className="text-sm"><strong>Name:</strong> {form.firstName || '—'} {form.lastName}</p>
                  <p className="text-sm"><strong>Address:</strong> {form.address || '—'}, {form.apartment && form.apartment + ', '}{form.city}, {form.state} {form.zip}</p>
                  <p className="text-sm"><strong>Phone:</strong> {form.phone || '—'}</p>
                </div>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm">
                      <span>{item.title} ({item.variantTitle}) × {item.quantity}</span>
                      <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(3)} className="px-6 py-3.5 rounded-xl border border-[var(--color-border)] font-semibold text-[var(--color-text)] hover:bg-[var(--color-background)]">Back</button>
                  <button type="submit" className="flex-1 bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white font-semibold py-3.5 rounded-xl transition-colors">Pay Securely</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <div className="bg-[var(--color-surface)] rounded-2xl p-6 shadow-warm h-fit lg:sticky lg:top-24">
          <h2 className="text-lg font-bold mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Subtotal</span>
              <span className="font-medium">{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Shipping</span>
              <span className="font-medium">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[var(--color-text-secondary)]">Tax (est.)</span>
              <span className="font-medium">{formatPrice(tax)}</span>
            </div>
          </div>
          <div className="border-t border-[var(--color-border)] pt-4 mb-6">
            <div className="flex justify-between">
              <span className="font-bold">Total</span>
              <span className="font-bold text-lg">{formatPrice(grandTotal)}</span>
            </div>
          </div>
          <PaymentIconsGroup />
          <p className="text-xs text-[var(--color-text-secondary)] mt-4">
            Secure checkout. Your payment information is encrypted.
          </p>
        </div>
      </div>
    </div>
  );
}

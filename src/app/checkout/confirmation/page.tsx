import Link from 'next/link';
import { Check } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Order Confirmed',
};

export default function ConfirmationPage() {
  const orderNumber = 'SVL-PENDING';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <div className="w-20 h-20 rounded-full bg-[var(--color-primary)] flex items-center justify-center mx-auto mb-6">
        <Check className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-4xl font-bold text-[var(--color-text)] mb-4">Order Confirmed!</h1>
      <p className="text-lg text-[var(--color-text-secondary)] mb-2">
        Thank you for your purchase.
      </p>
      <p className="text-sm text-[var(--color-text-secondary)] mb-8">
        Your order number is <strong className="text-[var(--color-text)]">{orderNumber}</strong>
      </p>
      <div className="bg-[var(--color-surface)] rounded-2xl p-6 shadow-warm mb-8 text-left">
        <h2 className="text-lg font-bold mb-4">What happens next?</h2>
        <ol className="space-y-3 text-sm text-[var(--color-text-secondary)]">
          <li className="flex gap-3"><span className="font-bold text-[var(--color-primary)]">1.</span> You will receive a confirmation email shortly.</li>
          <li className="flex gap-3"><span className="font-bold text-[var(--color-primary)]">2.</span> Your order will be processed within 1-2 business days.</li>
          <li className="flex gap-3"><span className="font-bold text-[var(--color-primary)]">3.</span> You will receive tracking information once your order ships.</li>
        </ol>
      </div>
      <Link href="/shop" className="inline-block bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold px-8 py-4 rounded-xl transition-colors">
        Continue Shopping
      </Link>
    </div>
  );
}

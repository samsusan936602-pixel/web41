import { FadeIn } from '@/components/animations/FadeIn';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about our products and policies.',
};

const faqs = [
  { q: 'What is your return policy?', a: 'We offer a 7-day return window from the date of delivery. Items must be unused and in original packaging. See our Returns Policy for full details.' },
  { q: 'How long does shipping take?', a: 'Orders are processed within 1-2 business days. Standard shipping takes 3-7 business days within the United States. Expedited options are available at checkout.' },
  { q: 'Do you offer free shipping?', a: 'Yes, free standard shipping is available on all orders over $75 within the contiguous United States.' },
  { q: 'What is your warranty policy?', a: 'Electronic products carry a 1-year warranty. Non-electronic products carry a 90-day warranty. See our Warranty Policy for details.' },
  { q: 'How do I track my order?', a: 'Once your order ships, you will receive an email with tracking information. You can track your package directly from that link.' },
  { q: 'Can I cancel or modify my order?', a: 'Orders can be cancelled or modified within 1 hour of placing them. Contact us immediately at support@sovla.com if you need to make changes.' },
  { q: 'Do you ship internationally?', a: 'Currently, we only ship within the United States and Canada. We are working on expanding to more regions.' },
  { q: 'Are your products covered by warranty?', a: 'Yes, all products come with either a 90-day (non-electronic) or 1-year (electronic) warranty against manufacturing defects.' },
  { q: 'How do I contact customer support?', a: 'You can reach us by email at support@sovla.com or by phone at +1 (302) 555-0142, Monday through Friday, 9am-5pm EST.' },
  { q: 'What payment methods do you accept?', a: 'We accept Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, and Google Pay.' },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <FadeIn>
        <h1 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-4 text-center">Frequently Asked Questions</h1>
        <p className="text-lg text-[var(--color-text-secondary)] mb-12 text-center">Everything you need to know about our products and policies.</p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-[var(--color-surface)] rounded-2xl p-5 shadow-warm cursor-pointer">
              <summary className="flex items-center justify-between font-medium text-[var(--color-text)] list-none">
                {faq.q}
                <span className="text-[var(--color-accent)] transition-transform group-open:rotate-45 text-xl">+</span>
              </summary>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)] leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

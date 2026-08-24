import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Returns Policy', description: '7-day return window, non-returnable items, and return instructions.' };

export default function ReturnsPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Returns Policy</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">7-Day Return Window</h2>
        <p>We want you to love your purchase. If you are not completely satisfied, we accept returns within <strong>7 days of delivery</strong>. Items must be unused, unwashed, and in their original packaging with all tags attached. All returns require a Return Authorization (RA) number.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">How to Initiate a Return</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Email <a href={`mailto:${siteConfig.company.email}`} className="text-[var(--color-accent)]">{siteConfig.company.email}</a> with your order number and the reason for your return.</li>
          <li>We will review your request and, if eligible, send you a Return Authorization (RA) number and the return shipping address within 1-2 business days.</li>
          <li>Package the item(s) securely in their original packaging, with the RA number clearly marked on the outside of the package.</li>
          <li>Ship the package using a trackable shipping method within 3 days of receiving your RA number.</li>
          <li>Once we receive and inspect your return, we will process your refund within 3-5 business days.</li>
        </ol>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Return Shipping Costs</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Defective, damaged, or incorrect items:</strong> We cover return shipping costs.</li>
          <li><strong>Buyer&apos;s remorse or changed mind:</strong> The customer is responsible for return shipping costs.</li>
          <li>Original shipping charges are non-refundable.</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Non-Returnable Items</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Items that have been used, washed, or worn</li>
          <li>Items without original packaging or with missing tags</li>
          <li>Clearance, final sale, or discounted items marked as non-returnable</li>
          <li>Gift cards and e-gift cards</li>
          <li>Personal care and hygiene items</li>
          <li>Custom or personalized items</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Damaged or Defective Items</h2>
        <p>If you receive a damaged or defective item, please contact us within <strong>48 hours of delivery</strong> with your order number and photos of the damage. We will arrange a free replacement or full refund, including return shipping if applicable.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Exchanges</h2>
        <p>We do not offer direct exchanges. If you need a different size, color, or variant, please return the original item for a refund and place a new order for the desired item.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Refund Processing</h2>
        <p>Once we receive and inspect your return, your refund will be processed within 3-5 business days to your original payment method. Please see our <a href="/policies/refund" className="text-[var(--color-accent)]">Refund Policy</a> for more details.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />{siteConfig.company.country}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}

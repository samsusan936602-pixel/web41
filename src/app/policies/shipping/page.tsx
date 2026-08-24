import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Shipping Policy', description: 'Shipping rates, processing times, and delivery information.' };

export default function ShippingPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Shipping Policy</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Order Processing</h2>
        <p>All orders are processed within 1-2 business days after payment confirmation. Orders placed on weekends or U.S. federal holidays will be processed on the next business day. You will receive a confirmation email with your order number once your order has been processed.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Shipping Rates &amp; Delivery Times</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--color-border)] rounded-xl overflow-hidden">
            <thead className="bg-[var(--color-background)]">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)]">Shipping Method</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)]">Estimated Delivery</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)]">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              <tr><td className="px-4 py-3">Standard Shipping (Contiguous US)</td><td className="px-4 py-3">3-7 business days</td><td className="px-4 py-3">Free over ${siteConfig.freeShippingThreshold}, otherwise $7.99</td></tr>
              <tr><td className="px-4 py-3">Expedited Shipping</td><td className="px-4 py-3">2-3 business days</td><td className="px-4 py-3">$14.99</td></tr>
              <tr><td className="px-4 py-3">Overnight Shipping</td><td className="px-4 py-3">1 business day</td><td className="px-4 py-3">$29.99</td></tr>
              <tr><td className="px-4 py-3">Alaska &amp; Hawaii</td><td className="px-4 py-3">7-14 business days</td><td className="px-4 py-3">$24.99</td></tr>
              <tr><td className="px-4 py-3">Canada</td><td className="px-4 py-3">7-14 business days</td><td className="px-4 py-3">$19.99</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm">Business days are Monday through Friday, excluding U.S. federal holidays.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Order Tracking</h2>
        <p>Once your order ships, you will receive an email containing a tracking number and a link to track your package. You can also track your order by logging into your account. If you have not received tracking information within 3 business days of your order, please contact us at {siteConfig.company.email}.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Shipping Restrictions</h2>
        <p>We currently ship to the 50 United States, U.S. territories, and Canada. We do not ship to PO boxes for expedited or overnight shipping. Some items may have additional shipping restrictions based on size or weight — these will be noted on the product page.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">International Shipping (Canada)</h2>
        <p>Canadian orders may be subject to customs duties, taxes, and brokerage fees imposed by the Canadian government. These charges are the responsibility of the recipient and are not included in our shipping charges.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Lost, Stolen, or Damaged Packages</h2>
        <p>If your package is lost, stolen, or arrives damaged, please contact us at {siteConfig.company.email} within 48 hours of the expected delivery date. We will file a claim with the carrier and work to resolve the issue promptly. For stolen packages, please also file a report with your local law enforcement and provide us with the case number.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Incorrect Address</h2>
        <p>Please verify your shipping address before placing your order. If an incorrect address is provided and the package is returned to us, you will be responsible for the cost of reshipping. If the package is delivered to an incorrect address and cannot be recovered, we are not responsible for replacing the order.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Order Changes &amp; Cancellations</h2>
        <p>Orders can be modified or cancelled within 1 hour of placement. After 1 hour, the order enters processing and cannot be changed. Please contact us immediately at {siteConfig.company.email} if you need to make changes.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />{siteConfig.company.country}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}

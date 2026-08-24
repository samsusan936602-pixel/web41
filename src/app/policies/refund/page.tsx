import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Refund Policy', description: 'Refund eligibility, processing timelines, and partial refunds.' };

export default function RefundPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Refund Eligibility</h2>
        <p>Refunds are issued for items that meet the criteria outlined in our <a href="/policies/returns" className="text-[var(--color-accent)]">Returns Policy</a>. To be eligible for a refund, items must be returned within the 7-day return window and received in unused, original condition with all packaging and tags intact.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Refund Process</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>We receive and inspect the returned item within 1-2 business days of arrival at our facility.</li>
          <li>If the return is approved, a refund is initiated to your original payment method within <strong>3-5 business days</strong>.</li>
          <li>Your bank or credit card company may take an additional <strong>3-10 business days</strong> to post the refund to your account.</li>
          <li>You will receive an email notification once the refund has been processed.</li>
        </ol>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Refund Amount</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Full refund:</strong> Issued for unused items returned in original condition within the 7-day window. Original shipping charges are non-refundable.</li>
          <li><strong>Partial refund:</strong> May be issued for items with missing parts, damaged packaging, or signs of use. We will communicate any partial refund decisions before processing.</li>
          <li><strong>No refund:</strong> Items returned outside the 7-day window, or that do not meet return criteria, are not eligible for a refund.</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Order Cancellations</h2>
        <p>Orders can be cancelled within <strong>1 hour of placement</strong> for a full refund, including shipping. After 1 hour, the order enters processing and cannot be cancelled. You may still return the order upon delivery subject to our Returns Policy.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Late or Missing Refunds</h2>
        <p>If you have not received your refund after 10 business days, please take the following steps:</p>
        <ol className="list-decimal pl-6 space-y-1">
          <li>Check your bank account or credit card statement again.</li>
          <li>Contact your bank or credit card company — processing times vary.</li>
          <li>Contact us at {siteConfig.company.email} with your order number and we will investigate.</li>
        </ol>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />{siteConfig.company.country}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}

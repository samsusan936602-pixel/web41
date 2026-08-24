import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Warranty Policy', description: 'Warranty coverage for electronic and non-electronic products.' };

export default function WarrantyPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Warranty Policy</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        <p>{siteConfig.company.legalName} warrants that our products are free from manufacturing defects in materials and workmanship under normal use. This warranty is extended only to the original purchaser of the product.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Warranty Periods</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-[var(--color-border)] rounded-xl overflow-hidden">
            <thead className="bg-[var(--color-background)]">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)]">Product Type</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)]">Warranty Period</th>
                <th className="px-4 py-3 text-left font-semibold text-[var(--color-text)]">Examples</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              <tr><td className="px-4 py-3">Electronic Products</td><td className="px-4 py-3 font-semibold">1 Year</td><td className="px-4 py-3">Thermometers, hygrometers with electronic components, LED sauna lights</td></tr>
              <tr><td className="px-4 py-3">Non-Electronic Products</td><td className="px-4 py-3 font-semibold">90 Days</td><td className="px-4 py-3">Towels, pillows, buckets, ladles, mats, organizers, racks, headrests</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm">The warranty period begins on the date of purchase as shown on your order confirmation.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">What This Warranty Covers</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Manufacturing defects in materials</li>
          <li>Defects in workmanship or construction</li>
          <li>Product failure under normal and intended use conditions</li>
          <li>Structural defects that affect product function</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">What This Warranty Does Not Cover</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Damage from misuse, abuse, negligence, or accident</li>
          <li>Normal wear and tear, including fading, pilling, or softening of fabrics</li>
          <li>Damage from improper cleaning, maintenance, or storage</li>
          <li>Cosmetic damage that does not affect product functionality (scratches, dents, color variation)</li>
          <li>Products modified, altered, or repaired by unauthorized parties</li>
          <li>Damage from exposure to extreme conditions beyond normal sauna/plunge use</li>
          <li>Damage from use of harsh chemicals or abrasive cleaners</li>
          <li>Products purchased from unauthorized sellers or second-hand sources</li>
          <li>Consequential, incidental, or indirect damages</li>
        </ul>

        <h2 className="text-xl font-bold text-[var(--color-text)]">How to File a Warranty Claim</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>Contact <a href={`mailto:${siteConfig.company.email}`} className="text-[var(--color-accent)]">{siteConfig.company.email}</a> with the subject line &quot;Warranty Claim.&quot;</li>
          <li>Provide your order number, product name, and a detailed description of the defect.</li>
          <li>Attach clear photos or a short video showing the defect.</li>
          <li>Include proof of purchase (order confirmation or receipt).</li>
          <li>We will review your claim within <strong>3-5 business days</strong> and respond with next steps.</li>
        </ol>
        <p>If the claim is approved, we will provide a prepaid return shipping label. Once we receive the defective product, we will ship a replacement or issue a refund at our discretion.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Remedies</h2>
        <p>At our sole discretion, we will either:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Repair the defective product</li>
          <li>Replace the defective product with the same or a comparable product</li>
          <li>Issue a full or partial refund of the purchase price</li>
        </ul>
        <p>This is your exclusive remedy under this warranty. Any replacement product assumes the remaining warranty period of the original product, or 30 days from the replacement date, whichever is longer.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Implied Warranties</h2>
        <p>To the extent permitted by law, any implied warranties (including merchantability and fitness for a particular purpose) are limited in duration to the duration of the express warranty above. Some states do not allow limitations on implied warranties, so this limitation may not apply to you.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Consumer Rights</h2>
        <p>This warranty gives you specific legal rights, and you may also have other rights that vary from state to state. This warranty does not exclude or limit any non-excludable consumer rights under applicable law.</p>

        <h2 className="text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />{siteConfig.company.country}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}

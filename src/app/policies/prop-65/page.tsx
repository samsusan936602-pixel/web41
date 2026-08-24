import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Prop 65 Warning', description: 'California Proposition 65 warning.' };

export default function Prop65Page() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Proposition 65 Warning</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4">
          <p className="font-bold text-yellow-800">WARNING</p>
          <p className="text-yellow-800 text-sm">This product can expose you to chemicals known to the State of California to cause cancer and birth defects or other reproductive harm. For more information, visit www.P65Warnings.ca.gov.</p>
        </div>
        <h2 className="text-xl font-bold text-[var(--color-text)]">About Proposition 65</h2>
        <p>California&apos;s Proposition 65 (formally known as the Safe Drinking Water and Toxic Enforcement Act of 1986) requires businesses to provide warnings to California residents about exposures to chemicals that cause cancer, birth defects, or other reproductive harm.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Chemicals of Concern</h2>
        <p>Some of our products may contain or be packaged with materials that include trace amounts of the following chemicals listed under Proposition 65:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Lead</li>
          <li>Cadmium</li>
          <li>Phthalates (DEHP, DBP, BBP)</li>
          <li>Bisphenol A (BPA)</li>
          <li>Wood dust</li>
          <li>Carbon monoxide (from sauna use)</li>
          <li>Formaldehyde (trace amounts in manufactured wood products)</li>
        </ul>
        <p>These chemicals may be present in trace amounts in product components, packaging materials, or manufacturing residues.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Our Commitment</h2>
        <p>We are committed to product safety and compliance. We work with our suppliers to minimize the presence of listed chemicals in our products. The Proposition 65 warning is provided out of an abundance of caution.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">More Information</h2>
        <p>For more information about Proposition 65, visit the California Office of Environmental Health Hazard Assessment at www.P65Warnings.ca.gov.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}

import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Accessibility Statement', description: 'WCAG 2.1 AA accessibility statement.' };

export default function AccessibilityPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Accessibility Statement</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        <p>{siteConfig.company.legalName} is committed to making our website accessible to everyone, including individuals with disabilities. We strive to ensure our website complies with the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Measures We Take</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>Use of semantic HTML for screen reader compatibility</li>
          <li>Keyboard navigation support throughout the website</li>
          <li>Alt text for all product images</li>
          <li>Sufficient color contrast ratios (minimum 4.5:1)</li>
          <li>Resizable text without loss of functionality</li>
          <li>Clear and consistent navigation structure</li>
          <li>Accessible forms with proper labels and error messages</li>
        </ul>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Conformance Status</h2>
        <p>We aim to conform to WCAG 2.1 Level AA. We continuously audit and improve our website to maintain and enhance accessibility. Third-party accessibility audits are conducted periodically.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Third-Party Content</h2>
        <p>Our website may include content from third parties (payment widgets, product images). While we strive to ensure all content is accessible, we cannot guarantee the accessibility of third-party content.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Feedback and Assistance</h2>
        <p>If you experience any difficulty accessing our website or have suggestions for improvement, please contact us:</p>
        <ul className="list-disc pl-6 space-y-1">
          <li>Email: {siteConfig.company.email}</li>
          <li>Phone: {siteConfig.company.phone}</li>
          <li>Mail: {siteConfig.company.legalName}, {siteConfig.company.address}, {siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}</li>
        </ul>
        <p>We will respond to accessibility feedback within 2 business days and work to resolve issues promptly.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Compatibility</h2>
        <p>Our website is designed to be compatible with major assistive technologies including JAWS, NVDA, VoiceOver, and TalkBack screen readers, as well as major browsers.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}

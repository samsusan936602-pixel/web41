import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Cookie Policy', description: 'How we use cookies on our website.' };

export default function CookiePolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
      <div className="prose prose-lg max-w-none text-[var(--color-text-secondary)] space-y-4">
        <p><strong>Effective Date:</strong> January 1, 2026</p>
        <p>{siteConfig.company.legalName} uses cookies and similar technologies to enhance your browsing experience on our website. This Cookie Policy explains what cookies are, how we use them, and your choices.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">What Are Cookies?</h2>
        <p>Cookies are small text files stored on your device when you visit a website. They help the website remember your actions and preferences over time.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Types of Cookies We Use</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li><strong>Essential Cookies:</strong> Required for the website to function (cart, checkout, login)</li>
          <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our website (Google Analytics)</li>
          <li><strong>Marketing Cookies:</strong> Used to display relevant advertisements (Facebook Pixel, Google Ads)</li>
          <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
        </ul>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Managing Cookies</h2>
        <p>You can control and delete cookies through your browser settings. Disabling essential cookies may affect website functionality. Our cookie banner allows you to accept or manage cookies upon your first visit.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Third-Party Cookies</h2>
        <p>We use third-party services (Google Analytics, payment processors) that may set their own cookies. These are governed by the respective third parties&apos; privacy policies.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Do Not Sell My Info</h2>
        <p>Under the CCPA, California residents have the right to opt-out of the sale of personal information. We do not sell your personal information. To exercise your rights, contact {siteConfig.company.email}.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Changes to This Policy</h2>
        <p>We may update this Cookie Policy periodically. Changes will be posted on this page with an updated effective date.</p>
        <h2 className="text-xl font-bold text-[var(--color-text)]">Contact</h2>
        <p>{siteConfig.company.legalName}<br />{siteConfig.company.address}<br />{siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />Email: {siteConfig.company.email}<br />Phone: {siteConfig.company.phone}</p>
      </div>
    </div>
  );
}

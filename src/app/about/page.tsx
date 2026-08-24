import { FadeIn } from '@/components/animations/FadeIn';
import { siteConfig } from '@/config/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Sövla — premium sauna and cold plunge accessories for home wellness.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <FadeIn>
        <span className="inline-block bg-[var(--color-background)] text-[var(--color-primary)] text-sm font-medium px-4 py-2 rounded-full mb-6">
          Our Story
        </span>
        <h1 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-6">
          Built for Recovery
        </h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
            Sövla was born from a simple idea: recovery shouldn&apos;t require a spa membership. We curate premium sauna and cold plunge accessories so you can build a wellness space in your own home — whether that&apos;s a corner of your garage, a spot in your basement, or a dedicated backyard retreat.
          </p>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
            Our journey began when our founders, frustrated by the lack of quality accessories for their home sauna and cold plunge setup, decided to source the best products themselves. What started as a personal quest turned into a mission: make premium wellness accessible to everyone.
          </p>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
            Every product we carry is selected for durability, comfort, and function. We test everything in our own sauna and plunge before adding it to our collection. No gimmicks, no overpriced gadgets — just the essentials that make your daily recovery ritual better.
          </p>
          <h2 className="text-2xl font-bold text-[var(--color-text)] mt-10 mb-4">Our Values</h2>
          <ul className="space-y-3 text-[var(--color-text-secondary)]">
            <li className="flex gap-3"><span className="text-[var(--color-accent)] font-bold">•</span> Quality over quantity — every product earns its place</li>
            <li className="flex gap-3"><span className="text-[var(--color-accent)] font-bold">•</span> Honest pricing — no inflated markups</li>
            <li className="flex gap-3"><span className="text-[var(--color-accent)] font-bold">•</span> Customer-first service — 7-day returns, real support</li>
            <li className="flex gap-3"><span className="text-[var(--color-accent)] font-bold">•</span> Wellness for all — accessible recovery at home</li>
          </ul>
          <h2 className="text-2xl font-bold text-[var(--color-text)] mt-10 mb-4">Company</h2>
          <p className="text-[var(--color-text-secondary)]">
            {siteConfig.company.legalName}<br />
            {siteConfig.company.address}<br />
            {siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />
            {siteConfig.company.country}<br />
            Email: {siteConfig.company.email}<br />
            Phone: {siteConfig.company.phone}
          </p>
        </div>
      </FadeIn>
    </div>
  );
}

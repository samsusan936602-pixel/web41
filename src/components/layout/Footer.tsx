import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { PaymentIconsGroup } from '@/components/payment/PaymentIcons';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-onyx)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              <span className="text-[var(--color-primary-light)]">Sö</span>
              <span className="text-[var(--color-accent)]">vla</span>
            </h3>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              {siteConfig.description}
            </p>
            <p className="text-sm text-white/40">
              {siteConfig.company.legalName}<br />
              {siteConfig.company.address}<br />
              {siteConfig.company.city}, {siteConfig.company.state} {siteConfig.company.zip}<br />
              {siteConfig.company.country}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80">Shop</h4>
            <ul className="space-y-2.5">
              {siteConfig.categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/shop/${cat.slug}`} className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li><Link href="/shop" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80">Policies</h4>
            <ul className="space-y-2.5">
              <li><Link href="/policies/shipping" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Shipping Policy</Link></li>
              <li><Link href="/policies/returns" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Returns Policy</Link></li>
              <li><Link href="/policies/refund" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Refund Policy</Link></li>
              <li><Link href="/policies/privacy" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/policies/terms" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Terms of Service</Link></li>
              <li><Link href="/policies/warranty" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Warranty Policy</Link></li>
              <li><Link href="/policies/cookies" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Cookie Policy</Link></li>
              <li><Link href="/policies/prop-65" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Prop 65 Warning</Link></li>
              <li><Link href="/policies/accessibility" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Accessibility Statement</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80">Customer Care</h4>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">FAQ</Link></li>
              <li><Link href="/policies/returns" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Do Not Sell My Info</Link></li>
              <li><Link href="/policies/prop-65" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Prop 65 Warning</Link></li>
              <li><Link href="/policies/cookies" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Cookie Policy</Link></li>
              <li><Link href="/policies/accessibility" className="text-sm text-white/60 hover:text-[var(--color-accent)] transition-colors">Accessibility</Link></li>
            </ul>
            <p className="text-sm text-white/40 mt-4">
              {siteConfig.company.email}<br />
              {siteConfig.company.phone}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <PaymentIconsGroup />
        </div>
      </div>
    </footer>
  );
}

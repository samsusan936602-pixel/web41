'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { useCartCount, useCartStore } from '@/lib/store';

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();
  const cartCount = useCartCount();
  const openCart = useCartStore((s) => s.openCart);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > prev && latest > 120) setHidden(true);
    else setHidden(false);
  });

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="sticky top-0 z-50 glass border-b border-[var(--color-border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-[var(--color-text)]" />
            </button>

            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                <span className="text-[var(--color-primary)]">Sö</span>
                <span className="text-[var(--color-accent)]">vla</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-[var(--color-accent)] ${
                    pathname === link.href ? 'text-[var(--color-accent)]' : 'text-[var(--color-text)]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="relative group">
                <button className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors">
                  Categories
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white rounded-2xl shadow-warm-lg p-2 min-w-[200px] border border-[var(--color-border)]">
                    {siteConfig.categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/shop/${cat.slug}`}
                        className="block px-4 py-2.5 text-sm rounded-xl hover:bg-[var(--color-background)] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden lg:flex items-center gap-3 mr-2">
                <Link href="/auth/login" className="text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors">
                  Sign in
                </Link>
                <Link href="/auth/register" className="rounded-lg bg-[var(--color-primary)] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-dark)]">
                  Create account
                </Link>
              </div>
              <button className="p-2 hover:text-[var(--color-accent)] transition-colors" aria-label="Search">
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={openCart}
                className="relative p-2 hover:text-[var(--color-accent)] transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[var(--color-accent)] text-white text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {mobileOpen && (
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                <span className="text-[var(--color-primary)]">Sö</span>
                <span className="text-[var(--color-accent)]">vla</span>
              </span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl hover:bg-[var(--color-background)] text-base font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-4 py-2 text-xs uppercase tracking-wider text-[var(--color-text-secondary)] mt-4">Categories</div>
              {siteConfig.categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/shop/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl hover:bg-[var(--color-background)] text-sm"
                >
                  {cat.name}
                </Link>
              ))}
              <div className="px-4 py-2 text-xs uppercase tracking-wider text-[var(--color-text-secondary)] mt-4">Account</div>
              <Link
                href="/auth/login"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl hover:bg-[var(--color-background)] text-sm"
              >
                Sign in
              </Link>
              <Link
                href="/auth/register"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl bg-[var(--color-primary)] text-white text-sm font-semibold"
              >
                Create account
              </Link>
            </nav>
          </div>
        </motion.div>
      )}
    </>
  );
}

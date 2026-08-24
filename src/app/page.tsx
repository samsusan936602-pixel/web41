import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products, productCategories } from '@/lib/data/products';
import { siteConfig } from '@/config/site';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import ProductCard from '@/components/product/ProductCard';
import { PaymentIconsGroup } from '@/components/payment/PaymentIcons';
import { Truck, RefreshCw, ShieldCheck, Star } from 'lucide-react';

const categoryImages: Record<string, { src: string; alt: string }> = {
  'sauna-textiles': {
    src: '/images/editorial/category-sauna-textiles.png',
    alt: 'Folded linen towels inside a cedar sauna',
  },
  'sauna-accessories': {
    src: '/images/editorial/category-sauna-accessories.png',
    alt: 'Wooden sauna ritual objects on a cedar bench',
  },
  'cold-plunge': {
    src: '/images/editorial/category-cold-plunge.png',
    alt: 'Cold plunge beside a misty lakeshore',
  },
  organizers: {
    src: '/images/editorial/category-organizers.png',
    alt: 'Organized home wellness nook with natural textiles',
  },
};

export default function HomePage() {
  const featuredProducts = products.slice(0, 8);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden gradient-hero">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-accent)] rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--color-primary-light)] rounded-full blur-[150px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center py-20">
          <div>
            <FadeIn delay={0.1}>
              <span className="inline-block bg-white/10 backdrop-blur-sm text-[var(--color-primary-light)] text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/10">
                Wellness Starts at Home
              </span>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Build Your<br />
                <span className="text-gradient">Home Recovery</span><br />
                Space
              </h1>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-lg text-white/70 mt-6 max-w-md leading-relaxed">
                Premium sauna and cold plunge accessories curated for your daily recovery ritual. Transform any room into a wellness sanctuary.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  href="/shop"
                  className="bg-[var(--color-accent)] hover:bg-[var(--color-accent-dark)] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-warm-lg"
                >
                  Shop Collection
                </Link>
                <Link
                  href="/about"
                  className="border border-white/20 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
                >
                  Our Story
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="mt-12">
                <PaymentIconsGroup tone="dark" />
              </div>
            </FadeIn>
          </div>
          <FadeIn delay={0.3} className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/editorial/hero-lakeside-recovery.png"
                alt="Cedar sauna and cold plunge by a misty lake at sunrise"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-[58%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-onyx)]/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-warm-lg flex items-center gap-3 animate-float">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
                <Star className="w-6 h-6 text-white" fill="white" />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--color-text)]">Premium Quality</p>
                <p className="text-xs text-[var(--color-text-secondary)]">Curated for wellness</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. Trust Bar */}
      <section className="py-12 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Truck, title: 'Free Shipping', desc: `On orders over $${siteConfig.freeShippingThreshold}` },
            { icon: RefreshCw, title: '7-Day Returns', desc: 'Hassle-free returns' },
            { icon: ShieldCheck, title: 'Quality Guaranteed', desc: 'Premium materials only' },
            { icon: Star, title: 'Wellness Experts', desc: 'Curated for recovery' },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-background)] flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-[var(--color-primary)]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--color-text)]">{item.title}</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 3. Category Tiles */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-4">
                Shop by Category
              </h2>
              <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
                Everything you need to complete your home wellness space.
              </p>
            </div>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {productCategories.map((cat) => {
              const image = categoryImages[cat.slug] ?? categoryImages['sauna-accessories'];

              return (
              <StaggerItem key={cat.slug}>
                <Link
                  href={`/shop/${cat.slug}`}
                  className="group relative block aspect-[4/3] rounded-2xl overflow-hidden bg-[var(--color-primary-dark)] shadow-warm"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1023px) 50vw, 33vw"
                    className="object-cover opacity-70 group-hover:opacity-45 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-onyx)] via-[var(--color-onyx)]/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-1">{cat.name}</h3>
                    <p className="text-sm text-white/60 mb-3 line-clamp-2">{cat.description}</p>
                    <span className="text-sm font-semibold text-[var(--color-accent)] group-hover:underline">
                      Shop Now →
                    </span>
                  </div>
                </Link>
              </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="py-20 lg:py-28 bg-[var(--color-surface)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-2">Featured Products</h2>
                <p className="text-[var(--color-text-secondary)]">Handpicked favorites for your wellness journey.</p>
              </div>
              <Link href="/shop" className="hidden sm:block text-sm font-semibold text-[var(--color-accent)] hover:underline">
                View All →
              </Link>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <Suspense fallback={<div className="col-span-full h-96" />}>
              {featuredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </Suspense>
          </div>
          <div className="text-center mt-12 sm:hidden">
            <Link href="/shop" className="inline-block text-sm font-semibold text-[var(--color-accent)] hover:underline">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Content Guide */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-warm-lg">
                <Image
                  src="/images/editorial/guide-contrast-therapy.png"
                  alt="Sauna and cold plunge overlooking a misty lake"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <span className="inline-block bg-[var(--color-background)] text-[var(--color-primary)] text-sm font-medium px-4 py-2 rounded-full mb-4">
                Wellness Guide
              </span>
              <h2 className="text-4xl font-bold text-[var(--color-text)] mb-6 leading-tight">
                Sauna &amp; Cold Plunge: Your Recovery Ritual
              </h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
                Contrast therapy — alternating between heat and cold — has been practiced for centuries to support circulation, muscle recovery, and mental clarity. The warmth of the sauna opens blood vessels and relaxes muscles, while the cold plunge invigorates and refreshes.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                Building your home recovery space doesn&apos;t require a full renovation. With the right accessories — from sauna towels and headrests to plunge covers and organizers — you can create a dedicated wellness corner in your home, garage, or backyard.
              </p>
              <Link href="/about" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
                Learn More →
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 6. Brand Proof */}
      <section className="py-20 bg-[var(--color-onyx)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Trusted by Wellness Enthusiasts</h2>
              <p className="text-white/60 max-w-2xl mx-auto">Quality and craftsmanship you can feel.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '72+', label: 'Curated Products' },
              { num: '4', label: 'Specialized Categories' },
              { num: '7-Day', label: 'Return Window' },
              { num: '100%', label: 'Quality Assured' },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p className="text-4xl lg:text-5xl font-bold text-[var(--color-accent)] mb-2">{stat.num}</p>
                  <p className="text-sm text-white/60">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Brand Story */}
      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <span className="inline-block bg-[var(--color-background)] text-[var(--color-primary)] text-sm font-medium px-4 py-2 rounded-full mb-6">
              Our Story
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-6">
              Built for Recovery
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-4">
              Sövla was born from a simple idea: recovery shouldn&apos;t require a spa membership. We curate premium sauna and cold plunge accessories so you can build a wellness space in your own home — whether that&apos;s a corner of your garage, a spot in your basement, or a dedicated backyard retreat.
            </p>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-8">
              Every product we carry is selected for durability, comfort, and function. No gimmicks, no overpriced gadgets — just the essentials that make your daily recovery ritual better.
            </p>
            <Link
              href="/about"
              className="inline-block bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              Read Our Full Story
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="py-20 lg:py-28 bg-[var(--color-background)]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--color-text)] mb-4">
              Join the Recovery
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] mb-8">
              Get wellness tips, product updates, and exclusive offers delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-3.5 rounded-xl border border-[var(--color-border)] bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:border-[var(--color-primary)] transition-colors"
              />
              <button
                type="submit"
                className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-[var(--color-text-secondary)] mt-4">
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

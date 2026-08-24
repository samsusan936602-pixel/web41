import type { SiteConfig } from '@/lib/types';

export const siteConfig: SiteConfig = {
  name: 'Sövla',
  tagline: 'Build Your Home Recovery Space',
  description:
    'Premium sauna and cold plunge accessories for your home wellness space. Towels, pillows, buckets, thermometers, organizers, and more.',
  url: 'https://sovla.com',
  company: {
    legalName: 'Sövla Wellness LLC',
    address: '1209 Orange Street',
    city: 'Wilmington',
    state: 'DE',
    zip: '19801',
    country: 'United States',
    email: 'support@sovla.com',
    phone: '+1 (302) 555-0142',
  },
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
  ],
  categories: [
    {
      slug: 'sauna-textiles',
      name: 'Sauna Textiles',
      shortName: 'Textiles',
      description: 'Premium towels, pillows, and headrests for your sauna sessions.',
      icon: 'Sparkles',
    },
    {
      slug: 'sauna-accessories',
      name: 'Sauna Accessories',
      shortName: 'Accessories',
      description: 'Buckets, thermometers, ladles, and essential sauna tools.',
      icon: 'LayoutGrid',
    },
    {
      slug: 'cold-plunge',
      name: 'Cold Plunge Essentials',
      shortName: 'Cold Plunge',
      description: 'Covers, chillers, and accessories for cold therapy recovery.',
      icon: 'Footprints',
    },
    {
      slug: 'organizers',
      name: 'Storage & Organizers',
      shortName: 'Storage',
      description: 'Racks, shelves, and organizers for your wellness space.',
      icon: 'Plane',
    },
  ],
  freeShippingThreshold: 75,
  social: {},
};

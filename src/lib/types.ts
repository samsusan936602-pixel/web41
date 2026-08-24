export interface ProductVariant {
  id: number;
  title: string;
  price: string;
  available: boolean;
}

export interface Product {
  id: number;
  title: string;
  slug: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  variants: ProductVariant[];
  vendor: string;
  productType: string;
}

export interface ProductCategory {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface CartItem {
  productId: number;
  title: string;
  slug: string;
  price: number;
  image: string;
  variantId: number;
  variantTitle: string;
  quantity: number;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  company: {
    legalName: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    email: string;
    phone: string;
  };
  navLinks: { label: string; href: string }[];
  categories: ProductCategory[];
  freeShippingThreshold: number;
  social: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
  };
}

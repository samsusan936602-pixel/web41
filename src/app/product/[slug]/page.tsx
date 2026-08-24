import { products, productCategories } from '@/lib/data/products';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ProductDetail from '@/components/product/ProductDetail';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.description.substring(0, 160),
    openGraph: {
      title: product.title,
      description: product.description.substring(0, 160),
      images: product.images.slice(0, 1),
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const category = productCategories.find((c) => c.slug === product!.category);
  const related = products.filter((p) => p.category === product!.category && p.id !== product!.id).slice(0, 4);

  return (
    <ProductDetail product={product!} category={category} related={related} />
  );
}

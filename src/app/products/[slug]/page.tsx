import { notFound } from 'next/navigation';
import { getPublishedProducts, getProductBySlug } from '@/data/products';
import { pageMetadata } from '@/lib/metadata';
import ProductDetails from '@/components/products/ProductDetails';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return getPublishedProducts().map(product => ({ slug: product.slug }));
}
export async function generateMetadata({ params }: Props) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  return pageMetadata(product.name, product.description, `/products/${product.slug}`);
}
export default async function ProductPage({ params }: Props) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  return <ProductDetails product={product} />;
}

import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatProductPrice, productEnquiryUrl } from '@/lib/products';
import ProductGallery from './ProductGallery';
export default function ProductCard({ product }: { product: Product }) {
  return <article className="product">
    <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`}><ProductGallery images={product.images} compact /></Link>
    <div><div className="eyebrow">{product.category}</div><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
      <div className="price">{formatProductPrice(product)}</div><p>{product.description}</p>
      <div className="actions"><Link className="btn" href={`/products/${product.slug}`}>View product</Link><Link href={productEnquiryUrl(product)}>Enquire about product</Link></div>
    </div>
  </article>;
}

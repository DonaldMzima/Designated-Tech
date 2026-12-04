import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatProductPrice, productEnquiryUrl } from '@/lib/products';
import Reveal from '@/components/animation/Reveal';
import ProductGallery from './ProductGallery';
import ProductSpecifications from './ProductSpecifications';
export default function ProductDetails({ product }: { product: Product }) {
  return <section className="product-details"><div className="wrap">
    <nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/products">Products</Link></li><li aria-current="page">{product.name}</li></ol></nav>
    <div className="split product-overview"><ProductGallery images={product.images} /><Reveal>
      <div className="eyebrow">{product.category} · {product.model}</div><h1>{product.name}</h1><div className="price">{formatProductPrice(product)}</div><p>{product.description}</p>
      <h2 className="product-feature-heading">Key features</h2><ul>{product.keyFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul>
      <div className="actions"><Link className="btn" href={productEnquiryUrl(product)}>Enquire about this product</Link><Link className="btn outline" href="/contact">Contact Designated Tech</Link></div>
      {product.availabilityStatus === 'unconfirmed' && <p className="muted">Contact Designated Tech to confirm availability.</p>}
    </Reveal></div>
    <div className="notice product-health-note">Health-monitoring features are based on the product listing and are not advertised as medically certified.</div>
    <ProductSpecifications specifications={product.specifications} />
    <div className="split product-extras"><div><h2>Additional features</h2><ul>{product.additionalFeatures.map(feature => <li key={feature}>{feature}</li>)}</ul></div><div><h2>What’s in the box</h2><ul>{product.packageContents.map(item => <li key={item}>{item}</li>)}</ul></div></div>
  </div></section>;
}

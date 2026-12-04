import type { Product } from '@/types/product';
export function formatProductPrice(product: Pick<Product, 'price' | 'currency'>) {
  return `${product.currency === 'ZAR' ? 'R' : product.currency}${product.price.toFixed(2)}`;
}
export function productEnquiryUrl(product: Pick<Product, 'name'>) {
  return `/request-quote?service=${encodeURIComponent(product.name)}`;
}

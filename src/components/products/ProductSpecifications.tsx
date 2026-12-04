import type { Product } from '@/types/product';
export default function ProductSpecifications({ specifications }: Pick<Product, 'specifications'>) {
  return <div className="product-specifications"><h2>Technical specifications</h2><dl className="specifications">{specifications.map(spec => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}</dl></div>;
}

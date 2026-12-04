export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}
export interface Product {
  id: string;
  name: string;
  model: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  currency: 'ZAR';
  images: ProductImage[];
  keyFeatures: string[];
  specifications: { label: string; value: string }[];
  additionalFeatures: string[];
  packageContents: string[];
  availabilityStatus: 'unconfirmed' | 'in_stock' | 'out_of_stock';
  publicationStatus: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
}

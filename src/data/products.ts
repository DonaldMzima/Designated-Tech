import type { Product } from '@/types/product';

// Dates record catalogue entry maintenance, not the product's release date.
const products: Product[] = [{
  id: 'fk99-plus-smartwatch',
  name: 'FK99 Plus Smartwatch',
  model: 'FK99 Plus',
  slug: 'fk99-plus-smartwatch',
  category: 'Smartwatches',
  description: 'The FK99 Plus Smartwatch features a 1.75-inch IPS display, Bluetooth calling, multi-sports mode, health-monitoring features and compatibility with Android and iOS devices.',
  price: 600,
  currency: 'ZAR',
  images: [{
    src: '/images/products/fk99_plus_smartwatch_product_hero.png',
    alt: 'FK99 Plus Smartwatch with a blue strap and rectangular display',
    width: 596,
    height: 600,
  }],
  keyFeatures: ['1.75-inch IPS display', 'Bluetooth calling', 'Multi-sports mode', 'Health-monitoring features', 'Android and iOS compatibility'],
  specifications: [
    { label: 'Shape', value: 'Rectangular' },
    { label: 'Dimensions', value: 'Pending confirmation' },
    { label: 'Weight', value: '46g' },
    { label: 'Colours', value: 'Optional' },
    { label: 'Display', value: 'IPS' },
    { label: 'Screen size', value: '1.75 inches' },
    { label: 'Screen resolution', value: '330 × 385 pixels' },
    { label: 'Compatibility', value: 'Android and iOS' },
    { label: 'Sensors', value: 'Heart rate sensor, G sensor' },
    { label: 'Bluetooth', value: 'V4.0 and V3.0' },
    { label: 'GPS', value: 'No' },
    { label: 'NFC', value: 'No' },
    { label: 'Bluetooth calling', value: 'Yes' },
    { label: 'Multi-sports mode', value: 'Yes' },
    { label: 'Heart rate monitor', value: 'Yes' },
    { label: 'Blood oxygen monitor', value: 'Yes' },
    { label: 'Blood pressure monitor', value: 'Yes' },
    { label: 'Battery capacity', value: '220 mAh' },
    { label: 'Standby time', value: '7 days' },
    { label: 'Application name', value: 'FitFly' },
  ],
  additionalFeatures: ['Sedentary reminder', 'Sleep monitor', 'Alarm', 'Barometer', 'Brightness adjustment'],
  packageContents: ['1 × FK99 Smartwatch', '1 × Wireless charger', '1 × User manual', '2 × Straps'],
  availabilityStatus: 'unconfirmed',
  publicationStatus: 'published',
  createdAt: '2026-12-04T00:00:00.000Z',
  updatedAt: '2026-12-04T00:00:00.000Z',
}];

// Replace this repository boundary with database queries later; keep the Product contract.
export function getPublishedProducts(): Product[] {
  return products.filter(product => product.publicationStatus === 'published');
}
export function getProductBySlug(slug: string): Product | undefined {
  return getPublishedProducts().find(product => product.slug === slug);
}

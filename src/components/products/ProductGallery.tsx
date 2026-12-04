import Image from 'next/image';
import type { ProductImage } from '@/types/product';
export default function ProductGallery({ images, compact = false }: { images: ProductImage[]; compact?: boolean }) {
  return <div className={compact ? 'product-gallery product-gallery-compact' : 'product-gallery'}>
    {(compact ? images.slice(0, 1) : images).map((image, index) => <Image
      key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height}
      sizes={compact ? '(max-width: 480px) 80vw, 200px' : '(max-width: 800px) 90vw, 550px'}
      preload={!compact && index === 0}
      className="product-photo"
    />)}
  </div>;
}

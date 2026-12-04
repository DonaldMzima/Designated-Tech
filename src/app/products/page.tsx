import { Products,PageHeading } from '@/components/Sections';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('Technology products', 'Explore the Designated Tech product catalogue and enquire about our products.', '/products');
export default function Page() { return <><PageHeading title="Technology products"/><Products/></>; }

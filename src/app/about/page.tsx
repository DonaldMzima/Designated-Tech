import { About,PageHeading } from '@/components/Sections';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('About us', 'Meet Designated Tech, a computer support and services business.', '/about');
export default function Page() { return <><PageHeading title="About us"/><About/></>; }

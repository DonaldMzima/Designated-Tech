import { Services,PageHeading } from '@/components/Sections';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('Our services', 'Core IT solutions, low voltage, network installations, smart homes and camera systems.', '/services');
export default function Page() { return <><PageHeading title="Our services"/><Services/></>; }

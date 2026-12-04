import { Support,PageHeading } from '@/components/Sections';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('Technical support', 'Prepare a technical support request or call Designated Tech.', '/support');
export default function Page() { return <><PageHeading title="Technical support"/><Support/></>; }

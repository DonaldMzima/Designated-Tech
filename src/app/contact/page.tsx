import { Contact,Support,PageHeading } from '@/components/Sections';
import { pageMetadata } from '@/lib/metadata';
export const metadata = pageMetadata('Contact us', 'Call Designated Tech on 067 173 5309 or prepare a service enquiry.', '/contact');
export default function Page() { return <><PageHeading title="Contact us" description="Speak to us about your technology needs."/><Contact/><Support/></>; }

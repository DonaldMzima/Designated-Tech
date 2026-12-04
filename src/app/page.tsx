import {pageMetadata} from '@/lib/metadata';
import {company} from '@/data/company';
export const metadata=pageMetadata('IT & Technology Solutions',company.description,'/');
import {Hero,Services,About,Products,Support,Contact} from '@/components/Sections';export default function Home(){return <><Hero/><Services/><About/><Products/><Support/><Contact/></>}

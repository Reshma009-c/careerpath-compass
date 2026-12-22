import {createFileRoute} from '@tanstack/react-router';
import {SectionPage} from '@/components/career/sections';
import {metadata} from '@/lib/career-data';
const titles:Record<string,string>={school:'School Dashboard',courses:'Courses & Learning',careers:'Explore Careers',assessment:'Career Assessment',aptitude:'Aptitude Practice',roadmaps:'Career Roadmaps',placement:'Placement Preparation',interviews:'Mock Interviews',resume:'Resume Builder',progress:'My Progress',admin:'Admin Workspace',account:'Your Account',settings:'Settings'};
export const Route=createFileRoute('/$section')({head:({params})=>metadata(titles[params.section]??'Career Guidance'),component:Page});
function Page(){const {section}=Route.useParams();return <SectionPage key={section} section={section}/>}

import {createFileRoute} from '@tanstack/react-router';
import {Dashboard} from '@/components/career/dashboard';
import {metadata} from '@/lib/career-data';
export const Route=createFileRoute('/')({head:()=>metadata('Student Dashboard'),component:Dashboard});

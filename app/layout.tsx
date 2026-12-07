import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { metadataBase:new URL('https://workforgehq.io'), title:'Workforge HQ | AI Systems & Automation Studio', description:'We design intelligent workflows, AI agents and automation infrastructure for ambitious businesses.' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
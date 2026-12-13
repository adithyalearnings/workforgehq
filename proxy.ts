import {NextRequest,NextResponse, type NextFetchEvent} from 'next/server';import {clerkMiddleware} from '@clerk/nextjs/server';
export default function proxy(req:NextRequest,event:NextFetchEvent){if(!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY||!process.env.CLERK_SECRET_KEY)return NextResponse.next();return clerkMiddleware()(req,event)}
export const config={matcher:['/admin/:path*','/api/admin/:path*']};

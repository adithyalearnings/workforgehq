import 'server-only';import {neon} from '@neondatabase/serverless';
export function database(){const url=process.env.DATABASE_URL;if(!url)throw new Error('Database not configured');return neon(url)}
export function intakeEnabled(){return process.env.WORKFORGE_INTAKE_ENABLED==='true'&&Boolean(process.env.DATABASE_URL&&process.env.TURNSTILE_SECRET_KEY&&process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY&&process.env.WORKFORGE_PRIVACY_CONTACT)}
export function authConfigured(){return Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY&&process.env.CLERK_SECRET_KEY&&process.env.WORKFORGE_ADMIN_USER_IDS)}

# Activation checklist

1. Create a separate Neon database and run db/001_initial.sql in its SQL editor. Use a restricted runtime DB role with only necessary table permissions; keep migration credentials separate.
2. Configure a Clerk application for this site. Add publishable and secret keys in Vercel, then put the exact authorized Clerk user IDs into WORKFORGE_ADMIN_USER_IDS (comma-separated). Test unauthenticated, unauthorized and authorized users.
3. Add DATABASE_URL to Vercel, redeploy, and test admin content publishing and draft visibility. Production writes are intentionally restricted to https://workforgehq.io.
4. Configure Cloudflare Turnstile for workforgehq.io and supply both keys. Set a real privacy contact, define retention/deletion policy, configure edge rate limits on /api/inquiries, test CAPTCHA and submission, and only then enable WORKFORGE_INTAKE_ENABLED=true.
5. Validate production build and runtime errors. No provider credentials are included. No paid resources, external notifications, payments, or live AI agents have been enabled.

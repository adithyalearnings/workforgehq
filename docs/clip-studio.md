# AI Clip Studio product setup
- Product page: /products/clip-studio
- Checkout/order review: /products/clip-studio/checkout
- Price: $199 USD one-time setup, one dedicated deployment, provider fees separate.
- Existing website inquiry settings govern whether the setup request form accepts submissions. The form sends the product name and fixed package price with the customer's inquiry to the existing Turnstile-protected endpoint.
- No payment collection is enabled by this change. A future approved Stripe Payment Link may be configured as WORKFORGE_CLIP_PAYMENT_URL (server-side HTTPS buy.stripe.com link) together with WORKFORGE_CLIP_CHECKOUT_ENABLED=true. Before enabling, verify that the hosted link is for the agreed $199 USD one-time package, taxes and terms, and define acceptance, cancellation, refund and fulfillment procedures. No card data enters WorkForgeHQ.
- Do not collect provider passwords, personal Claude session tokens or API secrets through the public form. Configure supported commercial Claude API credentials only during secure deployment and handover.
- Product visuals are explicitly illustrative; this is an early access setup service. The editor itself remains unaffected.

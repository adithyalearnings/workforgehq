import Link from 'next/link';
import type {Metadata} from 'next';
import {Shell} from '../../../components/shell';
import {InquiryForm} from '../../../contact/form';
import {intakeEnabled} from '../../../../lib/server-db';
import {offer,checkoutLink} from '../offer';
export const metadata:Metadata={title:'Review your Clip Studio setup | WorkForgeHQ',robots:{index:false,follow:true}};
export const dynamic='force-dynamic';
export default function Checkout(){const intake=intakeEnabled();const payment=process.env.WORKFORGE_CLIP_CHECKOUT_ENABLED==='true'?checkoutLink(process.env.WORKFORGE_CLIP_PAYMENT_URL):null;return <Shell>
 <Link className="clip-back" href="/products/clip-studio">← Back to Clip Studio</Link>
 <p className="eyebrow">WORKFORGEHQ / SETUP ORDER</p><h1 className="clip-checkout-title">Your cloud editor.</h1><p>Review the package and request your dedicated installation.</p>
 <div className="clip-checkout-grid"><article className="detail-card"><small>01 / DEPLOYMENT CHECKLIST</small><h3>Ready for setup?</h3><ul className="clip-checks">{offer.requirements.map(r=><li key={r}>{r}</li>)}</ul><p className="clip-note">Never enter cloud passwords, API keys or personal subscription tokens into this form. Secure access is arranged separately during installation.</p>
 <div className="clip-rule"/><small>02 / SETUP REQUEST</small><h3>Tell us about your workflow.</h3>
 {intake?<><p>Submit a setup request. We will confirm suitability and agree payment before deployment. No charge is made by submitting this form.</p><p>Privacy and deletion requests: {process.env.WORKFORGE_PRIVACY_CONTACT}</p><InquiryForm siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!} product="AI Clip Studio — $199 USD one-time setup"/></>:<><p className="clip-alert" role="status">Setup request intake is not open yet. No payment has been collected.</p><Link className="outline" href="/contact">Check project intake availability ↗</Link></>}
 </article><aside className="detail-card clip-order"><small>ORDER SUMMARY</small><h3>{offer.name}</h3><p>Private setup · Qty 1</p><ul className="clip-checks">{offer.includes.map(v=><li key={v}>{v}</li>)}</ul><div className="clip-rule"/><div className="clip-order-row"><span>Setup subtotal</span><strong>$199.00</strong></div><div className="clip-order-row"><span>Recurring provider charges</span><span>Separate</span></div><div className="clip-order-row clip-total"><span>Setup total (USD)</span><strong>$199.00</strong></div><p className="clip-note">Any applicable tax and final amount will be confirmed before payment.</p>
 {payment?<a className="button" href={payment} rel="noopener noreferrer">Continue to secure payment ↗</a>:<button className="button" disabled>Payment not open yet</button>}
 <p className="clip-note">No card or banking information is stored on this website. Early access requires an agreed deployment scope.</p></aside></div>
 </Shell>}

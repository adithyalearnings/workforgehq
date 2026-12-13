import assert from 'node:assert/strict';
import {offer,checkoutLink} from '../app/products/clip-studio/offer.ts';
assert.equal(offer.price,199);
assert.equal(offer.currency,'USD');
assert.equal(checkoutLink(undefined),null);
for(const url of ['http://buy.stripe.com/test','https://buy.stripe.com.attacker.invalid/test','https://evil.example/test','javascript:alert(1)','https://evil.example@buy.stripe.com/test','https://buy.stripe.com/'])assert.equal(checkoutLink(url),null);
assert.equal(checkoutLink('https://buy.stripe.com/test_123'),'https://buy.stripe.com/test_123');
console.log('Offer and payment link checks passed');

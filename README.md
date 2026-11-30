# STRYVE — Made to move

A complete pre-launch athletic and athleisure storefront built with HTML5, CSS, vanilla ES modules and Three.js 0.170.0. No React, framework, build step or payment service is required to explore it.

## Run locally

Requires Python 3, or any static HTTP server.

```sh
cd dist
python3 -m http.server 8080
```

Open http://localhost:8080. Do not double-click HTML files: browsers restrict ES modules on file:// URLs. You can also open the dist folder with VS Code Live Server. Deploy the contents of dist to an ordinary static web host. The .openai manifest is specific to the hosted preview and is not needed on Hostinger or another host.

## Source map

- `dist/*.html`: 17 individually addressable pages, metadata and semantic shells.
- `dist/js/products.js`: central catalog, prices, colours, size labels, compositions and measurement placeholders; optional social links and COD configuration.
- `dist/js/main.js`: reusable page views, navigation, forms, search, filters, product gallery, size selection, overlays and challenge tracker.
- `dist/js/store.js`: validated browser-local cart, wishlist, quantities and persistence.
- `dist/js/three-scene.js`: actual 3D parametric woven ribbon, material, lighting, particles, pointer parallax and lifecycle controls.
- `dist/css/style.css`: visual tokens, responsive layouts, typography, states and reduced-motion handling.
- `dist/assets/images`: locally served campaign inspiration, product SVG concepts and static ribbon fallback.
- `dist/assets/vendor/three.module.js`: pinned Three.js module, served locally.
- `dist/assets/icons/favicon.svg`: replaceable stylised S mark.

## Pages and functionality

Home; Men; Women; New Drop; reusable product details (`product.html?id=M01`); checkout preview; wishlist; story; standards; size guide; contact; FAQ; shipping; returns; privacy; terms; order tracking.

Working features: collection and category filters, colour/size/price filters, price sorting, product/code/category/collection search, quick-add with required size, cart drawer, quantity changes, removals, subtotals, persistent bag and wishlist, image zoom, recently viewed items, native accessible dialogs, local 30-day tracker and validated demo forms.

The four launch concepts are M01 (₹999), M02 (₹1,099), W01 (₹899), W02 (₹1,399). Products share the Foundation launch; newest sorting preserves catalog order. Add future releases in newest-first order or extend with release dates.

## Visuals and content

Product SVGs are original illustrative concepts, not photos of finished garments. Replace them with verified product photos before retail launch. The gallery currently offers the full illustration and a zoomed detail, not independent photographs of each side. Campaign imagery from Unsplash is editorial inspiration and is not presented as actual STRYVE customers:

- `men.jpg`: photo-1517836357463-d25dfeac3438
- `women.jpg`: photo-1518611012118-696072aa579a
- `running.jpg`: photo-1538805060514-97d9cc17730c
- `training.jpg`: photo-1534438327276-14e5300c3a48

Google Fonts supplies Barlow Condensed and DM Sans. System fallbacks are provided. Review photo/model usage for your commercial campaign before launch; final garment photos are preferable. The STRYVE wordmark is a replaceable typographic design, with no assertion of trademark registration.

## Three.js and accessibility

The hero uses actual BufferGeometry and MeshStandardMaterial, with directional lighting and fine woven strands. It pauses outside the viewport and while the document is hidden, caps rendering resolution on mobile, responds to reduced-motion preferences and disposes resources on page exit. A local SVG projection of the ribbon is used if WebGL2 cannot be created. This preview's automated browser has WebGL disabled, so the fallback was visually tested; live GPU animation still needs a check on a WebGL-enabled phone/laptop.

Native dialog elements manage modal focus and Escape; focus returns to the trigger on close. Keyboard focus outlines, semantic controls, image alt text and feedback live regions are provided. Responsive checks included desktop and a 390 × 844 embedded mobile viewport.

## Connect real commerce

The current frontend intentionally does not make network requests with customer form data. `config.apiBase` is reserved for your backend. Do not put secrets into this file.

Suggested integration contracts (not implemented):

1. Product/inventory backend or WooCommerce proxy: GET `/api/products`; prices, verified sizes, tax treatment and stock are server-authoritative. Never expose WooCommerce consumer secrets to the browser.
2. Checkout: replace the `checkout-form` demonstration handler with POST `/api/orders` carrying product IDs, sizes, quantities and customer/address data. Recalculate prices, shipping and tax on the server; do not trust client totals.
3. Razorpay: create a Razorpay order server-side, return only public checkout identifiers, then verify the returned payment signature server-side and process idempotent webhooks. Do not collect or retain card data yourself. Never mark a paid order based solely on a browser success callback.
4. Shipping: connect server-side Shiprocket or another provider. GET `/api/serviceability?pin=...` must return actual availability/fees/estimates. GET `/api/orders/:id/tracking` must require verified access to that order.
5. Contact and newsletter: replace demo form handlers with authenticated/rate-limited backend or provider endpoints and appropriate consent. The demo currently stores and sends neither email nor message.
6. Accounts: connect real identity/session handling; the account overlay is an explicit coming-soon state.
7. Set `config.social` to verified official profile URLs. Unconfigured social controls show a clear launch message rather than link to an invented handle. COD is false by default.
8. Add GA4, Search Console, Merchant Center and Meta integrations only with verified IDs, the necessary consent and a reviewed privacy policy.

Before retail launch: confirm products, measurements, composition, tested claims, stock, approved prices/taxes, shipping coverage/costs, return and refund terms, legal entity/address, registration disclosures, support contacts and grievance contact. Policy pages are clearly draft layouts. No delivery guarantee, certification or return window has been invented.

## SEO and publication

Each page has its own title and description, Open Graph metadata and a canonical address for the preview origin. `robots.txt` blocks crawling while the store is a demo. Change the origin and indexing rules at commercial launch, submit `sitemap.xml`, and add verified Product structured data only once prices, images, stock and details are real. No fabricated review/rating schema is used.

## Verification

JavaScript syntax checked. Browser QA covered required size selection, add to bag, quantity/subtotal changes, refresh persistence, combined collection/price filtering, search by product code, saved wishlist state, mobile menu and bag, and the checkout review with sample data. Live payments, mail delivery, tracking, and WebGL rendering were not claimed as tested integrations.

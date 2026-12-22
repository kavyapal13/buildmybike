# Buildmybike

Use Node 22.12+ and run `npm ci` followed by `npm run dev`. Open http://localhost:3000. Run `npm run build` to regenerate dist. Serve dist at the web root over HTTP. With the dev server running and Chromium installed at /usr/bin/chromium, run `node verify.mjs` for responsive screenshots and a shopping flow smoke test.

## Before selling

- Replace data.js sample products, specs, currency rates and pricing with verified inventory and regional catalog data. Confirm the 30% bundle policy in src.jsx and data.js. The demo discounts all accessories while any cycle is in the bag.
- Confirm delivery markets, inspection and support claims, brand story and FAQ. Replace the sample reviews in stories.js and generated delivery photos with approved customer material. Replace generated WebP photos with accurate product photos. The SVG is a reconstruction. Provide licensed Gotham webfonts if required. Montserrat is bundled locally.
- Add server-side stock, price and promotion validation, tax, delivery quotes, secure payment processing, order storage, confirmation emails and fulfillment. Add approved terms, returns and privacy information.
- Bag, wishlist and country use local storage on one browser. Demo checkout validates fields locally and discards them. No order is placed or payment collected.

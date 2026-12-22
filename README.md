# Roseva Candles

A website for the Roseva handmade candle collection.

Open `index.html` to preview locally. Product details are in `js/products.js`, photos are in `images/products/`, and contact details are in `js/config.js`.

## Client reviews

The review form and list are in `reviews.html`. On Netlify, connect this repository and deploy using the included `netlify.toml`. The build publishes `dist` and the review function stores submissions in Netlify Blobs. Reviews are public immediately after submission. Netlify's Data & Storage area can be used to inspect stored reviews.

GitHub Pages and local HTML files cannot run the review function. On those hosts, the form opens WhatsApp so Roseva can receive the review. Add approved entries to `js/published-reviews.js` to display them for everyone. Each entry uses `name`, `rating` (1–5) and `message`. No sample reviews are published.

To build locally, use Node.js 22.12 or newer, run `npm ci`, then `npm run build`. The output is in `dist`.

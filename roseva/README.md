# Roseva website (plain HTML, no installs)
Upload the **site** folder to Netlify (drag and drop at app.netlify.com/drop). No Node, GitHub or build needed.
- Contact details: site/js/config.js. Products, prices, taglines: site/js/products.js. Videos: site/js/videos.js + site/videos/.
- Photos: site/images/products/<slug>/1.jpg, 2.jpg... Original photos are kept in /originals (not uploaded).
- Domain: buy a .com, then in Netlify go to Domain management > Add a domain and follow the DNS steps. HTTPS is automatic.

## Photos
Product photos are cropped and resized only (no colour filters). Bubble Candle needs a tagline, description and prices in site/js/products.js. Old photos of Matcha, Rosetta and Grid Heart are in originals/_replaced-old-photos (not used on the site).

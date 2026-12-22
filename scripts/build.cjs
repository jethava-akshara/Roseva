const fs = require("node:fs");
const path = require("node:path");
const output = path.resolve("dist");
fs.rmSync(output, {recursive: true, force: true});
fs.mkdirSync(output, {recursive: true});
for (const name of ["index.html", "products.html", "product.html", "about.html", "contact.html",
  "reviews.html", "favicon.svg", "robots.txt", "sitemap.xml", "css", "js", "images", "videos"]) {
  fs.cpSync(name, path.join(output, name), {recursive: true});
}

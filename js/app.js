(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = window.PRODUCTS, S = window.SITE, page = document.body.dataset.page;
let currentTheme = "light";
try { currentTheme = localStorage.getItem("roseva-theme") === "dark" ? "dark" : "light"; } catch {}
document.documentElement.dataset.theme = currentTheme;
const wa = (t) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const HI = "Hello Roseva! 🌸\n\nI am interested in your beautiful candle collection. I would like to know more about your products and their details.\n\nThank you!";
const card = (p) => `<a class="card rv" href="product.html?p=${p.slug}"><div class="ph">${p.images.map((src, i) => `<img class="frame${i === 0 ? " active" : ""}" src="${src}" alt="${i === 0 ? p.name : ""}" loading="lazy">`).join("")}</div><div class="cb"><h3>${p.name}</h3><p class="tag">${p.tagline}</p><span class="btn sm">View details</span></div></a>`;
const tile = (img, h, t, href, ext) => `<a class="tile rv" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}><img src="${img}" alt="" loading="lazy"><div><h3>${h}</h3><p>${t}</p></div></a>`;
const bulk = tile("images/banners/bulk-orders.jpeg", "Bulk orders are available", "Perfect for gifting on any occasion. Tap to ask on WhatsApp.", wa("Hello Roseva! 🌸\n\nI would like to place a bulk order. Please share the details.\n\nThank you!"), 1);
// header, footer, floating WhatsApp
const nav = [["home", "index.html", "Home"], ["products", "products.html", "Our Products"], ["reviews", "reviews.html", "Client Reviews"], ["about", "about.html", "About Us"], ["contact", "contact.html", "Contact Us"]];
const act = page === "product" ? "products" : page;
$("#hdr").innerHTML = `<div class="nav"><a class="logo" href="index.html"><img src="images/logo/logo.jpeg" alt="Roseva Candles"><span class="hdr-text" id="hdrText">Roséva</span></a><nav class="links" id="links">${nav.map(n => `<a href="${n[1]}"${n[0] === act ? ' class="on"' : ""}>${n[2]}</a>`).join("")}</nav><div class="nav-actions"><a class="btn sm nav-whatsapp" href="${wa(HI)}" target="_blank" rel="noopener">WhatsApp us</a><button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch to dark mode">☾</button><button class="burger" aria-label="Menu" aria-controls="links" aria-expanded="false">☰</button></div></div>`;

const themeToggle = $(".theme-toggle");
const syncThemeToggle = () => {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle.textContent = dark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
};
syncThemeToggle();
themeToggle.onclick = () => {
  currentTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = currentTheme;
  try { localStorage.setItem("roseva-theme", currentTheme); } catch {}
  syncThemeToggle();
};
$(".burger").onclick = (e) => { const o = $("#links").classList.toggle("open"); document.body.classList.toggle("menu-open", o); e.currentTarget.setAttribute("aria-expanded", o); e.currentTarget.textContent = o ? "✕" : "☰"; };
$("#ftr").innerHTML = `<div class="ft"><div><img src="images/logo/logo.jpeg" alt="Roseva Candles"><p style="margin-top:12px;max-width:300px">Roseva is a home-based handmade candle brand. Made with Love, Lit with Happiness.</p></div><div><h4>Explore</h4><ul>${nav.map((n) => `<li><a href="${n[1]}">${n[2]}</a></li>`).join("")}</ul></div><div><h4>Say hello</h4><ul><li>Instagram: <a href="${S.instagramUrl}" target="_blank" rel="noopener">${S.instagramHandle}</a></li><li>YouTube: <a href="${S.youtubeUrl}" target="_blank" rel="noopener">RosevaCandles</a></li><li>Email: <a href="mailto:${S.email}">${S.email}</a></li></ul></div></div><p class="copy">© ${new Date().getFullYear()} Roseva Candles. All rights reserved.</p>`;
document.body.insertAdjacentHTML("beforeend", `<a class="fab" href="${wa(HI)}" target="_blank" rel="noopener" aria-label="Chat with Roseva on WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><span>WhatsApp</span></a>`);
// Home collection
if (page === "home") {
  $("#row").innerHTML = P.map(card).join("");
  $("#prev").onclick = () => $("#row").scrollBy({ left: -520, behavior: "smooth" }); $("#next").onclick = () => $("#row").scrollBy({ left: 520, behavior: "smooth" });
  $("#tiles").innerHTML = bulk + tile("images/banners/customized-candles.jpeg", "Customize Your Candle", "Tell us your idea, colour or occasion.", "contact.html");
}
if (page === "products") {
  const search = $("#catalog-search"), grid = $("#grid"), count = $("#catalog-count");
  const render = () => {
    const q = search.value.trim().toLowerCase();
    const matches = P.filter(p => [p.name, p.tagline, p.description, p.note].join(" ").toLowerCase().includes(q));
    grid.innerHTML = matches.length ? matches.map(card).join("") : '<p class="empty-results">No candles found. Try another search.</p>';
    count.textContent = `${matches.length} candles`;
  };
  search.addEventListener("input", render);
  render();
  $("#bulk").innerHTML = bulk;
}
if (page === "contact") {
  $("#info").innerHTML = [["Email", S.email, `mailto:${S.email}`], ["Instagram", S.instagramHandle, S.instagramUrl], ["WhatsApp", `+${S.whatsapp}`, wa(HI)], ["YouTube", S.youtubeUrl ? "Watch on YouTube" : "Coming soon", S.youtubeUrl]].map(([l, v, h]) => `<li><div><small>${l}</small>${h ? `<a href="${h}" target="_blank" rel="noopener">${v}</a>` : v}</div></li>`).join("");
  const f = $("#f"); $("#fp").innerHTML += P.map((p) => `<option>${p.name}</option>`).join("");
  f.onsubmit = (e) => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)), er = {};
    if (!d.name.trim()) er.name = "Enter your name.";
    if (!/^[+\d][\d\s-]{6,}$/.test(d.phone.trim())) er.phone = "Enter a valid WhatsApp number.";
    if (d.email.trim() && !/^\S+@\S+\.\S+$/.test(d.email.trim())) er.email = "Enter a valid email or leave it blank.";
    if (!d.message.trim()) er.message = "Tell us what you need.";
    $$(".err", f).forEach((x) => (x.textContent = er[x.dataset.k] || ""));
    if (Object.keys(er).length) return;
    window.open(wa(`Hello Roseva! 🌸\n\nI would like to make an inquiry.\n\nName: ${d.name}\nWhatsApp Number: ${d.phone}\nEmail: ${d.email || "-"}\nProduct Interested In: ${d.product || "-"}\nQuantity: ${d.quantity || "-"}\nInquiry Type: ${d.type}\n\nAdditional Message:\n${d.message}\n\nThank you!`), "_blank", "noopener");
  };
}
if (page === "product") {
  const p = P.find((x) => x.slug === new URLSearchParams(location.search).get("p")), b = $("#pdp");
  if (!p) b.innerHTML = `<p class="center" style="grid-column:1/-1">We couldn’t find that candle. <a href="products.html"><u>See all candles</u></a></p>`;
  else {
    document.title = `${p.name} | Roseva Candles`; $("meta[name=description]").content = `${p.name}${p.tagline ? ": " + p.tagline : ""} ${p.description}`.trim();
    const orderText = "Hello Roseva! 🌸\n\nI am interested in " + p.name + ". Please share availability and ordering details.\n\nThank you!";
    b.innerHTML = `<div><div class="main"><img id="mi" src="${p.images[0]}" alt="${p.name}"></div>${p.images.length > 1 ? `<div class="thumbs">${p.images.map((src,k) => `<button type="button" aria-label="Photo ${k+1}" aria-pressed="${k === 0}"${k === 0 ? ' class="on"' : ""}><img src="${src}" alt=""></button>`).join("")}</div>` : ""}</div><div><a class="back" href="products.html">← All candles</a><h1>${p.name}</h1>${p.note ? `<p class="note">${p.note}</p>` : ""}${p.tagline ? `<p class="tagline">${p.tagline}</p>` : ""}<p>${p.description}</p><a class="btn big" href="${wa(orderText)}" target="_blank" rel="noopener">Order on WhatsApp</a><p class="note">Need more? Bulk orders are available. <a href="contact.html"><u>Contact us</u></a></p></div>`;
    $$(".thumbs button").forEach((x,k) => x.onclick = () => {
      $("#mi").src = p.images[k];
      $$(".thumbs button").forEach((y,j) => { y.classList.toggle("on", j === k); y.setAttribute("aria-pressed", String(j === k)); });
    });
  }
}
// Preview each available photograph on pointer hover and keyboard focus.
const previews = new Map();
function preview(card, start) {
  const frames = [...card.querySelectorAll(".frame")];
  if (frames.length < 2) return;
  if (previews.has(card)) { clearInterval(previews.get(card)); previews.delete(card); }
  let index = 0;
  const show = n => frames.forEach((f,i) => f.classList.toggle("active", i === n));
  if (!start) { show(0); return; }
  const advance = () => { index = (index + 1) % frames.length; show(index); };
  advance();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) previews.set(card, setInterval(advance, 1900));
}
for (const [event, start] of [["pointerover",true],["pointerout",false],["focusin",true],["focusout",false]]) {
  document.addEventListener(event, e => {
    const card = e.target.closest(".card");
    if (card && !card.contains(e.relatedTarget)) preview(card, start);
  });
}
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .1 });
$$(".rv").forEach((x) => io.observe(x));
})();

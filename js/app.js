(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = window.PRODUCTS, S = window.SITE, page = document.body.dataset.page;
let currentTheme = "light";
try { currentTheme = localStorage.getItem("roseva-theme") === "dark" ? "dark" : "light"; } catch {}
document.documentElement.dataset.theme = currentTheme;
const wa = (t) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const HI = "Hello Roseva! 🌸\n\nI am interested in your beautiful candle collection. I would like to know more about your products and pricing.\n\nThank you!";
const pk = (q) => `${q} ${q === 1 ? "piece" : "pieces"}`;
const from = (p) => (p.prices.length ? `From ₹${p.prices[0][1]}` : "Price coming soon");
const card = (p) => `<a class="card rv" href="product.html?p=${p.slug}"><div class="ph"><img src="${p.images[0]}" alt="${p.name}" loading="lazy">${p.images[1] ? `<img class="alt" src="${p.images[1]}" alt="" loading="lazy">` : ""}</div><div class="cb"><h3>${p.name}</h3><p class="tag">${p.tagline}</p><p class="price">${from(p)}</p><span class="btn sm">View details</span></div></a>`;
const tile = (img, h, t, href, ext) => `<a class="tile rv" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}><img src="${img}" alt="" loading="lazy"><div><h3>${h}</h3><p>${t}</p></div></a>`;
const bulk = tile("images/banners/bulk-orders.jpeg", "Bulk orders are available", "Perfect for gifting on any occasion. Tap to ask on WhatsApp.", wa("Hello Roseva! 🌸\n\nI would like to place a bulk order. Please share the details.\n\nThank you!"), 1);
// header, footer, floating WhatsApp
const nav = [["home", "index.html", "Home"], ["products", "products.html", "Our Products"], ["gallery", "gallery.html", "Gallery"], ["about", "about.html", "About Us"], ["contact", "contact.html", "Contact Us"]];
const act = page === "product" ? "products" : page;
$("#hdr").innerHTML = `<div class="nav"><a class="logo" href="index.html"><img src="images/logo/logo.jpeg" alt="Roseva Candles"><span class="hdr-text" id="hdrText">Roséva</span></a><nav class="links" id="links">${nav.map((n) => `<a href="${n[1]}"${n[0] === act ? ' class="on"' : ""}>${n[2]}</a>`).join("")}<a class="wabtn" href="${wa(HI)}" target="_blank" rel="noopener">WhatsApp us</a></nav><a class="btn sm hide-m" href="${wa(HI)}" target="_blank" rel="noopener">WhatsApp us</a><button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch to dark mode">☾</button><button class="burger" aria-label="Menu" aria-expanded="false">☰</button></div>`;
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
$("#ftr").innerHTML = `<div class="ft"><div><img src="images/logo/logo.jpeg" alt="Roseva Candles"><p style="margin-top:12px;max-width:300px">Roseva is a home-based handmade candle brand. Made with Love, Lit with Happiness.</p></div><div><h4>Explore</h4><ul>${nav.map((n) => `<li><a href="${n[1]}">${n[2]}</a></li>`).join("")}</ul></div><div><h4>Say hello</h4><ul><li>Instagram: <a href="${S.instagramUrl}" target="_blank" rel="noopener">${S.instagramHandle}</a></li><li>Email: <a href="mailto:${S.email}">${S.email}</a></li></ul></div></div><p class="copy">© ${new Date().getFullYear()} Roseva Candles. All rights reserved.</p>`;
document.body.insertAdjacentHTML("beforeend", `<a class="fab" href="${wa(HI)}" target="_blank" rel="noopener" aria-label="Chat with Roseva on WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg><span>WhatsApp</span></a>`);
// scroll wordmark: hero "Roséva" glides into the header brand slot, then the tagline fades in
function wordmark() {
  const slot = $("#wmSlot"), wm = $("#wm"), ht = $("#hdrText"), root = document.documentElement;
  if (!slot || !wm || !ht || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  root.classList.add("wm-anim");
  let sx, sy, ex, ey, sc, D, tick = 0;
  const draw = () => {
    const p = Math.min(1, Math.max(0, scrollY / D)), e = p * p * (3 - 2 * p);
    wm.style.transform = `translate3d(${sx + (ex - sx) * e}px,${sy + (ey - sy) * e}px,0) scale(${1 + (sc - 1) * e})`;
    root.classList.toggle("wm-docked", p >= 1);
  };
  const measure = () => {
    const a = slot.getBoundingClientRect(), b = ht.getBoundingClientRect(), fs = parseFloat(getComputedStyle(slot).fontSize);
    sx = a.left + scrollX; sy = a.top + scrollY; ex = b.left; ey = b.top;
    wm.style.fontSize = fs + "px"; sc = parseFloat(getComputedStyle(ht).fontSize) / fs; D = Math.min(320, innerHeight * 0.4); draw();
  };
  addEventListener("scroll", () => { if (!tick) { tick = 1; requestAnimationFrame(() => { tick = 0; draw(); }); } }, { passive: true });
  addEventListener("resize", measure); addEventListener("load", measure);
  if (document.fonts) document.fonts.ready.then(measure);
  measure();
}
if (page === "home") wordmark();
// pages
if (page === "home") {
  const box = $("#slider"); let i = 0, slides = [], timer;
  const go = (n) => { i = (n + slides.length) % slides.length; $(".track", box).style.transform = `translateX(-${i * 100}%)`; $$(".dots button", box).forEach((d, k) => d.classList.toggle("on", k === i)); };
  const play = () => { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => go(i + 1), 4200); };
  const build = () => {
    const per = innerWidth > 900 ? 3 : innerWidth > 560 ? 2 : 1; slides = [];
    for (let s = 0; s < P.length; s += per) slides.push(P.slice(s, s + per));
    box.innerHTML = `<div class="track">${slides.map((g) => `<div class="slide" style="--n:${per}">${g.map((p) => `<a href="product.html?p=${p.slug}"><div class="im"><img src="${p.images[0]}" alt="${p.name}"></div><span>${p.name}</span></a>`).join("")}</div>`).join("")}</div><button class="nv l" aria-label="Previous">‹</button><button class="nv r" aria-label="Next">›</button><div class="dots">${slides.map((_, k) => `<button aria-label="Slide ${k + 1}"></button>`).join("")}</div>`;
    $(".l", box).onclick = () => { go(i - 1); play(); }; $(".r", box).onclick = () => { go(i + 1); play(); };
    $$(".dots button", box).forEach((d, k) => (d.onclick = () => { go(k); play(); })); go(0); play();
  };
  let w = innerWidth; build(); addEventListener("resize", () => { if (Math.abs(innerWidth - w) > 80) { w = innerWidth; build(); } });
  box.onmouseenter = () => clearInterval(timer); box.onmouseleave = play;
  $("#row").innerHTML = P.map(card).join("");
  $("#prev").onclick = () => $("#row").scrollBy({ left: -520, behavior: "smooth" }); $("#next").onclick = () => $("#row").scrollBy({ left: 520, behavior: "smooth" });
  $("#tiles").innerHTML = bulk + tile("images/products/rose-candle/1.jpg", "Customize Your Candle", "Tell us your idea, colour or occasion.", "contact.html");
}
if (page === "products") { $("#grid").innerHTML = P.map(card).join(""); $("#bulk").innerHTML = bulk; }
if (page === "gallery") {
  const V = window.VIDEOS || [];
  $("#vids").innerHTML = V.length ? V.map((v) => `<figure class="card rv"><video controls preload="metadata" playsinline ${v.poster ? `poster="${v.poster}"` : ""} src="${v.file}" style="width:100%;aspect-ratio:4/5;object-fit:cover;background:#000"></video><div class="cb"><h3>${v.title}</h3></div></figure>`).join("") : `<p class="center" style="grid-column:1/-1">Product videos are coming soon. <a href="products.html"><u>See our candles</u></a></p>`;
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
    let sel = 0;
    b.innerHTML = `<div><div class="main"><img id="mi" src="${p.images[0]}" alt="${p.name}"></div>${p.images.length > 1 ? `<div class="thumbs">${p.images.map((s, k) => `<button aria-label="Photo ${k + 1}"${k ? "" : ' class="on"'}><img src="${s}" alt=""></button>`).join("")}</div>` : ""}</div><div><a class="back" href="products.html">← All candles</a><h1>${p.name}</h1>${p.note ? `<p class="note" style="margin:0">${p.note}</p>` : ""}${p.tagline ? `<p class="tagline">${p.tagline}</p>` : ""}${p.description ? `<p>${p.description}</p>` : ""}${p.prices.length ? `<h3 style="margin-top:22px;font-size:20px">${p.prices.length > 1 ? "Choose your pack" : "Price"}</h3><div class="packs">${p.prices.map(([q, r], k) => `<button${k ? "" : ' class="on"'}><small>${pk(q)}</small><b>₹${r}</b></button>`).join("")}</div>` : `<p style="margin-top:22px"><b>Price coming soon</b></p>`}<a id="ob" class="btn big" target="_blank" rel="noopener"></a><p class="note">Need more? Bulk orders are available. <a href="contact.html"><u>Contact us</u></a></p></div>`;
    const upd = () => {
      const ob = $("#ob");
      if (p.prices.length) { const [q, r] = p.prices[sel]; ob.textContent = `Order on WhatsApp · ${pk(q)} · ₹${r}`; ob.href = wa(`Hello Roseva! 🌸\n\nI would like to order:\n${p.name}\nPack: ${pk(q)} – ₹${r}\n\nPlease confirm availability.\n\nThank you!`); }
      else { ob.textContent = "Ask for price on WhatsApp"; ob.href = wa(`Hello Roseva! 🌸\n\nI am interested in: ${p.name}.\nCould you please share the price and details?\n\nThank you!`); }
    };
    $$(".packs button").forEach((x, k) => (x.onclick = () => { sel = k; $$(".packs button").forEach((y, j) => y.classList.toggle("on", j === k)); upd(); }));
    $$(".thumbs button").forEach((x, k) => (x.onclick = () => { $("#mi").src = p.images[k]; $$(".thumbs button").forEach((y, j) => y.classList.toggle("on", j === k)); }));
    upd();
  }
}
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .1 });
$$(".rv").forEach((x) => io.observe(x));
})();

(() => {
  const root = document.querySelector("#hero-showcase");
  if (!root || !window.PRODUCTS) return;
  const first = ["rose-glass-candle", "triple-bloom-candles", "daisy-glass-candle", "peony-flower-candle", "fragrance-jar-candle", "chai-candle"];
  const featured = [...first.map(slug => window.PRODUCTS.find(p => p.slug === slug)).filter(Boolean),
    ...window.PRODUCTS.filter(p => !first.includes(p.slug))];
  const images = [...root.querySelectorAll(".hero-image")];
  const name = root.querySelector("#hero-name"), link = root.querySelector("#hero-link");
  const pause = root.querySelector("#hero-pause");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0, visible = 0, timer, paused = reduced.matches, focused = false, request = 0;
  function schedule() {
    clearInterval(timer);
    if (!paused && !focused && !document.hidden && featured.length > 1)
      timer = setInterval(() => show((index + 1) % featured.length), 4800);
  }
  function show(next) {
    const product = featured[next], token = ++request, preload = new Image();
    preload.onload = () => {
      if (token !== request) return;
      const target = 1 - visible;
      images[target].src = product.images[0];
      images[target].alt = product.name;
      images[target].classList.add("visible");
      images[visible].classList.remove("visible");
      images[visible].alt = "";
      visible = target; index = next;
      name.textContent = product.name;
      if (!reduced.matches && name.animate)
        name.animate([{opacity:0, transform:"translateY(8px)"},{opacity:1, transform:"translateY(0)"}],
          {duration:450, easing:"ease-out"});
      link.href = "product.html?p=" + product.slug;
    };
    preload.src = product.images[0];
  }
  function syncPause() {
    pause.textContent = paused ? "▶" : "Ⅱ";
    pause.setAttribute("aria-label", paused ? "Play product rotation" : "Pause product rotation");
    schedule();
  }
  root.querySelector("#hero-prev").onclick = () => { show((index + featured.length - 1) % featured.length); schedule(); };
  root.querySelector("#hero-next").onclick = () => { show((index + 1) % featured.length); schedule(); };
  pause.onclick = () => { paused = !paused; syncPause(); };
  root.addEventListener("focusin", () => { focused = true; schedule(); });
  root.addEventListener("focusout", e => { if (!root.contains(e.relatedTarget)) { focused = false; schedule(); } });
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", () => { paused = reduced.matches; syncPause(); });
  syncPause();
})();

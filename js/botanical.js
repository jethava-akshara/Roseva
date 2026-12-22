(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const shapes = {
    petal: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M24 43C13 35 5 24 9 13c3-8 12-10 17-5 7-5 15-1 16 7 2 11-8 22-18 28Z"/><path d="M24 40c-2-11-4-19-1-29" fill="none" stroke="var(--lt2)" stroke-width="1.5" opacity=".55"/></svg>',
    leaf: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M6 42C5 20 18 7 43 4c-2 23-16 38-37 38Z"/><path d="M5 44 37 12M15 34l-1-10m9 2 1-12m-1 13 12-3" fill="none" stroke="var(--lt2)" stroke-width="1.5" opacity=".65"/></svg>',
    rose: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M24 42C11 39 5 31 7 21 2 13 11 6 18 8c5-6 13-5 18 1 10 1 12 10 7 17 0 9-8 16-19 16Z"/><g fill="none" stroke="var(--lt2)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"><path d="M8 22c5 1 10 6 15 15m19-13c-8 2-14 7-19 13M15 15c2 9 7 15 11 17 9-3 14-11 13-17M18 10c-2 7 2 14 8 17 7-4 10-11 7-17m-12 3c7-5 12 0 9 6-5 5-10 1-9-6Z"/></g></svg>'
  };
  const layer = document.createElement("div");
  layer.className = "floral-atmosphere";
  layer.setAttribute("aria-hidden", "true");
  const positions = [3, 94, 12, 86, 52, 7, 96, 25, 76, 41, 14, 89, 65, 5, 81, 34, 58, 97, 19, 71, 46, 9, 91, 62];
  positions.forEach((x, i) => {
    const type = ["petal", "leaf", "rose"][i % 3];
    const el = document.createElement("span");
    el.className = "floral-float " + type;
    el.style.cssText = `--x:${x}%;--size:${26 + (i % 4) * 6}px;--alpha:${.28 + (i % 3) * .035};--duration:${23 + (i % 5) * 3}s;--delay:-${2 + i * 1.8}s`;
    el.innerHTML = shapes[type];
    layer.appendChild(el);
  });
  document.body.prepend(layer);
})();

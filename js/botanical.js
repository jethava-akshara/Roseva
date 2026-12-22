(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const shapes = {
    petal: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M24 43C13 35 5 24 9 13c3-8 12-10 17-5 7-5 15-1 16 7 2 11-8 22-18 28Z"/><path d="M24 40c-2-11-4-19-1-29" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    leaf: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="currentColor" d="M6 42C5 20 18 7 43 4c-2 23-16 38-37 38Z"/><path d="M5 44 37 12M15 34l-1-10m9 2 1-12m-1 13 12-3" fill="none" stroke="var(--lt2)" stroke-width="1.5"/></svg>',
    rose: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M24 42C11 39 5 31 7 21 2 13 11 6 18 8c5-6 13-5 18 1 10 1 12 10 7 17 0 9-8 16-19 16Z"/><path d="M8 22c5 1 10 6 15 15m19-13c-8 2-14 7-19 13M15 15c2 9 7 15 11 17 9-3 14-11 13-17M18 10c-2 7 2 14 8 17 7-4 10-11 7-17m-12 3c7-5 12 0 9 6-5 5-10 1-9-6Z"/></g></svg>'
  };
  const layer = document.createElement("div");
  layer.className = "floral-atmosphere";
  layer.setAttribute("aria-hidden", "true");
  const positions = [2, 94, 9, 86, 1, 97, 19, 79, 5, 91, 32, 70, 13, 89, 24, 76, 4, 96, 39, 63, 16, 83, 28, 72];
  positions.forEach((x, i) => {
    const type = ["petal", "leaf", "rose", "petal", "leaf"][i % 5];
    const el = document.createElement("span");
    el.className = "floral-float " + type;
    el.style.cssText = `--x:${x}%;--size:${22 + (i % 4) * 7}px;--alpha:${.19 + (i % 3) * .035};--duration:${23 + (i % 5) * 3}s;--delay:-${i * 2.1}s`;
    el.innerHTML = type === "rose"
      ? shapes[type].replace("<g fill=", '<path fill="currentColor" opacity=".35" d="M24 42C11 39 5 31 7 21 2 13 11 6 18 8c5-6 13-5 18 1 10 1 12 10 7 17 0 9-8 16-19 16Z"/><g fill=')
      : shapes[type];
    layer.appendChild(el);
  });
  document.body.prepend(layer);
})();

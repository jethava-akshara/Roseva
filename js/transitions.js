(() => {
  // Let supported browsers cross-fade the two documents without a loading flash.
  if (window.isSecureContext && "CSSViewTransitionRule" in window && location.protocol !== "file:") return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const body = document.body;
  if (!body) return;
  let navigationTimer;
  function enter() {
    body.classList.remove("page-leaving", "page-entering");
    if (!reduced.matches) {
      body.classList.add("page-entering");
      setTimeout(() => body.classList.remove("page-entering"), 420);
    }
  }
  enter();
  window.addEventListener("pageshow", event => {
    clearTimeout(navigationTimer);
    if (event.persisted) enter();
  });
  document.addEventListener("click", event => {
    if (reduced.matches || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    let destination;
    try { destination = new URL(link.href, location.href); } catch { return; }
    const directory = path => path.slice(0, path.lastIndexOf("/") + 1);
    if (destination.protocol !== location.protocol || destination.host !== location.host ||
        directory(destination.pathname) !== directory(location.pathname) ||
        !(/\.html$/i.test(destination.pathname) || destination.pathname.endsWith("/"))) return;
    if (destination.pathname === location.pathname && destination.search === location.search) return;
    event.preventDefault();
    if (body.classList.contains("page-leaving")) return;
    body.classList.remove("page-entering");
    body.classList.add("page-leaving");
    navigationTimer = setTimeout(() => { location.href = destination.href; }, 120);
    setTimeout(() => body.classList.remove("page-leaving"), 1500);
  });
})();

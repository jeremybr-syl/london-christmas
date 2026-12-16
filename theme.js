(() => {
  "use strict";
  const key = "london-bricks-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  if (!["light","dark"].includes(choice)) choice = null;
  let mode;
  function apply() {
    mode = choice || (system.matches ? "dark" : "light");
    document.documentElement.dataset.theme = mode;
    const dark = mode === "dark";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#111d29" : "#14283b");
    const button = document.getElementById("theme-toggle");
    if (button) {
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("title", dark ? "Activer le mode jour" : "Activer le mode nuit");
    }
  }
  apply();
  function init() {
    apply();
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      choice = mode === "dark" ? "light" : "dark";
      try { localStorage.setItem(key, choice); } catch {}
      apply();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
  if (system.addEventListener) system.addEventListener("change", apply);
  else system.addListener?.(apply);
})();

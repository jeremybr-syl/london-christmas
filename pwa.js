(() => {
  "use strict";
  const install = document.getElementById("install-app");
  const modal = document.getElementById("install-help");
  const close = document.getElementById("close-help");
  const status = document.getElementById("offline-status");
  let pendingPrompt = null;
  let cacheReady = false;
  const standalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  function refresh() {
    install.hidden = standalone();
    const online = navigator.onLine;
    status.textContent = !online ? (cacheReady ? "Hors connexion · carnet disponible" : "Hors connexion") : (cacheReady ? "Carnet disponible hors connexion" : "Préparation du mode hors connexion…");
    status.dataset.state = cacheReady ? "ready" : "pending";
  }
  window.addEventListener("online", refresh);
  window.addEventListener("offline", refresh);
  window.matchMedia("(display-mode: standalone)").addEventListener?.("change", refresh);
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    pendingPrompt = event;
    refresh();
  });
  install.addEventListener("click", async () => {
    if (pendingPrompt) {
      const p = pendingPrompt; pendingPrompt = null;
      try { await p.prompt(); await p.userChoice; }
      catch { modal.showModal(); }
    } else { modal.showModal(); }
    refresh();
  });
  close.addEventListener("click", () => modal.close());
  window.addEventListener("appinstalled", () => {pendingPrompt = null; refresh();});
  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.register("./sw.js").then(() => navigator.serviceWorker.ready).then(() => {
      cacheReady = true; refresh();
    }).catch(() => {
      status.textContent = "Mode hors connexion indisponible sur ce navigateur.";
      status.dataset.state = "error";
    });
  } else {
    status.textContent = "Le mode hors connexion nécessite un hébergement HTTPS.";
    status.dataset.state = "error";
    install.hidden = true;
  }
  if ("serviceWorker" in navigator && window.isSecureContext) refresh();
})();

// QuietFeed — Zero-Flicker Attribute Controller, Shorts Redirect & Autoplay Guard
(() => {
  if (window.__quietFeedLoaded) return;
  window.__quietFeedLoaded = true;

  const DEF = {
    enabled: true,
    hideHome: true,
    hideShorts: true,
    redirectShorts: true,
    hideSidebar: true,
    hideComments: false,
    hideEndCards: true,
    hideChat: false,
    disableAutoplay: false,
    grayThumbs: false,
    pauseUntil: 0
  };

  let pauseTimer = null;

  function enforceAutoplayOff() {
    const btn = document.querySelector('.ytp-autonav-toggle-button[aria-checked="true"]');
    if (btn) btn.click();
  }

  function apply(c) {
    const cfg = { ...DEF, ...(c || {}) };
    const paused = cfg.pauseUntil > Date.now();
    const active = Boolean(cfg.enabled && !paused);

    clearTimeout(pauseTimer);
    if (paused) {
      pauseTimer = setTimeout(() => {
        chrome.storage.local.get("qfCfg", ({ qfCfg }) => apply(qfCfg));
      }, Math.max(500, cfg.pauseUntil - Date.now() + 100));
    }

    const ds = document.documentElement.dataset;
    ds.qfHome = active && cfg.hideHome ? "1" : "0";
    ds.qfShorts = active && cfg.hideShorts ? "1" : "0";
    ds.qfSidebar = active && cfg.hideSidebar ? "1" : "0";
    ds.qfComments = active && cfg.hideComments ? "1" : "0";
    ds.qfEndcards = active && cfg.hideEndCards ? "1" : "0";
    ds.qfChat = active && cfg.hideChat ? "1" : "0";
    ds.qfGray = active && cfg.grayThumbs ? "1" : "0";

    if (active && cfg.redirectShorts && location.pathname.startsWith("/shorts/")) {
      const id = location.pathname.split("/shorts/")[1]?.split(/[/?#]/)[0];
      if (id) location.replace(`https://www.youtube.com/watch?v=${id}`);
    }

    if (active && cfg.disableAutoplay) {
      enforceAutoplayOff();
      setTimeout(enforceAutoplayOff, 900);
    }
  }

  chrome.storage.local.get("qfCfg", ({ qfCfg }) => apply(qfCfg));
  chrome.storage.onChanged.addListener((ch) => {
    if (ch.qfCfg?.newValue) apply(ch.qfCfg.newValue);
  });
  window.addEventListener("yt-navigate-finish", () => {
    chrome.storage.local.get("qfCfg", ({ qfCfg }) => apply(qfCfg));
  });
})();

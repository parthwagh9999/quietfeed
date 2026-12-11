const $ = (id) => document.getElementById(id);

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

let pauseTick = null;

function toast(m) {
  const t = $("toast");
  if (!t) return;
  t.textContent = m;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1600);
}

async function getCfg() {
  const { qfCfg } = await chrome.storage.local.get("qfCfg");
  return { ...DEF, ...(qfCfg || {}) };
}

async function save(p) {
  await chrome.storage.local.set({ qfCfg: { ...(await getCfg()), ...p } });
  render();
}

function updatePauseLabel(pauseUntil) {
  clearInterval(pauseTick);
  const remMs = (pauseUntil || 0) - Date.now();
  if (remMs <= 0) {
    $("pauseBtn").textContent = "Pause 15m";
    return;
  }
  const setTxt = () => {
    const ms = (pauseUntil || 0) - Date.now();
    if (ms <= 0) {
      $("pauseBtn").textContent = "Pause 15m";
      clearInterval(pauseTick);
      return;
    }
    const mins = Math.ceil(ms / 60000);
    $("pauseBtn").textContent = `Resume (${mins}m left)`;
  };
  setTxt();
  pauseTick = setInterval(setTxt, 15000);
}

async function render() {
  const c = await getCfg();
  $("enToggle").checked = c.enabled;
  $("tHome").checked = c.hideHome;
  $("tShorts").checked = c.hideShorts;
  $("tSide").checked = c.hideSidebar;
  $("tComm").checked = c.hideComments;
  $("tEnd").checked = c.hideEndCards;
  $("tChat").checked = c.hideChat;
  $("tAuto").checked = c.disableAutoplay;
  $("tGray").checked = c.grayThumbs;

  const isStudy = c.enabled && c.hideHome && c.hideShorts && c.hideSidebar && c.hideComments && c.hideEndCards && c.grayThumbs;
  const isIntent = c.enabled && c.hideHome && c.hideShorts && c.hideSidebar && !c.hideComments && c.hideEndCards && !c.grayThumbs;
  $("preStudy").classList.toggle("active", Boolean(isStudy));
  $("preIntent").classList.toggle("active", Boolean(isIntent));
  $("preOff").classList.toggle("active", !c.enabled);

  updatePauseLabel(c.pauseUntil);
}

$("enToggle").addEventListener("change", (e) => save({ enabled: e.target.checked, pauseUntil: 0 }));
$("tHome").addEventListener("change", (e) => save({ hideHome: e.target.checked }));
$("tShorts").addEventListener("change", (e) => save({ hideShorts: e.target.checked, redirectShorts: e.target.checked }));
$("tSide").addEventListener("change", (e) => save({ hideSidebar: e.target.checked }));
$("tComm").addEventListener("change", (e) => save({ hideComments: e.target.checked }));
$("tEnd").addEventListener("change", (e) => save({ hideEndCards: e.target.checked }));
$("tChat").addEventListener("change", (e) => save({ hideChat: e.target.checked }));
$("tAuto").addEventListener("change", (e) => save({ disableAutoplay: e.target.checked }));
$("tGray").addEventListener("change", (e) => save({ grayThumbs: e.target.checked }));

$("preStudy").addEventListener("click", () => save({
  enabled: true, pauseUntil: 0, hideHome: true, hideShorts: true, redirectShorts: true,
  hideSidebar: true, hideComments: true, hideEndCards: true, hideChat: true, disableAutoplay: true, grayThumbs: true
}));

$("preIntent").addEventListener("click", () => save({
  enabled: true, pauseUntil: 0, hideHome: true, hideShorts: true, redirectShorts: true,
  hideSidebar: true, hideComments: false, hideEndCards: true, hideChat: false, disableAutoplay: false, grayThumbs: false
}));

$("preOff").addEventListener("click", () => save({ enabled: false, pauseUntil: 0 }));

$("pauseBtn").addEventListener("click", async () => {
  const c = await getCfg();
  if ((c.pauseUntil || 0) > Date.now()) {
    await save({ pauseUntil: 0 });
    toast("QuietFeed resumed");
  } else {
    await save({ pauseUntil: Date.now() + 15 * 60 * 1000 });
    toast("Paused for 15 minutes");
  }
});

$("resetBtn").addEventListener("click", async () => {
  await chrome.storage.local.set({ qfCfg: { ...DEF } });
  toast("Reset to defaults");
  render();
});

render();

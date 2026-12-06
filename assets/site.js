// Maps with Meaning: shared script for every page. Optional: pages work without it.

// PLACEHOLDER: GOATCOUNTER_CODE — the "code" part of https://CODE.goatcounter.com.
// Analytics stay off until this is set.
const GOATCOUNTER_CODE = "GOATCOUNTER_CODE";

// Analytics: GoatCounter, no cookies. Page views are counted by path, with
// ?src= kept and every other query parameter dropped.
(() => {
  if (!GOATCOUNTER_CODE || GOATCOUNTER_CODE === "GOATCOUNTER_CODE") return;
  const src = new URLSearchParams(location.search).get("src");
  const clean = src ? src.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 60) : "";
  window.goatcounter = { path: location.pathname + (clean ? "?src=" + clean : "") };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.appendChild(s);
})();

// Count an event, e.g. a form submission. Does nothing while analytics are off.
window.mwmTrack = (path, title) => {
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path, title, event: true });
  }
};

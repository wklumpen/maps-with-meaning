// Maps with Meaning: campaign landing page.
// Everything here is optional: the page and form work without JavaScript.

// PLACEHOLDER: GOATCOUNTER_CODE — the "code" part of https://CODE.goatcounter.com.
// Analytics stay off until this is set.
const GOATCOUNTER_CODE = "GOATCOUNTER_CODE";

// Where a visitor came from: ?src=… if present (e.g. ?src=strategists-ep42),
// otherwise "strategists-direct". Only letters, digits, - and _ are kept.
const src = (() => {
  const raw = new URLSearchParams(location.search).get("src") || "";
  const clean = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 60);
  return clean || "strategists-direct";
})();

// Analytics: GoatCounter, no cookies. Page views are counted by path, with
// ?src= kept and every other query parameter dropped.
const analyticsOn = GOATCOUNTER_CODE && GOATCOUNTER_CODE !== "GOATCOUNTER_CODE";
if (analyticsOn) {
  const hasSrc = new URLSearchParams(location.search).has("src");
  window.goatcounter = {
    path: location.pathname + (hasSrc ? "?src=" + src : ""),
  };
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.appendChild(s);
}

function trackEvent(name, title) {
  if (analyticsOn && window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path: name, title, event: true });
  }
}

// Inquiry form: submit in place, show the result inline. The endpoint is the
// form's action attribute, so the no-JS fallback posts to the same place.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("inquiry");
  if (!form) return;
  const status = document.getElementById("form-status");
  const button = form.querySelector('button[type="submit"]');
  form.elements.src.value = src;

  const mail = document.querySelector('.site-footer a[href^="mailto:"]');
  const emailFallback = mail ? ` or email ${mail.textContent.trim()}` : "";

  function show(message, isError) {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
    status.focus();
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Honeypot filled: a bot. Look successful, send nothing.
    if (form.elements._gotcha.value) {
      form.classList.add("is-sent");
      show("Thanks. I'll be in touch.", false);
      return;
    }

    if (form.getAttribute("action").includes("FORM_ENDPOINT")) {
      show(`The form isn't connected yet. Please try again later${emailFallback}.`, true);
      return;
    }

    const data = new FormData(form);
    // Send ticked needs as one readable line rather than repeated fields.
    const needs = data.getAll("needs");
    data.delete("needs");
    data.set("needs", needs.length ? needs.join(", ") : "None ticked");

    button.disabled = true;
    button.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      form.classList.add("is-sent");
      // PLACEHOLDER: TURNAROUND — keep "48 hours" in step with "How it works".
      show("Thanks, that's sent. I'll reply within 48 hours with a scope and a quote.", false);
      trackEvent(`inquiry-submitted/${src}`, "Inquiry form submitted");
    } catch (err) {
      show(`That didn't send. Please try again${emailFallback}.`, true);
    } finally {
      button.disabled = false;
      button.textContent = "Send inquiry";
    }
  });
});

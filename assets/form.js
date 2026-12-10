// Inquiry forms (class "inquiry"): submit in place and show the result inline.
// Optional: without JavaScript a form posts straight to its action, so both
// paths send to the same place. A form's data-sent attribute is its thank-you
// message.

document.addEventListener("DOMContentLoaded", () => {
  // Where the visitor came from: ?src=… if present, otherwise each form's own default.
  const raw = new URLSearchParams(location.search).get("src") || "";
  const src = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 60);

  document.querySelectorAll("form.inquiry").forEach((form) => {
    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');
    const label = button.textContent;
    if (src && form.elements.src) form.elements.src.value = src;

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
        show("The form isn't connected yet. Please try again later.", true);
        return;
      }

      const data = new FormData(form);
      // Send ticked needs as one readable line rather than repeated fields.
      if (form.elements.needs) {
        const needs = data.getAll("needs");
        data.delete("needs");
        data.set("needs", needs.length ? needs.join(", ") : "None ticked");
      }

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
        show(form.dataset.sent || "Thanks, that's sent. I'll be in touch.", false);
        if (window.mwmTrack) window.mwmTrack(`inquiry-submitted/${form.elements.src.value}`, "Inquiry form submitted");
      } catch (err) {
        show("That didn't send. Please try again in a few minutes.", true);
      } finally {
        button.disabled = false;
        button.textContent = label;
      }
    });
  });
});

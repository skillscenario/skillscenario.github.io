const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    nav.classList.toggle("nav-open", !expanded);
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const purchaseButton = document.querySelector("#purchase-button");
if (purchaseButton) {
  const checkoutNote = document.querySelector("#checkout-note");
  const configuredLink = window.SKILLSCENARIO_CONFIG?.stripePaymentLink?.trim();
  if (checkoutNote && configuredLink) {
    checkoutNote.textContent = "Secure checkout powered by Stripe. A one-time purchase.";
  }

  purchaseButton.addEventListener("click", () => {
    const link = window.SKILLSCENARIO_CONFIG?.stripePaymentLink?.trim();
    const note = document.querySelector("#checkout-note");
    if (link) {
      window.location.assign(link);
      return;
    }
    if (note) {
      note.textContent = "Stripe checkout is not connected yet. Add your Stripe Payment Link in site-config.js to accept purchases.";
      note.classList.add("checkout-unconfigured");
    }
  });
}

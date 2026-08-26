export function initPricing() {
  const toggle = document.querySelector("[data-pricing-toggle]");
  if (!toggle) return;

  const prices = document.querySelectorAll("[data-price]");
  const formatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  });

  toggle.addEventListener("click", () => {
    const isYearly = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", String(isYearly));

    prices.forEach((el) => {
      const val = isYearly ? el.dataset.yearly : el.dataset.monthly;
      if (val !== undefined) {
        el.textContent = formatter.format(Number(val));
      }
    });
  });
}
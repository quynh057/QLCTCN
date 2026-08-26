export function initFaq() {
  const root = document.getElementById("faq");
  if (!root) return;

  root.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-faq-trigger]");
    if (!trigger) return;

    const willOpen = trigger.getAttribute("aria-expanded") !== "true";
    const allTriggers = root.querySelectorAll("[data-faq-trigger]");

    // Đóng toàn bộ các mục khác
    allTriggers.forEach((t) => {
      t.setAttribute("aria-expanded", "false");
      const content = document.getElementById(t.getAttribute("aria-controls"));
      if (content) content.classList.add("hidden");
    });

    // Mở mục vừa bấm
    if (willOpen) {
      trigger.setAttribute("aria-expanded", "true");
      const content = document.getElementById(trigger.getAttribute("aria-controls"));
      if (content) content.classList.remove("hidden");
    }
  });
}
export function initTheme() {
  const toggle = document.querySelector("[data-theme-toggle]");
  if (!toggle) return;

  function updateUI(isDark) {
    document.documentElement.classList.toggle("dark", isDark);
    toggle.setAttribute("aria-checked", String(isDark));
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  toggle.addEventListener("click", () => {
    const isDark = !document.documentElement.classList.contains("dark");
    updateUI(isDark);
  });
}
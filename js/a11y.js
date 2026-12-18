(function () {
  "use strict";

  let currentSize = 16;

  function applySettings() {
    document.documentElement.style.setProperty("--base-size", `${currentSize}px`);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const decBtn = document.getElementById("a11y-font-dec");
    const incBtn = document.getElementById("a11y-font-inc");
    const themeBtn = document.getElementById("a11y-theme-toggle");
    const contrastBtn = document.getElementById("a11y-contrast-toggle");
    const panel = document.getElementById("a11y-panel");
    const toggleBtn = document.getElementById("a11y-toggle-btn");

    if (toggleBtn && panel) {
      toggleBtn.addEventListener("click", () => {
        const isHidden = panel.classList.toggle("hidden");
        toggleBtn.setAttribute("aria-expanded", String(!isHidden));
      });
    }

    if (decBtn) {
      decBtn.addEventListener("click", () => {
        currentSize = Math.max(13, currentSize - 1);
        applySettings();
      });
    }

    if (incBtn) {
      incBtn.addEventListener("click", () => {
        currentSize = Math.min(22, currentSize + 1);
        applySettings();
      });
    }

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        document.body.classList.remove("high-contrast");
        const isLight = document.body.classList.toggle("light-mode");
        themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
      });
    }

    if (contrastBtn) {
      contrastBtn.addEventListener("click", () => {
        document.body.classList.remove("light-mode");
        if (themeBtn) themeBtn.textContent = "Light Mode";
        document.body.classList.toggle("high-contrast");
      });
    }
  });
})();
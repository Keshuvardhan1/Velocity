document.addEventListener("DOMContentLoaded", () => {
  const htmlElement = document.documentElement;

  const themeToggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;

  if (savedTheme === "dark" || (!savedTheme && systemPrefersDark)) {
    htmlElement.setAttribute("data-theme", "dark");
    if (themeToggleBtn) themeToggleBtn.textContent = "☀️";
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = htmlElement.getAttribute("data-theme");
      if (currentTheme === "dark") {
        htmlElement.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        themeToggleBtn.textContent = "🌓";
      } else {
        htmlElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeToggleBtn.textContent = "☀️";
      }
    });
  }

  const mirrorToggleBtns = document.querySelectorAll(".mirror-toggle");
  const savedDir = localStorage.getItem("dir") || "ltr";
  htmlElement.setAttribute("dir", savedDir);

  mirrorToggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currentDir = htmlElement.getAttribute("dir");
      const newDir = currentDir === "rtl" ? "ltr" : "rtl";
      htmlElement.setAttribute("dir", newDir);
      localStorage.setItem("dir", newDir);
    });
  });

  const forms = document.querySelectorAll("form");

  forms.forEach((form) => {
    form.setAttribute("novalidate", true);

    form.addEventListener("submit", (e) => {
      let isValid = true;

      form
        .querySelectorAll(".error-tooltip")
        .forEach((tooltip) => tooltip.remove());
      form
        .querySelectorAll(".input-error")
        .forEach((input) => input.classList.remove("input-error"));

      const inputs = form.querySelectorAll(
        "input[required], textarea[required], select[required]",
      );

      inputs.forEach((input) => {
        let errorMessage = "";

        if (!input.value.trim()) {
          errorMessage = "This field is required";
        } else if (input.type === "email") {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            errorMessage = "Please enter a valid email";
          }
        } else if (input.type === "password" && input.value.length < 8) {
          errorMessage = "Must be at least 8 characters";
        }

        if (errorMessage) {
          isValid = false;

          input.classList.add("input-error");

          const tooltip = document.createElement("div");
          tooltip.className = "error-tooltip";
          tooltip.textContent = errorMessage;

          const parentGroup = input.closest(".input-group");
          if (parentGroup) {
            parentGroup.appendChild(tooltip);
          }
        }
      });

      if (!isValid) {
        e.preventDefault();
      }
    });

    form.addEventListener("input", (e) => {
      if (e.target.classList.contains("input-error")) {
        e.target.classList.remove("input-error");
        const parentGroup = e.target.closest(".input-group");
        if (parentGroup) {
          const tooltip = parentGroup.querySelector(".error-tooltip");
          if (tooltip) tooltip.remove();
        }
      }
    });
  });
});

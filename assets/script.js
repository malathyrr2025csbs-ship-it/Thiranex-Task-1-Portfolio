/* =====================================
   MALATHY R R - PORTFOLIO
   THIRANEX TASK 2
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  // 1. MOBILE NAVIGATION

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", isOpen);

    });

    navigation.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");

      });

    });

  }

  // 2. AUTOMATIC COPYRIGHT YEAR

  const yearElement = document.querySelector("[data-current-year]");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 3. LIGHT AND DARK MODE

  const header = document.querySelector(".header-inner");

  if (header) {

    const themeButton = document.createElement("button");

    themeButton.className = "theme-toggle";
    themeButton.type = "button";
    themeButton.setAttribute("aria-label", "Switch colour theme");

    header.appendChild(themeButton);

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }

    function updateThemeButton() {

      const currentTheme =
        document.documentElement.getAttribute("data-theme");

      if (currentTheme === "dark") {
        themeButton.textContent = "☀️ Light";
      } else {
        themeButton.textContent = "🌙 Dark";
      }

    }

    updateThemeButton();

    themeButton.addEventListener("click", function () {

      const currentTheme =
        document.documentElement.getAttribute("data-theme");

      const newTheme =
        currentTheme === "dark" ? "light" : "dark";

      document.documentElement.setAttribute("data-theme", newTheme);

      localStorage.setItem("portfolio-theme", newTheme);

      updateThemeButton();

    });

  }

});

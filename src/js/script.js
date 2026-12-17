const header = document.querySelector("header");
const navLinks = document.querySelectorAll(".nav-link");
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
const themeToggle = document.querySelector("#theme-toggle");
const sunIcon = document.querySelector("#theme-toggle-sun");
const moonIcon = document.querySelector("#theme-toggle-moon");

function updateNavbarState() {
  if (!header) return;
  const isScrolled = window.scrollY > 10;

  if (isScrolled) {
    header.classList.add("navbar-fixed");
    navLinks.forEach((link) => link.classList.remove("lg:text-white"));
  } else {
    header.classList.remove("navbar-fixed");
    navLinks.forEach((link) => link.classList.add("lg:text-white"));
  }
}

window.addEventListener("scroll", updateNavbarState, { passive: true });
updateNavbarState();

function closeMobileMenu() {
  if (!hamburger || !navMenu) return;
  hamburger.classList.remove("hamburger-active");
  hamburger.setAttribute("aria-expanded", "false");
  navMenu.classList.add("hidden");
}

if (hamburger && navMenu) {
  hamburger.addEventListener("click", (event) => {
    event.stopPropagation();
    const isActive = hamburger.classList.toggle("hamburger-active");
    hamburger.setAttribute("aria-expanded", String(isActive));
    navMenu.classList.toggle("hidden");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !hamburger.contains(event.target)) {
      closeMobileMenu();
    }
  });
}

function syncThemeIcons() {
  if (!sunIcon || !moonIcon) return;
  const isDark = document.documentElement.classList.contains("dark");
  sunIcon.classList.toggle("hidden", !isDark);
  moonIcon.classList.toggle("hidden", isDark);
}

syncThemeIcons();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    syncThemeIcons();
  });
}

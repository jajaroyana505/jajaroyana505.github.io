const header = document.querySelector("header");
const navLinks = document.querySelectorAll(".nav-link");
const hamburger = document.querySelector("#hamburger");
const navMenu = document.querySelector("#nav-menu");
const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = document.querySelector("#theme-label");

function updateNavbarState() {
  if (!header) return;
  const isScrolled = window.scrollY > 10;
  header.classList.toggle("navbar-fixed", isScrolled);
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

function syncThemeLabel() {
  if (!themeLabel) return;
  const isDark = document.documentElement.classList.contains("dark");
  themeLabel.textContent = isDark ? "LIGHT" : "DARK";
}

syncThemeLabel();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    syncThemeLabel();
  });
}

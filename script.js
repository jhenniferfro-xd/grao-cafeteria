const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const mobileLinks = mobileMenu.querySelectorAll("a");

function toggleMenu(forceState) {
  const isOpen =
    typeof forceState === "boolean"
      ? forceState
      : !mobileMenu.classList.contains("open");

  mobileMenu.classList.toggle("open", isOpen);
  menuButton.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
}

menuButton.addEventListener("click", () => {
  toggleMenu();
});

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    toggleMenu(false);
  });
});

document.addEventListener("click", (event) => {
  const isClickInsideMenu = mobileMenu.contains(event.target);
  const isClickOnButton = menuButton.contains(event.target);

  if (!isClickInsideMenu && !isClickOnButton && mobileMenu.classList.contains("open")) {
    toggleMenu(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
    toggleMenu(false);
  }
});
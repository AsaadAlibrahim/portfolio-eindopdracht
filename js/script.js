const huidigJaar = new Date().getFullYear();

for (const plek of document.querySelectorAll("[data-jaar]")) {
    plek.textContent = huidigJaar;
}
const menuKnop = document.querySelector("#menu-knop");
const menu = document.querySelector("#menu");

if (menuKnop && menu) {
    menuKnop.addEventListener("click", function () {
        menu.classList.toggle("hidden");
        menuKnop.setAttribute("aria-expanded", !menu.classList.contains("hidden"));
    });
}
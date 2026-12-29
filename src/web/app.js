const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menu-toggle");
const backdrop = document.querySelector("#mobile-backdrop");
const todayLabel = document.querySelector("#today-label");

function closeMobileMenu() {
  sidebar?.classList.remove("open");
  backdrop?.classList.remove("show");
  menuToggle?.setAttribute("aria-expanded", "false");
}

menuToggle?.addEventListener("click", () => {
  const isOpen = sidebar?.classList.toggle("open") ?? false;
  backdrop?.classList.toggle("show", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

backdrop?.addEventListener("click", closeMobileMenu);

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    closeMobileMenu();
  });
});

if (todayLabel) {
  const now = new Date();
  todayLabel.textContent = new Intl.DateTimeFormat("th-TH", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(now);
}

async function includePartials() {
  const slots = document.querySelectorAll("[data-include]");
  await Promise.all(
    Array.from(slots).map(async (slot) => {
      const file = slot.getAttribute("data-include");
      const res = await fetch(file);
      slot.innerHTML = await res.text();
    })
  );
  initNav();
}

function initNav() {
  const page = document.body.getAttribute("data-page");
  document.querySelectorAll("[data-nav] a[data-key]").forEach((link) => {
    if (link.getAttribute("data-key") === page) link.classList.add("active");
  });

  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  includePartials();
  if (window.AOS) AOS.init({ once: true, duration: 800, easing: "ease-out-cubic" });
});

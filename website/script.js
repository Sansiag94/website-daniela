// Ajusta este enlace si cambia el número o el mensaje de compra.
const whatsappUrl = "https://wa.me/573178945226?text=Hola%2C%20quiero%20pedir%20Col%C3%A1ngelo.%20%C2%BFMe%20puedes%20dar%20m%C3%A1s%20informaci%C3%B3n%3F";

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const animatedItems = document.querySelectorAll("[data-animate]");
const pageName = document.body.dataset.page;

if (header) {
  const syncHeaderState = () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  };

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState, { passive: true });
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("is-open", !expanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    });
  });
}

if (navLinks.length && pageName) {
  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const normalizedHref = href.replace("../", "");

    const matches =
      (pageName === "inicio" && normalizedHref === "index.html") ||
      normalizedHref.includes(`${pageName}.html`);

    if (matches) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

document.querySelectorAll("[href*='wa.me/573178945226']").forEach((link) => {
  link.setAttribute("href", whatsappUrl);
});

if ("IntersectionObserver" in window && animatedItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  animatedItems.forEach((item) => revealObserver.observe(item));
} else {
  animatedItems.forEach((item) => item.classList.add("is-visible"));
}

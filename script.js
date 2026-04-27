const yearNode = document.querySelector("#year");
const topbar = document.querySelector(".topbar");
const navToggle = document.querySelector(".nav-toggle");
const topnavLinks = document.querySelectorAll(".topnav a");

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (topbar && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = topbar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  topnavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      topbar.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealNodes = document.querySelectorAll(
  ".section, .product-card, .lookbook-shot, .intro-card, .intro-grid article, .manifesto-card"
);

revealNodes.forEach((node) => {
  node.setAttribute("data-reveal", "");
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    }
  );

  revealNodes.forEach((node) => observer.observe(node));
} else {
  revealNodes.forEach((node) => {
    node.classList.add("is-visible");
  });
}

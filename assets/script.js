// Smooth scroll for in-page navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();

    // Remove 'active' class from all in-page nav links
    document.querySelectorAll('a[href^="#"]').forEach((el) =>
      el.classList.remove("active")
    );
    // Add 'active' class to the clicked anchor
    anchor.classList.add("active");

    const yOffset = window.innerWidth <= 900 ? 80 : 20;
    const y =
      target.getBoundingClientRect().top + window.pageYOffset - yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  });
});

// Reveal-on-scroll animations for elements with .reveal
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: just show all of them
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Mobile nav toggle
const mobileToggle = document.querySelector(".mobile-nav-toggle");
const pageShell = document.querySelector(".page-shell");

if (mobileToggle && pageShell) {
  mobileToggle.addEventListener("click", () => {
    document.body.classList.toggle("mobile-nav-open");
  });
}


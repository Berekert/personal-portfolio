document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menu-icon");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("section[id]");

  // ----- Mobile menu toggle -----
  if (menuIcon && navLinks) {
    menuIcon.addEventListener("click", () => {
      const open = navLinks.classList.toggle("active");
      menuIcon.setAttribute("aria-expanded", open);
      menuIcon.querySelector("i").className = open ? "bx bx-x" : "bx bx-menu";
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.setAttribute("aria-expanded", "false");
        menuIcon.querySelector("i").className = "bx bx-menu";
      });
    });
  }

  // ----- Highlight nav link of the section in view -----
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 200;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        links.forEach((l) => l.classList.remove("active"));
        const current = document.querySelector(
          `.nav-links a[href="#${section.id}"]`,
        );
        if (current) current.classList.add("active");
      }
    });
  });

  // ----- Reveal elements on scroll -----
  const revealTargets = document.querySelectorAll(
    ".home-content, .home-img, .about-img, .about-content, .skill-card, .project-card, .contact-form",
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealTargets.forEach((el) => observer.observe(el));

  // ----- Contact form (front-end only) -----
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // TODO: connect to a backend or a service like Formspree / EmailJS
      status.textContent = "Thanks! Your message has been sent.";
      form.reset();
      setTimeout(() => {
        status.textContent = "";
      }, 5000);
    });
  }
});

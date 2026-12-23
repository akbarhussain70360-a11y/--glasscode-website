
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Mobile navigation
menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");

  menuBtn.textContent =
    nav.classList.contains("open") ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll("#nav a").forEach(function(link) {
  link.addEventListener("click", function() {
    nav.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(function(link) {
  link.addEventListener("click", function(event) {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {

    // Elements to animate
    const animationElements = document.querySelectorAll(`
        section h1,
        section h2,
        section h3,
        section p,
        .service-card,
        .why-card,
        .process-card,
        .flip-card,
        .qmx-content,
        .qmx-image,
        .contact-info,
        .contact-form,
        .simple-footer-about,
        .simple-footer-links,
        .simple-footer-contact
    `);

    // Add reveal animation
    animationElements.forEach(function (element, index) {
        element.classList.add("reveal");

        // Small stagger between elements
        element.style.transitionDelay =
            (index % 4) * 100 + "ms";
    });

    // Observe scrolling
    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    animationElements.forEach(function (element) {
        observer.observe(element);
    });

});

document.querySelectorAll(".faq-question").forEach(function(button) {
    button.addEventListener("click", function() {
        const item = this.parentElement;
        item.classList.toggle("active");

        const icon = this.querySelector("span");
        icon.textContent = item.classList.contains("active") ? "−" : "+";
    });
});

// ---------- Mobile Menu ----------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ---------- Header Scroll ----------
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
});

// ---------- Cursor Glow ----------
const cursorGlow = document.getElementById("cursorGlow");
window.addEventListener("mousemove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});



// ---------- Reveal on Scroll ----------
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((element) => revealObserver.observe(element));

// ---------- Animated Stats ----------
const statNumbers = document.querySelectorAll("[data-count]");

const statObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = parseFloat(element.dataset.count);
      const isDecimal = String(target).includes(".");
      let current = 0;
      const duration = 1300;
      const start = performance.now();

      function animate(now) {
        const progress = Math.min((now - start) / duration, 1);
        const value = target * progress;

        element.textContent = isDecimal ? value.toFixed(2) : Math.floor(value) + "+";

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          element.textContent = isDecimal ? target.toFixed(2) : Math.floor(target) + "+";
        }
      }

      requestAnimationFrame(animate);
      observer.unobserve(element);
    });
  },
  { threshold: 0.55 }
);

statNumbers.forEach((number) => statObserver.observe(number));

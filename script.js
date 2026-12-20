const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-panel a");
const revealItems = document.querySelectorAll(".reveal");

if (menuToggle && navPanel) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navPanel.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navPanel.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      closeMenu();
    }
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const reviewsViewport = document.querySelector(".reviews-viewport");
const reviewCards = document.querySelectorAll(".review-card");
const reviewTrack = document.querySelector(".reviews-track");

if (reviewsViewport && reviewTrack && reviewCards.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Match the work gallery: duplicate the card set for a seamless flowing loop.
  reviewTrack.insertAdjacentHTML("beforeend", reviewTrack.innerHTML);
}

const workTrack = document.querySelector(".work-track");

if (workTrack && workTrack.children.length && !window.matchMedia("(max-width: 820px)").matches) {
  // Duplicate project pairs so the horizontal gallery can loop without a visible jump.
  workTrack.insertAdjacentHTML("beforeend", workTrack.innerHTML);
}

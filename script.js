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
const reviewPrevious = document.querySelector('[data-review-direction="previous"]');
const reviewNext = document.querySelector('[data-review-direction="next"]');
const reviewCount = document.querySelector(".review-count");

if (reviewsViewport && reviewCards.length && reviewPrevious && reviewNext && reviewCount) {
  const getStep = () => reviewCards[1]?.offsetLeft - reviewCards[0].offsetLeft || reviewsViewport.clientWidth;

  const updateReviewControls = () => {
    const step = getStep();
    const maxScroll = reviewsViewport.scrollWidth - reviewsViewport.clientWidth;
    const totalPositions = Math.max(1, Math.ceil(maxScroll / step) + 1);
    const activePosition = Math.min(totalPositions, Math.round(reviewsViewport.scrollLeft / step) + 1);

    reviewPrevious.disabled = reviewsViewport.scrollLeft < 8;
    reviewNext.disabled = reviewsViewport.scrollLeft >= maxScroll - 8;
    reviewCount.textContent = `${activePosition} / ${totalPositions}`;
  };

  const moveReviews = (direction) => {
    const step = getStep();
    const maxScroll = reviewsViewport.scrollWidth - reviewsViewport.clientWidth;
    const targetScroll = Math.max(0, Math.min(maxScroll, reviewsViewport.scrollLeft + step * direction));
    reviewsViewport.scrollTo({ left: targetScroll, behavior: "smooth" });
  };

  reviewPrevious.addEventListener("click", () => moveReviews(-1));
  reviewNext.addEventListener("click", () => moveReviews(1));
  reviewsViewport.addEventListener("scroll", updateReviewControls, { passive: true });
  window.addEventListener("resize", updateReviewControls);
  updateReviewControls();
}

const workTrack = document.querySelector(".work-track");

if (workTrack && workTrack.children.length) {
  // Duplicate project pairs so the horizontal gallery can loop without a visible jump.
  workTrack.insertAdjacentHTML("beforeend", workTrack.innerHTML);
}

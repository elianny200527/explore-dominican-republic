(() => {
  const page = document.querySelector(".travel-tips-page");
  if (!page) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const revealTargets = [...page.querySelectorAll("[data-travel-reveal]")];
  const hero = page.querySelector(".travel-hero");
  const heroImage = page.querySelector("[data-travel-parallax]");
  let revealObserver = null;
  let parallaxFrame = 0;
  let parallaxActive = false;

  const updateParallax = () => {
    parallaxFrame = 0;

    if (!hero || !heroImage || reducedMotion.matches) {
      return;
    }

    const bounds = hero.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > window.innerHeight) {
      return;
    }

    const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
    const offset = (progress - 0.5) * -12;
    heroImage.style.setProperty("--travel-parallax-y", `${offset.toFixed(2)}px`);
  };

  const scheduleParallax = () => {
    if (!parallaxFrame && !reducedMotion.matches) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  const stopParallax = () => {
    if (parallaxActive) {
      window.removeEventListener("scroll", scheduleParallax);
      window.removeEventListener("resize", scheduleParallax);
      parallaxActive = false;
    }

    if (parallaxFrame) {
      window.cancelAnimationFrame(parallaxFrame);
      parallaxFrame = 0;
    }

    if (heroImage) {
      heroImage.style.removeProperty("--travel-parallax-y");
    }
  };

  const updateMotionPreference = () => {
    if (reducedMotion.matches) {
      page.classList.remove("travel-motion-ready");
      if (revealObserver) {
        revealObserver.disconnect();
      }
      stopParallax();
      return;
    }

    if (revealTargets.length && "IntersectionObserver" in window) {
      page.classList.add("travel-motion-ready");
      if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
      }

      revealTargets.forEach((target) => {
        if (!target.classList.contains("is-visible")) {
          revealObserver.observe(target);
        }
      });
    }

    if (!parallaxActive && hero && heroImage) {
      window.addEventListener("scroll", scheduleParallax, { passive: true });
      window.addEventListener("resize", scheduleParallax);
      parallaxActive = true;
    }
    scheduleParallax();
  };

  updateMotionPreference();
  reducedMotion.addEventListener("change", updateMotionPreference);

  const magneticButton = page.querySelector("[data-magnetic]");
  if (magneticButton && finePointer.matches) {
    const resetMagneticButton = () => {
      magneticButton.style.removeProperty("--home-magnetic-x");
      magneticButton.style.removeProperty("--home-magnetic-y");
    };

    magneticButton.addEventListener("pointermove", (event) => {
      if (reducedMotion.matches) {
        resetMagneticButton();
        return;
      }

      const bounds = magneticButton.getBoundingClientRect();
      const offsetX = event.clientX - bounds.left - bounds.width / 2;
      const offsetY = event.clientY - bounds.top - bounds.height / 2;
      magneticButton.style.setProperty("--home-magnetic-x", `${offsetX * 0.12}px`);
      magneticButton.style.setProperty("--home-magnetic-y", `${offsetY * 0.16}px`);
    });

    magneticButton.addEventListener("pointerleave", resetMagneticButton);
    magneticButton.addEventListener("pointercancel", resetMagneticButton);
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) {
        resetMagneticButton();
      }
    });
  }

  const fallback = page.querySelector("[data-flashcard-fallback]");
  const flashcards = page.querySelector("[data-flashcards]");
  const flashcard = page.querySelector("#travel-flashcard");
  const expressionFace = page.querySelector("[data-flashcard-expression]");
  const meaningFace = page.querySelector("[data-flashcard-meaning]");
  const announcement = page.querySelector("[data-flashcard-announcement]");
  const counter = page.querySelector("[data-flashcard-counter]");
  const currentCounter = page.querySelector("[data-flashcard-current]");
  const controls = page.querySelector("[data-flashcard-controls]");
  const pagination = page.querySelector("[data-flashcard-pagination]");
  const previousButton = page.querySelector("[data-flashcard-previous]");
  const nextButton = page.querySelector("[data-flashcard-next]");
  const pageButtons = [...page.querySelectorAll("[data-flashcard-page]")];

  if (
    !fallback
    || !flashcards
    || !flashcard
    || !expressionFace
    || !meaningFace
    || !announcement
    || !counter
    || !currentCounter
    || !controls
    || !pagination
    || !previousButton
    || !nextButton
  ) {
    return;
  }

  const expressions = [...fallback.querySelectorAll("dt")].map((term) => {
    const meaning = term.nextElementSibling;
    return {
      expression: term.textContent.trim(),
      meaning: meaning && meaning.tagName === "DD" ? meaning.textContent.trim() : ""
    };
  });

  if (
    expressions.length !== pageButtons.length
    || expressions.some((item) => !item.expression || !item.meaning)
  ) {
    return;
  }

  let currentIndex = 0;

  const updateAnnouncement = (message) => {
    announcement.textContent = message;
  };

  const selectExpression = (nextIndex) => {
    currentIndex = (nextIndex + expressions.length) % expressions.length;
    const item = expressions[currentIndex];
    const number = String(currentIndex + 1).padStart(2, "0");

    flashcard.classList.remove("is-flipped");
    flashcard.setAttribute("aria-pressed", "false");
    flashcard.setAttribute("aria-label", `Show English meaning for ${item.expression}`);
    expressionFace.textContent = item.expression;
    meaningFace.textContent = item.meaning;
    currentCounter.textContent = number;
    counter.setAttribute("aria-label", `Card ${currentIndex + 1} of ${expressions.length}`);

    pageButtons.forEach((button, index) => {
      const phrase = expressions[index].expression;
      button.setAttribute("aria-label", `Show expression ${index + 1} of ${expressions.length}: ${phrase}`);
      button.setAttribute("aria-pressed", index === currentIndex ? "true" : "false");
    });

    updateAnnouncement(`Expression ${currentIndex + 1} of ${expressions.length}: ${item.expression} means ${item.meaning}`);
  };

  flashcard.addEventListener("click", () => {
    const isFlipped = !flashcard.classList.contains("is-flipped");
    const item = expressions[currentIndex];
    flashcard.classList.toggle("is-flipped", isFlipped);
    flashcard.setAttribute("aria-pressed", isFlipped ? "true" : "false");
    flashcard.setAttribute(
      "aria-label",
      isFlipped
        ? `Show Dominican expression for ${item.expression}`
        : `Show English meaning for ${item.expression}`
    );
    updateAnnouncement(
      isFlipped
        ? `${item.expression} means ${item.meaning}`
        : `Showing Dominican expression: ${item.expression}`
    );
  });

  previousButton.addEventListener("click", () => {
    selectExpression(currentIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    selectExpression(currentIndex + 1);
  });

  pageButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      selectExpression(index);
    });
  });

  selectExpression(currentIndex);
  fallback.hidden = true;
  flashcards.hidden = false;
  controls.hidden = false;
  pagination.hidden = false;
})();

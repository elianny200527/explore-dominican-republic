const foodHero = document.querySelector(".food-hero");

if (foodHero) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const parallaxImages = [...document.querySelectorAll("[data-food-parallax]")];
  const magneticTargets = [...document.querySelectorAll("[data-food-magnetic]")]
    .map((button) => ({
      button,
      content: button.querySelector("[data-food-magnetic-content], .food-hero__button-content"),
      bounds: undefined
    }))
    .filter((target) => target.content);
  let revealObserver;
  let parallaxFrame = 0;

  const resetParallax = () => {
    parallaxImages.forEach((image) => image.style.removeProperty("--food-parallax-y"));
  };

  const resetMagnetic = (target) => {
    const targets = target ? [target] : magneticTargets;
    targets.forEach((magneticTarget) => {
      magneticTarget.content.style.removeProperty("--food-magnetic-x");
      magneticTarget.content.style.removeProperty("--food-magnetic-y");
      magneticTarget.bounds = undefined;
    });
  };

  const updateParallax = () => {
    parallaxFrame = 0;
    if (reducedMotion.matches || !parallaxImages.length) {
      resetParallax();
      return;
    }

    parallaxImages.forEach((image) => {
      const bounds = image.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) {
        image.style.removeProperty("--food-parallax-y");
        return;
      }

      const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
      const offset = (progress - 0.5) * -12;
      image.style.setProperty("--food-parallax-y", `${offset.toFixed(2)}px`);
    });
  };

  const scheduleParallax = () => {
    if (!parallaxFrame && !reducedMotion.matches) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !reducedMotion.matches) {
          foodHero.classList.add("food-hero--is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
  }

  const updateMotionPreference = () => {
    if (reducedMotion.matches) {
      foodHero.classList.remove("food-hero--motion-ready");
      foodHero.classList.add("food-hero--is-visible");
      revealObserver?.unobserve(foodHero);
      resetParallax();
      resetMagnetic();
      if (parallaxFrame) {
        window.cancelAnimationFrame(parallaxFrame);
        parallaxFrame = 0;
      }
      return;
    }

    if (revealObserver) {
      foodHero.classList.add("food-hero--motion-ready");
      foodHero.classList.remove("food-hero--is-visible");
      revealObserver.observe(foodHero);
    }
    scheduleParallax();
  };

  updateMotionPreference();
  reducedMotion.addEventListener("change", updateMotionPreference);
  window.addEventListener("scroll", scheduleParallax, { passive: true });
  window.addEventListener("resize", scheduleParallax);

  if (finePointer.matches) {
    magneticTargets.forEach((target) => {
      target.button.addEventListener("pointerenter", () => {
        target.bounds = target.button.getBoundingClientRect();
      });

      target.button.addEventListener("pointermove", (event) => {
        if (!target.bounds || reducedMotion.matches || event.pointerType === "touch") {
          return;
        }

        const offsetX = event.clientX - target.bounds.left - target.bounds.width / 2;
        const offsetY = event.clientY - target.bounds.top - target.bounds.height / 2;
        target.content.style.setProperty("--food-magnetic-x", `${(offsetX * 0.24).toFixed(2)}px`);
        target.content.style.setProperty("--food-magnetic-y", `${(offsetY * 0.3).toFixed(2)}px`);
      });

      target.button.addEventListener("pointerleave", () => resetMagnetic(target));
      target.button.addEventListener("pointercancel", () => resetMagnetic(target));
    });
  }
}

const foodDesserts = document.querySelector(".food-desserts");

if (foodDesserts && "IntersectionObserver" in window) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealTargets = [...foodDesserts.querySelectorAll("[data-dessert-reveal]")];
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !reducedMotion.matches) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  const updateDessertMotion = () => {
    if (reducedMotion.matches) {
      foodDesserts.classList.remove("food-desserts--motion-ready");
      revealObserver.disconnect();
      return;
    }

    foodDesserts.classList.add("food-desserts--motion-ready");
    revealTargets.forEach((target) => revealObserver.observe(target));
  };

  updateDessertMotion();
  reducedMotion.addEventListener("change", updateDessertMotion);
}

const iconicDishes = document.querySelector(".food-dishes");

if (iconicDishes) {
  const tabList = iconicDishes.querySelector("[data-dish-tabs]");
  const tabs = [...iconicDishes.querySelectorAll("[data-dish-tab]")];
  const panels = tabs.map((tab) => iconicDishes.querySelector(`[data-dish-panel="${tab.dataset.dishTab}"]`));

  if (tabList && tabs.length && panels.every(Boolean)) {
    tabList.hidden = false;
    tabList.setAttribute("role", "tablist");
    tabList.setAttribute("aria-label", "Select an iconic Dominican dish");
    tabList.setAttribute("aria-orientation", "horizontal");

    tabs.forEach((tab, index) => {
      const panel = panels[index];
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", "false");
      tab.tabIndex = -1;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.setAttribute("aria-hidden", "true");
      panel.tabIndex = 0;
    });

    const selectDish = (selectedIndex, moveFocus = false) => {
      tabs.forEach((tab, index) => {
        const selected = index === selectedIndex;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[index].setAttribute("aria-hidden", String(!selected));
        panels[index].classList.toggle("is-active", selected);
      });

      if (moveFocus) {
        tabs[selectedIndex].focus();
      }
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => selectDish(index));
      tab.addEventListener("keydown", (event) => {
        let nextIndex;

        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        } else {
          return;
        }

        event.preventDefault();
        selectDish(nextIndex, true);
      });
    });

    selectDish(0);
    iconicDishes.classList.add("food-dishes--js-ready");
  }
}

const streetFood = document.querySelector(".food-street");

if (streetFood) {
  const gallery = streetFood.querySelector("[data-street-gallery]");
  const viewport = streetFood.querySelector("[data-street-viewport]");
  const previousButton = streetFood.querySelector("[data-street-previous]");
  const nextButton = streetFood.querySelector("[data-street-next]");
  const cards = [...streetFood.querySelectorAll(".food-street__card")];
  const firstPhoto = cards[0]?.querySelector(".food-street__media");

  if (gallery && viewport && previousButton && nextButton && firstPhoto && cards.length) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let updateFrame = 0;
    let dragState;

    const updateGalleryState = () => {
      updateFrame = 0;
      const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const scrollLeft = Math.min(maxScroll, Math.max(0, viewport.scrollLeft));

      previousButton.disabled = scrollLeft <= 1;
      nextButton.disabled = maxScroll <= 1 || scrollLeft >= maxScroll - 1;
    };

    const scheduleGalleryState = () => {
      if (!updateFrame) {
        updateFrame = window.requestAnimationFrame(updateGalleryState);
      }
    };

    const scrollByCard = (direction) => {
      const cardGap = Number.parseFloat(window.getComputedStyle(viewport.querySelector(".food-street__track")).columnGap) || 0;
      const distance = cards[0].getBoundingClientRect().width + cardGap;

      viewport.scrollBy({
        left: direction * distance,
        behavior: reducedMotion.matches ? "auto" : "smooth"
      });
    };

    const positionControls = () => {
      const photoCenter = firstPhoto.offsetTop + firstPhoto.offsetHeight / 2;

      gallery.style.setProperty("--street-controls-center", `${photoCenter}px`);
    };

    const scrollBehavior = viewport.style.scrollBehavior;
    viewport.style.scrollBehavior = "auto";
    viewport.scrollLeft = 0;
    viewport.style.scrollBehavior = scrollBehavior;
    streetFood.classList.add("food-street--js-ready");
    positionControls();
    updateGalleryState();
    viewport.addEventListener("scroll", scheduleGalleryState, { passive: true });
    window.addEventListener("resize", () => {
      scheduleGalleryState();
      positionControls();
    });
    previousButton.addEventListener("click", () => scrollByCard(-1));
    nextButton.addEventListener("click", () => scrollByCard(1));

    viewport.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) {
        return;
      }

      dragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startScrollLeft: viewport.scrollLeft,
        isDragging: false
      };
      viewport.setPointerCapture(event.pointerId);
    });

    viewport.addEventListener("pointermove", (event) => {
      if (!dragState || event.pointerId !== dragState.pointerId) {
        return;
      }

      const deltaX = event.clientX - dragState.startX;
      if (!dragState.isDragging && Math.abs(deltaX) > 5) {
        dragState.isDragging = true;
        viewport.classList.add("is-dragging");
        window.getSelection()?.removeAllRanges();
      }

      if (dragState.isDragging) {
        viewport.scrollLeft = dragState.startScrollLeft - deltaX;
        event.preventDefault();
      }
    });

    const finishDrag = (event) => {
      if (!dragState || (event && event.pointerId !== dragState.pointerId)) {
        return;
      }

      const pointerId = dragState.pointerId;
      dragState = undefined;
      viewport.classList.remove("is-dragging");

      if (viewport.hasPointerCapture(pointerId)) {
        viewport.releasePointerCapture(pointerId);
      }
    };

    viewport.addEventListener("pointerup", finishDrag);
    viewport.addEventListener("pointercancel", finishDrag);
    viewport.addEventListener("lostpointercapture", finishDrag);
    viewport.addEventListener("dragstart", (event) => event.preventDefault());
    previousButton.hidden = false;
    nextButton.hidden = false;

    if ("IntersectionObserver" in window && !reducedMotion.matches) {
      streetFood.classList.add("food-street--motion-ready");
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      streetFood.querySelectorAll("[data-street-reveal]").forEach((target) => {
        revealObserver.observe(target);
      });
    }

    if (finePointer.matches) {
      streetFood.querySelectorAll("[data-street-magnetic]").forEach((arrow) => {
        const button = arrow.closest("button");
        let buttonBounds;

        const resetMagnetic = () => {
          arrow.style.removeProperty("--street-arrow-x");
          arrow.style.removeProperty("--street-arrow-y");
          buttonBounds = undefined;
        };

        button.addEventListener("pointerenter", () => {
          buttonBounds = button.getBoundingClientRect();
        });

        button.addEventListener("pointermove", (event) => {
          if (!buttonBounds || reducedMotion.matches || event.pointerType === "touch") {
            return;
          }

          const offsetX = event.clientX - buttonBounds.left - buttonBounds.width / 2;
          const offsetY = event.clientY - buttonBounds.top - buttonBounds.height / 2;
          arrow.style.setProperty("--street-arrow-x", `${(offsetX * 0.2).toFixed(2)}px`);
          arrow.style.setProperty("--street-arrow-y", `${(offsetY * 0.2).toFixed(2)}px`);
        });

        button.addEventListener("pointerleave", resetMagnetic);
        button.addEventListener("pointercancel", resetMagnetic);
      });
    }
  }
}

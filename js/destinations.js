const destinationsPage = document.querySelector(".destinations-page");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

if (destinationsPage) {
  const hero = destinationsPage.querySelector(".destinations-hero");
  const heroImage = destinationsPage.querySelector(".destinations-hero__image");
  const magneticButtons = destinationsPage.querySelectorAll("[data-magnetic]");
  let parallaxFrame = 0;

  const updateParallax = () => {
    parallaxFrame = 0;

    if (!hero || !heroImage) {
      return;
    }

    const heroBounds = hero.getBoundingClientRect();
    const visibleProgress = Math.min(Math.max(-heroBounds.top / heroBounds.height, 0), 1);
    hero.style.setProperty("--destinations-parallax-y", `${visibleProgress * -1.5}rem`);
  };

  const requestParallaxUpdate = () => {
    if (!parallaxFrame) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  if (!reducedMotion.matches) {
    window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
    window.addEventListener("resize", requestParallaxUpdate);
    updateParallax();
  }

  if (magneticButtons.length && finePointer.matches && !reducedMotion.matches) {
    magneticButtons.forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const bounds = button.getBoundingClientRect();
        const offsetX = event.clientX - bounds.left - bounds.width / 2;
        const offsetY = event.clientY - bounds.top - bounds.height / 2;

        button.style.setProperty("--destinations-magnetic-x", `${offsetX * 0.12}px`);
        button.style.setProperty("--destinations-magnetic-y", `${offsetY * 0.16}px`);
      });

      button.addEventListener("pointerleave", () => {
        button.style.setProperty("--destinations-magnetic-x", "0px");
        button.style.setProperty("--destinations-magnetic-y", "0px");
      });
    });
  }

  const destinationData = {
    "puerto-plata": {
      name: "Puerto Plata",
      image: "images/puerto-plata.jpg",
      imageAlt: "Stone walls and rounded towers of Fortaleza San Felipe beneath a blue sky.",
      description: "Golden beaches, mountain adventures, and historic treasures.",
      tags: ["Adventure", "History", "Beaches"],
      link: "#puerto-plata"
    },
    samana: {
      name: "Samaná",
      image: "images/samana.jpg",
      imageAlt: "Salto El Limón waterfall descending into a pool surrounded by tropical greenery.",
      description: "Hidden beaches, tropical waterfalls, and unforgettable natural landscapes.",
      tags: ["Nature", "Waterfalls", "Adventure"],
      link: "#samana"
    },
    "punta-cana": {
      name: "Punta Cana",
      image: "images/punta-cana.jpg",
      imageAlt: "Turquoise water and small sailboats off the coast of Punta Cana beneath a bright blue sky.",
      description: "White sand, turquoise waters, and endless tropical relaxation.",
      tags: ["Beaches", "Relaxation", "Water Sports"],
      link: "#punta-cana"
    },
    "santo-domingo": {
      name: "Santo Domingo",
      image: "images/santo-domingo.jpg",
      imageAlt: "Visitors beside turquoise water inside the limestone caverns of Los Tres Ojos.",
      description: "Discover the history, flavors, and vibrant culture of the capital.",
      tags: ["History", "Culture", "Food"],
      link: "#santo-domingo"
    }
  };

  const destinationControls = destinationsPage.querySelectorAll("[data-destination]");
  const destinationDetails = destinationsPage.querySelector(".destination-details");
  const destinationImage = destinationsPage.querySelector(".destination-details__image");
  const destinationTitle = destinationsPage.querySelector("#destination-details-title");
  const destinationDescription = destinationsPage.querySelector(".destination-details__description");
  const destinationTags = destinationsPage.querySelector(".destination-details__tags");
  const destinationLink = destinationsPage.querySelector("[data-destination-link]");
  const destinationLinkLabel = destinationsPage.querySelector("[data-destination-link-label]");
  const destinationStatus = destinationsPage.querySelector("[data-destination-status]");
  let selectedDestination = "samana";
  let updateTimer = 0;

  const renderDestination = (destinationId) => {
    const destination = destinationData[destinationId];

    if (!destination || !destinationDetails || !destinationImage || !destinationTitle ||
      !destinationDescription || !destinationTags || !destinationLink || !destinationLinkLabel ||
      !destinationStatus) {
      return;
    }

    destinationControls.forEach((control) => {
      control.setAttribute("aria-pressed", String(control.dataset.destination === destinationId));
    });

    destinationImage.src = destination.image;
    destinationImage.alt = destination.imageAlt;
    destinationTitle.textContent = destination.name;
    destinationDescription.textContent = destination.description;
    destinationTags.replaceChildren(...destination.tags.map((tag) => {
      const item = document.createElement("li");
      item.textContent = tag;
      return item;
    }));
    destinationLink.href = destination.link;
    destinationLink.setAttribute("aria-label", `Explore ${destination.name}`);
    destinationLinkLabel.textContent = `Explore ${destination.name}`;
    destinationStatus.textContent = `${destination.name} selected.`;
  };

  const selectDestination = (destinationId) => {
    if (destinationId === selectedDestination || !destinationData[destinationId]) {
      return;
    }

    selectedDestination = destinationId;
    window.clearTimeout(updateTimer);

    if (reducedMotion.matches || !destinationDetails) {
      renderDestination(destinationId);
      return;
    }

    destinationDetails.classList.add("is-changing");
    updateTimer = window.setTimeout(() => {
      renderDestination(destinationId);
      window.requestAnimationFrame(() => {
        destinationDetails.classList.remove("is-changing");
      });
    }, 180);
  };

  destinationControls.forEach((control) => {
    control.addEventListener("click", () => {
      selectDestination(control.dataset.destination);
    });
  });

  const mapMagneticLink = destinationsPage.querySelector("[data-map-magnetic]");

  if (mapMagneticLink && finePointer.matches && !reducedMotion.matches) {
    mapMagneticLink.addEventListener("pointermove", (event) => {
      const bounds = mapMagneticLink.getBoundingClientRect();
      const offsetX = event.clientX - bounds.left - bounds.width / 2;
      const offsetY = event.clientY - bounds.top - bounds.height / 2;

      mapMagneticLink.style.setProperty("--destination-map-magnetic-x", `${offsetX * 0.24}px`);
      mapMagneticLink.style.setProperty("--destination-map-magnetic-y", `${offsetY * 0.3}px`);
    });

    mapMagneticLink.addEventListener("pointerleave", () => {
      mapMagneticLink.style.setProperty("--destination-map-magnetic-x", "0px");
      mapMagneticLink.style.setProperty("--destination-map-magnetic-y", "0px");
    });
  }

  const gallery = destinationsPage.querySelector("[data-destination-gallery]");

  if (gallery) {
    const galleryPanels = [...gallery.querySelectorAll("[data-gallery-destination]")];
    const galleryFilters = [...destinationsPage.querySelectorAll("[data-gallery-filter]")];
    const galleryCount = destinationsPage.querySelector("[data-gallery-count]");
    let activeGalleryDestination = gallery.querySelector(".destination-gallery-panel.is-active")
      ?.dataset.galleryDestination || galleryPanels[0]?.dataset.galleryDestination;
    let filterTimer = 0;
    let hoverTimer = 0;

    const selectGalleryDestination = (destinationId) => {
      const selectedPanel = galleryPanels.find((panel) =>
        panel.dataset.galleryDestination === destinationId && !panel.hidden
      );

      if (!selectedPanel) {
        return;
      }

      activeGalleryDestination = destinationId;
      galleryPanels.forEach((panel) => {
        const selected = panel === selectedPanel;
        const selectButton = panel.querySelector(".destination-gallery-panel__select");

        panel.classList.toggle("is-active", selected);
        selectButton.setAttribute("aria-pressed", String(selected));
        selectButton.setAttribute("aria-expanded", String(selected));
      });
    };

    const applyGalleryFilter = (filterButton) => {
      const category = filterButton.dataset.galleryFilter;

      galleryFilters.forEach((button) => {
        const selected = button === filterButton;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      window.clearTimeout(filterTimer);
      window.clearTimeout(hoverTimer);

      const updateVisiblePanels = () => {
        const visiblePanels = galleryPanels.filter((panel) =>
          category === "all" || panel.dataset.categories.split(" ").includes(category)
        );
        const focusedPanel = galleryPanels.find((panel) => panel.contains(document.activeElement));

        if (focusedPanel && !visiblePanels.includes(focusedPanel)) {
          filterButton.focus();
        }

        galleryPanels.forEach((panel) => {
          panel.hidden = !visiblePanels.includes(panel);
        });

        const activeIsVisible = visiblePanels.some((panel) =>
          panel.dataset.galleryDestination === activeGalleryDestination
        );

        if (!activeIsVisible && visiblePanels.length > 0) {
          selectGalleryDestination(visiblePanels[0].dataset.galleryDestination);
        }

        if (galleryCount) {
          const count = visiblePanels.length;
          galleryCount.textContent = `Showing ${count} ${count === 1 ? "destination" : "destinations"}`;
        }

        window.requestAnimationFrame(() => gallery.classList.remove("is-filtering"));
      };

      if (reducedMotion.matches) {
        updateVisiblePanels();
      } else {
        gallery.classList.add("is-filtering");
        filterTimer = window.setTimeout(updateVisiblePanels, 220);
      }
    };

    galleryFilters.forEach((filterButton) => {
      filterButton.addEventListener("click", () => applyGalleryFilter(filterButton));
    });

    const showGalleryDestination = (destinationId, updateHistory = true) => {
      const selectedPanel = galleryPanels.find((panel) =>
        panel.dataset.galleryDestination === destinationId
      );
      const allFilter = galleryFilters.find((filterButton) =>
        filterButton.dataset.galleryFilter === "all"
      );

      if (!selectedPanel || !allFilter) {
        return false;
      }

      window.clearTimeout(filterTimer);
      window.clearTimeout(hoverTimer);
      gallery.classList.remove("is-filtering");

      galleryFilters.forEach((filterButton) => {
        const selected = filterButton === allFilter;
        filterButton.classList.toggle("is-active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
      });

      galleryPanels.forEach((panel) => {
        panel.hidden = false;
      });
      if (galleryCount) {
        galleryCount.textContent = `Showing ${galleryPanels.length} destinations`;
      }

      selectGalleryDestination(destinationId);
      if (updateHistory && window.location.hash !== `#${destinationId}`) {
        window.history.pushState(null, "", `#${destinationId}`);
      }

      window.requestAnimationFrame(() => {
        selectedPanel.scrollIntoView({
          behavior: reducedMotion.matches ? "auto" : "smooth",
          block: "center"
        });
        selectedPanel.focus({ preventScroll: true });
      });
      return true;
    };

    destinationsPage.querySelectorAll("[data-destination-link], .destination-gallery-panel__explore")
      .forEach((link) => {
        link.addEventListener("click", (event) => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
          }

          const destinationId = link.hash.slice(1);
          if (!galleryPanels.some((panel) => panel.dataset.galleryDestination === destinationId)) {
            return;
          }

          event.preventDefault();
          showGalleryDestination(destinationId);
        });
      });

    const syncGalleryWithHash = () => {
      const destinationId = window.location.hash.slice(1);
      if (galleryPanels.some((panel) => panel.dataset.galleryDestination === destinationId)) {
        showGalleryDestination(destinationId, false);
      }
    };

    window.addEventListener("popstate", syncGalleryWithHash);
    syncGalleryWithHash();

    galleryPanels.forEach((panel) => {
      panel.querySelector(".destination-gallery-panel__select").addEventListener("click", () => {
        selectGalleryDestination(panel.dataset.galleryDestination);
      });
    });

    if (finePointer.matches && !reducedMotion.matches) {
      gallery.addEventListener("pointerover", (event) => {
        if (event.pointerType !== "mouse") {
          return;
        }

        const panel = event.target.closest("[data-gallery-destination]");
        if (!panel || panel.hidden || panel.dataset.galleryDestination === activeGalleryDestination) {
          return;
        }

        window.clearTimeout(hoverTimer);
        const destinationId = panel.dataset.galleryDestination;
        const pointerX = event.clientX;
        const pointerY = event.clientY;

        hoverTimer = window.setTimeout(() => {
          const elementAtPointer = document.elementFromPoint(pointerX, pointerY);
          const currentPanel = elementAtPointer?.closest("[data-gallery-destination]");

          if (currentPanel === panel && !panel.hidden) {
            selectGalleryDestination(destinationId);
          }
        }, 90);
      });

      gallery.addEventListener("pointerleave", () => {
        window.clearTimeout(hoverTimer);
      });
    }

    if (finePointer.matches && !reducedMotion.matches) {
      gallery.querySelectorAll(".destination-gallery-panel__explore").forEach((link) => {
        const icon = link.querySelector(".destination-gallery-panel__explore-icon");

        link.addEventListener("pointermove", (event) => {
          const bounds = link.getBoundingClientRect();
          const offsetX = event.clientX - bounds.left - bounds.width / 2;
          const offsetY = event.clientY - bounds.top - bounds.height / 2;

          icon.style.setProperty("--destination-gallery-magnetic-x", `${(offsetX * 0.24).toFixed(2)}px`);
          icon.style.setProperty("--destination-gallery-magnetic-y", `${(offsetY * 0.3).toFixed(2)}px`);
        });

        link.addEventListener("pointerleave", () => {
          icon.style.setProperty("--destination-gallery-magnetic-x", "0px");
          icon.style.setProperty("--destination-gallery-magnetic-y", "0px");
        });
      });
    }
  }

  const editorialGems = [...destinationsPage.querySelectorAll(".hidden-gem")];

  if (editorialGems.length && !reducedMotion.matches && "IntersectionObserver" in window) {
    editorialGems.forEach((gem) => gem.classList.add("is-pending"));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-pending");
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -6% 0px" });

    editorialGems.forEach((gem) => revealObserver.observe(gem));
  }

  if (!reducedMotion.matches) {
    const editorialMedia = [...destinationsPage.querySelectorAll(".hidden-gem__media")];
    let editorialParallaxFrame = 0;

    const updateEditorialParallax = () => {
      editorialParallaxFrame = 0;
      const viewportCenter = window.innerHeight / 2;
      const viewportRange = Math.max(viewportCenter, 1);

      editorialMedia.forEach((media) => {
        const bounds = media.getBoundingClientRect();
        const relativePosition = (bounds.top + bounds.height / 2 - viewportCenter) / viewportRange;
        const offset = Math.max(-1, Math.min(1, relativePosition)) * -10;
        media.style.setProperty("--hidden-gem-parallax-y", `${offset.toFixed(1)}px`);
      });
    };

    const requestEditorialParallax = () => {
      if (!editorialParallaxFrame) {
        editorialParallaxFrame = window.requestAnimationFrame(updateEditorialParallax);
      }
    };

    window.addEventListener("scroll", requestEditorialParallax, { passive: true });
    window.addEventListener("resize", requestEditorialParallax);
    updateEditorialParallax();
  }
}

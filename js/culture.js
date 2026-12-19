const culturePage = document.documentElement;
const cultureHero = document.querySelector(".culture-hero");

if (culturePage.classList.contains("culture-page") && cultureHero) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const media = cultureHero.querySelector(".culture-hero__media");
  const button = cultureHero.querySelector("[data-culture-magnetic]");
  const buttonContent = button?.querySelector(".culture-hero__button-content");
  let mediaBounds;
  let buttonBounds;

  const resetMedia = () => {
    media?.style.removeProperty("--culture-photo-x");
    media?.style.removeProperty("--culture-photo-y");
    mediaBounds = undefined;
  };

  const resetButton = () => {
    buttonContent?.style.removeProperty("--culture-magnetic-x");
    buttonContent?.style.removeProperty("--culture-magnetic-y");
    buttonBounds = undefined;
  };

  const updateMotionPreference = () => {
    culturePage.classList.toggle("culture-motion-ready", !reducedMotion.matches);
    if (reducedMotion.matches) {
      resetMedia();
      resetButton();
    }
  };

  updateMotionPreference();
  reducedMotion.addEventListener("change", updateMotionPreference);

  if (finePointer.matches && media) {
    media.addEventListener("pointerenter", () => {
      mediaBounds = media.getBoundingClientRect();
    });

    media.addEventListener("pointermove", (event) => {
      if (!mediaBounds || reducedMotion.matches || event.pointerType === "touch") {
        return;
      }

      const offsetX = (event.clientX - mediaBounds.left) / mediaBounds.width - 0.5;
      const offsetY = (event.clientY - mediaBounds.top) / mediaBounds.height - 0.5;
      media.style.setProperty("--culture-photo-x", `${(offsetX * 6).toFixed(2)}px`);
      media.style.setProperty("--culture-photo-y", `${(offsetY * 6).toFixed(2)}px`);
    });

    media.addEventListener("pointerleave", resetMedia);
    media.addEventListener("pointercancel", resetMedia);
  }

  if (finePointer.matches && button && buttonContent) {
    button.addEventListener("pointerenter", () => {
      buttonBounds = button.getBoundingClientRect();
    });

    button.addEventListener("pointermove", (event) => {
      if (!buttonBounds || reducedMotion.matches || event.pointerType === "touch") {
        return;
      }

      const offsetX = event.clientX - buttonBounds.left - buttonBounds.width / 2;
      const offsetY = event.clientY - buttonBounds.top - buttonBounds.height / 2;
      buttonContent.style.setProperty("--culture-magnetic-x", `${(offsetX * 0.24).toFixed(2)}px`);
      buttonContent.style.setProperty("--culture-magnetic-y", `${(offsetY * 0.3).toFixed(2)}px`);
    });

    button.addEventListener("pointerleave", resetButton);
    button.addEventListener("pointercancel", resetButton);
  }
}

const cultureMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const cultureRevealTargets = [...document.querySelectorAll("[data-culture-reveal]")];

if (cultureRevealTargets.length && !cultureMotionPreference.matches && "IntersectionObserver" in window) {
  cultureRevealTargets.forEach((target) => target.classList.add("is-pending"));
  culturePage.classList.add("culture-scroll-motion-ready");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-pending");
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -5% 0px" });

  cultureRevealTargets.forEach((target) => revealObserver.observe(target));
}

const cultureParallaxImages = [...document.querySelectorAll("[data-culture-parallax]")];

if (cultureParallaxImages.length) {
  let parallaxFrame = 0;
  let parallaxActive = false;

  const updateParallax = () => {
    parallaxFrame = 0;
    if (cultureMotionPreference.matches) {
      cultureParallaxImages.forEach((image) => image.style.removeProperty("--culture-parallax-y"));
      return;
    }

    cultureParallaxImages.forEach((image) => {
      const bounds = image.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) {
        return;
      }

      const progress = (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height);
      const offset = (progress - 0.5) * -14;
      image.style.setProperty("--culture-parallax-y", `${offset.toFixed(2)}px`);
    });
  };

  const scheduleParallax = () => {
    if (!parallaxFrame && !cultureMotionPreference.matches) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  const updateParallaxPreference = () => {
    if (cultureMotionPreference.matches) {
      if (parallaxActive) {
        window.removeEventListener("scroll", scheduleParallax);
        window.removeEventListener("resize", scheduleParallax);
        parallaxActive = false;
      }
      cultureParallaxImages.forEach((image) => image.style.removeProperty("--culture-parallax-y"));
      if (parallaxFrame) {
        window.cancelAnimationFrame(parallaxFrame);
        parallaxFrame = 0;
      }
      return;
    }

    if (!parallaxActive) {
      window.addEventListener("scroll", scheduleParallax, { passive: true });
      window.addEventListener("resize", scheduleParallax);
      parallaxActive = true;
    }
    scheduleParallax();
  };

  cultureMotionPreference.addEventListener("change", updateParallaxPreference);
  updateParallaxPreference();
}

const cultureMusic = document.querySelector(".culture-music");

if (cultureMusic) {
  const musicGenres = {
    merengue: {
      label: "Merengue",
      song: "La Bilirrubina",
      artist: "Juan Luis Guerra y 4.40",
      videoId: "K8PpV3yK5iA",
      embedUrl: "https://www.youtube.com/embed/K8PpV3yK5iA?si=5dM5KhpDW9fI0ZiG",
      description: "Fast, joyful, and impossible to resist. Merengue brings people together through its energetic rhythm and lively dance.",
      instruments: ["Tambora", "Güira", "Accordion"],
    },
    bachata: {
      label: "Bachata",
      song: "Obsesión",
      artist: "Aventura",
      videoId: "SEjw5rdyvVg",
      embedUrl: "https://www.youtube.com/embed/SEjw5rdyvVg?si=TFvBjN8EvK_EYPbu",
      description: "A rhythm that tells stories of love and heartbreak. Bachata combines expressive melodies with the unmistakable sound of the guitar.",
      instruments: ["Guitar", "Bongos", "Güira"],
    },
  };
  const genreButtons = cultureMusic.querySelectorAll("[data-music-genre]");
  const video = cultureMusic.querySelector("[data-music-video]");
  const videoShell = cultureMusic.querySelector(".culture-music__video-shell");
  const info = cultureMusic.querySelector("[data-music-info]");
  const genreLabel = cultureMusic.querySelector("[data-music-label]");
  const songTitle = cultureMusic.querySelector("[data-music-song]");
  const artistName = cultureMusic.querySelector("[data-music-artist]");
  const description = cultureMusic.querySelector("[data-music-description]");
  const instrumentList = cultureMusic.querySelector("[data-music-instruments]");
  const watchLink = cultureMusic.querySelector("[data-music-watch-link]");
  const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let selectedGenre = "merengue";
  let transitionTimeout;

  const updateGenreInformation = (genre) => {
    genreLabel.textContent = genre.label;
    songTitle.textContent = genre.song;
    artistName.textContent = genre.artist;
    description.textContent = genre.description;
    instrumentList.replaceChildren(...genre.instruments.map((instrument) => {
      const item = document.createElement("li");
      item.textContent = instrument;
      return item;
    }));
  };

  const selectGenre = (genreName) => {
    const genre = musicGenres[genreName];
    if (!genre || genreName === selectedGenre) {
      return;
    }

    selectedGenre = genreName;
    genreButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.musicGenre === genreName));
    });

    if (transitionTimeout) {
      window.clearTimeout(transitionTimeout);
    }

    const animate = !reducedMotionPreference.matches;
    if (animate) {
      info.classList.add("is-updating");
      videoShell.classList.add("is-switching");
    }

    video.src = genre.embedUrl;
    video.title = `${genre.song} by ${genre.artist} on YouTube`;
    watchLink.href = `https://www.youtube.com/watch?v=${genre.videoId}`;
    watchLink.setAttribute("aria-label", `Watch ${genre.song} by ${genre.artist} on YouTube`);

    const finishTransition = () => {
      updateGenreInformation(genre);
      window.requestAnimationFrame(() => {
        info.classList.remove("is-updating");
        videoShell.classList.remove("is-switching");
      });
    };

    if (animate) {
      transitionTimeout = window.setTimeout(finishTransition, 170);
    } else {
      finishTransition();
    }
  };

  genreButtons.forEach((button) => {
    button.addEventListener("click", () => selectGenre(button.dataset.musicGenre));
  });
}

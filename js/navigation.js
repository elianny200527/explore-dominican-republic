const siteMenu = document.querySelector(".site-menu");
const wideLayout = window.matchMedia("(min-width: 48rem)");

if (siteMenu) {
  let isWideLayout = wideLayout.matches;
  siteMenu.open = isWideLayout;

  const syncMenuWithViewport = () => {
    const isWide = wideLayout.matches;
    if (isWide === isWideLayout) {
      return;
    }

    isWideLayout = isWide;
    siteMenu.open = isWide;
  };

  wideLayout.addEventListener("change", syncMenuWithViewport);
  window.addEventListener("resize", syncMenuWithViewport);
  document.documentElement.classList.add("navigation-js-ready");
}

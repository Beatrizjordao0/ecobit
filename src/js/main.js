(() => {
  const header = document.querySelector(".site-header");
  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".site-nav");
  const mobile = window.matchMedia("(max-width: 53rem)");
  const sections = Array.from(nav.querySelectorAll("a"), (link) => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  }));

  function setMenu(open) {
    const expanded = mobile.matches && open;
    toggle.setAttribute("aria-expanded", String(expanded));
    nav.hidden = mobile.matches && !expanded;
  }

  function menuIsOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.hidden = false;
  header.classList.add("menu-ready");
  setMenu(false);

  toggle.addEventListener("click", () => setMenu(!menuIsOpen()));

  mobile.addEventListener("change", () => {
    const focusWasInMenu = nav.contains(document.activeElement);
    const focusWasOnToggle = document.activeElement === toggle;
    setMenu(false);

    if (mobile.matches && focusWasInMenu) toggle.focus();
    if (!mobile.matches && focusWasOnToggle) sections[0].link.focus();
  });

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !menuIsOpen()) return;

    const destination = sections.find((entry) => entry.link === link).section;
    const heading = destination.querySelector("h2");
    heading.setAttribute("tabindex", "-1");
    setMenu(false);
    heading.focus({ preventScroll: true });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menuIsOpen()) return;
    setMenu(false);
    toggle.focus();
  });

  document.addEventListener("click", (event) => {
    if (!menuIsOpen() || header.contains(event.target)) return;
    const focusWasInMenu = nav.contains(document.activeElement);
    setMenu(false);
    if (focusWasInMenu) toggle.focus({ preventScroll: true });
  });

  let frame = 0;
  let currentLink = null;

  function updateNavigation() {
    frame = 0;
    const marker = header.getBoundingClientRect().bottom + 24;
    let nextLink = null;

    for (const { link, section } of sections) {
      if (section.getBoundingClientRect().top <= marker) nextLink = link;
    }

    if (nextLink === currentLink) return;
    currentLink?.removeAttribute("aria-current");
    nextLink?.setAttribute("aria-current", "location");
    currentLink = nextLink;
  }

  function scheduleNavigationUpdate() {
    if (!frame) frame = requestAnimationFrame(updateNavigation);
  }

  window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
  window.addEventListener("resize", scheduleNavigationUpdate);
  window.addEventListener("pageshow", scheduleNavigationUpdate);
  scheduleNavigationUpdate();
})();

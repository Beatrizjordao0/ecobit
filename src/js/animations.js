(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!("IntersectionObserver" in window) || reducedMotion.matches) return;

  const reveal = (element) => {
    if (!element.classList.contains("reveal-pending")) return;
    element.classList.replace("reveal-pending", "reveal-visible");
    observer.unobserve(element);
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target);
    }
  }, { threshold: 0, rootMargin: "0px 0px -28px 0px" });

  const blocks = document.querySelectorAll("[data-reveal]");
  for (const block of blocks) {
    if (block.getBoundingClientRect().top < window.innerHeight) continue;
    block.classList.add("reveal-pending");
    block.addEventListener("focusin", () => reveal(block), { once: true });
    observer.observe(block);
  }
})();

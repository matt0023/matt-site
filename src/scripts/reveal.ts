function show(node: HTMLElement, immediate: boolean): void {
  if (immediate) node.classList.add("is-shown");
  node.classList.add("is-in");
  for (const child of node.querySelectorAll<HTMLElement>("[data-reveal]")) {
    if (immediate) child.classList.add("is-shown");
    child.classList.add("is-in");
  }
}

function inView(node: HTMLElement): boolean {
  const rect = node.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
}

export function initReveal(): void {
  const nodes = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    for (const node of nodes) node.classList.add("is-in");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target as HTMLElement, false);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px", threshold: 0 },
  );

  for (const node of nodes) {
    if (inView(node)) {
      show(node, true);
      continue;
    }
    observer.observe(node);
  }
}

export function reveal(node: HTMLElement, delayMs = 0) {
  node.setAttribute('data-reveal', '');

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          window.setTimeout(() => {
            node.setAttribute('data-reveal', 'in');
          }, delayMs);
          observer.unobserve(node);
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  observer.observe(node);

  return {
    destroy() {
      observer.disconnect();
    },
  };
}

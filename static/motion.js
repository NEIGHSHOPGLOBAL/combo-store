const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reducedMotion.matches && Element.prototype.animate) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const item = entry.target;
      observer.unobserve(item);
      if (!reducedMotion.matches) {
        item.animate([{ opacity: 0, transform: 'translateY(22px)' },
                      { opacity: 1, transform: 'translateY(0)' }],
                     { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
      }
    }
  });
  document.querySelectorAll('.sales, #features > h2, #features article, #files h2, .shots a, #demo, #faq > div:first-child, #faq details, footer')
    .forEach(item => observer.observe(item));
}

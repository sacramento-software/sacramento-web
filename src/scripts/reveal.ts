// Reveal al hacer scroll: puerto de setupReveal de design/index.html (WAAPI + IntersectionObserver).
// Con reduced-motion no se anima nada y los elementos quedan visibles.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target as HTMLElement;
    io.unobserve(el);
    const sibs = Array.from(el.parentElement!.children).filter((c) => c.hasAttribute('data-reveal'));
    const delay = Math.max(0, sibs.indexOf(el)) * 90;
    el.style.opacity = '';
    el.animate(
      [{ opacity: 0, transform: 'translateY(36px) scale(.98)' }, { opacity: 1, transform: 'none' }],
      { duration: 900, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
    );
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.style.opacity = '0';
    io.observe(el);
  });
}

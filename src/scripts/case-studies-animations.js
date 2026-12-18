// Scroll Reveal Animations
function initScrollReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal, .stagger-children > *').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  gsap.utils.toArray('.reveal').forEach(trigger => {
    gsap.fromTo(
      trigger,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleClass: { targets: trigger, className: 'is-visible' },
          once: true,
        },
      }
    );
  });

  gsap.utils.toArray('.stagger-children').forEach(trigger => {
    const children = trigger.children;
    gsap.fromTo(
      children,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleClass: { targets: children, className: 'is-visible' },
          once: true,
        },
      }
    );
  });
}

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveals();
});

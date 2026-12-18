// Shared scroll reveal utility
export function initScrollReveals(options = {}) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal, .stagger-children > *').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const defaults = {
    trigger: '.reveal, .stagger-children',
    start: 'top 80%',
    end: 'bottom 20%',
    toggleClass: 'is-visible',
    once: true,
    ...options,
  };

  gsap.utils.toArray(defaults.trigger).forEach(trigger => {
    const staggerChildren = trigger.classList.contains('stagger-children');
    const children = staggerChildren ? trigger.children : [trigger];

    gsap.fromTo(
      children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: staggerChildren ? 0.08 : 0,
        scrollTrigger: {
          trigger,
          start: defaults.start,
          end: defaults.end,
          toggleClass: { targets: children, className: 'is-visible' },
          once: defaults.once,
        },
      }
    );
  });
}

// Counter reveal
export function initCounterReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('.counter[data-target]');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          if (prefersReduced) {
            el.textContent = target.toLocaleString();
          } else {
            gsap.to(el, {
              textContent: target,
              duration: 1.5,
              ease: 'power2.out',
              snap: { textContent: 1 },
              onUpdate: function () {
                el.textContent = Math.round(el.textContent).toLocaleString();
              },
            });
          }
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => observer.observe(c));
}

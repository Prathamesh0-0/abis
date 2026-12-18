// Counter Animation
function initCounters() {
  const counters = document.querySelectorAll('.counter[data-target]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  initCounters();
  initScrollReveals();
});

// Hero Network Animation
function initHeroNetwork() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Set canvas size
  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  resize();
  window.addEventListener('resize', resize);

  // Network nodes
  const nodes = [];
  const nodeCount = prefersReduced ? 8 : 18;
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 3 + 2,
      color: Math.random() > 0.6 ? '#00D4AA' : '#FF6B35',
      connections: [],
    });
  }

  // Create connections
  nodes.forEach((node, i) => {
    nodes.forEach((other, j) => {
      if (i !== j && Math.random() > 0.7) {
        const dist = Math.hypot(node.x - other.x, node.y - other.y);
        if (dist < 180) node.connections.push(j);
      }
    });
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    nodes.forEach((node, i) => {
      node.connections.forEach(j => {
        const other = nodes[j];
        const dist = Math.hypot(node.x - other.x, node.y - other.y);
        const opacity = Math.max(0, 1 - dist / 180) * 0.3;
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(other.x, other.y);
        ctx.strokeStyle = `rgba(0, 212, 170, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    });

    // Update & draw nodes
    nodes.forEach(node => {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.fill();

      // Glow effect
      ctx.shadowColor = node.color;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    requestAnimationFrame(animate);
  }

  if (!prefersReduced) animate();
}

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

// Page Load Timeline
function initPageLoadTimeline() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal-child').forEach(el => el.classList.add('is-visible'));
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero-badge', { y: 30, opacity: 0, duration: 0.6 })
    .from('.hero-heading', { y: 40, opacity: 0, duration: 0.8 }, '-=0.3')
    .from('.hero-description', { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
    .from('.hero-ctas > *', { y: 30, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
    .from('.hero-metrics .metric', { y: 30, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.2')
    .from(
      '.network-canvas',
      { scale: 0.9, opacity: 0, duration: 1, ease: 'elastic.out(1, 0.5)' },
      '-=0.8'
    );

  // Trigger counters after hero animations
  tl.call(initCounters);
}

// Magnetic buttons
function initMagneticButtons() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    });
  });
}

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
  initHeroNetwork();
  initPageLoadTimeline();
  initMagneticButtons();
});

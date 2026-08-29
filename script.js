const counters = document.querySelectorAll('[data-count]');

const animateCounter = (element) => {
  const target = Number(element.dataset.count);
  const decimals = Number(element.dataset.decimals || 0);
  const duration = 1300;
  const startTime = performance.now();

  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    element.textContent = Number.isInteger(target)
      ? Math.round(current)
      : current.toFixed(decimals);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = target.toFixed(decimals);
    }
  };

  requestAnimationFrame(update);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        if (entry.target.matches('[data-count]')) {
          animateCounter(entry.target);
        }
      }
    });
  },
  { threshold: 0.35 }
);

counters.forEach((counter) => observer.observe(counter));

const heroVisual = document.querySelector('.hero-visual');
const animatedCards = document.querySelectorAll('.floating-card, .feature-card, .price-card, .dashboard-card');

if (heroVisual) {
  let pointerX = 0;
  let pointerY = 0;

  document.addEventListener('pointermove', (event) => {
    const { innerWidth, innerHeight } = window;
    pointerX = ((event.clientX / innerWidth) - 0.5) * 20;
    pointerY = (0.5 - (event.clientY / innerHeight)) * 18;
  });

  const animateHero = () => {
    heroVisual.style.transform = `perspective(1400px) rotateX(${pointerY}deg) rotateY(${pointerX}deg) translateY(${Math.sin(Date.now() / 500) * 4}px)`;
    requestAnimationFrame(animateHero);
  };

  requestAnimationFrame(animateHero);
}

animatedCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 120}ms`;

  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

(function () {
  const nav = document.querySelector('[data-nav]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');
  const page = document.getElementById('page');
  const revealElements = Array.from(document.querySelectorAll('[data-reveal]'));
  const parallax = document.querySelector('[data-parallax]');
  const floatables = Array.from(document.querySelectorAll('[data-float]'));
  const yearEl = document.getElementById('year');
  const form = document.querySelector('[data-form]');

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  // Smooth scroll for menu.
  document.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      const offset = 88;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });

      if (nav.classList.contains('nav--open')) {
        toggleNav();
      }
    });
  });

  // Navbar toggle (mobile)
  function toggleNav() {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('nav--open');
  }

  navToggle.addEventListener('click', toggleNav);

  // Intersection Observer for reveals.
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Parallax effect for hero background + floats.
  function handleParallax(event) {
    const { clientX, clientY } = event;
    const x = (clientX / window.innerWidth - 0.5) * 20;
    const y = (clientY / window.innerHeight - 0.5) * 20;

    if (parallax) {
      parallax.style.transform = `translate3d(${x * 0.4}px, ${y * 0.4}px, 0)`;
    }

    floatables.forEach((item, index) => {
      const depth = 1 + index * 0.14;
      const moveX = x * depth;
      const moveY = y * depth;
      item.style.transform = `translate(calc(var(--x) + ${moveX}px), calc(var(--y) + ${moveY}px))`;
    });
  }

  window.addEventListener('pointermove', handleParallax);

  // Year in footer
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Contact form
  if (form) {
    const feedback = form.querySelector('.form-feedback');
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name')?.toString().trim();
      const email = formData.get('email')?.toString().trim();
      const message = formData.get('message')?.toString().trim();

      if (!name || !email || !message) {
        feedback.textContent = 'Please complete all fields to send your message.';
        return;
      }

      feedback.textContent = 'Sending…';

      window.setTimeout(() => {
        feedback.textContent = 'Thank you! We received your message and will reply shortly.';
        form.reset();
      }, 850);
    });
  }

  // Close nav menu when clicking outside on mobile
  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('nav--open')) return;
    if (nav.contains(event.target)) return;
    toggleNav();
  });

  // Keyboard escape closes menu
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('nav--open')) {
      toggleNav();
    }
  });
})();

/* ============================================================
   CURVY30 — script.js
   ============================================================ */

// ── NAVBAR: scroll state ─────────────────────────────────────
(function () {
  const navbar = document.getElementById('navbar');
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ── HAMBURGER MENU ───────────────────────────────────────────
(function () {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');

  btn.addEventListener('click', function () {
    const open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on any link click
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', false);
      document.body.style.overflow = '';
    });
  });
})();

// ── SMOOTH SCROLL OFFSET (fixed nav) ────────────────────────
(function () {
  const NAV_H = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '72'
  );
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - NAV_H;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();

// ── SCROLL REVEAL ────────────────────────────────────────────
(function () {
  const elements = document.querySelectorAll(
    '.service-card, .why-feature, .testimonial-card, ' +
    '.transformation-card, .about-content, .about-image-wrap, ' +
    '.contact-detail, .contact-form, .why-content, .why-visual'
  );

  elements.forEach(function (el, i) {
    el.classList.add('reveal');
    if (i % 4 === 1) el.classList.add('reveal-delay-1');
    if (i % 4 === 2) el.classList.add('reveal-delay-2');
    if (i % 4 === 3) el.classList.add('reveal-delay-3');
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(function (el) { observer.observe(el); });
})();

// ── CONTACT FORM VALIDATION ──────────────────────────────────
(function () {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  function getField(id) { return document.getElementById(id); }
  function getError(id) { return document.getElementById(id + 'Error'); }

  function showError(id, msg) {
    var field = getField(id);
    var err   = getError(id);
    if (field) field.classList.add('error');
    if (err)   err.textContent = msg;
  }

  function clearError(id) {
    var field = getField(id);
    var err   = getError(id);
    if (field) field.classList.remove('error');
    if (err)   err.textContent = '';
  }

  // Live clear-on-input
  ['name', 'email', 'message'].forEach(function (id) {
    var el = getField(id);
    if (el) el.addEventListener('input', function () { clearError(id); });
  });

  function validate() {
    var valid = true;

    var name = getField('name').value.trim();
    if (!name) {
      showError('name', 'Please enter your name.');
      valid = false;
    } else {
      clearError('name');
    }

    var email = getField('email').value.trim();
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      showError('email', 'Please enter your email address.');
      valid = false;
    } else if (!emailRe.test(email)) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    } else {
      clearError('email');
    }

    var message = getField('message').value.trim();
    if (!message) {
      showError('message', 'Please enter your message.');
      valid = false;
    } else {
      clearError('message');
    }

    return valid;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    success.classList.remove('visible');

    if (!validate()) return;

    // Simulate async submit
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = 'Send Message';
      form.reset();
      success.classList.add('visible');
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 1200);
  });
})();

// ── ACTIVE NAV LINK (highlight on scroll) ────────────────────
(function () {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  var NAV_H = 90;

  function updateActive() {
    var scrollY = window.scrollY + NAV_H + 60;
    var current = '';
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollY) current = sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('active-link', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();

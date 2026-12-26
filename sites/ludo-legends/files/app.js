// Helper: safe query selector
function $(sel) {
  return document.querySelector(sel);
}
function $$(sel) {
  return Array.from(document.querySelectorAll(sel));
}

// 1. Toast helper
function showToast(msg) {
  let toast = $('#toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.position = 'fixed';
    toast.style.bottom = '1rem';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.padding = '0.75rem 1.5rem';
    toast.style.background = 'rgba(0,0,0,0.8)';
    toast.style.color = '#fff';
    toast.style.borderRadius = '0.4rem';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  toast.style.opacity = '1';
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.addEventListener('transitionend', () => toast.classList.remove('show'), { once: true });
  }, 3000);
}

// 2. Mobile hamburger menu
(function () {
  const toggle = $('#navToggle');
  const drawer = $('#mobileDrawer');
  if (!toggle || !drawer) return;

  function openDrawer() {
    drawer.classList.remove('hidden');
    toggle.setAttribute('aria-expanded', 'true');
    drawer.classList.add('open');
  }
  function closeDrawer() {
    drawer.classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('open');
  }

  toggle.addEventListener('click', () => {
    if (drawer.classList.contains('hidden')) openDrawer();
    else closeDrawer();
  });

  // close on link click
  drawer.addEventListener('click', e => {
    if (e.target.matches('a')) closeDrawer();
  });

  // close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) closeDrawer();
  });
})();

// 3. Sticky navbar scroll state
(function () {
  const nav = $('.nav');
  if (!nav) return;
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
})();

// 4. Filter tabs
(function () {
  const btns = $$('.filter-btn');
  const cards = $$('.card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      // clear active from all siblings
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cat = card.dataset.category;
        const match = filter === 'All' || cat === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });
})();

// 5. FAQ accordion
(function () {
  const items = $$('.faq-item');
  if (!items.length) return;
  items.forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      const expanded = isOpen ? 'true' : 'false';
      q.setAttribute('aria-expanded', expanded);
    });
  });
})();

// 6. Validated form with toast
(function () {
  const form = $('#contactForm');
  if (!form) return;

  const nameInput = $('#name');
  const emailInput = $('#email');
  const topicInput = $('#topic');
  const messageInput = $('#message');

  function setError(el, msg) {
    if (!el) return;
    el.classList.add('error');
    let err = el.parentNode.querySelector('.error-msg');
    if (!err) {
      err = document.createElement('div');
      err.className = 'error-msg';
      err.style.color = 'red';
      err.style.fontSize = '0.85rem';
      el.parentNode.appendChild(err);
    }
    err.textContent = msg;
  }
  function clearError(el) {
    if (!el) return;
    el.classList.remove('error');
    const err = el.parentNode.querySelector('.error-msg');
    if (err) err.remove();
  }

  function validateEmail(email) {
    // simple regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    clearError(nameInput);
    clearError(emailInput);
    clearError(topicInput);
    clearError(messageInput);

    if (!nameInput.value.trim()) {
      setError(nameInput, 'Name required');
      valid = false;
    }
    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      setError(emailInput, 'Valid email required');
      valid = false;
    }
    if (!topicInput.value.trim()) {
      setError(topicInput, 'Topic required');
      valid = false;
    }
    if (!messageInput.value.trim()) {
      setError(messageInput, 'Message required');
      valid = false;
    }

    if (!valid) return;

    // simulate success
    form.reset();
    showToast('Message sent! We’ll get back to you soon.');
  });
})();

// 7. Scroll-reveal with fallback timer
(function () {
  const revealEls = $$('.reveal');
  if (!revealEls.length) return;

  revealEls.forEach(el => el.classList.add('js-ready'));

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealEls.forEach(el => observer.observe(el));

  // safety timer
  setTimeout(() => {
    revealEls.forEach(el => el.classList.add('visible'));
  }, 1200);
})();

// 8. Additional polish (example: pricing toggle, modal quick-view, counter animation, active nav link)
(function () {
  // Active nav link highlighting based on scroll
  const sections = $$('.section, #hero');
  const navLinks = $$('.nav-links a');
  if (sections.length && navLinks.length) {
    function onScroll() {
      const scrollPos = window.scrollY + 80;
      let currentId = '';
      sections.forEach(sec => {
        if (sec.offsetTop <= scrollPos) currentId = sec.id;
      });
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.slice(1) === currentId) link.classList.add('active');
        else link.classList.remove('active');
      });
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  // Simple counter animation for stats
  const counters = $$('.stat .value');
  if (counters.length) {
    counters.forEach(el => {
      const target = parseInt(el.textContent.replace(/\D/g, ''), 10);
      if (isNaN(target)) return;
      let start = 0;
      const duration = 1500;
      const stepTime = Math.abs(Math.floor(duration / target));
      const timer = setInterval(() => {
        start += 1;
        el.textContent = el.textContent.replace(/\d+/, start);
        if (start >= target) clearInterval(timer);
      }, stepTime);
    });
  }
})();
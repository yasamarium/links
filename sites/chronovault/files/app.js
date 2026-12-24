(() => {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-category]');
  btns.forEach(b => b.addEventListener('click', () => {
    btns.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    const f = (b.dataset.filter || 'all').toLowerCase();
    cards.forEach(c => c.classList.toggle('hidden', f !== 'all' && (c.dataset.category || '').toLowerCase() !== f));
  }));
  document.querySelectorAll('.faq-q').forEach(q => q.addEventListener('click', () => q.closest('.faq-item')?.classList.toggle('open')));
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault(); form.reset();
    if (toast) { toast.textContent = 'Submitted successfully!'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800); }
  });
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (toggle && drawer) toggle.addEventListener('click', () => drawer.classList.toggle('open'));
})();
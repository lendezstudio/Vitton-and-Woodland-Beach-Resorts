(function () {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');

  // Header shadow / shrink on scroll
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const setMenu = (open) => {
    body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.setAttribute('aria-hidden', String(!open));
  };
  toggle.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Reveal on scroll
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add('in'));
  }

  // Enquiry form -> pre-filled email
  const form = document.getElementById('enquiry');
  const note = form.querySelector('.form-note');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email)) {
      note.textContent = 'Please add your name and a valid email address.';
      note.classList.add('err');
      return;
    }
    note.classList.remove('err');
    const subject = `Reservation enquiry: ${d.resort} (${d.arrival || 'dates TBC'})`;
    const text = [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Resort: ${d.resort}`,
      `Guests: ${d.guests}`,
      `Arrival: ${d.arrival || '-'}`,
      `Departure: ${d.departure || '-'}`,
      '',
      d.message || ''
    ].join('\n');
    window.location.href = 'mailto:reservations@vittonandwoodland.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    note.textContent = 'Opening your email app…';
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
})();

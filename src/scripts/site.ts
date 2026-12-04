// Site-wide behaviour: mobile menu, booking dialog, gentle reveal on scroll.

// Mobile menu
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.getElementById('mobile-menu');
const label = document.querySelector('[data-menu-label]');
if (toggle && menu) {
  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    if (label) label.textContent = open ? 'Close' : 'Menu';
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('[data-menu-link]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

// Booking dialog (native <dialog>: focus trapping and Esc to close come built in)
const dialog = document.getElementById('booking-dialog') as HTMLDialogElement | null;
if (dialog) {
  document.querySelectorAll('[data-open-booking]').forEach((btn) =>
    btn.addEventListener('click', () => {
      dialog.showModal();
      // Hook for analytics, e.g. gtag('event', 'open_booking');
      document.dispatchEvent(new CustomEvent('booking:open'));
    })
  );
  dialog.querySelectorAll('[data-close-booking]').forEach((btn) => btn.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close(); // click on the backdrop
  });
}

// Reveal on scroll (skipped when the visitor prefers reduced motion)
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const items = document.querySelectorAll('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px' }
  );
  items.forEach((el) => io.observe(el));
}

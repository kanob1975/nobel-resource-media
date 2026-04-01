const menuButton = document.querySelector('[data-menu-button]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
}

const pathname = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('[data-nav] a').forEach((a) => {
  const href = a.getAttribute('href');
  if (!href) return;
  const normalized = pathname === '' ? 'index.html' : pathname;
  const isCurrent =
    href === normalized ||
    (normalized === 'index.html' && href === 'index.html');
  if (isCurrent) a.setAttribute('aria-current', 'page');
});

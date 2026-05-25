/* main.js - Belly 2 Full Django */
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navDropdowns = document.querySelectorAll('.nav-dropdown');
const DESKTOP_MQ = window.matchMedia('(min-width: 768px)');

function isDesktopNav() {
  return DESKTOP_MQ.matches;
}

function setDropdownOpen(dropdown, open) {
  const toggle = dropdown.querySelector('.nav-dropdown-toggle');
  dropdown.classList.toggle('open', open);
  if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeAllDropdowns(except) {
  navDropdowns.forEach(dropdown => {
    if (dropdown !== except) setDropdownOpen(dropdown, false);
  });
}

function closeMobileNav() {
  if (navLinks) navLinks.classList.remove('open');
  if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  closeAllDropdowns();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) closeAllDropdowns();
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.navbar')) closeMobileNav();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileNav();
  });
}

const currentPath = window.location.pathname || '/';
document.querySelectorAll('.nav-links a[data-path]').forEach(a => {
  const expected = a.dataset.path;
  if (expected && expected === currentPath) {
    a.classList.add('active');
    a.setAttribute('aria-current', 'page');
    const dropdown = a.closest('.nav-dropdown');
    if (dropdown) {
      const toggle = dropdown.querySelector('.nav-dropdown-toggle');
      if (toggle) toggle.classList.add('active');
    }
  }
});

navDropdowns.forEach(dropdown => {
  const toggle = dropdown.querySelector('.nav-dropdown-toggle');
  if (!toggle) return;

  toggle.addEventListener('click', e => {
    if (isDesktopNav()) return;
    e.preventDefault();
    e.stopPropagation();
    const willOpen = !dropdown.classList.contains('open');
    closeAllDropdowns(willOpen ? dropdown : null);
    setDropdownOpen(dropdown, willOpen);
  });

  dropdown.addEventListener('mouseenter', () => {
    if (!isDesktopNav()) return;
    toggle.setAttribute('aria-expanded', 'true');
  });

  dropdown.addEventListener('mouseleave', () => {
    if (!isDesktopNav()) return;
    if (dropdown.matches(':focus-within')) return;
    toggle.setAttribute('aria-expanded', 'false');
    setDropdownOpen(dropdown, false);
  });

  toggle.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (isDesktopNav()) {
      e.preventDefault();
      const willOpen = !dropdown.classList.contains('open');
      closeAllDropdowns(willOpen ? dropdown : null);
      setDropdownOpen(dropdown, willOpen);
    }
  });
});

DESKTOP_MQ.addEventListener('change', () => {
  closeAllDropdowns();
  if (isDesktopNav()) closeMobileNav();
});

const tabBtns = document.querySelectorAll('.tab-btn');
const menuItems = document.querySelectorAll('.menu-item');
if (tabBtns.length) {
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const filter = btn.dataset.filter;
      menuItems.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
        item.setAttribute('aria-hidden', show ? 'false' : 'true');
      });
    });
  });
}

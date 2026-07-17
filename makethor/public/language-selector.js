const picker = document.querySelector('[data-language-picker]');
const button = picker?.querySelector('[data-language-toggle]');
const list = picker?.querySelector('[data-language-list]');

const closeLanguagePicker = () => {
  list?.setAttribute('hidden', '');
  button?.setAttribute('aria-expanded', 'false');
};

button?.addEventListener('click', () => {
  const isOpen = !list?.hasAttribute('hidden');
  document.querySelector('.mobile-nav')?.removeAttribute('open');
  list?.toggleAttribute('hidden', isOpen);
  button.setAttribute('aria-expanded', String(!isOpen));
});

list?.querySelectorAll('[data-locale]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const locale = event.currentTarget.dataset.locale;
    sessionStorage.setItem('makethor-scroll', String(window.scrollY));
    window.location.assign(`/${locale}/${window.location.hash}`);
  });
});

document.addEventListener('click', (event) => {
  if (picker && !picker.contains(event.target)) closeLanguagePicker();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLanguagePicker();
    button?.focus();
  }
});

const storedScroll = sessionStorage.getItem('makethor-scroll');
if (storedScroll && !window.location.hash) requestAnimationFrame(() => window.scrollTo({ top: Number(storedScroll), behavior: 'instant' }));
sessionStorage.removeItem('makethor-scroll');

document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => document.querySelector('.mobile-nav')?.removeAttribute('open'));
});

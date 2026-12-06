/** Header mobile overlay menu (§6.4): toggle, Escape, scroll lock, focus return. */
export function initHeaderMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const overlay = document.querySelector<HTMLElement>('[data-menu-overlay]');
  if (!toggle || !overlay) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    overlay.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      overlay.querySelector<HTMLButtonElement>('[data-menu-close]')?.focus();
    } else {
      toggle.focus();
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  overlay.querySelector<HTMLButtonElement>('[data-menu-close]')?.addEventListener('click', () => setOpen(false));
  overlay
    .querySelectorAll<HTMLAnchorElement>('a')
    .forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => {
    // Only handle Escape while the overlay is open — a closed-menu Escape must
    // never move focus (e.g. while using the language popover or carousel).
    if (event.key === 'Escape' && !overlay.hidden) setOpen(false);
  });
}

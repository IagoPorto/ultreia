/** LanguageSelector popover (§6.5): toggle, Escape, outside click, persist choice. */
export function initLanguageSelector(root: HTMLElement) {
  const trigger = root.querySelector<HTMLButtonElement>('[data-lang-toggle]');
  const popover = root.querySelector<HTMLElement>('[data-lang-popover]');
  if (!trigger || !popover) return;

  const setOpen = (open: boolean) => {
    trigger.setAttribute('aria-expanded', String(open));
    popover.hidden = !open;
    if (open) popover.querySelector<HTMLAnchorElement>('a')?.focus();
  };

  trigger.addEventListener('click', () => setOpen(trigger.getAttribute('aria-expanded') !== 'true'));

  popover.querySelectorAll<HTMLAnchorElement>('a').forEach((link) => {
    link.addEventListener('click', () => {
      localStorage.setItem('ultreia:locale', link.dataset.locale ?? '');
    });
  });

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Node)) return;
    if (!trigger.contains(event.target) && !popover.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    // Escape only while THIS popover is open — close and return focus to its trigger.
    if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      trigger.focus();
    }
  });
}

// Toggle de tema claro/oscuro. El estado inicial ya lo aplicó el script inline del <head>.
const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');

function sync(): void {
  if (!button) return;
  const dark = root.getAttribute('data-theme') === 'dark';
  const label = dark ? button.dataset.labelDay! : button.dataset.labelNight!;
  button.setAttribute('aria-label', label);
  button.setAttribute('title', label);
  button.setAttribute('aria-pressed', String(dark));
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute('content', dark ? '#0B1A2B' : '#EAF2F8');
}

button?.addEventListener('click', () => {
  const dark = root.getAttribute('data-theme') !== 'dark';
  if (dark) root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  try { localStorage.setItem('ss-theme', dark ? 'dark' : 'light'); } catch { /* sin storage */ }
  sync();
});

sync();

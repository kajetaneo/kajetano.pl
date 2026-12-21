// Baner zgody na ciasteczka Google Analytics. Decyzja zostaje w localStorage przeglądarki.
const KEY = 'kajetano-consent';
const box = document.getElementById('consent');
const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;

const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = (v: string) => { try { localStorage.setItem(KEY, v); } catch { /* tryb prywatny */ } };

const clearGaCookies = () => {
  const host = location.hostname.replace(/^www\./, '');
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => n.startsWith('_ga')).forEach((n) => {
    for (const d of ['', `; domain=${host}`, `; domain=.${host}`]) document.cookie = `${n}=; Max-Age=0; path=/${d}`;
  });
};

const choose = (v: 'granted' | 'denied') => {
  save(v);
  gtag?.('consent', 'update', { analytics_storage: v });
  if (v === 'denied') clearGaCookies();
  document.documentElement.classList.remove('ask-consent');
};

if (box) {
  if (!read()) document.documentElement.classList.add('ask-consent');
  box.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((b) =>
    b.addEventListener('click', () => choose(b.dataset.consent as 'granted' | 'denied')));
}
document.querySelectorAll('[data-consent-open]').forEach((b) =>
  b.addEventListener('click', () => { document.documentElement.classList.add('ask-consent'); box?.querySelector('button')?.focus(); }));

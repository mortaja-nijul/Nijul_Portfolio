// Shared mobile navigation and theme preferences.
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navlinks');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
const theme = document.querySelector('.theme');
try { if (localStorage.getItem('portfolio-theme') === 'dark') document.body.classList.add('dark'); } catch (_) {}
function syncTheme(){ theme.setAttribute('aria-pressed', String(document.body.classList.contains('dark'))); }
syncTheme();
theme.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  syncTheme();
  try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch (_) {}
});
// Filter project cards without changing pages.
const filters = document.querySelectorAll('.filter');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
  document.querySelectorAll('.project').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
}));
// Validate and prepare an email draft. No server or automatic transmission.
const form = document.querySelector('#contact-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  if (!data.get('name').trim() || !data.get('message').trim()) {
    document.querySelector('#form-status').textContent = 'Please enter a name and message.'; return;
  }
  const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPreferred contact: ${data.get('method')}\n\n${data.get('message')}`;
  document.querySelector('#form-status').textContent = 'Email draft requested. Review and send it in your email application. If it does not open, use the email address on this page.';
  window.location.href = `mailto:mortajanijul47@gmail.com?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;
});

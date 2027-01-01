const $ = id => document.getElementById(id);
const root = document.documentElement;

// Dark is the normal look. A light choice is kept in this browser.
const themeButton = $('theme');
function setTheme(light) { root.classList.toggle('light', light); themeButton.setAttribute('aria-pressed', String(light)); }
try { setTheme(localStorage.getItem('portfolio-look') === 'light'); } catch (_) {}
themeButton.addEventListener('click', () => {
  const light = !root.classList.contains('light');
  setTheme(light);
  try { localStorage.setItem('portfolio-look', light ? 'light' : 'dark'); } catch (_) {}
});

// Other colours from the settings button.
const looks = $('looks'), lookButton = $('look');
function setLook(name) {
  ['aqua', 'blue', 'violet', 'red'].forEach(c => root.classList.toggle(c, c === name));
  looks.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === name)));
}
function showLooks(open) { looks.hidden = !open; lookButton.setAttribute('aria-expanded', String(open)); }
try { setLook(localStorage.getItem('portfolio-colour') ?? 'aqua'); } catch (_) {}
lookButton.addEventListener('click', () => showLooks(looks.hidden));
looks.addEventListener('click', event => {
  const b = event.target.closest('button');
  if (!b) return;
  setLook(b.dataset.c);
  try { localStorage.setItem('portfolio-colour', b.dataset.c); } catch (_) {}
});
document.addEventListener('click', event => { if (!event.target.closest('.tools')) showLooks(false); });
addEventListener('keydown', event => { if (event.key === 'Escape') showLooks(false); });

// English and Bangla. The Bangla text is in bangla.js, found by its English text.
let lang = 'en';
const english = new WeakMap();
const say = text => lang === 'bn' && bangla[text] || text;
function translate(area) {
  const walk = document.createTreeWalker(area, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const node = walk.currentNode;
    if (!node.data.trim() || node.parentElement.closest('.lang, #typed, script')) continue;
    if (!english.has(node)) english.set(node, node.data);
    const text = english.get(node), key = text.trim().replace(/\s+/g, ' ');
    node.data = lang === 'bn' && bangla[key] ? text.replace(text.trim(), bangla[key]) : text;
  }
}
function setLang(name) {
  lang = name;
  root.lang = name;
  document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === name)));
  translate(document.body);
  $('typed').textContent = say('Web development');
  $('q').placeholder = say('Search projects and sections');
}
document.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
  setLang(b.dataset.l);
  try { localStorage.setItem('portfolio-language', b.dataset.l); } catch (_) {}
}));

// Menu on small screens.
const menu = $('menu'), burger = $('burger');
function setMenu(open) { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); }
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', () => setMenu(false));

// Mark the section on screen in the menu.
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => entries.forEach(entry => {
  const link = links.find(a => a.hash === '#' + entry.target.id);
  if (!link) return;
  if (entry.isIntersecting) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54% 0px' });
document.querySelectorAll('main section[id]').forEach(section => spy.observe(section));

// Project details.
const gh = 'https://github.com/mortaja-nijul/';
const projects = {
  bank: { name: 'Bank of North Bengal', img: 'bank', live: 'https://bank-of-north-bengal.vercel.app', code: 'bank-management-system',
    why: 'Reported problems in Bangladeshi banks, such as changed cheques and large actions that only one person checks.',
    what: ['Nine roles, each limited to its own work', 'Accounts, transfers, cards, loans, savings, cheques and complaints', 'Every taka is written in a ledger that nobody can edit', 'English and Bangla, light and dark colours'],
    test: '149 automated tests run on every push. Nikhut also tests the live site every night.' },
  jonaki: { name: 'Jonaki', img: 'jonaki', live: 'https://jonaki-code.vercel.app', code: 'jonaki-bug-tracker',
    why: 'A bug marked as fixed is not always fixed. Jonaki makes a second person check it.',
    what: ['Six roles take a bug from found to really fixed', 'A warning appears when a new bug looks like an old one', 'Test cases, test runs and a table of what is covered', 'A release check with five questions'],
    test: '56 automated tests, and Nikhut tests the live site every night.' },
  nikhut: { name: 'Nikhut', img: 'nikhut', live: 'https://mortaja-nijul.github.io/nikhut-robot-tester/', code: 'nikhut-robot-tester', liveText: 'See live results',
    why: 'A test that never fails proves nothing. Nikhut tests two live websites, and then tests itself.',
    what: ['Logs in as every role and completes whole tasks', 'Runs in Chrome, Firefox and the engine of Safari', 'Checks accessibility, speed and changes in how pages look', 'Publishes its results on a website every night'],
    test: 'Six bugs are put into a copy on purpose. The robot finds all six.' },
  scam: { name: 'Scam SMS Shield', img: 'scam-shield', live: 'https://scam-sms-shield.vercel.app', code: 'scam-sms-shield',
    why: 'Fake mobile money messages in Bangladesh mix Bangla, Banglish and English, so an English spam filter misses many of them.',
    what: ['A verdict, a risk score and how sure it is', 'The exact words that gave the message away', 'What to do next, in English or Bangla', 'Links are listed but never opened'],
    test: '107 server tests, 53 unit tests and 46 browser tests.' },
  exo: { name: 'Exoplanet Builder', img: 'exoplanet', live: 'https://exoplanet-builder-zeta.vercel.app/', code: 'Exoplanet-Builder',
    why: 'Made for my UI and UX design course as a museum screen that a visitor understands without training.',
    what: ['A 3D planet that changes with every choice', 'A habitability score from 0 to 100', 'Six ready planets and four missions', 'English, Spanish and Chinese, with read aloud'],
    test: '22 automated tests run on every push.' }
};
const dialog = $('dlg');
document.querySelectorAll('[data-p]').forEach(button => button.addEventListener('click', () => {
  const p = projects[button.dataset.p];
  $('d-body').innerHTML = `<img src="assets/projects/${p.img}.webp" alt=""><div class="in"><h2 id="d-title">${p.name}</h2>
    <h3>Why I made it</h3><p>${p.why}</p><h3>What it does</h3><ul>${p.what.map(x => `<li>${x}</li>`).join('')}</ul>
    <h3>How it is tested</h3><p>${p.test}</p>
    <div class="acts"><a class="btn" href="${p.live}">${p.liveText || 'Open live demo'}</a><a class="btn line" href="${gh + p.code}">Source code</a></div></div>`;
  translate($('d-body'));
  dialog.showModal();
  dialog.scrollTop = 0;
}));
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', event => {
  if (event.target === d || event.target.closest('.close')) d.close();
}));

// Project filters.
const filters = document.querySelectorAll('[data-f]');
function filter(name) {
  filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === name)));
  document.querySelectorAll('.proj').forEach(card => { card.hidden = name !== 'all' && !card.dataset.cat.split(' ').includes(name); });
}
filters.forEach(b => b.addEventListener('click', () => filter(b.dataset.f)));

// Search, with the button or Ctrl+K.
const palette = $('palette'), q = $('q'), hits = $('hits');
const places = () => [
  ...links.map(a => ({ name: a.textContent, type: 'Section', more: ['#journey', '#research', '#skills'].includes(a.hash) ? document.querySelector(a.hash).textContent : '', go: () => document.querySelector(a.hash).scrollIntoView() })),
  ...[...document.querySelectorAll('.proj')].map(card => ({
    name: card.querySelector('h3').textContent, type: card.querySelector('.kind').textContent, more: card.textContent,
    go: () => { filter('all'); card.scrollIntoView({ block: 'center' }); }
  }))
];
function search() {
  const word = q.value.trim().toLowerCase();
  const found = places().filter(p => (p.name + ' ' + p.type + ' ' + (p.more || '')).toLowerCase().includes(word));
  hits.replaceChildren(...found.map(p => {
    const a = document.createElement('a'), t = document.createElement('span');
    a.href = '#'; a.textContent = p.name; t.textContent = p.type; a.append(t);
    a.addEventListener('click', event => { event.preventDefault(); palette.close(); p.go(); });
    return a;
  }));
  if (!found.length) { const p = document.createElement('p'); p.textContent = say('Nothing found. Try React, testing or Bangla.'); hits.append(p); }
}
function openSearch() { if (palette.open || dialog.open) return; q.value = ''; search(); palette.showModal(); q.focus(); }
$('find').addEventListener('click', openSearch);
addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); } });
q.addEventListener('input', search);
q.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); hits.querySelector('a')?.click(); } });

// Reading progress and the back-to-top button.
function onScroll() {
  $('progress').style.transform = `scaleX(${scrollY / Math.max(1, root.scrollHeight - innerHeight)})`;
  document.querySelector('.totop').classList.toggle('on', scrollY > 700);
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// The soft light in a card follows the mouse.
document.querySelectorAll('.glass').forEach(card => card.addEventListener('pointermove', event => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--x', event.clientX - r.left + 'px');
  card.style.setProperty('--y', event.clientY - r.top + 'px');
}));

// The typing line. It stays still for people who ask for less motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const words = ['Web development', 'Software testing', 'Bangla language research'], el = $('typed');
  let w = 0, n = 15, back = true;
  const step = () => {
    const word = say(words[w]);
    n = Math.min(n, word.length) + (back ? -1 : 1);
    el.textContent = word.slice(0, n);
    let wait = back ? 35 : 75;
    if (!back && n >= word.length) { back = true; wait = 2200; }
    else if (back && n === 0) { back = false; w = (w + 1) % words.length; wait = 350; }
    setTimeout(step, wait);
  };
  setTimeout(step, 2200);
}

// Copy the email address.
const email = 'mortajanijul47@gmail.com';
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(email); $('copy').textContent = say('Copied'); }
  catch (_) { $('copy').textContent = say('Select and copy'); }
  setTimeout(() => { $('copy').textContent = say('Copy email'); }, 2000);
});

// Prepare an email. Nothing is sent or stored by this page.
$('form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.target);
  $('status').textContent = say('If your email app did not open, write to mortajanijul47@gmail.com.');
  location.href = `mailto:${email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(data.get('message') + '\n\n' + data.get('name'))}`;
});

try { if (localStorage.getItem('portfolio-language') === 'bn') setLang('bn'); } catch (_) {}

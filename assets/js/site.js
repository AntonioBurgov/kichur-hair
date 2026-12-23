'use strict';
/* Кичур · everything except the calendar: the scroll film, hair types, the price by length, team, header. */
{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const cfg = SHOP_CONFIG;

  // The film follows the scroll. focusX is low so the clean wall on the left stays for the words
  const hero = $('#top');
  ScrollHero.init(hero, { ...HERO_FRAMES, focusX: 0.12, beats: [0, 0.24, 0.7] });
  ScrollHeroSteps.init(hero, { points: 3, duration: 1500 });

  // Hair types: three photos side by side, the chosen one opens
  $('#needs').innerHTML = NEEDS.map((n) => `
    <article data-need="${n.id}">
      <img src="assets/img/need-${n.id}.webp" width="1300" height="1300" loading="lazy" alt="${n.alt}">
      <h3><button type="button" aria-expanded="false" aria-controls="need-${n.id}">${n.name}</button></h3>
      <div class="plan" id="need-${n.id}"><div><p>${n.does}</p><p>${n.home}</p>
        <a href="#prices" data-pick="${n.work}">${PRICES.find((p) => p.key === n.work).name}: виж цената</a></div></div>
    </article>`).join('');
  const showNeed = (id) => $$('#needs article').forEach((a) => {
    const on = a.dataset.need === id;
    a.classList.toggle('on', on);
    a.querySelector('button').setAttribute('aria-expanded', String(on));
    a.querySelector('.plan').inert = !on;
  });
  $('#needs').addEventListener('click', (e) => { const a = e.target.closest('article'); if (a && !e.target.closest('a')) showNeed(a.dataset.need); });
  showNeed('curly');

  // Price by length and work; the same pair is what the calendar books
  const photo = { s: 'short', m: 'mid', l: 'long' };
  $('#lengths').insertAdjacentHTML('beforeend', `<div>${LENGTHS.map((l) => `
    <label><input type="radio" name="length" value="${l.key}"${l.key === 'm' ? ' checked' : ''}>
      <img src="assets/img/len-${photo[l.key]}.webp" width="800" height="1000" loading="lazy" alt=""><b>${l.name[0].toUpperCase() + l.name.slice(1)}</b><span>${l.until}</span></label>`).join('')}</div>`);
  $('#works').insertAdjacentHTML('beforeend', `<div>${PRICES.map((p) => `
    <label><input type="radio" name="work" value="${p.key}"${p.key === 'cut' ? ' checked' : ''}><span>${p.name}</span></label>`).join('')}</div>`);
  const showPrice = (say) => {
    const work = $('input[name=work]:checked').value;
    const s = offer(work, $('input[name=length]:checked').value, cfg.services);
    $('#bill-name').textContent = s.name;
    $('#bill-price').textContent = `${s.price} €`;
    $('#bill-time').textContent = spell(s.minutes);
    $('#bill-go').dataset.bookService = s.id;
    if (say) $('#bill-say').textContent = `${s.name}: ${s.price} €, ${spell(s.minutes)}`;
  };
  $('.pricer').addEventListener('change', () => showPrice(true));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-pick]');
    if (a) { $(`input[name=work][value=${a.dataset.pick}]`).checked = true; showPrice(true); }
  });
  showPrice();

  const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  $('#people').innerHTML = cfg.barbers.map((b) => `
    <a href="#booking" data-book-barber="${b.id}" aria-haspopup="dialog">
      <figure><img loading="lazy" src="assets/img/person-${b.id}.webp" width="800" height="898" alt="${b.name}"></figure>
      <h3>${b.name}</h3><p>${b.role[0].toUpperCase() + b.role.slice(1)}<br>${b.days.map((d) => DAYS[d - 1]).join(', ')}</p><span class="go">Свободни часове</span></a>`).join('');

  // Days with the same hours share a row
  const rows = [];
  DAYS.forEach((day, i) => {
    const h = cfg.hours[i + 1];
    const text = h ? h.join(' – ') : 'почивен ден';
    const last = rows[rows.length - 1];
    if (last && last.text === text) last.to = day; else rows.push({ from: day, to: '', text });
  });
  $('#hours').innerHTML = rows.map((r) => `<div><dt>${r.from}${r.to ? ` – ${r.to}` : ''}</dt><dd>${r.text}</dd></div>`).join('');

  // Phone menu
  const menu = $('#menu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Затвори' : 'Меню';
  };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  $('#links').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menu.focus(); } });

  // Header: solid past the film, away while you scroll down, back when you scroll up. The phone bar shows between film and booking
  const header = $('header.top');
  const dock = $('.dock');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    const heroEnd = hero.getBoundingClientRect().bottom;
    header.classList.toggle('solid', heroEnd <= header.offsetHeight);
    dock.classList.toggle('visible', heroEnd < 0 && $('#booking').getBoundingClientRect().top > innerHeight * 0.7);
    if (Math.abs(y - lastY) < 6) return;
    const busy = document.body.classList.contains('menu-open') || header.querySelector(':focus-visible');
    header.classList.toggle('away', y > lastY && y > 160 && !busy);
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  header.addEventListener('focusin', () => header.classList.remove('away'));

  BookingUI.mount();
}

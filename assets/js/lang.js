/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:kichur-hair', ANCHORS = [["header.top .rail > a.cta", "before"]], NAME = 'кичур', AT = [["p,h1", "Кичур", "Lock"], ["p", "по кичур.", "by lock."]];
const D = {
"Меню":"Menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Телефон":"Phone",
"Лични данни":"Personal details",
"безплатно":"free",
"Вечер":"Evening",
"Име":"Name",
"Назад":"Back",
"Затвори":"Close",
"Страницата":"This page",
"Затвори календара":"Close the calendar",
"Услуги":"Services",
"Цени":"Prices",
"Запази час":"Book now",
"Виж цените":"See prices",
"Виж свободните часове":"See free times",
"Включи JavaScript за достъп до календара.":"Turn on JavaScript to use the calendar.",
"Каменица, Пловдив":"Kamenitsa, Plovdiv",
"Картата се зарежда от Google Maps, когато стигнеш до нея. Google получава IP адреса ти.":"The map loads from Google Maps when you reach it. Google receives your IP address.",
"Сутрин":"Morning",
"Следобед":"Afternoon",
"Избираш час, оставяш име и телефон, готово. Това е демо и нищо не се изпраща.":"Pick a time, leave your name and phone, done. This is a demo and nothing is sent.",
"Избираш час, оставяш име и телефон, готово. Часовете са по българско време, плащаш на място.":"Pick a time, leave your name and phone, done. Times are in Bulgarian time and you pay on site.",
"Демото пази телефона и часа само в този браузър. Отказът премахва записа. Можеш също да изчистиш данните на сайта.":"The demo keeps your phone and booking in this browser only. Cancelling removes the entry. You can also clear the site data.",
"днес":"today",
"утре":"tomorrow",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"Опитай отново":"Try again",
"Към календара":"To the calendar",
"Час при {}":"Book with {}",
"Работи от {} до {}":"Open from {} to {}",
"Зареждаме свободните часове…":"Loading free times…",
"Не успяхме да заредим календара. Провери връзката си.":"We couldn’t load the calendar. Check your connection.",
"Първи свободен час: {}, {}":"First free time: {}, {}",
"Предишните 7 дни":"Previous 7 days",
"Следващите 7 дни":"Next 7 days",
"Услуга":"Service",
"Свободни часове":"Free times",
"Имейл за покана (по желание)":"Email for the invitation (optional)",
"Бележка (по желание)":"Note (optional)",
"Остави това поле празно":"Leave this field empty",
"Запази часа":"Book this time",
"Който е свободен":"Anyone free",
"Няма свободни часове. Избери друга седмица{}.":"No free times. Choose another week{}.",
"или друг човек":"or another person",
"Избери ден и час":"Choose a day and time",
"Първият свободен: {}, {}":"First free: {}, {}",
"Въведи поне две букви за име.":"Enter at least two letters for the name.",
"Провери телефонния номер.":"Check the phone number.",
"Провери имейла.":"Check the email.",
"Провери данните.":"Check the details.",
"Записваме часа…":"Booking your time…",
"Този час вече не е свободен. Избери друг.":"This time has just been taken. Choose another.",
"Вече имаш два предстоящи часа с този телефон. Откажи единия, за да запишеш нов.":"You already have two upcoming bookings with this phone. Cancel one to make a new one.",
"{} при {}":"{} with {}",
"Демо ·":"Demo ·",
"Часът е запазен!":"You’re booked!",
"Добави в календара":"Add to calendar",
"Откажи часа":"Cancel booking",
"Нов час":"New booking",
"Това е демо: часът остава само в този браузър, нищо не е изпратено.":"This is a demo: the booking stays in this browser only and nothing was sent.",
"Поканата идва на имейла ти. В нея има и връзка за отказ.":"The invitation is on its way to your email. It has a cancellation link too.",
"Запази часа в календара си, там е и връзката за отказ.":"Save the booking to your calendar, the cancellation link is there too.",
"Виж резервацията си":"See your booking",
"Часът е запазен. {}, {}":"You’re booked. {}, {}",
"Да откажем ли часа?":"Cancel this booking?",
"Да, откажи часа":"Yes, cancel it",
"Часът ще се освободи веднага за някой друг.":"The time will open up for someone else right away.",
"Отказваме часа…":"Cancelling…",
"Часът е отказан.":"The booking is cancelled.",
"Невалидна връзка или вече отказан час.":"The link is invalid or the booking is already cancelled.",
"Не успяхме да потвърдим отказа.":"We couldn’t confirm the cancellation.",
"Пн":"Mon",
"Вт":"Tue",
"Ср":"Wed",
"Чт":"Thu",
"Пт":"Fri",
"Сб":"Sat",
"Нд":"Sun",
"почивен ден":"day off",
"Пиши ни":"Write to us",
"{} · {} мин · {}":"{} · {} min · {}",
"Подстригване":"Haircut",
"Екип":"Team",
"Какво ще правим?":"What shall we do?",
"Как се отказва час?":"How do I cancel?",
"До 4 часа по-рано, от страницата с резервацията. Без такса.":"Up to 4 hours ahead, from your booking page. No charge.",
"Демо · Elunex · Снимки: Pexels":"Demo · Elunex · Photos: Pexels",
"Данните за резервацията се записват в Google Calendar на студиото. Имейлът служи за покана. За промяна или изтриване се свържи със студиото.":"Booking details are saved in the studio’s Google Calendar. The email is used for the invitation. To change or delete them, contact the studio.",
"Не получихме потвърждение. Провери резервацията със студиото, преди да опиташ пак.":"We got no confirmation. Check your booking with the studio before you try again.",
"При кого":"With whom",
"Фризьорски салон в Каменица, Пловдив. Избери дължина и услуга, виж цената и времето и запази час онлайн.":"Hair salon in Kamenitsa, Plovdiv. Choose a length and a service, see the price and time, and book online.",
"Кичур: фризьорски салон в Пловдив":"Kichur: hair salon in Plovdiv",
"Избери дължина и услуга, виж цената и времето, запази час.":"Choose a length and a service, see the price and time, and book.",
"Кичур, начало":"Kichur, home",
"Подстригване на дълга червена коса":"Cutting long red hair",
"Нанасяне на боя с четка върху фолио":"Brushing colour onto foil",
"Измиване на коса в мивка":"Washing hair in a basin",
"Сушене на коса със сешоар и четка":"Drying hair with a dryer and a brush",
"Три кафяви шишета на светъл фон":"Three brown bottles on a light background",
"Карта: Каменица, Пловдив":"Map: Kamenitsa, Plovdiv",
"Кичур: фризьорски салон в Пловдив, цени по дължина":"Kichur: hair salon in Plovdiv, priced by length",
"Кичур":"Kichur",
"Твоята коса":"Your hair",
"Вкъщи":"At home",
"Фризьорски салон в Пловдив":"Hair salon in Plovdiv",
"Сядаш до прозореца.":"You sit by the window.",
"по кичур.":"lock by lock.",
"Ставаш":"You get up",
"с блясък.":"with a shine.",
"Каква е косата ти?":"What’s your hair like?",
"Цена според дължината":"Priced by length",
"Колко е дълга?":"How long is it?",
"Измиването и сешоарът след подстригване и боядисване са вътре в цената.":"Washing and blow-drying after a cut or colour are included.",
"Какво правим":"What we do",
"Първо говорим пет минути, после режем.":"First we talk for five minutes, then we cut.",
"от 28 €":"from €28",
"Боядисване":"Colour",
"Мострата е на твой кичур, преди да смесим боята.":"We test on a lock of your own hair before we mix the colour.",
"от 48 €":"from €48",
"Грижа":"Care",
"Маска под топла кърпа и масаж на скалпа.":"A mask under a warm towel and a scalp massage.",
"от 22 €":"from €22",
"Сешоар":"Blow-dry",
"За половин час, и преди работа: отваряме в девет.":"Half an hour, even before work: we open at nine.",
"от 18 €":"from €18",
"Кой ще те подстриже":"Who will cut your hair",
"За да издържи цветът":"To make the colour last",
"2 дни":"2 days",
"Не я мий след боядисване. Цветът се затваря бавно.":"Don’t wash it after colouring. The colour settles slowly.",
"2 пъти седмично":"Twice a week",
"Мий с хладка вода и шампоан за боядисана коса.":"Wash with lukewarm water and a shampoo for coloured hair.",
"6 седмици":"6 weeks",
"Ела за корените. Тогава боядисваме само тях.":"Come in for the roots. Then we colour only those.",
"Често ни питате":"Questions we often get",
"Да дойда ли с измита коса?":"Should I come with washed hair?",
"Няма нужда. Мием преди подстригване, а за боядисване е по-добре косата да не е мита същия ден.":"No need. We wash before a cut, and for colour it’s better if the hair hasn’t been washed that day.",
"Не знам каква дължина да избера":"I don’t know which length to choose",
"Избери по най-дългия кичур. Ако сгрешиш, оправяме цената на място, преди да започнем.":"Go by your longest lock. If you get it wrong, we fix the price here before we start.",
"Имам чувствителна кожа. Може ли боя?":"I have sensitive skin. Can I have colour?",
"Първо правим проба зад ухото, поне 48 часа по-рано. Безплатна е. При предишна реакция питай лекар.":"First we do a patch test behind the ear, at least 48 hours ahead. It’s free. If you’ve reacted before, ask a doctor.",
"Ако не харесам резултата?":"What if I don’t like the result?",
"Кажи ни до седем дни. Поправяме подстрижката или тона без пари.":"Tell us within seven days. We fix the cut or the tone for free.",
"Столът до прозореца е свободен.":"The chair by the window is free.",
"Кичури":"Highlights",
"къса":"short",
"до брадичката":"to the chin",
"средна":"medium",
"до раменете":"to the shoulders",
"дълга":"long",
"под раменете":"below the shoulders",
"{}, {} коса":"{}, {} hair",
"Рая":"Raya",
"подстригване и къдрици":"cuts and curls",
"Симеон":"Simeon",
"боядисване и кичури":"colour and highlights",
"Вероника":"Veronika",
"сешоар и грижа":"blow-dry and care",
"Къдрава":"Curly",
"Жена с къса къдрава коса":"A woman with short curly hair",
"Подстригваме на сухо, къдрица по къдрица, за да видиш веднага как ще стои.":"We cut it dry, curl by curl, so you see right away how it will sit.",
"Вкъщи: пръсти вместо четка, докато е мокра.":"At home: fingers instead of a brush while it’s wet.",
"Изтощена":"Worn out",
"Жена с дълга червена коса":"A woman with long red hair",
"Махаме само накъсаното и слагаме маска под топла кърпа за двайсет минути.":"We take off only what’s broken and leave a mask on under a warm towel for twenty minutes.",
"Вкъщи: маска веднъж седмично, сешоар на средна степен.":"At home: a mask once a week, the dryer on medium.",
"Тънка":"Fine",
"Жена с права черна коса до брадичката":"A woman with straight black chin-length hair",
"Сушим от корена с кръгла четка. Обемът идва от посоката, не от лака.":"We dry from the root with a round brush. Volume comes from the direction, not from hairspray.",
"Вкъщи: балсам само по върховете.":"At home: conditioner only on the ends.",
"{} минути":"{} minutes",
"1 час":"1 hour",
"{} часа":"{} hours",
"и {} мин":"and {} min",
"{}: виж цената":"{}: see the price",
"Фризьорски салон в Пловдив, цени по дължина | Кичур":"Hair salon in Plovdiv, priced by length | Kichur",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"Часът е запазен. {}":"You’re booked. {}",
"{}, {} коса при {}, {}":"{}, {} hair with {}, {}",
"{}, {} коса при {}":"{}, {} hair with {}",
"Час при":"Book with",
"при":"with",
"минути":"minutes",
"часа":"hours",
": виж цената":": see the price",
"Махни":"Remove",
"Часът е запазен.":"You’re booked."
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();

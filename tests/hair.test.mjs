import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = (f) => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const load = (f) => { const m = { exports: {} }; new Function('module', read(f))(m); return m.exports; };
const { NEEDS, offer, spell } = load('../assets/js/hair-core.js');
const cfg = load('../assets/js/config.js');
const html = read('../index.html');

test('every work and length pair can be booked at its own price and time', () => {
  assert.equal(cfg.services.length, cfg.PRICES.length * cfg.LENGTHS.length);
  const s = offer('color', 'l', cfg.services);
  assert.deepEqual([s.price, s.minutes, s.name], [72, 150, 'Боядисване, дълга коса']);
});
test('longer hair never costs less or takes less time', () => {
  for (const p of cfg.PRICES) assert.ok(p.s[0] <= p.m[0] && p.m[0] <= p.l[0] && p.s[1] <= p.m[1] && p.m[1] <= p.l[1], p.key);
});
test('time is written the way people say it', () => {
  assert.deepEqual([30, 60, 90, 120, 210].map(spell), ['30 минути', '1 час', '1 час и 30 мин', '2 часа', '3 часа и 30 мин']);
});
test('each kind of hair leads to real work and has a photo', () => {
  for (const n of NEEDS) {
    assert.ok(cfg.PRICES.some((p) => p.key === n.work), n.id);
    assert.ok(fs.existsSync(new URL(`../assets/img/need-${n.id}.webp`, import.meta.url)));
  }
});
test('every "from" price on the page is the short-hair price of that work', () => {
  const cards = [...html.matchAll(/data-pick="(\w+)"[\s\S]*?от (\d+)[ \u00a0]€/g)];
  assert.equal(cards.length, 4);
  for (const [, key, eur] of cards) assert.equal(Number(eur), cfg.PRICES.find((p) => p.key === key).s[0], key);
});

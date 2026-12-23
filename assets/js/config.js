/*
 * Кичур · settings for the page and the Google script (apps-script/Code.gs). Made-up salon.
 * Days are ISO weekdays: 1 = Monday … 7 = Sunday.
 */
// Price and minutes for short, shoulder-length and long hair
var PRICES = [
  { key: 'cut', name: 'Подстригване', color: '6', s: [28, 60], m: [32, 60], l: [36, 60] },
  { key: 'blow', name: 'Сешоар', color: '5', s: [18, 30], m: [22, 30], l: [26, 60] },
  { key: 'color', name: 'Боядисване', color: '11', s: [48, 90], m: [58, 120], l: [72, 150] },
  { key: 'high', name: 'Кичури', color: '7', s: [75, 150], m: [95, 180], l: [120, 210] },
  { key: 'care', name: 'Грижа', color: '10', s: [22, 30], m: [26, 30], l: [30, 60] },
];
var LENGTHS = [
  { key: 's', name: 'къса', until: 'до брадичката' },
  { key: 'm', name: 'средна', until: 'до раменете' },
  { key: 'l', name: 'дълга', until: 'под раменете' },
];

var SHOP_CONFIG = {
  shopName: 'Кичур',
  personLabel: 'При кого',
  tz: 'Europe/Sofia',
  address: 'Каменица, Пловдив',
  siteUrl: 'https://antonioburgov.github.io/kichur-hair/',
  ownerEmail: '',            // never fill this in here: the file is public. Set it only in the private Code.gs

  slotStep: 30,
  leadMinutes: 120,
  horizonDays: 21,
  maxFuturePerPhone: 2,

  hours: { 1: null, 2: ['09:00', '19:00'], 3: ['09:00', '19:00'], 4: ['09:00', '19:00'], 5: ['09:00', '19:00'], 6: ['09:00', '17:00'], 7: null },

  // One bookable service for each kind of work and hair length, so the calendar keeps the right minutes: "color-l" = colour, long hair
  services: PRICES.reduce(function (all, p) {
    return all.concat(LENGTHS.map(function (l) {
      return { id: p.key + '-' + l.key, name: p.name + ', ' + l.name + ' коса', minutes: p[l.key][1], price: p[l.key][0], color: p.color };
    }));
  }, []),

  barbers: [
    { id: 'raya', name: 'Рая', role: 'подстригване и къдрици', days: [2, 3, 4, 5, 6], calendarId: '' },
    { id: 'simeon', name: 'Симеон', role: 'боядисване и кичури', days: [2, 3, 4, 5], calendarId: '' },
    { id: 'veronika', name: 'Вероника', role: 'сешоар и грижа', days: [3, 4, 5, 6], calendarId: '' },
  ],
};

if (typeof module !== 'undefined' && module.exports) { module.exports = SHOP_CONFIG; module.exports.PRICES = PRICES; module.exports.LENGTHS = LENGTHS; }

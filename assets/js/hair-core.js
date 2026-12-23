/* Which work suits which hair, and small helpers for prices and time. The numbers themselves are in config.js. */
var NEEDS = [
  { id: 'curly', name: 'Къдрава', alt: 'Жена с къса къдрава коса', does: 'Подстригваме на сухо, къдрица по къдрица, за да видиш веднага как ще стои.', home: 'Вкъщи: пръсти вместо четка, докато е мокра.', work: 'cut' },
  { id: 'dry', name: 'Изтощена', alt: 'Жена с дълга червена коса', does: 'Махаме само накъсаното и слагаме маска под топла кърпа за двайсет минути.', home: 'Вкъщи: маска веднъж седмично, сешоар на средна степен.', work: 'care' },
  { id: 'fine', name: 'Тънка', alt: 'Жена с права черна коса до брадичката', does: 'Сушим от корена с кръгла четка. Обемът идва от посоката, не от лака.', home: 'Вкъщи: балсам само по върховете.', work: 'blow' },
];

function offer(work, length, services) { return services.find(function (s) { return s.id === work + '-' + length; }); }

function spell(minutes) {
  var h = Math.floor(minutes / 60);
  var m = minutes % 60;
  if (!h) return m + ' минути';
  return (h === 1 ? '1 час' : h + ' часа') + (m ? ' и ' + m + ' мин' : '');
}

if (typeof module !== 'undefined' && module.exports) module.exports = { NEEDS: NEEDS, offer: offer, spell: spell };

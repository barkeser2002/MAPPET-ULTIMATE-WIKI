/* Mappet Bootcamp: tuş kodları.

   Mappet tuşları LWJGL numarasıyla tanır (R: 19). Burası o numaraların listesi: sayfa (savas-ekran.js,
   mpanel-tus.js), Web Worker (savas.js) ve Node aynı tabloyu kullanır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur();
  else kok.Tuslar = kur();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var KOD = {}, AD = {}, OLAY = {};
  function koy(ad, kod, olay) { KOD[ad] = kod; if (!AD[kod]) AD[kod] = ad; if (olay) OLAY[olay] = kod; }
  [[16, 'QWERTYUIOP'], [30, 'ASDFGHJKL'], [44, 'ZXCVBNM']].forEach(function (s) { s[1].split('').forEach(function (h, i) { koy(h, s[0] + i, 'Key' + h); }); });
  '1234567890'.split('').forEach(function (h, i) { koy(h, 2 + i, 'Digit' + h); });
  for (var i = 1; i <= 10; i++) koy('F' + i, 58 + i, 'F' + i);
  koy('TAB', 15, 'Tab'); koy('LCONTROL', 29, 'ControlLeft'); koy('LSHIFT', 42, 'ShiftLeft'); koy('LMENU', 56, 'AltLeft'); koy('SPACE', 57, 'Space'); koy('CAPITAL', 58, 'CapsLock');

  return {
    KOD: KOD,
    /** 19 -> "R"; bilinmeyen kod sayı olarak yazılır. */
    ad: function (kod) { return AD[kod] || (kod ? 'KEY ' + kod : 'NONE'); },
    /** "R" ya da 19 -> 19 */
    kod: function (t) { return typeof t === 'number' ? t : KOD[String(t).toUpperCase()] || 0; },
    /** Tarayıcının olayından: KeyR -> 19; tanınmıyorsa 0 */
    olaydan: function (o) { return OLAY[o.code] || 0; }
  };
});

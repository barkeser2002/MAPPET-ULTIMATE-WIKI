# zihintasi.js — üst seviye kod

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   --------------------------------------
//   main          -> GUI (g\u00fc\u00e7 se\u00e7imi, hedef penceresi, ayarlar)
//   kullan        -> SE\u00c7\u0130L\u0130 g\u00fcc\u00fc kullan\u0131r                    (\u00f6neri: sa\u011f t\u0131k)
//   sonrakiGuc    -> bir sonraki g\u00fcce ge\u00e7er                   (\u00f6neri: sol t\u0131k)
//   birak         -> kontrol / telekinezi / yanilsamay\u0131 b\u0131rak\u0131r (\u00f6neri: shift + sa\u011f t\u0131k)
//   zihinGiris    -> oyuncu giri\u015fi tetikleyicisi
//   zihinCikis    -> oyuncu \u00e7\u0131k\u0131\u015f\u0131 tetikleyicisi (hedefleri serbest b\u0131rak\u0131r)
//   zihinAcil     -> y\u00f6netici: herkesi serbest b\u0131rak\u0131r
// =====================================================================
var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (k\u00fc\u00e7\u00fck harf). Bo\u015f = e\u015fyaya sahip herkes
    korumali: [],            // zihin g\u00fc\u00e7lerinden etkilenmeyecek oyuncular (k\u00fc\u00e7\u00fck harf)
    enerjiMax: 100,
    yenilenmeSn: 4,          // saniyede dolan enerji
    maxTutma: 2,             // ayn\u0131 anda kontrol/telekinezi/yan\u0131lsama alt\u0131ndaki ki\u015fi
    dongu: 2,                // d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
    isinHasar: [0, 8, 16, 30],      // \u0131\u015f\u0131n hasar\u0131 (HP) seviye 1,2,3
    tasiMesafe: 4.5,         // telekinezide hedefin sana uzakl\u0131\u011f\u0131
    takipMesafe: 2.6,        // takip modunda hedef sana ne kadar uzak durur
    yaratici: false          // creative/spectator oyuncular etkilenebilsin mi
};
// ---- g\u00fc\u00e7ler
var GUCLER = [
```

# amasyalienerjiisini.js — üst seviye kod

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   kalkanToggle   -> enerji kalkan\u0131n\u0131 a\u00e7ar/kapat\u0131r                         (\u00f6neri: shift + sa\u011f t\u0131k)
//   hedefTemizle   -> t\u00fcm i\u015faretleri siler
//   enerjiCikis    -> oyuncu \u00e7\u0131k\u0131\u015f\u0131 tetikleyicisi (kalkan\u0131 kapat\u0131r)
//   enerjiGiris    -> oyuncu giri\u015fi tetikleyicisi (d\u00f6ng\u00fcy\u00fc toparlar)
//   enerjiAcil     -> y\u00f6netici: herkesin kalkan\u0131n\u0131/i\u015faretlerini s\u0131f\u0131rlar
// =====================================================================
var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (k\u00fc\u00e7\u00fck harf). Bo\u015f = herkes
    korumali: [],            // lazerden/ kalkan itmesinden etkilenmeyecek oyuncular (k\u00fc\u00e7\u00fck harf)
    maxIsaret: 5,            // en fazla i\u015faretli hedef
    enerjiMax: 100,
    yenilenmeSn: 6,          // saniyede dolan enerji (kalkan kapal\u0131yken)
    isinMaliyet: 10,         // her lazer i\u015f\u0131n\u0131n\u0131n enerjisi
    atesBeklemeMs: 1200,     // iki ate\u015f aras\u0131 bekleme
    isinGecikmeTick: 3,      // \u00e7oklu ate\u015fte i\u015f\u0131nlar aras\u0131 gecikme (tick)
    isinSureTick: 14,        // bir i\u015f\u0131n\u0131n g\u00f6r\u00fcn\u00fcr kalma s\u00fcresi
    hasarYaricap: 1.8,       // darbe yar\u0131\u00e7ap\u0131 (blok)
    hasarlar: [0, 6, 12, 24, 50],   // g\u00fc\u00e7 seviyesi 1..4 hasar\u0131 (HP)
    menzilSecenek: [10, 15, 20],    // "k\u0131sa mesafe" se\u00e7enekleri (blok)
    kalkanMaliyet: 15,       // kalkan a\u00e7ma enerjisi
    kalkanBakim: 1.5,        // a\u00e7\u0131kken saniyede enerji gideri
    kalkanHavuz: 100,        // kalkan dayan\u0131m\u0131
```

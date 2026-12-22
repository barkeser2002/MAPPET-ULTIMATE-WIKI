# thanosay.js — üst seviye kod

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//  Turkce karakterler \u kodlariyla yazilidir, dosya kodlamasi fark etmez.
// =====================================================================
var CFG = {
    yetkililer: [],          // bo\u015f = scripti \u00e7al\u0131\u015ft\u0131ran herkes kullan\u0131r; isim yazarsan sadece onlar
    boyut: 4,                // ay\u0131n yar\u0131\u00e7ap\u0131 (blok)
    tutmaYuk: 9,             // elindeyken ba\u015f\u0131n\u0131n ka\u00e7 blok \u00fcst\u00fcnde dursun
    tutmaIleri: 2,           // ve ka\u00e7 blok ileride
    tutmaSn: 20,             // en fazla ka\u00e7 saniye tutabilirsin (sonra da\u011f\u0131l\u0131r)
    cekmeTick: 70,           // ay\u0131n g\u00f6kten inme s\u00fcresi (20 tick = 1 sn)
    hiz: 3.0,                // f\u0131rlat\u0131l\u0131nca en y\u00fcksek h\u0131z (blok/tick)
    yonlenme: 0.12,          // kilitlendi\u011fi hedefi takip g\u00fcc\u00fc (0 = d\u00fcz gider, 0.5 = \u00e7ok y\u00f6nlenir)
    patlama: 6,              // vanilla patlama g\u00fcc\u00fc (0 = kapal\u0131)
    hasarYaricap: 12,        // \u015fok dalgas\u0131 hasar yar\u0131\u00e7ap\u0131 (blok)
    hasar: 300,              // merkezdeki en y\u00fcksek hasar
    arazi: false,            // true: patlama bloklar\u0131 da yok eder
    oyuncular: true,         // oyunculara da hasar versin mi
    kalite: 24,              // tick ba\u015f\u0131na ay y\u00fczeyi par\u00e7ac\u0131k say\u0131s\u0131 (12 d\u00fc\u015f\u00fck, 24 orta, 48 y\u00fcksek)
    menzil: 160,             // hedefleme menzili (blok)
    bekleme: 25              // f\u0131rlatt\u0131ktan sonra bekleme (sn)
};
var NS = "ay.";
// ---------------------------------------------------------------- gorsel
var SPH = [];
(function ()
{
```

# kaosparcalama.js — üst seviye kod

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   --------------------------------------
//   main        -> GUI (b\u00fcy\u00fc, ayarlar, rehber)
//   kullan      -> bakt\u0131\u011f\u0131n\u0131 par\u00e7alamaya ba\u015flar; kopma s\u0131ras\u0131nda tekrar kullan\u0131rsan H\u0130ZLANDIRIR  (sa\u011f t\u0131k)
//   birak       -> par\u00e7alar\u0131 toplay\u0131p hedefi serbest b\u0131rak\u0131r                                (shift + sa\u011f t\u0131k)
//   kaosGiris   -> oyuncu giri\u015fi tetikleyicisi (yar\u0131m kalan etkileri temizler)
//   kaosAcil    -> y\u00f6netici: herkesi an\u0131nda serbest b\u0131rak\u0131r
// =====================================================================
var AYAR = {
    kullanicilar: [],        // dolu ise sadece bu oyuncular (k\u00fc\u00e7\u00fck harf). Bo\u015f = e\u015fyaya sahip herkes
    korumali: [],            // etkilenmeyecek oyuncular (k\u00fc\u00e7\u00fck harf)
    menzil: 25,              // bakt\u0131\u011f\u0131n hedefe en fazla mesafe
    beklemeMs: 6000,         // iki b\u00fcy\u00fc aras\u0131 bekleme
    kavramaSn: 1.6,          // kavrama sahnesi
    carpmaSn: 0.9,           // yere \u00e7arpma sahnesi
    toparlaSn: 1.4,          // par\u00e7alar\u0131n geri birle\u015fmesi
    kaldirma: 1.5,           // hedef ne kadar yukar\u0131 kalkar (blok)
    aciHasar: 1.0,           // kopma s\u0131ras\u0131nda saniyede HP (\u00f6ld\u00fcrmez)
    maxEs: 2,                // ayn\u0131 anda par\u00e7alanabilecek ki\u015fi
    yaratici: false,         // creative/spectator oyuncular etkilenebilsin mi
    dongu: 2                 // d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
};
var SS = "\u00a7";
// kaos enerjisi renkleri
var KIRMIZI = [1.0, 0.1, 0.16];
var KOYU = [0.5, 0.0, 0.08];
```

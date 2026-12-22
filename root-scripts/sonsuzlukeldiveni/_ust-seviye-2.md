# sonsuzlukeldiveni.js — üst seviye kod

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//   Script ad\u0131 Mappet panelinde "sonsuzluk_eldiveni" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet tetikleyicileri / e\u015fya olaylar\u0131)
//   -------------------------------------------------
//   main            -> GUI (eldiven, ta\u015flar, ayarlar, toz listesi)
//   parmakSaklat    -> GUI'siz tek tu\u015f: alt\u0131 ta\u015f tak\u0131l\u0131yken 6 sn i\u00e7inde ikinci \u00e7a\u011fr\u0131 \u015faklat\u0131r (onay)
//   geriGetir       -> GUI'siz: t\u00fcm toz olanlar\u0131 geri getirir
//   tozGiris        -> oyuncu giri\u015fi tetikleyicisi (toz olan giri\u015f yaparsa tozlu kal\u0131r / geri gelir)
//   tozAcil         -> y\u00f6netici: s\u00fcren \u015faklatmay\u0131 durdurur, g\u00f6ky\u00fcz\u00fcn\u00fc d\u00fczeltir (kimseyi geri getirmez)
//
//   UYARI: bu g\u00fc\u00e7 SUNUCUDAK\u0130 HERKES\u0130 etkiler. "sahipler" listesini doldurmay\u0131 unutma.
// =====================================================================
var AYAR = {
    sahipler: [],            // g\u00fcc\u00fc kullanabilecek oyuncular (k\u00fc\u00e7\u00fck harf). BO\u015e = e\u015fyaya sahip herkes! DOLDUR!
    korumali: [],            // asla tozla\u015fmayacak oyuncular (k\u00fc\u00e7\u00fck harf). \u015eakl\u0131tan ki\u015fi her zaman korunur
    taslarEsya: {},          // (isteğe bağlı) ta\u015f e\u015fyalar\u0131: { zihin: "mod:mind_stone", zaman: "..." }; bo\u015f = e\u015fya gerekmez
    dongu: 2,                // d\u00f6ng\u00fc aral\u0131\u011f\u0131 (tick)
    maxMob: 150,             // tek \u015faklatmada en fazla toplanacak mob
    mobMenzil: 48            // her oyuncunun \u00e7evresinde mob aran\u0131r (blok)
};
var TASLAR = [
```

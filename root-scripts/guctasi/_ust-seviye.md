# guctasi.js — üst seviye kod

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  G\u00dc\u00c7 TA\u015eI  -  Thanos'un Mor Ta\u015f\u0131  (Mappet script, server-side)
//  Dosya adi: guc_tasi.js
//
//  G\u00fc\u00e7 Ta\u015f\u0131, evrenin ham g\u00fcc\u00fcd\u00fcr. Bu script 5 g\u00fc\u00e7 verir:
//
//   1) G\u00dc\u00c7 YUMRU\u011eU     : Bakt\u0131\u011f\u0131n varl\u0131\u011fa dev bir yumruk: a\u011f\u0131r hasar ve
//                        savrulma. Kimse yoksa \u00f6n\u00fcndekileri \u015fok dalgas\u0131yla itersin.
//   2) G\u00dc\u00c7 I\u015eINI       : Mor \u0131\u015f\u0131n! Bakt\u0131\u011f\u0131n y\u00f6ne \u0131\u015f\u0131n f\u0131rlat\u0131r, hattaki
//                        herkese hasar verir ve iter. I\u015f\u0131n, bakt\u0131\u011f\u0131n yeri izler.
//   3) YER PAR\u00c7ALAMA   : Yere vurursun: \u015fok dalgas\u0131, \u00e7atlaklar, \u00e7evrendeki
//                        herkes havaya f\u0131rlar ve hasar al\u0131r.
//   4) A\u015eIRI Y\u00dcKLEME   : Ta\u015f\u0131n g\u00fcc\u00fc bedenini doldurur: g\u00fc\u00e7, diren\u00e7, h\u0131z,
//                        y\u00fckseltilmi\u015f z\u0131plama ve mor aura.
//   5) NOVA            : \u015earj edersin (\u00e7evreden g\u00fc\u00e7 \u00e7ekilir), sonra devasa
//                        bir k\u00fcre \u015feklinde patlar. Yar\u0131\u00e7ap i\u00e7indeki herkes savrulur.
//
//  G\u00fc\u00e7ler "G\u00fc\u00e7 Enerjisi" harcar; enerji zamanla yenilenir.
//
//  Fonksiyonlar:
//   main(c) / panel(c) -> GUI paneli (t\u00fcm g\u00fc\u00e7ler buradan kullan\u0131labilir)
//   yumruk(c)  isin(c)  yerparcala(c)  asiri(c)  nova(c)  dur(c)
//                      -> her g\u00fc\u00e7 i\u00e7in ayr\u0131 tu\u015fa ba\u011flanabilir
```

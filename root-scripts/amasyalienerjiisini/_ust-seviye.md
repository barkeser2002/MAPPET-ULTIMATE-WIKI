# amasyalienerjiisini.js — üst seviye kod

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   ENERGY BEAM  -  Enerji I\u015f\u0131n\u0131 ve Enerji Kalkan\u0131  (Mappet Script)  v1.0
//
//   * ENERJ\u0130 I\u015eINI: Menzil i\u00e7inde (k\u0131sa mesafe) bakt\u0131\u011f\u0131n yerleri HEDEF olarak i\u015faretlersin
//     (en fazla 5 nokta). "Ate\u015f" deyince etraf\u0131nda d\u00f6nen enerji k\u00fcrelerinden her
//     hedefe s\u0131rayla LAZER yaylar. I\u015f\u0131n\u0131n de\u011fdi\u011fi yerde patlama + hasar olur.
//     \u0130\u015faretlemeden tek seferlik "H\u0131zl\u0131 I\u015f\u0131n" da atabilirsin.
//   * ENERJ\u0130 KALKANI: etraf\u0131nda \u015feffaf bir enerji k\u00fcresi kurar. Gelen oklar/mermiler
//     k\u00fcreye \u00e7arp\u0131p yok olur, yakla\u015fanlar itilir, vuru\u015flar hasar vermez. Kalkan enerjisi
//     biter ya da \u00e7ok vuru\u015f al\u0131rsa K\u0130R\u0130LIR ve bir s\u00fcre bekler.
//   * ENERJ\u0130: her \u015fey tek bir enerji havuzundan harcan\u0131r ve kendili\u011finden dolar.
//
//   Script ad\u0131 Mappet panelinde "enerji_isini" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet tetikleyicileri / e\u015fya olaylar\u0131)
//   -------------------------------------------------
//   main           -> GUI (radar + hedef listesi + ayarlar)
//   isaretle       -> bakt\u0131\u011f\u0131n noktay\u0131/varl\u0131\u011f\u0131 hedef olarak ekler        (\u00f6neri: sa\u011f t\u0131k)
//   ates           -> i\u015faretli t\u00fcm hedeflere lazer yaylar (i\u015faret yoksa H\u0131zl\u0131 I\u015f\u0131n)  (\u00f6neri: sol t\u0131k)
```

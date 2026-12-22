# thanosay.js — üst seviye kod

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  AY FIRLATMA  -  Thanos'un G\u00fcc\u00fc  (Mappet script, server-side)
//  Dosya adi: thanos_ay.js
//
//  Marvel'daki Thanos gibi: g\u00f6ky\u00fcz\u00fcnden DEV B\u0130R AY'I \u00e7ek, elinde tut,
//  kar\u015f\u0131daki ki\u015fiye (veya bakt\u0131\u011f\u0131n yere) f\u0131rlat. \u00c7arp\u0131nca dev patlama,
//  \u015fok dalgas\u0131, hasar ve savrulma.
//
//  Fonksiyonlar:
//   main(c)   -> AKILLI TU\u015e: ay yoksa \u00c7A\u011eIRIR, ay elindeyse FIRLATIR
//   cagir(c)  -> sadece ay \u00e7a\u011f\u0131r\u0131r       firlat(c) -> sadece f\u0131rlat\u0131r
//   iptal(c)  -> ay\u0131 da\u011f\u0131t\u0131r             panel(c)  -> GUI paneli
//   boot(c)   -> (iste\u011fe ba\u011fl\u0131) oyuncu giri\u015fi trigger'\u0131
//
//  Nas\u0131l \u00e7al\u0131\u015f\u0131r?
//   1) \u00c7A\u011eIR: Ay, g\u00f6ky\u00fcz\u00fcn\u00fcn \u00e7ok yukar\u0131s\u0131nda belirir ve sana do\u011fru iner
//      (b\u00fcy\u00fcyerek), elinin \u00fcst\u00fcnde (ba\u015f\u0131n\u0131n \u00fczerinde) durur.
//   2) TUT: Ay sana ba\u011fl\u0131 kal\u0131r; bakt\u0131\u011f\u0131n yerde bir hedef i\u015fareti belirir.
//   3) FIRLAT: Bakt\u0131\u011f\u0131n oyuncuya/varl\u0131\u011fa kilitlenir (hafif y\u00f6nlenme ile
//      ka\u00e7mas\u0131n\u0131 zorla\u015ft\u0131r\u0131r), yoksa bakt\u0131\u011f\u0131n noktaya u\u00e7ar ve \u00e7arpar.
//   4) \u00c7ARPMA: patlama + \u015fok dalgas\u0131 + yar\u0131\u00e7ap i\u00e7inde hasar ve savrulma.
//
//  G\u00f6rsel: Ay, par\u00e7ac\u0131klardan olu\u015fur (d\u00fcnyaya blok koymaz). Arazi hasar\u0131
//  varsay\u0131lan KAPALIDIR; GUI'den a\u00e7abilirsin.
//
```

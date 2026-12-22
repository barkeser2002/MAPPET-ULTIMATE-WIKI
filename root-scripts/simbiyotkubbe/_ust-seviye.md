# simbiyotkubbe.js — üst seviye kod

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   S\u0130MB\u0130YOT KUBBE (Symbiote Dome)  -  Efsane G\u00fcc\u00fc  (Mappet Script)  v1.0
//
//   Evrenin atmosferini simbiyot kubbesiyle kaplar: g\u00fcne\u015f simbiyota g\u00f6m\u00fcl\u00fcr,
//   g\u00f6ky\u00fcz\u00fc kararÄ±r, f\u0131rt\u0131na kopar, evren mutlak karanl\u0131\u011fa ve so\u011fu\u011fa mahk\u00fbm olur.
//   Sunucudaki herkes (muaflar hari\u00e7) donma hasar\u0131 al\u0131r. A\u00e7ma/kapama tek tu\u015fla.
//
//   Script ad\u0131 Mappet panelinde "simbiyot_kubbe" olmal\u0131 (sonuna .js yazma).
//
//   BA\u011eLANTILAR (Mappet tetikleyicileri)
//   ------------------------------------
//   main          -> GUI'yi a\u00e7ar (e\u015fyaya sa\u011f t\u0131k / tu\u015f)
//   kubbeToggle   -> GUI'siz tek tu\u015f: kapal\u0131ysa A\u00c7AR, a\u00e7\u0131ksa KAPATIR  (\u00d6NER\u0130LEN: tu\u015fa ba\u011fla)
//   kubbeGiris    -> Oyuncu giri\u015fi tetikleyicisi (sonradan girenler de etkilenir,
//                    sunucu yeniden ba\u015flasa bile d\u00f6ng\u00fc canlan\u0131r)
//   kubbeAcil     -> Y\u00f6netici acil durum: her \u015feyi an\u0131nda eski haline getirir
//
//   NASIL \u00c7ALI\u015eIR
//   -----------
//   1) KARARMA (10 sn): simbiyot sal\u0131nt\u0131lar\u0131 ufuktan g\u00fcne\u015fe uzan\u0131r ve g\u00fcne\u015fi kaplar,
//      sonra g\u00f6ky\u00fcz\u00fc h\u0131zla geceye d\u00f6ner, f\u0131rt\u0131na ba\u015flar.
//   2) AKT\u0130F: zaman gece yar\u0131s\u0131nda donar, her oyuncunun \u00fcst\u00fcnde ak\u0131\u015fkan bir simbiyot
//      zar\u0131 (mor damarlar, damlayan salk\u0131mlar) g\u00f6r\u00fcn\u00fcr, kar tanecikleri ve nefes buhar\u0131 \u00e7\u0131kar,
```

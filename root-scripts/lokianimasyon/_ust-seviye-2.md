# lokianimasyon.js — üst seviye kod

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//     HIZLA AL\u00c7ALIRKEN : Dal\u0131\u015f: ba\u015f\u0131 a\u015fa\u011f\u0131, kollar geride, ak\u0131c\u0131
//     \u00c7AKILI\u015e          : "S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e": k\u0131vrak diz \u00e7\u00f6kme, sonra aya\u011fa kalk\u0131p
//                        tiyatral selam; ye\u015fil sihir patlamas\u0131 ve 3 SAHTE KOPYA (yank\u0131)
//     Ayr\u0131ca           : kalk\u0131\u015f, z\u0131plama, d\u00fc\u015fme, y\u00fczme, yumu\u015fak ini\u015f
//     \u00d6zel             : "I\u015f\u0131nlanma" efekti (portal k\u0131v\u0131lc\u0131mlar\u0131) h\u0131zl\u0131 u\u00e7u\u015f ve ini\u015fte
//
//   FONKS\u0130YONLAR
//   main       Animasyon paketini A\u00c7AR / KAPATIR (kapat\u0131nca eski morph'una d\u00f6ner)
//   animTest   T\u00fcm animasyonlar\u0131 s\u0131rayla (her biri ~3.5 sn) oynat\u0131r. Tekrar \u00e7al\u0131\u015ft\u0131r\u0131nca durur.
//
//   \u00d6NEML\u0130 NOTLAR
//   * Animasyonlar Blockbuster MODEL morphlar\u0131nda (blockbuster.alex / steve ve
//     CustomPose destekleyenler) \u00e7al\u0131\u015f\u0131r. Vanilla mob morphlar\u0131nda etki etmez.
//   * Bir \u015fey ters g\u00f6r\u00fcn\u00fcyorsa a\u015fa\u011f\u0131daki SGN_ ayarlar\u0131ndan ilgili olan\u0131 -1 yap.
//   * H\u0131z e\u015fikleri sunucuna g\u00f6re de\u011fi\u015fir: HIZ_GOSTER = true yap, u\u00e7arken ve
//     d\u00fc\u015ferken actionbar'daki h\u0131zlara bak, YUKSELIS_ESIK / DALIS_ESIK / SLAM_ESIK
//     de\u011ferlerini ona g\u00f6re ayarla.
//   * Sahte kopyalar SADECE g\u00f6rseldir (par\u00e7ac\u0131k yank\u0131lar\u0131), kimseye zarar vermez.
//   * Doom paketiyle ayn\u0131 anda kullan\u0131labilir; ikisi de farkl\u0131 state anahtarlar\u0131
```

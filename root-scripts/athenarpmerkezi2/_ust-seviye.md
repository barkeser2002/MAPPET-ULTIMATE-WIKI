# athenarpmerkezi2.js — üst seviye kod

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  ATHENA RP MERKEZI  -  Mappet operasyon paneli (server-side)
//  Dosya adi: athena_rp_merkezi.js
//
//  main(c)  -> paneli acar              (bir tusa / komuta bagla)
//  boot(c)  -> (opsiyonel) "oyuncu girisi" trigger'ina bagla;
//              okunmamis bildirimleri ve kuyruk durumunu hatirlatir
//
//  ASAMA 1 (bu surum)
//   - Roller: Yonetici, RP Denetleyici, RP Yetkilisi, Builder
//   - Talep Merkezi: Efsane Item Talebi, Insa Talebi, RP Ihlali Sikayeti,
//     Destek/Itiraz. Is akisi, dahili notlar, devretme, oncelik,
//     memnuniyet puani, yanit sablonlari, SLA uyarilari
//   - Bildirim kutusu, denetim gunlugu, yonetim paneli, istatistikler
//
//  YOL HARITASI
//   Asama 2: vaka dosyasi, ceza merdiveni, kural kitabi, Meta Dedektoru
//   Asama 3: Item Atolyesi (GUI ile efsane item uretimi + seri numarali kayit)
//   Asama 4: Efsane Katalogu ve Soyagaci, efsane secimi / sahiplik
//   Asama 5: Evren / diplomasi / savas, RP puani, istatistik panolari
//
//  Not: Turkce karakterler \u kodlariyla yazildi, dosya kodlamasi
//  (UTF-8/ANSI) ne olursa olsun bozulmaz.
// =====================================================================
var CFG = {
    owners: [],              // her zaman Yonetici sayilan oyuncu adlari. Orn: ["OyuncuAdi"]
    perPage: 6,              // sayfa basina talep
    maxOpenPerType: 3,       // oyuncu basina turdeki en fazla acik talep
    cooldownSec: 45,         // iki talep arasi bekleme (saniye)
    maxMessages: 80,         // talep basina en fazla mesaj
    inboxKeep: 40,           // oyuncu basina saklanan bildirim
    logKeep: 300,            // denetim gunlugu uzunlugu
```

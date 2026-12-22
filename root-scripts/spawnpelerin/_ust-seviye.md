# spawnpelerin.js — üst seviye kod

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   SPAWN - SIMBIYOTIK KOSTUM (LEETHA / K7)  (Mappet Script)  v1.0
//
//   Spawn'in omurgasina bagli, yasayan siyah-kirmizi kostumu Leetha: komutunla sekil degistirir.
//   Dort FORM:
//     1) ZINCIRLER : kostumden zincirler firlar. Bir canliya vurursa onu sana CEKER ve sarar;
//                    bir yuzeye vurursa kendini ona dogru FIRLATIR (kanca).
//     2) DIKENLER  : kostum her yandan DIKENLER cikarir; diken patlamasi etrafindakilere hasar +
//                    savrulma verir.
//     3) KANATLAR  : pelerin devasa yarasa kanatlarina donusur; KANAT CIRP ile havaya firlar,
//                    ruzgar yakindakileri iter.
//     4) SILAH     : kol bir top/silaha donusur; 3 mermilik SERI ATES (yesil-kirmizi izli).
//   Kostum acikken bedenini kara-kirmizi simbiyot iplikleri sarar, gozlerin necroplasm YESILI parlar,
//   arkanda pelerin dalgalanir.
//   Hepsi NEKROPLAZMA enerjisi harcar; kendiliginden dolar.
//
//   Script adi Mappet panelinde "spawn_leetha" olmali (sonuna .js yazma).
//
//   BAGLANTILAR (Mappet esya olaylari / tuslar)
//   --------------------------------------
//   main          -> GUI (kostum, formlar, ayarlar)
//   kostum        -> kostumu cagir / dagit
//   kullan        -> secili formun gucunu kullanir               (oneri: sag tik)
//   sonrakiForm   -> bir sonraki forma gecer (zincir>diken>kanat>silah)  (oneri: sol tik)
//   leGiris / leCikis -> oyuncu girisi / cikisi tetikleyicileri
//   leAcil        -> yonetici: herkesin Leetha etkilerini temizler
// =====================================================================
var AYAR = {
```

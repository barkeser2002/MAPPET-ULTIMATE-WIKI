# klon_siluet.js — üst seviye kod

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  KOSMA SILUETI / KLON IZI  +  ITEM MENUSU   (Mappet 1.12.2 - Nashorn)
// ---------------------------------------------------------------------
//  ITEM KULLANIMI (Gojo item'i gibi):
//    • SAG TIK          -> siluet AC / KAPA (toggle)
//    • EGIL + SAG TIK   -> ayar menusu (Mappet UI)
//
//  ESSENTIALS /speed ILE CALISIR:
//    Varsayilan tetik = SPRINT BAYRAGI (hiz sayisi degil). Boylece /speed 1
//    de olsan /speed 10 da olsan DUZ YURURKEN siluet cikmaz, kostugunda cikar.
//    Yogunluk ise oyuncunun kendi TAVAN hizina gore otomatik kalibre olur:
//    hizli kostukca iz siklasir, yavaslayinca seyrelir. /speed degerini
//    degistirince kendini ~10 sn icinde yeni tavana gore ayarlar.
//
//    Referans (vanilla, blok/tick):  egilme 0.07 • YURUME 0.216 • sprint 0.28
//    Eski surumdeki 0.13 esigi bu yuzden yururken de tetikleniyordu.
//
//  KILIK SECIMI:
//    Menudeki 3D onizlemeye TIKLA -> Blockbuster morph secici acilir.
//    Sectigin morph siluet olarak kullanilir (kendi morphundan bagimsiz).
//    "Kendi kiligim" butonu secimi birakir, tekrar senin morphuna doner.
//
//  SAYDAMLIK:
//    Blockbuster 1.12.2 model morph NBT'sinde (Pose -> P/R/S/F) gercek alfa
//    alani YOK. Bu yuzden saydamlik iki katmanli uygulanir:
//      1) NBT denemesi : morph kopyasina Color(ARGB)+Opacity yazilir. Senin
//                        Blockbuster surumun destekliyorsa gercek saydamlik.
//      2) Seyreltme    : desteklemiyorsa bile her siluet, saydamlik oranina
//                        gore bazi karelerde cizilmez -> gozle solgun/hayalet
```
